var ws = { exports: {} }, du = {};
var bh;
function Jg() {
  if (bh) return du;
  bh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function v(o, N, M) {
    var U = null;
    if (M !== void 0 && (U = "" + M), N.key !== void 0 && (U = "" + N.key), "key" in N) {
      M = {};
      for (var V in N)
        V !== "key" && (M[V] = N[V]);
    } else M = N;
    return N = M.ref, {
      $$typeof: s,
      type: o,
      key: U,
      ref: N !== void 0 ? N : null,
      props: M
    };
  }
  return du.Fragment = y, du.jsx = v, du.jsxs = v, du;
}
var ph;
function Fg() {
  return ph || (ph = 1, ws.exports = Jg()), ws.exports;
}
var c = Fg(), Bs = { exports: {} }, ft = {};
var Eh;
function kg() {
  if (Eh) return ft;
  Eh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), v = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), U = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), w = /* @__PURE__ */ Symbol.for("react.suspense"), B = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), q = Symbol.iterator;
  function k(h) {
    return h === null || typeof h != "object" ? null : (h = q && h[q] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var I = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, p = {};
  function Z(h, C, et) {
    this.props = h, this.context = C, this.refs = p, this.updater = et || I;
  }
  Z.prototype.isReactComponent = {}, Z.prototype.setState = function(h, C) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, C, "setState");
  }, Z.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function rt() {
  }
  rt.prototype = Z.prototype;
  function Q(h, C, et) {
    this.props = h, this.context = C, this.refs = p, this.updater = et || I;
  }
  var J = Q.prototype = new rt();
  J.constructor = Q, P(J, Z.prototype), J.isPureReactComponent = !0;
  var X = Array.isArray;
  function _() {
  }
  var H = { H: null, A: null, T: null, S: null }, ot = Object.prototype.hasOwnProperty;
  function gt(h, C, et) {
    var lt = et.ref;
    return {
      $$typeof: s,
      type: h,
      key: C,
      ref: lt !== void 0 ? lt : null,
      props: et
    };
  }
  function Et(h, C) {
    return gt(h.type, C, h.props);
  }
  function K(h) {
    return typeof h == "object" && h !== null && h.$$typeof === s;
  }
  function nt(h) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(et) {
      return C[et];
    });
  }
  var st = /\/+/g;
  function it(h, C) {
    return typeof h == "object" && h !== null && h.key != null ? nt("" + h.key) : C.toString(36);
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
  function D(h, C, et, lt, xt) {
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
                et,
                lt,
                xt
              );
          }
      }
    if (zt)
      return xt = xt(h), zt = lt === "" ? "." + it(h, 0) : lt, X(xt) ? (et = "", zt != null && (et = zt.replace(st, "$&/") + "/"), D(xt, C, et, "", function(nl) {
        return nl;
      })) : xt != null && (K(xt) && (xt = Et(
        xt,
        et + (xt.key == null || h && h.key === xt.key ? "" : ("" + xt.key).replace(
          st,
          "$&/"
        ) + "/") + zt
      )), C.push(xt)), 1;
    zt = 0;
    var $ = lt === "" ? "." : lt + ":";
    if (X(h))
      for (var ct = 0; ct < h.length; ct++)
        lt = h[ct], jt = $ + it(lt, ct), zt += D(
          lt,
          C,
          et,
          jt,
          xt
        );
    else if (ct = k(h), typeof ct == "function")
      for (h = ct.call(h), ct = 0; !(lt = h.next()).done; )
        lt = lt.value, jt = $ + it(lt, ct++), zt += D(
          lt,
          C,
          et,
          jt,
          xt
        );
    else if (jt === "object") {
      if (typeof h.then == "function")
        return D(
          R(h),
          C,
          et,
          lt,
          xt
        );
      throw C = String(h), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return zt;
  }
  function Y(h, C, et) {
    if (h == null) return h;
    var lt = [], xt = 0;
    return D(h, lt, "", "", function(jt) {
      return C.call(et, jt, xt++);
    }), lt;
  }
  function at(h) {
    if (h._status === -1) {
      var C = h._result, et = C();
      et.then(
        function(lt) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = lt, et.status === void 0 && (et.status = "fulfilled", et.value = lt));
        },
        function(lt) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = lt, et.status === void 0 && (et.status = "rejected", et.reason = lt));
        }
      ), h._status === -1 && (h._status = 0, h._result = et);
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
    var C = H.T, et = {};
    et.types = C !== null ? C.types : null, H.T = et;
    try {
      var lt = h(), xt = H.S;
      xt !== null && xt(et, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(_, ht);
    } catch (jt) {
      ht(jt);
    } finally {
      C !== null && et.types !== null && (C.types = et.types), H.T = C;
    }
  }
  function ye(h) {
    var C = H.T;
    if (C !== null) {
      var et = C.types;
      et === null ? C.types = [h] : et.indexOf(h) === -1 && et.push(h);
    } else ge(ye.bind(null, h));
  }
  var _e = {
    map: Y,
    forEach: function(h, C, et) {
      Y(
        h,
        function() {
          C.apply(this, arguments);
        },
        et
      );
    },
    count: function(h) {
      var C = 0;
      return Y(h, function() {
        C++;
      }), C;
    },
    toArray: function(h) {
      return Y(h, function(C) {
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
  return ft.Activity = d, ft.Children = _e, ft.Component = Z, ft.Fragment = v, ft.Profiler = N, ft.PureComponent = Q, ft.StrictMode = o, ft.Suspense = w, ft.ViewTransition = j, ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, ft.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return H.H.useMemoCache(h);
    }
  }, ft.addTransitionType = ye, ft.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, ft.cacheSignal = function() {
    return null;
  }, ft.cloneElement = function(h, C, et) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var lt = P({}, h.props), xt = h.key;
    if (C != null)
      for (jt in C.key !== void 0 && (xt = "" + C.key), C)
        !ot.call(C, jt) || jt === "key" || jt === "__self" || jt === "__source" || jt === "ref" && C.ref === void 0 || (lt[jt] = C[jt]);
    var jt = arguments.length - 2;
    if (jt === 1) lt.children = et;
    else if (1 < jt) {
      for (var zt = Array(jt), $ = 0; $ < jt; $++)
        zt[$] = arguments[$ + 2];
      lt.children = zt;
    }
    return gt(h.type, xt, lt);
  }, ft.createContext = function(h) {
    return h = {
      $$typeof: U,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: M,
      _context: h
    }, h;
  }, ft.createElement = function(h, C, et) {
    var lt, xt = {}, jt = null;
    if (C != null)
      for (lt in C.key !== void 0 && (jt = "" + C.key), C)
        ot.call(C, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (xt[lt] = C[lt]);
    var zt = arguments.length - 2;
    if (zt === 1) xt.children = et;
    else if (1 < zt) {
      for (var $ = Array(zt), ct = 0; ct < zt; ct++)
        $[ct] = arguments[ct + 2];
      xt.children = $;
    }
    if (h && h.defaultProps)
      for (lt in zt = h.defaultProps, zt)
        xt[lt] === void 0 && (xt[lt] = zt[lt]);
    return gt(h, jt, xt);
  }, ft.createRef = function() {
    return { current: null };
  }, ft.forwardRef = function(h) {
    return { $$typeof: V, render: h };
  }, ft.isValidElement = K, ft.lazy = function(h) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: h },
      _init: at
    };
  }, ft.memo = function(h, C) {
    return {
      $$typeof: B,
      type: h,
      compare: C === void 0 ? null : C
    };
  }, ft.startTransition = ge, ft.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, ft.use = function(h) {
    return H.H.use(h);
  }, ft.useActionState = function(h, C, et) {
    return H.H.useActionState(h, C, et);
  }, ft.useCallback = function(h, C) {
    return H.H.useCallback(h, C);
  }, ft.useContext = function(h) {
    return H.H.useContext(h);
  }, ft.useDebugValue = function() {
  }, ft.useDeferredValue = function(h, C) {
    return H.H.useDeferredValue(h, C);
  }, ft.useEffect = function(h, C) {
    return H.H.useEffect(h, C);
  }, ft.useEffectEvent = function(h) {
    return H.H.useEffectEvent(h);
  }, ft.useId = function() {
    return H.H.useId();
  }, ft.useImperativeHandle = function(h, C, et) {
    return H.H.useImperativeHandle(h, C, et);
  }, ft.useInsertionEffect = function(h, C) {
    return H.H.useInsertionEffect(h, C);
  }, ft.useLayoutEffect = function(h, C) {
    return H.H.useLayoutEffect(h, C);
  }, ft.useMemo = function(h, C) {
    return H.H.useMemo(h, C);
  }, ft.useOptimistic = function(h, C) {
    return H.H.useOptimistic(h, C);
  }, ft.useReducer = function(h, C, et) {
    return H.H.useReducer(h, C, et);
  }, ft.useRef = function(h) {
    return H.H.useRef(h);
  }, ft.useState = function(h) {
    return H.H.useState(h);
  }, ft.useSyncExternalStore = function(h, C, et) {
    return H.H.useSyncExternalStore(
      h,
      C,
      et
    );
  }, ft.useTransition = function() {
    return H.H.useTransition();
  }, ft.version = "19.3.1", ft;
}
var Th;
function Ks() {
  return Th || (Th = 1, Bs.exports = kg()), Bs.exports;
}
var L = Ks(), Ys = { exports: {} }, mu = {}, qs = { exports: {} }, Gs = {};
var xh;
function Wg() {
  return xh || (xh = 1, (function(s) {
    function y(R, D) {
      var Y = R.length;
      R.push(D);
      t: for (; 0 < Y; ) {
        var at = Y - 1 >>> 1, ht = R[at];
        if (0 < N(ht, D))
          R[at] = D, R[Y] = ht, Y = at;
        else break t;
      }
    }
    function v(R) {
      return R.length === 0 ? null : R[0];
    }
    function o(R) {
      if (R.length === 0) return null;
      var D = R[0], Y = R.pop();
      if (Y !== D) {
        R[0] = Y;
        t: for (var at = 0, ht = R.length, ge = ht >>> 1; at < ge; ) {
          var ye = 2 * (at + 1) - 1, _e = R[ye], h = ye + 1, C = R[h];
          if (0 > N(_e, Y))
            h < ht && 0 > N(C, _e) ? (R[at] = C, R[h] = Y, at = h) : (R[at] = _e, R[ye] = Y, at = ye);
          else if (h < ht && 0 > N(C, Y))
            R[at] = C, R[h] = Y, at = h;
          else break t;
        }
      }
      return D;
    }
    function N(R, D) {
      var Y = R.sortIndex - D.sortIndex;
      return Y !== 0 ? Y : R.id - D.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      s.unstable_now = function() {
        return M.now();
      };
    } else {
      var U = Date, V = U.now();
      s.unstable_now = function() {
        return U.now() - V;
      };
    }
    var w = [], B = [], z = 1, d = null, j = 3, q = !1, k = !1, I = !1, P = !1, p = typeof setTimeout == "function" ? setTimeout : null, Z = typeof clearTimeout == "function" ? clearTimeout : null, rt = typeof setImmediate < "u" ? setImmediate : null;
    function Q(R) {
      for (var D = v(B); D !== null; ) {
        if (D.callback === null) o(B);
        else if (D.startTime <= R)
          o(B), D.sortIndex = D.expirationTime, y(w, D);
        else break;
        D = v(B);
      }
    }
    function J(R) {
      if (I = !1, Q(R), !k)
        if (v(w) !== null)
          k = !0, X || (X = !0, K());
        else {
          var D = v(B);
          D !== null && it(J, D.startTime - R);
        }
    }
    var X = !1, _ = -1, H = 5, ot = -1;
    function gt() {
      return P ? !0 : !(s.unstable_now() - ot < H);
    }
    function Et() {
      if (P = !1, X) {
        var R = s.unstable_now();
        ot = R;
        var D = !0;
        try {
          t: {
            k = !1, I && (I = !1, Z(_), _ = -1), q = !0;
            var Y = j;
            try {
              e: {
                for (Q(R), d = v(w); d !== null && !(d.expirationTime > R && gt()); ) {
                  var at = d.callback;
                  if (typeof at == "function") {
                    d.callback = null, j = d.priorityLevel;
                    var ht = at(
                      d.expirationTime <= R
                    );
                    if (R = s.unstable_now(), typeof ht == "function") {
                      d.callback = ht, Q(R), D = !0;
                      break e;
                    }
                    d === v(w) && o(w), Q(R);
                  } else o(w);
                  d = v(w);
                }
                if (d !== null) D = !0;
                else {
                  var ge = v(B);
                  ge !== null && it(
                    J,
                    ge.startTime - R
                  ), D = !1;
                }
              }
              break t;
            } finally {
              d = null, j = Y, q = !1;
            }
            D = void 0;
          }
        } finally {
          D ? K() : X = !1;
        }
      }
    }
    var K;
    if (typeof rt == "function")
      K = function() {
        rt(Et);
      };
    else if (typeof MessageChannel < "u") {
      var nt = new MessageChannel(), st = nt.port2;
      nt.port1.onmessage = Et, K = function() {
        st.postMessage(null);
      };
    } else
      K = function() {
        p(Et, 0);
      };
    function it(R, D) {
      _ = p(function() {
        R(s.unstable_now());
      }, D);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, s.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : H = 0 < R ? Math.floor(1e3 / R) : 5;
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
      var Y = j;
      j = D;
      try {
        return R();
      } finally {
        j = Y;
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
      var Y = j;
      j = R;
      try {
        return D();
      } finally {
        j = Y;
      }
    }, s.unstable_scheduleCallback = function(R, D, Y) {
      var at = s.unstable_now();
      switch (typeof Y == "object" && Y !== null ? (Y = Y.delay, Y = typeof Y == "number" && 0 < Y ? at + Y : at) : Y = at, R) {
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
      return ht = Y + ht, R = {
        id: z++,
        callback: D,
        priorityLevel: R,
        startTime: Y,
        expirationTime: ht,
        sortIndex: -1
      }, Y > at ? (R.sortIndex = Y, y(B, R), v(w) === null && R === v(B) && (I ? (Z(_), _ = -1) : I = !0, it(J, Y - at))) : (R.sortIndex = ht, y(w, R), k || q || (k = !0, X || (X = !0, K()))), R;
    }, s.unstable_shouldYield = gt, s.unstable_wrapCallback = function(R) {
      var D = j;
      return function() {
        var Y = j;
        j = D;
        try {
          return R.apply(this, arguments);
        } finally {
          j = Y;
        }
      };
    };
  })(Gs)), Gs;
}
var jh;
function $g() {
  return jh || (jh = 1, qs.exports = Wg()), qs.exports;
}
var Ls = { exports: {} }, ne = {};
var Nh;
function Ig() {
  if (Nh) return ne;
  Nh = 1;
  var s = Ks();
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
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), U = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function V(z, d, j) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: q == null ? null : q === U ? U : "" + q,
      children: z,
      containerInfo: d,
      implementation: j
    };
  }
  var w = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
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
    return V(z, d, null, j);
  }, ne.flushSync = function(z) {
    var d = w.T, j = o.p;
    try {
      if (w.T = null, o.p = 2, z) return z();
    } finally {
      w.T = d, o.p = j, o.d.f();
    }
  }, ne.preconnect = function(z, d) {
    typeof z == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, o.d.C(z, d));
  }, ne.prefetchDNS = function(z) {
    typeof z == "string" && o.d.D(z);
  }, ne.preinit = function(z, d) {
    if (typeof z == "string" && d && typeof d.as == "string") {
      var j = d.as, q = B(j, d.crossOrigin), k = typeof d.integrity == "string" ? d.integrity : void 0, I = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      j === "style" ? o.d.S(
        z,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: q,
          integrity: k,
          fetchPriority: I
        }
      ) : j === "script" && o.d.X(z, {
        crossOrigin: q,
        integrity: k,
        fetchPriority: I,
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
      var j = d.as, q = B(j, d.crossOrigin);
      o.d.L(z, j, {
        crossOrigin: q,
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
    return w.H.useFormState(z, d, j);
  }, ne.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
  }, ne.version = "19.3.1", ne;
}
var zh;
function wh() {
  if (zh) return Ls.exports;
  zh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (y) {
        console.error(y);
      }
  }
  return s(), Ls.exports = Ig(), Ls.exports;
}
var Ah;
function Pg() {
  if (Ah) return mu;
  Ah = 1;
  var s = $g(), y = Ks(), v = wh();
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
  function U(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function V(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function w(t) {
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
          if (u === l) return w(n), t;
          if (u === a) return w(n), e;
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
  function q(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function k(t) {
    var e = [null, null], l = j(t);
    return l === null || I(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function I(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && I(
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
  var p = null, Z = null;
  function rt(t, e, l) {
    return t === l ? !0 : t === e ? (p = t, !0) : !1;
  }
  function Q(t, e, l) {
    return t === l ? (Z = t, !1) : t === e ? (Z !== null && (p = t), !0) : !1;
  }
  function J(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function X(t, e, l) {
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
  var _ = Object.assign, H = /* @__PURE__ */ Symbol.for("react.element"), ot = /* @__PURE__ */ Symbol.for("react.transitional.element"), gt = /* @__PURE__ */ Symbol.for("react.portal"), Et = /* @__PURE__ */ Symbol.for("react.fragment"), K = /* @__PURE__ */ Symbol.for("react.strict_mode"), nt = /* @__PURE__ */ Symbol.for("react.profiler"), st = /* @__PURE__ */ Symbol.for("react.consumer"), it = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), Y = /* @__PURE__ */ Symbol.for("react.suspense_list"), at = /* @__PURE__ */ Symbol.for("react.memo"), ht = /* @__PURE__ */ Symbol.for("react.lazy"), ge = /* @__PURE__ */ Symbol.for("react.activity"), ye = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), _e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), C = /* @__PURE__ */ Symbol.for("react.recoverable"), et = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = et && t[et] || t["@@iterator"], typeof t == "function" ? t : null);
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
      case nt:
        return "Profiler";
      case K:
        return "StrictMode";
      case D:
        return "Suspense";
      case Y:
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
        case it:
          return t.displayName || "Context";
        case st:
          return (t._context.displayName || "Context") + ".Consumer";
        case R:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case at:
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
  var zt = Array.isArray, $ = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ct = v.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, tc = [], ja = -1;
  function Ze(t) {
    return { current: t };
  }
  function $t(t) {
    0 > ja || (t.current = tc[ja], tc[ja] = null, ja--);
  }
  function Ut(t, e) {
    ja++, tc[ja] = t.current, t.current = e;
  }
  var Ke = Ze(null), Sn = Ze(null), Tl = Ze(null), yu = Ze(null);
  function Su(t, e) {
    switch (Ut(Tl, e), Ut(Sn, t), Ut(Ke, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Om(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Om(e), t = _m(e, t);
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
  function ec(t) {
    var e = t.memoizedState;
    e !== null && (mn._currentValue = e.memoizedState, Ut(yu, t)), e = Ke.current;
    var l = _m(e, t.type);
    e !== l && (Ut(Sn, t), Ut(Ke, l));
  }
  function bu(t) {
    Sn.current === t && ($t(Ke), $t(Sn)), yu.current === t && ($t(yu), mn._currentValue = nl);
  }
  var lc, Fs;
  function xl(t) {
    if (lc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        lc = e && e[1] || "", Fs = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + lc + t + Fs;
  }
  var ac = !1;
  function nc(t, e) {
    if (!t || ac) return "";
    ac = !0;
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
                } catch (G) {
                  var g = G;
                }
                Reflect.construct(t, [], O);
              } else {
                try {
                  O.call();
                } catch (G) {
                  g = G;
                }
                O = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(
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
                  O && (T !== void 0 ? Object.defineProperty(t.prototype, "props", T) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                g = G;
              }
              (O = t()) && typeof O.catch == "function" && O.catch(function() {
              });
            }
          } catch (G) {
            if (G && g && typeof G.stack == "string")
              return [G.stack, g.stack];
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
      ac = !1, Error.prepareStackTrace = l;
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
        return nc(t.type, !1);
      case 11:
        return nc(t.type.render, !1);
      case 1:
        return nc(t.type, !0);
      case 31:
        return xl("Activity");
      case 30:
        return xl("ViewTransition");
      default:
        return "";
    }
  }
  function ks(t) {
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
  var uc = Object.prototype.hasOwnProperty, ic = s.unstable_scheduleCallback, cc = s.unstable_cancelCallback, Ih = s.unstable_shouldYield, Ph = s.unstable_requestPaint, Se = s.unstable_now, t0 = s.unstable_getCurrentPriorityLevel, Ws = s.unstable_ImmediatePriority, $s = s.unstable_UserBlockingPriority, pu = s.unstable_NormalPriority, e0 = s.unstable_LowPriority, Is = s.unstable_IdlePriority, l0 = s.log, a0 = s.unstable_setDisableYieldValue, bn = null, be = null;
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
  function Ps(t, e) {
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
  function to() {
    var t = xu;
    return xu <<= 1, (xu & 62914560) === 0 && (xu = 4194304), t;
  }
  function fc(t) {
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
          var T = g[x];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~O;
    }
    a !== 0 && eo(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function eo(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - pe(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function lo(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - pe(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function ao(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : sc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function sc(t) {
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
  function no() {
    var t = ct.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : dh(t.type));
  }
  function uo(t, e) {
    var l = ct.p;
    try {
      return ct.p = t, e();
    } finally {
      ct.p = l;
    }
  }
  var ul = Math.random().toString(36).slice(2), It = "__reactFiber$" + ul, oe = "__reactProps$" + ul, za = "__reactContainer$" + ul, io = "__reactEvents$" + ul, s0 = "__reactListeners$" + ul, o0 = "__reactHandles$" + ul, co = "__reactResources$" + ul, Tn = "__reactMarker$" + ul, Nu = "__reactLoad$" + ul;
  function zu(t) {
    delete t[It], delete t[oe], delete t[s0], delete t[o0];
  }
  function Pl(t) {
    var e;
    if (e = t[It]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[za] || l[It]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Km(t); t !== null; ) {
            if (l = t[It]) return l;
            t = Km(t);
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
    var e = t[co];
    return e || (e = t[co] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Jt(t) {
    t[Tn] = !0;
  }
  function fo(t) {
    t[Nu] = void 0;
  }
  var so = /* @__PURE__ */ new Set(), oo = {};
  function ta(t, e) {
    _a(t, e), _a(t + "Capture", e);
  }
  function _a(t, e) {
    for (oo[t] = e, t = 0; t < e.length; t++)
      so.add(e[t]);
  }
  var r0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ro = {}, mo = {};
  function d0(t) {
    return uc.call(mo, t) ? !0 : uc.call(ro, t) ? !1 : r0.test(t) ? mo[t] = !0 : (ro[t] = !0, !1);
  }
  var Nt = !1;
  function ho() {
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
  function vo(t) {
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
  function rc(t) {
    if (!t._valueTracker) {
      var e = vo(t) ? "checked" : "value";
      t._valueTracker = m0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function go(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = vo(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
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
  function dc(t, e, l, a, n, u, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ee(e)) : t.value !== "" + Ee(e) && (t.value = "" + Ee(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? mc(t, Ee(t.value)) : mc(t, Ee(e)) : l != null ? mc(t, Ee(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Ee(f) : t.removeAttribute("name");
  }
  function yo(t, e, l, a, n, u, i, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        rc(t);
        return;
      }
      l = l != null ? "" + Ee(l) : "", e = e != null ? "" + Ee(e) : l, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), rc(t);
  }
  function mc(t, e) {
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
  function So(t, e, l) {
    if (e != null && (e = "" + Ee(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ee(l) : "";
  }
  function bo(t, e, l, a) {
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
    l = Ee(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), rc(t);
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
  function po(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || v0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Eo(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Nt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (po(t, n, a), Nt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && po(t, u, e[u]);
  }
  function hc(t) {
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
  var vc = null;
  function gc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Da = null, Ra = null;
  function To(t) {
    var e = Aa(t);
    if (e && (t = e.stateNode)) {
      var l = t[oe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (dc(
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
                dc(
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
              a = l[e], a.form === t.form && go(a);
          }
          break t;
        case "textarea":
          So(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ma(t, !!l.multiple, e, !1);
      }
    }
  }
  var yc = !1;
  function xo(t, e, l) {
    if (yc) return t(e, l);
    yc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (yc = !1, (Da !== null || Ra !== null) && (_i(), Da && (e = Da, t = Ra, Ra = Da = null, To(e), t)))
        for (e = 0; e < t.length; e++) To(t[e]);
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
  var cl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Sc = !1;
  if (cl)
    try {
      var Nn = {};
      Object.defineProperty(Nn, "passive", {
        get: function() {
          Sc = !0;
        }
      }), window.addEventListener("test", Nn, Nn), window.removeEventListener("test", Nn, Nn);
    } catch {
      Sc = !1;
    }
  var Nl = null, bc = null, Mu = null;
  function jo() {
    if (Mu) return Mu;
    var t, e = bc, l = e.length, a, n = "value" in Nl ? Nl.value : Nl.textContent, u = n.length;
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
  function No() {
    return !1;
  }
  function ie(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (l = t[f], this[f] = l ? l(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : No, this.isPropagationStopped = No, this;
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
  }, Ru = ie(zl), zn = _({}, zl, { view: 0, detail: 0 }), S0 = ie(zn), pc, Ec, An, Uu = _({}, zn, {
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
    getModifierState: xc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== An && (An && t.type === "mousemove" ? (pc = t.screenX - An.screenX, Ec = t.screenY - An.screenY) : Ec = pc = 0, An = t), pc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ec;
    }
  }), zo = ie(Uu), b0 = _({}, Uu, { dataTransfer: 0 }), p0 = ie(b0), E0 = _({}, zn, { relatedTarget: 0 }), Tc = ie(E0), T0 = _({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x0 = ie(T0), j0 = _({}, zl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), N0 = ie(j0), z0 = _({}, zl, { data: 0 }), Ao = ie(z0), A0 = {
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
  function xc() {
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
    getModifierState: xc,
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
  }), Oo = ie(R0), U0 = _({}, zl, { submitter: 0 }), H0 = ie(U0), w0 = _({}, zn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: xc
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
  }), Q0 = ie(X0), V0 = [9, 13, 27, 32], jc = cl && "CompositionEvent" in window, On = null;
  cl && "documentMode" in document && (On = document.documentMode);
  var Z0 = cl && "TextEvent" in window && !On, _o = cl && (!jc || On && 8 < On && 11 >= On), Mo = " ", Co = !1;
  function Do(t, e) {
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
  function Ro(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ua = !1;
  function K0(t, e) {
    switch (t) {
      case "compositionend":
        return Ro(e);
      case "keypress":
        return e.which !== 32 ? null : (Co = !0, Mo);
      case "textInput":
        return t = e.data, t === Mo && Co ? null : t;
      default:
        return null;
    }
  }
  function J0(t, e) {
    if (Ua)
      return t === "compositionend" || !jc && Do(t, e) ? (t = jo(), Mu = bc = Nl = null, Ua = !1, t) : null;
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
        return _o && e.locale !== "ko" ? null : e.data;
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
  function Uo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!F0[t.type] : e === "textarea";
  }
  function Ho(t, e, l, a) {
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
    Tm(t, 0);
  }
  function Hu(t) {
    var e = xn(t);
    if (go(e)) return t;
  }
  function wo(t, e) {
    if (t === "change") return e;
  }
  var Bo = !1;
  if (cl) {
    var Nc;
    if (cl) {
      var zc = "oninput" in document;
      if (!zc) {
        var Yo = document.createElement("div");
        Yo.setAttribute("oninput", "return;"), zc = typeof Yo.oninput == "function";
      }
      Nc = zc;
    } else Nc = !1;
    Bo = Nc && (!document.documentMode || 9 < document.documentMode);
  }
  function qo() {
    _n && (_n.detachEvent("onpropertychange", Go), Mn = _n = null);
  }
  function Go(t) {
    if (t.propertyName === "value" && Hu(Mn)) {
      var e = [];
      Ho(
        e,
        Mn,
        t,
        gc(t)
      ), xo(k0, e);
    }
  }
  function W0(t, e, l) {
    t === "focusin" ? (qo(), _n = e, Mn = l, _n.attachEvent("onpropertychange", Go)) : t === "focusout" && qo();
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
      if (!uc.call(e, n) || !Te(t[n], e[n]))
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
  function Lo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Xo(t, e) {
    var l = Lo(t);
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
      l = Lo(l);
    }
  }
  function Qo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Qo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Vo(t) {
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
  var ev = cl && "documentMode" in document && 11 >= document.documentMode, Ha = null, _c = null, Dn = null, Mc = !1;
  function Zo(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Mc || Ha == null || Ha !== Ac(a) || (a = Ha, "selectionStart" in a && Oc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Dn && Cn(Dn, a) || (Dn = a, a = Hi(_c, "onSelect"), 0 < a.length && (e = new Ru(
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
  }, Cc = {}, Ko = {};
  cl && (Ko = document.createElement("div").style, "AnimationEvent" in window || (delete wa.animationend.animation, delete wa.animationiteration.animation, delete wa.animationstart.animation), "TransitionEvent" in window || delete wa.transitionend.transition);
  function la(t) {
    if (Cc[t]) return Cc[t];
    if (!wa[t]) return t;
    var e = wa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Ko)
        return Cc[t] = e[l];
    return t;
  }
  var Jo = la("animationend"), Fo = la("animationiteration"), ko = la("animationstart"), lv = la("transitionrun"), av = la("transitionstart"), nv = la("transitioncancel"), Wo = la("transitionend"), $o = /* @__PURE__ */ new Map(), Dc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Dc.push("scrollEnd");
  function qe(t, e) {
    $o.set(t, e), ta(e, [t]);
  }
  var uv = 0;
  function fl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Qe.identifierPrefix;
    var l = uv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function Io(t) {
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
    return t = Io(t), e = Io(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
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
  }, Ce = [], Ba = 0, Rc = 0;
  function Bu() {
    for (var t = Ba, e = Rc = Ba = 0; e < t; ) {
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
      u !== 0 && Po(l, n, u);
    }
  }
  function Yu(t, e, l, a) {
    Ce[Ba++] = t, Ce[Ba++] = e, Ce[Ba++] = l, Ce[Ba++] = a, Rc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Uc(t, e, l, a) {
    return Yu(t, e, l, a), qu(t);
  }
  function aa(t, e) {
    return Yu(t, null, null, e), qu(t);
  }
  function Po(t, e, l) {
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
  function Hc(t) {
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
  function tr(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Gu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Hc(a) && (i = 1);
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
        case nt:
          return t = re(12, l, e, n | 2), t.elementType = nt, t.lanes = u, t;
        case D:
          return t = re(13, l, e, n), t.elementType = D, t.lanes = u, t;
        case Y:
          return t = re(19, l, e, n), t.elementType = Y, t.lanes = u, t;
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
              case it:
                i = 10;
                break t;
              case st:
                i = 9;
                break t;
              case R:
                i = 11;
                break t;
              case at:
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
  function wc(t, e, l) {
    return t = re(6, t, null, e), t.lanes = l, t;
  }
  function er(t) {
    var e = re(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Bc(t, e, l) {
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
  var lr = /* @__PURE__ */ new WeakMap();
  function De(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = lr.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: ks(e)
      }, lr.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: ks(e)
    };
  }
  var qa = [], Ga = 0, Lu = null, Rn = 0, Re = [], Ue = 0, Al = null, Fe = 1, ke = "";
  function rl(t, e) {
    qa[Ga++] = Rn, qa[Ga++] = Lu, Lu = t, Rn = e;
  }
  function ar(t, e, l) {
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
    t.return !== null && (rl(t, 1), ar(t, 1, 0));
  }
  function Yc(t) {
    for (; t === Lu; )
      Lu = qa[--Ga], qa[Ga] = null, Rn = qa[--Ga], qa[Ga] = null;
    for (; t === Al; )
      Al = Re[--Ue], Re[Ue] = null, ke = Re[--Ue], Re[Ue] = null, Fe = Re[--Ue], Re[Ue] = null;
  }
  function nr(t, e) {
    Re[Ue++] = Fe, Re[Ue++] = ke, Re[Ue++] = Al, Fe = e.id, ke = e.overflow, Al = t;
  }
  var Ft = null, Ht = null, vt = !1, Ol = null, He = !1, qc = Error(o(519));
  function _l(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Un(De(e, t)), qc;
  }
  function ur(t) {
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
        St("invalid", e), yo(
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
        St("invalid", e), bo(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || zm(e.textContent, l) ? (a.popover != null && (St("beforetoggle", e), St("toggle", e)), a.onScroll != null && St("scroll", e), a.onScrollEnd != null && St("scrollend", e), a.onClick != null && (e.onclick = Je), e = !0) : e = !1, e || _l(t, !0);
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
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || gs(t.type, t.memoizedProps)), l = !l), l && Ht && _l(t), Qu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ht = Zm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ht = Zm(t);
    } else
      e === 27 ? (e = Ht, Zl(t.type) ? (t = Ns, Ns = null, Ht = t) : Ht = e) : Ht = Ft ? Be(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ua() {
    Ht = Ft = null, vt = !1;
  }
  function Gc() {
    var t = Ol;
    return t !== null && (he === null ? he = t : he.push.apply(
      he,
      t
    ), Ol = null), t;
  }
  function Un(t) {
    Ol === null ? Ol = [t] : Ol.push(t);
  }
  var Lc = Ze(null), ia = null, dl = null;
  function Ml(t, e, l) {
    Ut(Lc, e._currentValue), e._currentValue = l;
  }
  function ml(t) {
    t._currentValue = Lc.current, $t(Lc);
  }
  function Vu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Xc(t, e, l, a) {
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
    return t !== null && Xc(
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
    return ir(ia, t);
  }
  function Ku(t, e) {
    return ia === null && fa(t), ir(t, e);
  }
  function ir(t, e) {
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
    $$typeof: it,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qc() {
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
  function cr(t, e) {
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
  var Bn = null, Vc = 0, sa = 0, Xa = null;
  function rv(t, e) {
    if (Bn === null) {
      var l = Bn = [];
      Vc = 0, sa = cs(), Xa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Vc++, e.then(fr, fr), e;
  }
  function fr() {
    if (--Vc === 0 && (wn = null, Bn !== null)) {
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
  var sr = $.S;
  $.S = function(t, e) {
    if (em = Se(), typeof e == "object" && e !== null && typeof e.then == "function" && rv(t, e), wn !== null)
      for (var l = cn; l !== null; )
        cr(l, wn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = cn; a !== null; )
        cr(a, l), a = a.next;
      if (sa !== 0) {
        a = wn, a === null && (a = wn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    sr !== null && sr(t, e);
  };
  var oa = Ze(null);
  function Zc() {
    var t = oa.current;
    return t !== null ? t : Rt.pooledCache;
  }
  function Ju(t, e) {
    e === null ? Ut(oa, oa.current) : Ut(oa, e.pool);
  }
  function or() {
    var t = Zc();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var Qa = Error(o(460)), Kc = Error(o(474)), Fu = Error(o(542)), ku = { then: function() {
  } };
  function rr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function dr(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Je, Je), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, hr(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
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
            throw t = e.reason, hr(t), t;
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
  function mr() {
    if (da === null) throw Error(o(459));
    var t = da;
    return da = null, t;
  }
  function hr(t) {
    if (t === Qa || t === Fu)
      throw Error(o(483));
  }
  var Va = null, Yn = 0;
  function Wu(t) {
    var e = Yn;
    return Yn += 1, Va === null && (Va = []), dr(Va, t, e);
  }
  function Cl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function $u(t, e) {
    throw e.$$typeof === H ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function vr(t) {
    function e(S, m) {
      if (t) {
        var E = S.deletions;
        E === null ? (S.deletions = [m], S.flags |= 16) : E.push(m);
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
    function u(S, m, E) {
      return S.index = E, t ? (E = S.alternate, E !== null ? (E = E.index, E < m ? (S.flags |= 2, m) : E) : (S.flags |= 134217730, m)) : (S.flags |= 1048576, m);
    }
    function i(S) {
      return t && S.alternate === null && (S.flags |= 134217730), S;
    }
    function f(S, m, E, A) {
      return m === null || m.tag !== 6 ? (m = wc(E, S.mode, A), m.return = S, m) : (m = n(m, E), m.return = S, m);
    }
    function r(S, m, E, A) {
      var F = E.type;
      return F === Et ? (S = x(
        S,
        m,
        E.props.children,
        A,
        E.key
      ), Cl(S, E), S) : m !== null && (m.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ht && ra(F) === m.type) ? (m = n(m, E.props), Cl(m, E), m.return = S, m) : (m = Gu(
        E.type,
        E.key,
        E.props,
        null,
        S.mode,
        A
      ), Cl(m, E), m.return = S, m);
    }
    function b(S, m, E, A) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== E.containerInfo || m.stateNode.implementation !== E.implementation ? (m = Bc(E, S.mode, A), m.return = S, m) : (m = n(m, E.children || []), m.return = S, m);
    }
    function x(S, m, E, A, F) {
      return m === null || m.tag !== 7 ? (m = na(
        E,
        S.mode,
        A,
        F
      ), m.return = S, m) : (m = n(m, E), m.return = S, m);
    }
    function O(S, m, E) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = wc(
          "" + m,
          S.mode,
          E
        ), m.return = S, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case ot:
            return E = Gu(
              m.type,
              m.key,
              m.props,
              null,
              S.mode,
              E
            ), Cl(E, m), E.return = S, E;
          case gt:
            return m = Bc(
              m,
              S.mode,
              E
            ), m.return = S, m;
          case ht:
            return m = ra(m), O(S, m, E);
        }
        if (zt(m) || lt(m))
          return m = na(
            m,
            S.mode,
            E,
            null
          ), m.return = S, m;
        if (typeof m.then == "function")
          return O(S, Wu(m), E);
        if (m.$$typeof === it)
          return O(
            S,
            Ku(S, m),
            E
          );
        $u(S, m);
      }
      return null;
    }
    function g(S, m, E, A) {
      var F = m !== null ? m.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return F !== null ? null : f(S, m, "" + E, A);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case ot:
            return E.key === F ? r(S, m, E, A) : null;
          case gt:
            return E.key === F ? b(S, m, E, A) : null;
          case ht:
            return E = ra(E), g(S, m, E, A);
        }
        if (zt(E) || lt(E))
          return F !== null ? null : x(S, m, E, A, null);
        if (typeof E.then == "function")
          return g(
            S,
            m,
            Wu(E),
            A
          );
        if (E.$$typeof === it)
          return g(
            S,
            m,
            Ku(S, E),
            A
          );
        $u(S, E);
      }
      return null;
    }
    function T(S, m, E, A, F) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return S = S.get(E) || null, f(m, S, "" + A, F);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case ot:
            return S = S.get(
              A.key === null ? E : A.key
            ) || null, r(m, S, A, F);
          case gt:
            return S = S.get(
              A.key === null ? E : A.key
            ) || null, b(m, S, A, F);
          case ht:
            return A = ra(A), T(
              S,
              m,
              E,
              A,
              F
            );
        }
        if (zt(A) || lt(A))
          return S = S.get(E) || null, x(m, S, A, F, null);
        if (typeof A.then == "function")
          return T(
            S,
            m,
            E,
            Wu(A),
            F
          );
        if (A.$$typeof === it)
          return T(
            S,
            m,
            E,
            Ku(m, A),
            F
          );
        $u(m, A);
      }
      return null;
    }
    function G(S, m, E, A) {
      for (var F = null, pt = null, tt = m, ut = m = 0, Zt = null; tt !== null && ut < E.length; ut++) {
        tt.index > ut ? (Zt = tt, tt = null) : Zt = tt.sibling;
        var Tt = g(
          S,
          tt,
          E[ut],
          A
        );
        if (Tt === null) {
          tt === null && (tt = Zt);
          break;
        }
        t && tt && Tt.alternate === null && e(S, tt), m = u(Tt, m, ut), pt === null ? F = Tt : pt.sibling = Tt, pt = Tt, tt = Zt;
      }
      if (ut === E.length)
        return l(S, tt), vt && rl(S, ut), F;
      if (tt === null) {
        for (; ut < E.length; ut++)
          tt = O(S, E[ut], A), tt !== null && (m = u(
            tt,
            m,
            ut
          ), pt === null ? F = tt : pt.sibling = tt, pt = tt);
        return vt && rl(S, ut), F;
      }
      for (tt = a(tt); ut < E.length; ut++)
        Zt = T(
          tt,
          S,
          ut,
          E[ut],
          A
        ), Zt !== null && (t && (Tt = Zt.alternate, Tt !== null && tt.delete(Tt.key === null ? ut : Tt.key)), m = u(
          Zt,
          m,
          ut
        ), pt === null ? F = Zt : pt.sibling = Zt, pt = Zt);
      return t && tt.forEach(function(Wl) {
        return e(S, Wl);
      }), vt && rl(S, ut), F;
    }
    function W(S, m, E, A) {
      if (E == null) throw Error(o(151));
      for (var F = null, pt = null, tt = m, ut = m = 0, Zt = null, Tt = E.next(); tt !== null && !Tt.done; ut++, Tt = E.next()) {
        tt.index > ut ? (Zt = tt, tt = null) : Zt = tt.sibling;
        var Wl = g(S, tt, Tt.value, A);
        if (Wl === null) {
          tt === null && (tt = Zt);
          break;
        }
        t && tt && Wl.alternate === null && e(S, tt), m = u(Wl, m, ut), pt === null ? F = Wl : pt.sibling = Wl, pt = Wl, tt = Zt;
      }
      if (Tt.done)
        return l(S, tt), vt && rl(S, ut), F;
      if (tt === null) {
        for (; !Tt.done; ut++, Tt = E.next())
          Tt = O(S, Tt.value, A), Tt !== null && (m = u(Tt, m, ut), pt === null ? F = Tt : pt.sibling = Tt, pt = Tt);
        return vt && rl(S, ut), F;
      }
      for (tt = a(tt); !Tt.done; ut++, Tt = E.next())
        Tt = T(tt, S, ut, Tt.value, A), Tt !== null && (t && (Zt = Tt.alternate, Zt !== null && tt.delete(
          Zt.key === null ? ut : Zt.key
        )), m = u(Tt, m, ut), pt === null ? F = Tt : pt.sibling = Tt, pt = Tt);
      return t && tt.forEach(function(Kg) {
        return e(S, Kg);
      }), vt && rl(S, ut), F;
    }
    function mt(S, m, E, A) {
      if (typeof E == "object" && E !== null && E.type === Et && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case ot:
            t: {
              for (var F = E.key; m !== null; ) {
                if (m.key === F) {
                  if (F = E.type, F === Et) {
                    if (m.tag === 7) {
                      l(
                        S,
                        m.sibling
                      ), A = n(
                        m,
                        E.props.children
                      ), Cl(A, E), A.return = S, S = A;
                      break t;
                    }
                  } else if (m.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ht && ra(F) === m.type) {
                    l(
                      S,
                      m.sibling
                    ), A = n(m, E.props), Cl(A, E), A.return = S, S = A;
                    break t;
                  }
                  l(S, m);
                  break;
                } else e(S, m);
                m = m.sibling;
              }
              E.type === Et ? (A = na(
                E.props.children,
                S.mode,
                A,
                E.key
              ), Cl(A, E), A.return = S, S = A) : (A = Gu(
                E.type,
                E.key,
                E.props,
                null,
                S.mode,
                A
              ), Cl(A, E), A.return = S, S = A);
            }
            return i(S);
          case gt:
            t: {
              for (F = E.key; m !== null; ) {
                if (m.key === F)
                  if (m.tag === 4 && m.stateNode.containerInfo === E.containerInfo && m.stateNode.implementation === E.implementation) {
                    l(
                      S,
                      m.sibling
                    ), A = n(m, E.children || []), A.return = S, S = A;
                    break t;
                  } else {
                    l(S, m);
                    break;
                  }
                else e(S, m);
                m = m.sibling;
              }
              A = Bc(E, S.mode, A), A.return = S, S = A;
            }
            return i(S);
          case ht:
            return E = ra(E), mt(
              S,
              m,
              E,
              A
            );
        }
        if (zt(E))
          return G(
            S,
            m,
            E,
            A
          );
        if (lt(E)) {
          if (F = lt(E), typeof F != "function") throw Error(o(150));
          return E = F.call(E), W(
            S,
            m,
            E,
            A
          );
        }
        if (typeof E.then == "function")
          return mt(
            S,
            m,
            Wu(E),
            A
          );
        if (E.$$typeof === it)
          return mt(
            S,
            m,
            Ku(S, E),
            A
          );
        $u(S, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, m !== null && m.tag === 6 ? (l(S, m.sibling), A = n(m, E), A.return = S, S = A) : (l(S, m), A = wc(E, S.mode, A), A.return = S, S = A), i(S)) : l(S, m);
    }
    return function(S, m, E, A) {
      try {
        Yn = 0;
        var F = mt(
          S,
          m,
          E,
          A
        );
        return Va = null, F;
      } catch (tt) {
        if (tt === Qa || tt === Fu) throw tt;
        var pt = re(29, tt, null, S.mode);
        return pt.lanes = A, pt.return = S, pt;
      }
    };
  }
  var ma = vr(!0), gr = vr(!1), Dl = !1;
  function Jc(t) {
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
  function Rl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ul(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (At & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = qu(t), Po(t, null, l), e;
    }
    return Yu(t, a, e, l), qu(t);
  }
  function qn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, lo(t, l);
    }
  }
  function kc(t, e) {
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
  var Wc = !1;
  function Gn() {
    if (Wc) {
      var t = Xa;
      if (t !== null) throw t;
    }
  }
  function Ln(t, e, l, a) {
    Wc = !1;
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
        var g = f.lane & -536870913, T = g !== f.lane;
        if (T ? (bt & g) === g : (a & g) === g) {
          g !== 0 && g === sa && (Wc = !0), x !== null && (x = x.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var G = t, W = f;
            g = e;
            var mt = l;
            switch (W.tag) {
              case 1:
                if (G = W.payload, typeof G == "function") {
                  O = G.call(mt, O, g);
                  break t;
                }
                O = G;
                break t;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = W.payload, g = typeof G == "function" ? G.call(mt, O, g) : G, g == null) break t;
                O = _({}, O, g);
                break t;
              case 2:
                Dl = !0;
            }
          }
          g = f.callback, g !== null && (t.flags |= 64, T && (t.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [g] : T.push(g));
        } else
          T = {
            lane: g,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, x === null ? (b = x = T, r = O) : x = x.next = T, i |= g;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          T = f, f = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      x === null && (r = O), n.baseState = r, n.firstBaseUpdate = b, n.lastBaseUpdate = x, u === null && (n.shared.lanes = 0), Ll |= i, t.lanes = i, t.memoizedState = O;
    }
  }
  function yr(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function Sr(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        yr(l[t], e);
  }
  var Hl = Ze(null), Iu = Ze(0);
  function br(t, e) {
    t = Sl, Ut(Iu, t), Ut(Hl, e), Sl = t | e.baseLanes;
  }
  function $c() {
    Ut(Iu, Sl), Ut(Hl, Hl.current);
  }
  function Ic() {
    Sl = Iu.current, $t(Hl), $t(Iu);
  }
  var te = Ze(null), ue = null;
  function wl(t) {
    var e = t.alternate;
    Ut(ee, ee.current & 1), Ut(te, t), ue === null && (e === null || Hl.current !== null || e.memoizedState !== null) && (ue = t);
  }
  function Pc(t) {
    Ut(ee, ee.current), Ut(te, t), ue === null && (ue = t);
  }
  function pr(t) {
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
  function tf(t) {
    $t(ee), $t(te), ue === t && (ue = null);
  }
  function Pu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || xs(l) || js(l)))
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
  function ef(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Te(t[l], e[l])) return !1;
    return !0;
  }
  function lf(t, e, l, a, n, u) {
    return hl = u, dt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, $.H = t === null || t.memoizedState === null ? ad : nd, ha = !1, u = l(a, n), ha = !1, Za && (u = Tr(
      e,
      l,
      a,
      n
    )), Er(t), u;
  }
  function Er(t) {
    $.H = fi;
    var e = Dt !== null && Dt.next !== null;
    if (hl = 0, Qt = Dt = dt = null, ti = !1, Qn = 0, Ka = null, e) throw Error(o(300));
    t === null || Vt || (t = t.dependencies, t !== null && Zu(t) && (Vt = !0));
  }
  function Tr(t, e, l, a) {
    dt = t;
    var n = 0;
    do {
      if (Za && (Ka = null), Qn = 0, Za = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Qt = Dt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = Ev, u = e(l, a);
    } while (Za);
    return u;
  }
  function hv() {
    var t = $.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vn(e) : e, t = t.useState()[0], (Dt !== null ? Dt.memoizedState : null) !== t && (dt.flags |= 1024), e;
  }
  function af() {
    var t = ei !== 0;
    return ei = 0, t;
  }
  function nf(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function uf(t) {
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
    return Qn += 1, Ka === null && (Ka = []), t = dr(Ka, t, e), e = dt, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, $.H = e === null || e.memoizedState === null ? ad : nd), t;
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vn(t);
      if (t.$$typeof === C) return;
      if (t.$$typeof === it) return Pt(t);
    }
    throw Error(o(438, String(t)));
  }
  function cf(t) {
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
    return ff(e, Dt, t);
  }
  function ff(t, e, l) {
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
  function sf(t) {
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
  function xr(t, e, l) {
    var a = dt, n = Lt(), u = vt;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !Te(
      (Dt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Vt = !0), n = n.queue, df(zr.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, Ja(
      t ? 9 : 8,
      { destroy: void 0 },
      Nr.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Rt === null) throw Error(o(349));
      u || (hl & 127) !== 0 || jr(a, e, l);
    }
    return l;
  }
  function jr(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = dt.updateQueue, e === null ? (e = li(), dt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Nr(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Ar(e) && Or(t);
  }
  function zr(t, e, l) {
    return l(function() {
      Ar(e) && Or(t);
    });
  }
  function Ar(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Te(t, l);
    } catch {
      return !0;
    }
  }
  function Or(t) {
    var e = aa(t, 2);
    e !== null && ve(e, t, 2);
  }
  function of(t) {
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
  function _r(t, e, l, a) {
    return t.baseState = l, ff(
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
      $.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Mr(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Mr(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = $.T, i = {};
      i.types = u !== null ? u.types : null, $.T = i;
      try {
        var f = l(n, a), r = $.S;
        r !== null && r(i, f), Cr(t, e, f);
      } catch (b) {
        rf(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), $.T = u;
      }
    } else
      try {
        u = l(n, a), Cr(t, e, u);
      } catch (b) {
        rf(t, e, b);
      }
  }
  function Cr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Dr(t, e, a);
      },
      function(a) {
        return rf(t, e, a);
      }
    ) : Dr(t, e, l);
  }
  function Dr(t, e, l) {
    e.status = "fulfilled", e.value = l, Rr(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Mr(t, l)));
  }
  function rf(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Rr(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Rr(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Ur(t, e) {
    return e;
  }
  function Hr(t, e) {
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
      lastRenderedReducer: Ur,
      lastRenderedState: e
    }, l.queue = a, l = td.bind(
      null,
      dt,
      a
    ), a.dispatch = l, a = of(!1), u = yf.bind(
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
  function wr(t) {
    var e = Lt();
    return Br(e, Dt, t);
  }
  function Br(t, e, l) {
    if (e = ff(
      t,
      e,
      Ur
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
  function Yr(t) {
    var e = Lt(), l = Dt;
    if (l !== null)
      return Br(e, l, t);
    Lt(), e = e.memoizedState, l = Lt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ja(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = dt.updateQueue, e === null && (e = li(), dt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function qr() {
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
    Dt !== null && a !== null && ef(a, Dt.memoizedState.deps) ? n.memoizedState = Ja(e, u, l, a) : (dt.flags |= t, n.memoizedState = Ja(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Gr(t, e) {
    ui(8390656, 8, t, e);
  }
  function df(t, e) {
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
  function Lr(t) {
    var e = Lt().memoizedState;
    return yv({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Xr(t, e) {
    return ii(4, 2, t, e);
  }
  function Qr(t, e) {
    return ii(4, 4, t, e);
  }
  function Vr(t, e) {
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
  function Zr(t, e, l) {
    l = l != null ? l.concat([t]) : null, ii(4, 4, Vr.bind(null, e, t), l);
  }
  function mf() {
  }
  function Kr(t, e) {
    var l = Lt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ef(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Jr(t, e) {
    var l = Lt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ef(e, a[1]))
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
  function hf(t, e, l) {
    return l === void 0 || (hl & 1073741824) !== 0 && (bt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = am(), dt.lanes |= t, Ll |= t, l);
  }
  function Fr(t, e, l, a) {
    return Te(l, e) ? l : Hl.current !== null ? (t = hf(t, l, a), Te(t, e) || (Vt = !0), t) : (hl & 106) === 0 || (hl & 1073741824) !== 0 && (bt & 261930) === 0 ? (Vt = !0, t.memoizedState = l) : (t = am(), dt.lanes |= t, Ll |= t, e);
  }
  function kr(t, e, l, a, n) {
    var u = ct.p;
    ct.p = u !== 0 && 8 > u ? u : 8;
    var i = $.T, f = {};
    f.types = i !== null ? i.types : null, $.T = f, yf(t, !1, e, l);
    try {
      var r = n(), b = $.S;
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
      ct.p = u, i !== null && f.types !== null && (i.types = f.types), $.T = i;
    }
  }
  function Sv() {
  }
  function vf(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Wr(t).queue;
    kr(
      t,
      n,
      e,
      nl,
      l === null ? Sv : function() {
        return $r(t), l(a);
      }
    );
  }
  function Wr(t) {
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
  function $r(t) {
    var e = Wr(t);
    e.next === null && (e = t.alternate.memoizedState), Zn(
      t,
      e.next.queue,
      {},
      Ae()
    );
  }
  function gf() {
    return Pt(mn);
  }
  function Ir() {
    return Lt().memoizedState;
  }
  function Pr() {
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
          a !== null && (ve(a, e, l), qn(a, e, l)), e = { cache: Qc() }, t.payload = e;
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
    }, ci(t) ? ed(e, l) : (l = Uc(t, e, l, a), l !== null && (ve(l, t, a), ld(l, e, a)));
  }
  function td(t, e, l) {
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
    if (ci(t)) ed(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, f = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = f, Te(f, i))
            return Yu(t, e, n, 0), Rt === null && Bu(), !1;
        } catch {
        }
      if (l = Uc(t, e, n, a), l !== null)
        return ve(l, t, a), ld(l, e, a), !0;
    }
    return !1;
  }
  function yf(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: cs(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t)) {
      if (e) throw Error(o(479));
    } else
      e = Uc(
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
  function ed(t, e) {
    Za = ti = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ld(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, lo(t, l);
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
  }, ad = {
    readContext: Pt,
    use: ai,
    useCallback: function(t, e) {
      return ce().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Pt,
    useEffect: Gr,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ui(
        4194308,
        4,
        Vr.bind(null, e, t),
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
      t = of(t);
      var e = t.queue, l = td.bind(null, dt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: mf,
    useDeferredValue: function(t, e) {
      var l = ce();
      return hf(l, t, e);
    },
    useTransition: function() {
      var t = of(!1);
      return t = kr.bind(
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
        (bt & 127) !== 0 || jr(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Gr(zr.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Ja(
        9,
        { destroy: void 0 },
        Nr.bind(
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
    useHostTransitionStatus: gf,
    useFormState: Hr,
    useActionState: Hr,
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
      return e.queue = l, e = yf.bind(
        null,
        dt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: cf,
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
  }, nd = {
    readContext: Pt,
    use: ai,
    useCallback: Kr,
    useContext: Pt,
    useEffect: df,
    useImperativeHandle: Zr,
    useInsertionEffect: Xr,
    useLayoutEffect: Qr,
    useMemo: Jr,
    useReducer: ni,
    useRef: qr,
    useState: function() {
      return ni(vl);
    },
    useDebugValue: mf,
    useDeferredValue: function(t, e) {
      var l = Lt();
      return Fr(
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
    useSyncExternalStore: xr,
    useId: Ir,
    useHostTransitionStatus: gf,
    useFormState: wr,
    useActionState: wr,
    useOptimistic: function(t, e) {
      var l = Lt();
      return _r(l, Dt, t, e);
    },
    useMemoCache: cf,
    useCacheRefresh: Pr,
    useEffectEvent: Lr
  }, Ev = {
    readContext: Pt,
    use: ai,
    useCallback: Kr,
    useContext: Pt,
    useEffect: df,
    useImperativeHandle: Zr,
    useInsertionEffect: Xr,
    useLayoutEffect: Qr,
    useMemo: Jr,
    useReducer: sf,
    useRef: qr,
    useState: function() {
      return sf(vl);
    },
    useDebugValue: mf,
    useDeferredValue: function(t, e) {
      var l = Lt();
      return Dt === null ? hf(l, t, e) : Fr(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = sf(vl)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: xr,
    useId: Ir,
    useHostTransitionStatus: gf,
    useFormState: Yr,
    useActionState: Yr,
    useOptimistic: function(t, e) {
      var l = Lt();
      return Dt !== null ? _r(l, Dt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: cf,
    useCacheRefresh: Pr,
    useEffectEvent: Lr
  };
  function Sf(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : _({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var bf = {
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
  function ud(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Cn(l, a) || !Cn(n, u) : !0;
  }
  function id(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && bf.enqueueReplaceState(e, e.state, null);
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
  function cd(t) {
    wu(t);
  }
  function fd(t) {
    console.error(t);
  }
  function sd(t) {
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
  function od(t, e, l) {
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
  function pf(t, e, l) {
    return l = Rl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      si(t, e);
    }, l;
  }
  function rd(t) {
    return t = Rl(t), t.tag = 3, t;
  }
  function dd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        od(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      od(e, l, a), typeof n != "function" && (Xl === null ? Xl = /* @__PURE__ */ new Set([this]) : Xl.add(this));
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
            return ue === null ? Mi() : l.alternate === null && Gt === 0 && (Gt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ns(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), ns(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return ns(t, a, n), Mi(), !1;
    }
    if (vt)
      return e = te.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(o(422), { cause: a }), Un(De(t, l)))) : (a !== qc && (e = Error(o(423), {
        cause: a
      }), Un(
        De(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = De(a, l), n = pf(
        t.stateNode,
        a,
        n
      ), kc(t, n), Gt !== 4 && (Gt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = De(u, l), Pn === null ? Pn = [u] : Pn.push(u), Gt !== 4 && (Gt = 2), e === null) return !0;
    a = De(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = pf(l.stateNode, a, t), kc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Xl === null || !Xl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = rd(n), dd(
              n,
              t,
              l,
              a
            ), kc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ef = Error(o(461)), Vt = !1;
  function Kt(t, e, l, a) {
    e.child = t === null ? gr(e, null, l, a) : ma(
      e,
      t.child,
      l,
      a
    );
  }
  function md(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return fa(e), a = lf(
      t,
      e,
      l,
      i,
      u,
      n
    ), f = af(), t !== null && !Vt ? (nf(t, e, n), gl(t, e, n)) : (vt && f && Xu(e), e.flags |= 1, Kt(t, e, a, n), e.child);
  }
  function hd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Hc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, vd(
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
    if (u = t.child, !_f(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Cn, l(i, a) && t.ref === e.ref)
        return gl(t, e, n);
    }
    return e.flags |= 1, t = ol(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function vd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Cn(u, a) && t.ref === e.ref)
        if (Vt = !1, e.pendingProps = a = u, _f(t, n))
          (t.flags & 131072) !== 0 && (Vt = !0);
        else
          return e.lanes = t.lanes, gl(t, e, n);
    }
    return Tf(
      t,
      e,
      l,
      a,
      n
    );
  }
  function gd(t, e, l, a) {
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
        return yd(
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
        ), u !== null ? br(e, u) : $c(), pr(e);
      else
        return a = e.lanes = 536870912, yd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ju(e, u.cachePool), br(e, u), Bl(), e.memoizedState = null) : (t !== null && Ju(e, null), $c(), Bl());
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
  function yd(t, e, l, a, n) {
    var u = Zc();
    return u = u === null ? null : { parent: Xt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ju(e, null), $c(), pr(e), t !== null && ca(t, e, a, !0), e.childLanes = n, null;
  }
  function oi(t, e) {
    return e = ri(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Sd(t, e, l) {
    return ma(e, t.child, null, l), t = oi(e, e.pendingProps), t.flags |= 2, xe(e), e.memoizedState = null, t;
  }
  function xv(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (vt) {
        if (a.mode === "hidden")
          return t = oi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Kn(null, t);
        if (Pc(e), (t = Ht) ? (t = Vm(
          t,
          He
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: ke } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = er(t), l.return = e, e.child = l, Ft = e, Ht = null)) : t = null, t === null) throw _l(e);
        return e.lanes = 536870912, null;
      }
      return oi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Pc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Sd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Vt || ca(t, e, l, !1), n = (l & t.childLanes) !== 0, Vt || n) {
        if (Hl.current === null) {
          if (a = Rt, a !== null && (i = ao(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, aa(t, i), ve(a, t, i), Ef;
          Mi();
        }
        e = Sd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Ht = Be(i.nextSibling), Ft = e, vt = !0, Ol = null, He = !1, t !== null && nr(e, t), e = oi(e, a), e.flags |= 134221824;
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
  function Tf(t, e, l, a, n) {
    return fa(e), l = lf(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = af(), t !== null && !Vt ? (nf(t, e, n), gl(t, e, n)) : (vt && a && Xu(e), e.flags |= 1, Kt(t, e, l, n), e.child);
  }
  function bd(t, e, l, a, n, u) {
    return fa(e), e.updateQueue = null, l = Tr(
      e,
      a,
      l,
      n
    ), Er(t), a = af(), t !== null && !Vt ? (nf(t, e, u), gl(t, e, u)) : (vt && a && Xu(e), e.flags |= 1, Kt(t, e, l, u), e.child);
  }
  function pd(t, e, l, a, n) {
    if (fa(e), e.stateNode === null) {
      var u = Ya, i = l.contextType;
      typeof i == "object" && i !== null && (u = Pt(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = bf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Jc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? Pt(i) : Ya, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Sf(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && bf.enqueueReplaceState(u, u.state, null), Ln(e, a, u, n), Gn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, r = va(l, f);
      u.props = r;
      var b = u.context, x = l.contextType;
      i = Ya, typeof x == "object" && x !== null && (i = Pt(x));
      var O = l.getDerivedStateFromProps;
      x = typeof O == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, x || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || b !== i) && id(
        e,
        u,
        a,
        i
      ), Dl = !1;
      var g = e.memoizedState;
      u.state = g, Ln(e, a, u, n), Gn(), b = e.memoizedState, f || g !== b || Dl ? (typeof O == "function" && (Sf(
        e,
        l,
        O,
        a
      ), b = e.memoizedState), (r = Dl || ud(
        e,
        l,
        r,
        a,
        g,
        b,
        i
      )) ? (x || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Fc(t, e), i = e.memoizedProps, x = va(l, i), u.props = x, O = e.pendingProps, g = u.context, b = l.contextType, r = Ya, typeof b == "object" && b !== null && (r = Pt(b)), f = l.getDerivedStateFromProps, (b = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== O || g !== r) && id(
        e,
        u,
        a,
        r
      ), Dl = !1, g = e.memoizedState, u.state = g, Ln(e, a, u, n), Gn();
      var T = e.memoizedState;
      i !== O || g !== T || Dl || t !== null && t.dependencies !== null && Zu(t.dependencies) ? (typeof f == "function" && (Sf(
        e,
        l,
        f,
        a
      ), T = e.memoizedState), (x = Dl || ud(
        e,
        l,
        x,
        a,
        g,
        T,
        r
      ) || t !== null && t.dependencies !== null && Zu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        r
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = T), u.props = a, u.state = T, u.context = r, a = x) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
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
  function Ed(t, e, l, a) {
    return ua(), e.flags |= 256, Kt(t, e, l, a), e.child;
  }
  var xf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function jf(t) {
    return { baseLanes: t, cachePool: or() };
  }
  function Nf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= ze), t;
  }
  function Td(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ee.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (vt) {
        if (n ? wl(e) : Bl(), (t = Ht) ? (t = Vm(
          t,
          He
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: ke } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = er(t), l.return = e, e.child = l, Ft = e, Ht = null)) : t = null, t === null) throw _l(e);
        return js(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Bl(), n = e.mode, u = ri(
        { mode: "hidden", children: u },
        n
      ), a = na(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = jf(l), a.childLanes = Nf(
        t,
        i,
        l
      ), e.memoizedState = xf, Kn(null, a)) : (wl(e), zf(e, u));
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
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = jf(l) : (u = n.cachePool, u !== null ? (f = Xt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = or(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Nf(
      t,
      i,
      l
    ), e.memoizedState = xf, Kn(t.child, a)) : (wl(e), l = t.child, t = l.sibling, l = ol(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function zf(t, e) {
    return e = ri(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ri(t, e) {
    return t = re(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return ma(e, t.child, null, l), t = zf(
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
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ma(e, t.child, null, f), n = e.child, n.memoizedState = jf(f), n.childLanes = Nf(
        t,
        a,
        f
      ), e.memoizedState = xf, Kn(null, n));
    if (wl(e), js(u)) {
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
      if (a = Rt, a !== null && (n = ao(
        a,
        f
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, aa(t, n), ve(a, t, n), Ef;
      return xs(u) || Mi(), di(
        t,
        e,
        f
      );
    }
    return xs(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Ht = Be(u.nextSibling), Ft = e, vt = !0, Ol = null, He = !1, t !== null && nr(e, t), e = zf(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function xd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vu(t.return, e, l);
  }
  function jd(t) {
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
  function Af(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Of(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = ee.current;
    if (e.flags & 128)
      return Xn(e, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Xn(e, i), n === "backwards" && t !== null ? (Af(t), Kt(t, e, a, l), Af(t)) : Kt(t, e, a, l), a = vt ? Rn : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && xd(t, l, e);
        else if (t.tag === 19)
          xd(t, l, e);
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
        l = jd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Af(e)), mi(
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
        l = jd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), mi(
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
  function Nd(t, e, l) {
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
  function _f(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Zu(t)));
  }
  function Nv(t, e, l) {
    switch (e.tag) {
      case 3:
        Su(e, e.stateNode.containerInfo), Ml(e, Xt, t.memoizedState.cache), ua();
        break;
      case 27:
      case 5:
        ec(e);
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
          return e.flags |= 128, Pc(e), null;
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
          return a || (l & n) !== 0 ? Td(t, e, l) : (wl(e), t = gl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        wl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Of(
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
            return Of(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Xn(e, ee.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, gd(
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
  function zd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Vt = !0;
      else {
        if (!_f(t, l) && (e.flags & 128) === 0)
          return Vt = !1, Nv(
            t,
            e,
            l
          );
        Vt = (t.flags & 131072) !== 0;
      }
    else
      Vt = !1, vt && (e.flags & 1048576) !== 0 && ar(e, Rn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ra(e.elementType), e.type = t, typeof t == "function")
            Hc(t) ? (a = va(t, a), e.tag = 1, e = pd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Tf(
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
                e.tag = 11, e = md(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === at) {
                e.tag = 14, e = hd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === it) {
                e.tag = 10, e.type = t, e = Nd(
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
        return Tf(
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
        ), pd(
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
          n = u.element, Fc(t, e), Ln(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Ml(e, Xt, a), a !== u.cache && Xc(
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
              e = Ed(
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
              ), Un(n), e = Ed(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ht = Be(t.firstChild), Ft = e, vt = !0, Ol = null, He = !0, l = gr(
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
        return Fa(t, e), t === null ? (l = $m(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : vt || (e.stateNode = Mm(
          e.type,
          e.pendingProps,
          Tl.current,
          e
        )) : e.memoizedState = $m(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ec(e), t === null && vt && (a = e.stateNode = Jm(
          e.type,
          e.pendingProps,
          Tl.current
        ), Ft = e, He = !0, n = Ht, Zl(e.type) ? (Ns = n, Ht = Be(a.firstChild)) : Ht = n), Kt(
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
        ), a !== null ? (e.stateNode = a, Ft = e, Ht = Be(a.firstChild), He = !1, n = !0) : n = !1), n || _l(e)), ec(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, gs(n, u) ? a = null : i !== null && gs(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = lf(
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
        return Td(t, e, l);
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
        return md(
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
        return Nd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, fa(e), n = Pt(n), a = a(n), e.flags |= 1, Kt(t, e, a, l), e.child;
      case 14:
        return hd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Of(t, e, l);
      case 31:
        return xv(t, e, l);
      case 22:
        return gd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return fa(e), a = Pt(Xt), t === null ? (n = Zc(), n === null && (n = Rt, u = Qc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Jc(e), Ml(e, Xt, n)) : ((t.lanes & l) !== 0 && (Fc(t, e), Ln(e, null, null, l), Gn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ml(e, Xt, a)) : (a = u.cache, Ml(e, Xt, a), a !== n.cache && Xc(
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
  function Mf(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? eh(e, a) : eh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (cm()) t.flags |= 8192;
        else
          throw da = ku, Kc;
    } else t.flags &= -16777217;
  }
  function Ad(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !lh(e))
      if (cm()) t.flags |= 8192;
      else
        throw da = ku, Kc;
  }
  function hi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? to() : 536870912, t.lanes |= e, Pa |= e);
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
    switch (Yc(e), e.tag) {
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ml(Xt), Na(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (La(e) ? yl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), wt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (yl(e), u !== null ? (wt(e), Ad(e, u)) : (wt(e), Mf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (yl(e), wt(e), Ad(e, u)) : (wt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && yl(e), wt(e), Mf(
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
          t = Ke.current, La(e) ? ur(e) : (t = Jm(n, a, l), e.stateNode = t, yl(e));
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
            ur(e);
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
        return wt(e), e.subtreeFlags &= -33554433, Mf(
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
            t[It] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || zm(t.nodeValue, l)), t || _l(e, !0);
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
            l = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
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
            n = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (xe(e), e) : (xe(e), null);
        }
        return xe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), hi(e, e.updateQueue), wt(e), null);
      case 4:
        return Na(), t === null && rs(e.stateNode.containerInfo), e.flags |= 67108864, wt(e), null;
      case 10:
        return ml(e.type), wt(e), null;
      case 19:
        if (tf(e), a = e.memoizedState, a === null) return wt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Jn(a, !1);
          else {
            if (Gt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Pu(t), u !== null) {
                  for (e.flags |= 128, Jn(a, !1), t = u.updateQueue, e.updateQueue = t, hi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    tr(l, t), l = l.sibling;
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
        return xe(e), Ic(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (wt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : wt(e), l = e.updateQueue, l !== null && hi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && $t(oa), null;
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
    switch (Yc(e), e.tag) {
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
        return tf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Na(), null;
      case 10:
        return ml(e.type), null;
      case 22:
      case 23:
        return xe(e), Ic(), t !== null && $t(oa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ml(Xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Od(t, e) {
    switch (Yc(e), e.tag) {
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
        tf(e);
        break;
      case 10:
        ml(e.type);
        break;
      case 22:
      case 23:
        xe(e), Ic(), t !== null && $t(oa);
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
  function _d(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Sr(e, l);
      } catch (a) {
        Mt(t, t.return, a);
      }
    }
  }
  function Md(t, e, l) {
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
            (n.ref === null || n.ref.name !== u) && (n.ref = Bm(u)), a = n.ref;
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
        Qm(
          t.stateNode,
          e[l]
        );
  }
  function Cd(t) {
    for (var e = t.return; e !== null && (Df(e) && Qm(t.stateNode, e.stateNode), !Cf(e)); )
      e = e.return;
  }
  function kn(t) {
    for (var e = t.return; e !== null && (Df(e) && Sg(t.stateNode, e.stateNode), !Cf(e)); )
      e = e.return;
  }
  function Cf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Df(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Rf(t) {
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
  function Uf(t, e, l) {
    try {
      var a = t.stateNode;
      Pv(a, t.type, l, e), a[oe] = e;
    } catch (n) {
      Mt(t, t.return, n);
    }
  }
  function Dd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Zl(t.type) || t.tag === 4;
  }
  function Hf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Dd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Zl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function wf(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Je)), vi(t, a), Nt = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Zl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (wf(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        wf(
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
  function Rd(t) {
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
  function Ud(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yi = !0);
  }
  var $e = null;
  function Hd() {
    var t = $e;
    return $e = null, t;
  }
  var de = 0;
  function ka(t, e, l, a, n) {
    return de = 0, wd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function wd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var f = bs(i);
          a.push(f), f.view && (u = !0);
        } else
          u || bs(i).view && (u = !0);
        yi = !0, Hm(
          i,
          de === 0 ? e : e + "_" + de,
          l
        ), de++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || wd(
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
      t.tag === 5 ? wm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Ie(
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
  function Bf(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = fl(a, l), u = sl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? ka(t, n, u, null, !1) ? (Si(t), l.paired || e || an(t, a.onEnter)) : Ie(t.child, !1) : Si(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Bf(t, e), t = t.sibling;
    else Si(t);
  }
  function Yf(t) {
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
            Yf(t);
          }
          t = t.sibling;
        }
    }
  }
  function qf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = fl(e, t.stateNode), a = je !== null ? je.get(l) : void 0, n = sl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (ka(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, je.delete(l), an(t, e.onShare)) : an(t, e.onExit) : Ie(t.child, !1)), je !== null && Yf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        qf(t), t = t.sibling;
    else
      je !== null && Yf(t);
  }
  function Bd(t) {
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
        (t.subtreeFlags & 33554432) !== 0 && Bd(t);
      t = t.sibling;
    }
  }
  function Gf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Ie(t.child, !1));
          }
          Gf(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ie(t.child, !1), Gf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else Gf(t);
  }
  function Yd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Ie(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Yd(t), t = t.sibling;
  }
  function Lf(t, e, l, a, n, u, i) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (u !== null && de < u.length) {
          var b = u[de], x = bs(r);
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
        (t.flags & 4) !== 0 && Hm(
          r,
          de === 0 ? l : l + "_" + de,
          n
        ), f && (t.flags & 4) !== 0 || ($e === null && ($e = []), $e.push(
          r,
          de === 0 ? a : a + "_" + de,
          e.memoizedProps
        )), de++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Lf(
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
  function qd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = fl(l, a), u = sl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        de = 0, n = Lf(
          a,
          f,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && qd(t);
      t = t.sibling;
    }
  }
  var kt = !1, Ot = !1, Pe = !1, Xf = !1, Gd = typeof WeakSet == "function" ? WeakSet : Set, Wt = null, tl = !1, Wn = !1, pi = !1, Qf = !1;
  function Ov(t, e, l) {
    if (t = t.containerInfo, hs = hn, t = Vo(t), Oc(t)) {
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
            var f = 0, r = -1, b = -1, x = 0, O = 0, g = t, T = null;
            e: for (; ; ) {
              for (var G; g !== a || u !== 0 && g.nodeType !== 3 || (r = f + u), g !== i || n !== 0 && g.nodeType !== 3 || (b = f + n), g.nodeType === 3 && (f += g.nodeValue.length), (G = g.firstChild) !== null; )
                T = g, g = G;
              for (; ; ) {
                if (g === t) break e;
                if (T === a && ++x === u && (r = f), T === i && ++O === n && (b = f), (G = g.nextSibling) !== null) break;
                g = T, T = g.parentNode;
              }
              g = G;
            }
            a = r === -1 || b === -1 ? null : { start: r, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (vs = { focusedElem: t, selectionRange: a }, hn = !1, l = (l & 335544064) === l, Wt = e, e = l ? 9270 : 1024; Wt !== null; ) {
      if (t = Wt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && qf(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Ud(t), Ei(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && qf(a), Ei(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Ud(t), Ei(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Wt = a) : (l && Bd(t), Ei(l));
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
              Ts(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ts(a);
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
  function Ld(t, e, l) {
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
        a & 64 && _d(l), a & 512 && We(l, l.return);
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
            Sr(t, e);
          } catch (i) {
            Mt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Rd(l);
      case 26:
      case 5:
        el(t, l), e === null && a & 4 && Rf(l), a & 512 && We(l, l.return);
        break;
      case 12:
        el(t, l);
        break;
      case 31:
        el(t, l), a & 4 && Zd(t, l);
        break;
      case 13:
        el(t, l), a & 4 && Kd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Gv.bind(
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
  function Vf(t, e) {
    for (t = t.child; t !== null; )
      Xd(t, e), t = t.sibling;
  }
  function Xd(t, e) {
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
        Zf(t, e);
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
          e ? Um(f, !0) : Um(t.stateNode, !1);
        } catch (r) {
          Mt(t, t.return, r);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Vf(t, e);
        break;
      default:
        Vf(t, e);
    }
  }
  function Zf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Xd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Zf(l, a);
              break t;
            default:
              Zf(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Qd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Qd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && zu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Bt = null, me = !1;
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      Vd(t, e, l), l = l.sibling;
  }
  function Vd(t, e, l) {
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
        ), Fm(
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
        Bt !== null && (me ? (t = Bt, Rm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), vn(t)) : Rm(Bt, l.stateNode));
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
        Ot || (le(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Md(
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
  function Zd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        vn(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
    }
  }
  function Kd(t, e) {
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
        return e === null && (e = t.stateNode = new Gd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Gd()), e;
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
        Vd(i, f, u), Bt = null, me = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Jd(e, t, l), e = e.sibling;
  }
  var Le = null;
  function Jd(t, e, l) {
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
                  t.stateNode = Mm(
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
                        if (u = th(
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
                        if (u = th(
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
                kt || _s(u, t.type, t.stateNode);
            else
              t.stateNode = Pm(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Ot || e.parentNode.removeChild(e)) : n.count--, l === null ? kt || _s(u, t.type, t.stateNode) : Pm(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Uf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fe(e, t, l), se(t), n & 512 && (Ot || a === null || le(a, a.return)), a !== null && n & 4 && Uf(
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
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Uf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Xf = !0);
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
        Xf && (Xf = !1, Fd(t)), Nt = !1;
        break;
      case 4:
        n = Pe, Pe = kt, a = ho(), u = Le, Le = uu(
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
        kt = f || u, Pe = b || u, Ot = r || i, fe(e, t, l), Ot = r, Pe = b, kt = f, se(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || kt || Ot || (e = i || Ot, l = kt, a = Ot, kt = u || kt, Ot = e, ql(t, 2), kt = l, Ot = a), !u && Pe || Vf(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ti(t, l))));
        break;
      case 19:
        fe(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 30:
        n & 512 && (Ot || a === null || le(a, a.return)), n = ho(), u = Wn, i = (l & 335544064) === l, f = t.memoizedProps, Wn = i && sl(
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
          if (Dd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Df(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Cf(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode, r = Hf(t);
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
            var x = Hf(t);
            gi(
              t,
              x,
              b,
              i
            );
            break;
          case 3:
          case 4:
            var O = l.stateNode.containerInfo, g = Hf(t);
            wf(
              t,
              g,
              O,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (T) {
        Mt(t, t.return, T);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Fd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Fd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, hn = !0, e.reset(), hn = !1), t = t.sibling;
      }
  }
  function Wa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        kd(e, t), e = e.sibling;
    else qd(e);
  }
  function kd(t, e) {
    var l = t.alternate;
    if (l === null) Bf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Qf = tl = !1, Hd(), Wa(e, t), !tl && !pi) {
            if (t = $e, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                wm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Qf = !0;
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
          t.memoizedState === null && (l.memoizedState !== null ? Bf(t, !1) : Wa(e, t));
          break;
        case 30:
          a = tl, n = Hd(), tl = !1, Wa(e, t), tl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = fl(u, i), i = fl(l.memoizedProps, i);
          var f = sl(u.default, u.update);
          f === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, de = 0, e = Lf(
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
        Ld(t, e.alternate, e), e = e.sibling;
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
          typeof n.componentWillUnmount == "function" && Md(
            l,
            l.return,
            n
          ), ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Fm(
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
                  yr(b[n], r);
            } catch (x) {
              Mt(a, a.return, x);
            }
          }
          f && i & 64 && _d(u), We(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Rd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Cd(u), Xe(
            n,
            u,
            l
          ), f && a === null && i & 4 && Rf(u), We(u, u.return);
          break;
        case 6:
          Cd(u);
          break;
        case 26:
          r = u.stateNode, u.memoizedState !== null || r === null || kt || _s(
            uu(r.ownerDocument),
            u.type,
            r
          ), Xe(
            n,
            u,
            l
          ), f && a === null && i & 4 && Rf(u), We(u, u.return);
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
          ), f && i & 4 && Zd(n, u);
          break;
        case 13:
          Xe(
            n,
            u,
            l
          ), f && i & 4 && Kd(n, u);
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
  function Kf(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Hn(l));
  }
  function Jf(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Hn(t));
  }
  function we(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Wd(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Yd(e);
  }
  function Wd(t, e, l, a) {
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
        ), n && Qf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Hn(u)));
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
        ))), u & 2048 && Kf(f, e);
        break;
      case 24:
        we(
          t,
          e,
          l,
          a
        ), u & 2048 && Jf(e.alternate, e);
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
          )), n && b & 2048 && Kf(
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
          ), n && b & 2048 && Jf(i.alternate, i);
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
            $n(l, a), n & 2048 && Kf(
              a.alternate,
              a
            );
            break;
          case 24:
            $n(l, a), n & 2048 && Jf(a.alternate, a);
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
        $d(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function $d(t, e, l) {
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
        ) : (t = t.stateNode, (e & 335544128) === e && nh(l, t)));
        break;
      case 5:
        ya(
          t,
          e,
          l
        ), t.flags & ga && (t = t.stateNode, (e & 335544128) === e && nh(l, t));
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
  function Id(t) {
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
          Wt = a, tm(
            a,
            t
          );
        }
      Id(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Pd(t), t = t.sibling;
  }
  function Pd(t) {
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
          Wt = a, tm(
            a,
            t
          );
        }
      Id(t);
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
  function tm(t, e) {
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
          if (Qd(a), a === l) {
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
  }, Cv = typeof WeakMap == "function" ? WeakMap : Map, At = 0, Rt = null, yt = null, bt = 0, _t = 0, Ne = null, Gl = !1, Ia = !1, Ff = !1, Sl = 0, Gt = 0, Ll = 0, Sa = 0, ji = 0, ze = 0, Pa = 0, Pn = null, he = null, kf = !1, Ni = 0, em = 0, zi = 1 / 0, Ai = null, Xl = null, Yt = 0, Qe = null, ba = null, ll = 0, Wf = 0, $f = null, lm = null, tn = null, en = null, ln = null, tu = 0, Oi = null;
  function Ae() {
    return (At & 2) !== 0 && bt !== 0 ? bt & -bt : $.T !== null ? cs() : no();
  }
  function am() {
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
      a === null && (a = l.ref = Bm(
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
  function nm(t, e, l) {
    if ((At & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || pn(t, e), n = a ? Uv(t, e) : Pf(t, e, !0), u = a;
    do {
      if (n === 0) {
        Ia && !a && Ql(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Dv(l)) {
          n = Pf(t, e, !1), u = !1;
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
              if (r && (nn(f, i).flags |= 256), i = Pf(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Ff && !r) {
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
            ll = e, a.timeoutHandle = Ss(
              um.bind(
                null,
                a,
                l,
                he,
                Ai,
                kf,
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
          um(
            a,
            l,
            he,
            Ai,
            kf,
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
  function um(t, e, l, a, n, u, i, f, r, b, x, O, g, T) {
    t.timeoutHandle = -1;
    var G = e.subtreeFlags, W = (u & 335544064) === u;
    if (O = null, (W || G & 8192 || (G & 16785408) === 16785408) && (O = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Je
    }, je = null, $d(
      e,
      u,
      O
    ), W && (G = O, W = t.containerInfo, W = (W.nodeType === 9 ? W : W.ownerDocument).__reactViewTransition, W != null && (G.count++, G.waitingForViewTransition = !0, G = fu.bind(G), W.finished.then(G, G))), G = (u & 62914560) === u ? Ni - Se() : (u & 4194048) === u ? em - Se() : 0, G = wg(
      O,
      G
    ), G !== null)) {
      ll = u, t.cancelPendingCommit = G(
        mm.bind(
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
          T
        )
      ), Ql(t, u, i, !b);
      return;
    }
    mm(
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
    e = Ps(t, e), e &= ~ji, e &= ~Sa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - pe(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && eo(t, l, e);
  }
  function _i() {
    return (At & 6) === 0 ? (eu(0), !1) : !0;
  }
  function If() {
    if (yt !== null) {
      if (_t === 0)
        var t = yt.return;
      else
        t = yt, dl = ia = null, uf(t), Va = null, Yn = 0, t = yt;
      for (; t !== null; )
        Od(t.alternate, t), t = t.return;
      yt = null;
    }
  }
  function nn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, lg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ll = 0, If(), Rt = t, yt = l = ol(t.current, null), bt = e, _t = 0, Ne = null, Gl = !1, Ia = pn(t, e), Ff = !1, Pa = ze = ji = Sa = Ll = Gt = 0, he = Pn = null, kf = !1, Sl = Ps(t, e), Bu(), l;
  }
  function im(t, e) {
    dt = null, $.H = fi, e === Qa || e === Fu ? (e = mr(), _t = 3) : e === Kc ? (e = mr(), _t = 4) : _t = e === Ef ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ne = e, yt === null && (Gt = 1, si(
      t,
      De(e, t.current)
    ));
  }
  function cm() {
    var t = te.current;
    return t === null ? !0 : (bt & 4194048) === bt ? ue === null : (bt & 62914560) === bt || (bt & 536870912) !== 0 ? t === ue : !1;
  }
  function fm() {
    var t = $.H;
    return $.H = fi, t === null ? fi : t;
  }
  function sm() {
    var t = $.A;
    return $.A = Mv, t;
  }
  function Mi() {
    Gt = 4, Gl || (bt & 4194048) !== bt && te.current !== null || (Ia = !0), (Ll & 134217727) === 0 && (Sa & 134217727) === 0 || Rt === null || Ql(
      Rt,
      bt,
      ze,
      !1
    );
  }
  function Pf(t, e, l) {
    var a = At;
    At |= 2;
    var n = fm(), u = sm();
    (Rt !== t || bt !== e) && (Ai = null, nn(t, e)), e = !1;
    var i = Gt;
    t: do
      try {
        if (_t !== 0 && yt !== null) {
          var f = yt, r = Ne;
          switch (_t) {
            case 8:
              If(), i = 6;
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
        im(t, x);
      }
    while (!0);
    return e && t.shellSuspendCounter++, dl = ia = null, At = a, $.H = n, $.A = u, yt === null && (Rt = null, bt = 0, Bu()), i;
  }
  function Rv() {
    for (; yt !== null; ) om(yt);
  }
  function Uv(t, e) {
    var l = At;
    At |= 2;
    var a = fm(), n = sm();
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
              if (rr(u)) {
                _t = 0, Ne = null, rm(e);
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
              rr(u) ? (_t = 0, Ne = null, rm(e)) : (_t = 0, Ne = null, un(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (yt.tag) {
                case 26:
                  i = yt.memoizedState;
                case 5:
                case 27:
                  var f = yt;
                  if (i ? lh(i) : f.stateNode.complete) {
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
              If(), Gt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Hv();
        break;
      } catch (x) {
        im(t, x);
      }
    while (!0);
    return dl = ia = null, $.H = a, $.A = n, At = l, yt !== null ? 0 : (Rt = null, bt = 0, Bu(), Gt);
  }
  function Hv() {
    for (; yt !== null && !Ih(); )
      om(yt);
  }
  function om(t) {
    var e = zd(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : yt = e;
  }
  function rm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = bd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          bt
        );
        break;
      case 11:
        e = bd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          bt
        );
        break;
      case 5:
        uf(e);
        var a = e;
        a === Ft && (vt ? (Qu(a), a.tag === 5 && a.stateNode != null && (Ht = a.stateNode)) : (Qu(a), vt = !0));
      default:
        Od(l, e), e = yt = tr(e, Sl), e = zd(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : yt = e;
  }
  function un(t, e, l, a) {
    dl = ia = null, uf(e), Va = null, Yn = 0;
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
    e.flags & 32768 ? (vt || a === 1 ? t = !0 : Ia || (bt & 536870912) !== 0 ? t = !1 : (Gl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = te.current, a !== null && a.tag === 13 && (a.flags |= 16384))), dm(e, t)) : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        dm(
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
  function dm(t, e) {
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
  function mm(t, e, l, a, n, u, i, f, r, b, x, O) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Yt !== 0);
    if ((At & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Rt && (yt = Rt = null, bt = 0), ba = e, Qe = t, ll = l, $f = n, lm = a, wv(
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
    if (Wf = f, f |= Rc, f0(
      t,
      l,
      f,
      a,
      n,
      u
    ), en = null, (l & 335544064) === l ? (ln = ov(t), a = 10262) : (ln = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Xv(pu, function() {
      return as(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, n = ct.p, ct.p = 2, u = At, At |= 4;
      try {
        Ov(t, e, l);
      } finally {
        At = u, ct.p = n, $.T = a;
      }
    }
    Yt = 1, yi ? tn = fg(
      i,
      t.containerInfo,
      ln,
      ts,
      es,
      Yv,
      ls,
      as,
      Bv
    ) : (ts(), es(), ls());
  }
  function Bv(t) {
    if (Yt !== 0) {
      var e = Qe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Yv() {
    Yt === 3 && (Yt = 0, kd(ba, Qe), Yt = 4);
  }
  function ts() {
    if (Yt === 1) {
      Yt = 0;
      var t = Qe, e = ba, l = ll, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var n = ct.p;
        ct.p = 2;
        var u = At;
        At |= 4;
        try {
          Wn = pi = !1, Jd(e, t, l), l = vs;
          var i = Vo(t.containerInfo), f = l.focusedElem, r = l.selectionRange;
          if (i !== f && f && f.ownerDocument && Qo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (r !== null && Oc(f)) {
              var b = r.start, x = r.end;
              if (x === void 0 && (x = b), "selectionStart" in f)
                f.selectionStart = b, f.selectionEnd = Math.min(
                  x,
                  f.value.length
                );
              else {
                var O = f.ownerDocument || document, g = O && O.defaultView || window;
                if (g.getSelection) {
                  var T = g.getSelection(), G = f.textContent.length, W = Math.min(r.start, G), mt = r.end === void 0 ? W : Math.min(r.end, G);
                  !T.extend && W > mt && (i = mt, mt = W, W = i);
                  var S = Xo(
                    f,
                    W
                  ), m = Xo(
                    f,
                    mt
                  );
                  if (S && m && (T.rangeCount !== 1 || T.anchorNode !== S.node || T.anchorOffset !== S.offset || T.focusNode !== m.node || T.focusOffset !== m.offset)) {
                    var E = O.createRange();
                    E.setStart(S.node, S.offset), T.removeAllRanges(), W > mt ? (T.addRange(E), T.extend(m.node, m.offset)) : (E.setEnd(m.node, m.offset), T.addRange(E));
                  }
                }
              }
            }
            for (O = [], T = f; T = T.parentNode; )
              T.nodeType === 1 && O.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < O.length; f++) {
              var A = O[f];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
            }
          }
          hn = !!hs, vs = hs = null;
        } finally {
          At = u, ct.p = n, $.T = a;
        }
      }
      t.current = e, Yt = 2;
    }
  }
  function es() {
    if (Yt === 2) {
      Yt = 0;
      var t = Qe, e = ba, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = $.T, $.T = null;
        var a = ct.p;
        ct.p = 2;
        var n = At;
        At |= 4;
        try {
          Ld(t, e.alternate, e);
        } finally {
          At = n, ct.p = a, $.T = l;
        }
      }
      Yt = 3;
    }
  }
  function ls() {
    if (Yt === 4 || Yt === 3) {
      Yt = 0;
      var t = tn;
      tn = null, Ph();
      var e = Qe, l = ba, a = ll, n = lm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Yt = 5 : (Yt = 0, ba = Qe = null, hm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Xl = null), oc(a), l = l.stateNode, be && typeof be.onCommitFiberRoot == "function")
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
        l = $.T, u = ct.p, ct.p = 2, $.T = null;
        try {
          for (var i = e.onRecoverableError, f = 0; f < n.length; f++) {
            var r = n[f];
            i(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          $.T = l, ct.p = u;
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
  function hm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Hn(e)));
  }
  function Di() {
    return tn !== null && (tn.skipTransition(), tn = null), ts(), es(), ls(), as();
  }
  function as() {
    if (Yt !== 5) return !1;
    var t = Qe, e = Wf;
    Wf = 0;
    var l = oc(ll), a = $.T, n = ct.p;
    try {
      ct.p = 32 > l ? 32 : l, $.T = null, l = $f, $f = null;
      var u = Qe, i = ll;
      if (Yt = 0, ba = Qe = null, ll = 0, (At & 6) !== 0) throw Error(o(331));
      var f = At;
      if (At |= 4, Pd(u.current), Wd(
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
      ct.p = n, $.T = a, hm(t, e);
    }
  }
  function vm(t, e, l) {
    e = De(l, e), e = pf(t.stateNode, e, 2), t = Ul(t, e, 2), t !== null && (En(t, 2), al(t));
  }
  function Mt(t, e, l) {
    if (t.tag === 3)
      vm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          vm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xl === null || !Xl.has(a))) {
            t = De(l, t), l = rd(2), a = Ul(e, l, 2), a !== null && (dd(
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
  function ns(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Cv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Ff = !0, n.add(l), t = qv.bind(null, t, e, l), e.then(t, t));
  }
  function qv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Rt === t && (bt & l) === l && ((Gt === 4 || Gt === 3 && (bt & 62914560) === bt && 300 > Se() - Ni) && (At & 2) === 0 ? nn(t, 0) : ji |= l, Pa === bt && (Pa = 0)), al(t);
  }
  function gm(t, e) {
    e === 0 && (e = to()), t = aa(t, e), t !== null && (En(t, e), al(t));
  }
  function Gv(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), gm(t, l);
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
    a !== null && a.delete(e), gm(t, l);
  }
  function Xv(t, e) {
    return ic(t, e);
  }
  var cn = null, fn = null, us = !1, Ri = !1, is = !1, Vl = 0;
  function al(t) {
    t !== fn && t.next === null && (fn === null ? cn = fn = t : fn = fn.next = t), Ri = !0, us || (us = !0, Vv());
  }
  function eu(t, e) {
    if (!is && Ri) {
      is = !0;
      do
        for (var l = !1, a = cn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              u = (1 << 31 - pe(42 | t) + 1) - 1, u &= n & ~(i & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, pm(a, u));
          } else
            u = bt, u = ju(
              a,
              a === Rt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || pn(a, u) || (l = !0, pm(a, u));
          a = a.next;
        }
      while (l);
      is = !1;
    }
  }
  function Qv() {
    ym();
  }
  function ym() {
    Ri = us = !1;
    var t = 0;
    Vl !== 0 && eg() && (t = Vl);
    for (var e = Se(), l = null, a = cn; a !== null; ) {
      var n = a.next, u = Sm(a, e);
      u === 0 ? (a.next = null, l === null ? cn = n : l.next = n, n === null && (fn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ri = !0)), a = n;
    }
    Yt !== 0 && Yt !== 5 || eu(t), Vl !== 0 && (Vl = 0);
  }
  function Sm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - pe(u), f = 1 << i, r = n[i];
      r === -1 ? ((f & l) === 0 || (f & a) !== 0) && (n[i] = c0(f, e)) : r <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = Rt, l = bt, l = ju(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && cc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || pn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && cc(a), oc(l)) {
        case 2:
        case 8:
          l = $s;
          break;
        case 32:
          l = pu;
          break;
        case 268435456:
          l = Is;
          break;
        default:
          l = pu;
      }
      return a = bm.bind(null, t), l = ic(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && cc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function bm(t, e) {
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
    ), a === 0 ? null : (nm(t, a, e), Sm(t, Se()), t.callbackNode != null && t.callbackNode === l ? bm.bind(null, t) : null);
  }
  function pm(t, e) {
    if (Di()) return null;
    nm(t, e, !0);
  }
  function Vv() {
    ag(function() {
      (At & 6) !== 0 ? ic(
        Ws,
        Qv
      ) : ym();
    });
  }
  function cs() {
    if (Vl === 0) {
      var t = sa;
      t === 0 && (t = Eu, Eu <<= 1, (Eu & 261888) === 0 && (Eu = 256)), Vl = t;
    }
    return Vl;
  }
  function Em(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : _u(t);
  }
  function Zv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Em(
        (n[oe] || null).action
      ), i = a.submitter;
      i && (e = (e = i[oe] || null) ? Em(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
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
                  vf(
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
                typeof u == "function" && (f.preventDefault(), r = new FormData(n, i), vf(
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
  for (var fs = 0; fs < Dc.length; fs++) {
    var ss = Dc[fs], Kv = ss.toLowerCase(), Jv = ss[0].toUpperCase() + ss.slice(1);
    qe(
      Kv,
      "on" + Jv
    );
  }
  qe(Jo, "onAnimationEnd"), qe(Fo, "onAnimationIteration"), qe(ko, "onAnimationStart"), qe("dblclick", "onDoubleClick"), qe("focusin", "onFocus"), qe("focusout", "onBlur"), qe(lv, "onTransitionRun"), qe(av, "onTransitionStart"), qe(nv, "onTransitionCancel"), qe(Wo, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), ta(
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
  function Tm(t, e) {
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
    var l = e[io];
    l === void 0 && (l = e[io] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (xm(e, t, 2, !1), l.add(a));
  }
  function os(t, e, l) {
    var a = 0;
    e && (a |= 4), xm(
      l,
      t,
      a,
      e
    );
  }
  var Ui = "_reactListening" + Math.random().toString(36).slice(2);
  function rs(t) {
    if (!t[Ui]) {
      t[Ui] = !0, so.forEach(function(l) {
        l !== "selectionchange" && (Fv.has(l) || os(l, !1, t), os(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ui] || (e[Ui] = !0, os("selectionchange", !1, e));
    }
  }
  function xm(t, e, l, a) {
    switch (dh(e)) {
      case 2:
        var n = Gg;
        break;
      case 8:
        n = Lg;
        break;
      default:
        n = Cs;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Sc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function ds(t, e, l, a, n) {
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
    xo(function() {
      var b = u, x = gc(l), O = [];
      t: {
        var g = $o.get(t);
        if (g !== void 0) {
          var T = Ru, G = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              T = D0;
              break;
            case "focusin":
              G = "focus", T = Tc;
              break;
            case "focusout":
              G = "blur", T = Tc;
              break;
            case "beforeblur":
            case "afterblur":
              T = Tc;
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
              T = zo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = p0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = B0;
              break;
            case Jo:
            case Fo:
            case ko:
              T = x0;
              break;
            case Wo:
              T = q0;
              break;
            case "scroll":
            case "scrollend":
              T = S0;
              break;
            case "wheel":
              T = L0;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = N0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Oo;
              break;
            case "submit":
              T = H0;
              break;
            case "toggle":
            case "beforetoggle":
              T = Q0;
          }
          var W = (e & 4) !== 0, mt = !W && (t === "scroll" || t === "scrollend"), S = W ? g !== null ? g + "Capture" : null : g;
          W = [];
          for (var m = b, E; m !== null; ) {
            var A = m;
            if (E = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || E === null || S === null || (A = jn(m, S), A != null && W.push(
              au(m, A, E)
            )), mt) break;
            m = m.return;
          }
          0 < W.length && (g = new T(
            g,
            G,
            null,
            l,
            x
          ), O.push({ event: g, listeners: W }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (T = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", T && l !== vc && (G = l.relatedTarget || l.fromElement) && (Pl(G) || G[za]))
            break t;
          (g || T) && (G = x.window === x ? x : (T = x.ownerDocument) ? T.defaultView || T.parentWindow : window, g ? (T = l.relatedTarget || l.toElement, g = b, T = T ? Pl(T) : null, T !== null && (mt = M(T), W = T.tag, T !== mt || W !== 5 && W !== 27 && W !== 6) && (T = null)) : (g = null, T = b), g !== T && (W = zo, A = "onMouseLeave", S = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (W = Oo, A = "onPointerLeave", S = "onPointerEnter", m = "pointer"), mt = g == null ? G : xn(g), E = T == null ? G : xn(T), G = new W(
            A,
            m + "leave",
            g,
            l,
            x
          ), G.target = mt, G.relatedTarget = E, A = null, Pl(x) === b && (W = new W(
            S,
            m + "enter",
            T,
            l,
            x
          ), W.target = E, W.relatedTarget = mt, A = W), mt = A, W = g && T ? X(
            g,
            T,
            kv
          ) : null, g !== null && jm(
            O,
            G,
            g,
            W,
            !1
          ), T !== null && mt !== null && jm(
            O,
            mt,
            T,
            W,
            !0
          )));
        }
        t: {
          if (g = b ? xn(b) : window, T = g.nodeName && g.nodeName.toLowerCase(), T === "select" || T === "input" && g.type === "file")
            var F = wo;
          else if (Uo(g))
            if (Bo)
              F = P0;
            else {
              F = $0;
              var pt = W0;
            }
          else
            T = g.nodeName, !T || T.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? b && hc(b.elementType) && (F = wo) : F = I0;
          if (F && (F = F(t, b))) {
            Ho(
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
            (Uo(pt) || pt.contentEditable === "true") && (Ha = pt, _c = b, Dn = null);
            break;
          case "focusout":
            Dn = _c = Ha = null;
            break;
          case "mousedown":
            Mc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Mc = !1, Zo(O, l, x);
            break;
          case "selectionchange":
            if (ev) break;
          case "keydown":
          case "keyup":
            Zo(O, l, x);
        }
        var tt;
        if (jc)
          t: {
            switch (t) {
              case "compositionstart":
                var ut = "onCompositionStart";
                break t;
              case "compositionend":
                ut = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ut = "onCompositionUpdate";
                break t;
            }
            ut = void 0;
          }
        else
          Ua ? Do(t, l) && (ut = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (_o && l.locale !== "ko" && (Ua || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && Ua && (tt = jo()) : (Nl = x, bc = "value" in Nl ? Nl.value : Nl.textContent, Ua = !0)), pt = Hi(b, ut), 0 < pt.length && (ut = new Ao(
          ut,
          t,
          null,
          l,
          x
        ), O.push({ event: ut, listeners: pt }), tt ? ut.data = tt : (tt = Ro(l), tt !== null && (ut.data = tt)))), (tt = Z0 ? K0(t, l) : J0(t, l)) && (ut = Hi(b, "onBeforeInput"), 0 < ut.length && (pt = new Ao(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          x
        ), O.push({
          event: pt,
          listeners: ut
        }), pt.data = tt)), Zv(
          O,
          t,
          b,
          l,
          x
        );
      }
      Tm(O, e);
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
  function jm(t, e, l, a, n) {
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
  function Nm(t) {
    return (typeof t == "string" ? t : "" + t).replace(Wv, `
`).replace($v, "");
  }
  function zm(t, e) {
    return e = Nm(e), Nm(t) === e;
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
        Eo(t, a, u);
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
  function ms(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Eo(t, a, u);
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
        if (!oo.hasOwnProperty(l))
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
        yo(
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
        bo(t, a, n, u);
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
        if (hc(e)) {
          for (x in l)
            l.hasOwnProperty(x) && (a = l[x], a !== void 0 && ms(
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
        for (T in l) {
          var O = l[T];
          if (l.hasOwnProperty(T) && O != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = O;
              default:
                a.hasOwnProperty(T) || Ct(t, e, T, null, a, O);
            }
        }
        for (var g in a) {
          var T = a[g];
          if (O = l[g], a.hasOwnProperty(g) && (T != null || O != null))
            switch (g) {
              case "type":
                T !== O && (Nt = !0), u = T;
                break;
              case "name":
                T !== O && (Nt = !0), n = T;
                break;
              case "checked":
                T !== O && (Nt = !0), b = T;
                break;
              case "defaultChecked":
                T !== O && (Nt = !0), x = T;
                break;
              case "value":
                T !== O && (Nt = !0), i = T;
                break;
              case "defaultValue":
                T !== O && (Nt = !0), f = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(o(137, e));
                break;
              default:
                T !== O && Ct(
                  t,
                  e,
                  g,
                  T,
                  a,
                  O
                );
            }
        }
        dc(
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
        T = i = f = g = null;
        for (u in l)
          if (r = l[u], l.hasOwnProperty(u) && r != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = r;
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
        e = f, l = i, a = T, g != null ? Ma(t, !!l, g, !1) : !!a != !!l && (e != null ? Ma(t, !!l, e, !0) : Ma(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = g = null;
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
                n !== u && (Nt = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Ct(t, e, i, n, a, u);
            }
        So(t, g, T);
        return;
      case "option":
        for (var G in l)
          g = l[G], l.hasOwnProperty(G) && g != null && !a.hasOwnProperty(G) && (G === "selected" ? t.selected = !1 : Ct(
            t,
            e,
            G,
            null,
            a,
            g
          ));
        for (r in a)
          g = a[r], T = l[r], a.hasOwnProperty(r) && g !== T && (g != null || T != null) && (r === "selected" ? (g !== T && (Nt = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ct(
            t,
            e,
            r,
            g,
            a,
            T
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
          if (g = a[b], T = l[b], a.hasOwnProperty(b) && g !== T && (g != null || T != null))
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
                  T
                );
            }
        return;
      default:
        if (hc(e)) {
          for (var mt in l)
            g = l[mt], l.hasOwnProperty(mt) && g !== void 0 && !a.hasOwnProperty(mt) && ms(
              t,
              e,
              mt,
              void 0,
              a,
              g
            );
          for (x in a)
            g = a[x], T = l[x], !a.hasOwnProperty(x) || g === T || g === void 0 && T === void 0 || ms(
              t,
              e,
              x,
              g,
              a,
              T
            );
          return;
        }
    }
    for (var S in l)
      g = l[S], l.hasOwnProperty(S) && g != null && !a.hasOwnProperty(S) && Ct(t, e, S, null, a, g);
    for (O in a)
      g = a[O], T = l[O], !a.hasOwnProperty(O) || g === T || g == null && T == null || Ct(t, e, O, g, a, T);
  }
  function Am(t) {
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
        if (u && f && Am(i)) {
          for (i = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], b = r.startTime;
            if (b > f) break;
            var x = r.transferSize, O = r.initiatorType;
            x && Am(O) && (r = r.responseEnd, i += x * (r < f ? 1 : (f - b) / (r - b)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var hs = null, vs = null;
  function nu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Om(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _m(t, e) {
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
  function Mm(t, e, l, a) {
    return l = nu(
      l
    ).createElement(t), l[It] = a, l[oe] = e, ae(l, t, e), Jt(l), l;
  }
  function gs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var ys = null;
  function eg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === ys ? !1 : (ys = t, !0) : (ys = null, !1);
  }
  var Ss = typeof setTimeout == "function" ? setTimeout : void 0, lg = typeof clearTimeout == "function" ? clearTimeout : void 0, Cm = typeof Promise == "function" ? Promise : void 0, Dm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ss, ag = typeof queueMicrotask == "function" ? queueMicrotask : typeof Cm < "u" ? function(t) {
    return Cm.resolve(null).then(t).catch(ng);
  } : Ss;
  function ng(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Zl(t) {
    return t === "head";
  }
  function Rm(t, e) {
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
          zs(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, zs(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, f = u.nodeName;
            u[Tn] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && zs(t.ownerDocument.body);
      l = n;
    } while (l);
    vn(e);
  }
  function Um(t, e) {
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
  function Hm(t, e, l) {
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
  function wm(t, e) {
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
  function bs(t) {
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
          var g = b.defaultView, T = g.navigation && g.navigation.transition, G = b.fonts.status;
          a();
          var W = [];
          if (G === "loaded" && (ig(b), b.fonts.status === "loading" && W.push(b.fonts.ready)), G = W.length, t !== null)
            for (var mt = t.suspenseyImages, S = 0, m = 0; m < mt.length; m++) {
              var E = mt[m];
              if (!E.complete) {
                var A = E.getBoundingClientRect();
                if (0 < A.bottom && 0 < A.right && A.top < g.innerHeight && A.left < g.innerWidth) {
                  if (S += ah(E), S > Yi) {
                    W.length = G;
                    break;
                  }
                  E = new Promise(
                    cg.bind(E)
                  ), W.push(E);
                }
              }
            }
          if (0 < W.length)
            return g = Promise.race([
              Promise.all(W),
              new Promise(function(F) {
                return setTimeout(F, 500);
              })
            ]).then(n, n), (T ? Promise.allSettled([T.finished, g]) : g).then(u, u);
          if (n(), T)
            return T.finished.then(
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
          }), T = 0; T < g.length; T++) {
            var G = g[T], W = G.effect, mt = W.pseudoElement;
            if (mt != null && mt.startsWith("::view-transition")) {
              O.push(G), G = W.getKeyframes();
              for (var S = mt = void 0, m = !0, E = 0; E < G.length; E++) {
                var A = G[E], F = A.width;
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
              m && mt !== void 0 && S !== void 0 && (W.setKeyframes(G), m = getComputedStyle(
                W.target,
                W.pseudoElement
              ), m.width !== mt || m.height !== S) && (m = G[0], m.width = mt, m.height = S, m = G[G.length - 1], m.width = mt, m.height = S, W.setKeyframes(G));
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
  function Bm(t) {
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
      if (qm(u, t, e, l) === -1) {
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
    if (a !== null && (e = qm(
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
  function Ym(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function qm(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Ym(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && Ym(u.optionsOrUseCapture) === a)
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
      Gm,
      t,
      void 0,
      void 0
    );
  };
  function Gm(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), Tg(t, e));
  }
  Oe.prototype.focusLast = function(t) {
    var e = [];
    d(
      this._fragmentFiber.child,
      !0,
      ps,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Gm(e[l], t); l--) ;
  };
  function ps(t, e) {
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
  var Ve = [], Es = !1;
  function hg(t, e, l) {
    Ve.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Es || (Es = !0, xg(function() {
      Es = !1;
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
      ps,
      l,
      void 0,
      void 0
    );
    var a = P(e);
    if (l.length === 0) {
      if (l = a, q(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = k(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = P(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = P(l[0]), n = P(l[l.length - 1]);
    var u = q(this._fragmentFiber) ? e.parentElement : a;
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = X(
      l,
      u,
      J
    ), e === null ? e = !1 : (d(
      e,
      !0,
      rt,
      u,
      l
    ), u = p, p = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = X(
      a,
      u,
      J
    ), e === null ? e = !1 : (d(
      e,
      !0,
      Q,
      u,
      a
    ), u = p, Z = p = null, e = u !== null)), e) : !1;
  }
  function Lm(t, e) {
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
      ps,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = k(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = P(a), Lm(t, l);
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
      n.tag === 6 ? (n = P(n), Lm(n, l)) : P(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function yg(t, e) {
    return t = P(t), Xm(t, e), !1;
  }
  function Xm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Qm(t, e) {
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
    }), Xm(t, e));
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
  function Ts(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ts(l), zu(l);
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
  function Vm(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Be(t.nextSibling), t === null)) return null;
    return t;
  }
  function xs(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function js(t) {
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
  var Ns = null;
  function Zm(t) {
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
  function Km(t) {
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
    Dm(function() {
      Dm(function(e) {
        return t(e);
      });
    });
  }
  function Jm(t, e, l) {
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
  function Fm(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ct(t, e, a, null, Iv, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Je && (t.onclick = null), zu(t);
  }
  function zs(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    zu(t);
  }
  var Ye = /* @__PURE__ */ new Map(), km = /* @__PURE__ */ new Set();
  function uu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var bl = ct.d;
  ct.d = {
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
    e !== null && e.tag === 5 && e.type === "form" ? $r(e) : bl.r(t);
  }
  var on = typeof document > "u" ? null : document;
  function Wm(t, e, l) {
    var a = on;
    if (a && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), km.has(n) || (km.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ae(e, "link", t), Jt(e), a.head.appendChild(e)));
    }
  }
  function zg(t) {
    bl.D(t), Wm("dns-prefetch", t, null);
  }
  function Ag(t, e) {
    bl.C(t, e), Wm("preconnect", t, e);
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
          fo(i);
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
          ), (l = Ye.get(u)) && As(t, l);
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
      u || (u = l.querySelector(cu(n)), u || (t = _({ src: t, async: !0 }, e), (e = Ye.get(n)) && Os(t, e), u = l.createElement("script"), Jt(u), ae(u, "link", t), l.head.appendChild(u)), u = {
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
      u || (u = l.querySelector(cu(n)), u || (t = _({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && Os(t, e), u = l.createElement("script"), Jt(u), ae(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function $m(t, e, l, a) {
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
  function Im(t) {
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
      e = t.createElement("link"), e[Nu] = !0, e.onload = e.onerror = fo.bind(null, e), ae(e, "link", l), Jt(e), t.head.appendChild(e);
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
  function Pm(t, e, l) {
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
          a = Im(l), (n = Ye.get(n)) && As(a, n), u = (t.ownerDocument || t).createElement("link"), Jt(u);
          var i = u;
          return i._p = new Promise(function(f, r) {
            i.onload = f, i.onerror = r;
          }), ae(u, "link", a), e.state.loading |= 4, wi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = dn(l.src), (n = t.querySelector(
            cu(u)
          )) ? (e.instance = n, Jt(n), n) : (a = l, (n = Ye.get(u)) && (a = _({}, l), Os(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Jt(n), ae(n, "link", a), t.head.appendChild(n), e.instance = n);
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
  function As(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Os(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Bi = null;
  function th(t, e, l) {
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
  function _s(t, e, l) {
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
  function eh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function lh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function ah(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function nh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += ah(e), t.suspenseyImages.push(e)), t = Bg.bind(t), e.decode().then(t, t));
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
        u = e.ownerDocument || e, a = Im(a), (n = Ye.get(n)) && As(a, n), u = u.createElement("link"), Jt(u);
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
  function uh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Gi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function fu() {
    this.count--, uh(this);
  }
  function Bg() {
    this.imgCount--, uh(this);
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
    $$typeof: it,
    Provider: null,
    Consumer: null,
    _currentValue: nl,
    _currentValue2: nl,
    _threadCount: 0
  };
  function qg(t, e, l, a, n, u, i, f, r) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fc(0), this.hiddenUpdates = fc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ih(t, e, l, a, n, u, i, f, r, b, x, O) {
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
    ), e = 1, u === !0 && (e |= 24), u = re(3, null, null, e), t.current = u, u.stateNode = t, e = Qc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Jc(u), t;
  }
  function ch(t) {
    return t ? (t = Ya, t) : Ya;
  }
  function fh(t, e, l, a, n, u) {
    n = ch(n), a.context === null ? a.context = n : a.pendingContext = n, a = Rl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ul(t, a, e), l !== null && (ve(l, t, e), qn(l, t, e));
  }
  function sh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ms(t, e) {
    sh(t, e), (t = t.alternate) && sh(t, e);
  }
  function oh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = aa(t, 67108864);
      e !== null && ve(e, t, 67108864), Ms(t, 67108864);
    }
  }
  function rh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = sc(e);
      var l = aa(t, e);
      l !== null && ve(l, t, e), Ms(t, e);
    }
  }
  var hn = !0;
  function Gg(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = ct.p;
    try {
      ct.p = 2, Cs(t, e, l, a);
    } finally {
      ct.p = u, $.T = n;
    }
  }
  function Lg(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = ct.p;
    try {
      ct.p = 8, Cs(t, e, l, a);
    } finally {
      ct.p = u, $.T = n;
    }
  }
  function Cs(t, e, l, a) {
    if (hn) {
      var n = Ds(a);
      if (n === null)
        ds(
          t,
          e,
          a,
          Li,
          l
        ), mh(t, a);
      else if (Qg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (mh(t, a), e & 4 && -1 < Xg.indexOf(t)) {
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
                f = aa(u, 2), f !== null && ve(f, u, 2), _i(), Ms(u, 2);
            }
          if (u = Ds(a), u === null && ds(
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
        ds(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Ds(t) {
    return t = gc(t), Rs(t);
  }
  var Li = null;
  function Rs(t) {
    if (Li = null, t = Pl(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = U(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = V(e), t !== null) return t;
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
  function dh(t) {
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
          case Ws:
            return 2;
          case $s:
            return 8;
          case pu:
          case e0:
            return 32;
          case Is:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Us = !1, Kl = null, Jl = null, Fl = null, su = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Map(), kl = [], Xg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function mh(t, e) {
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
    }, e !== null && (e = Aa(e), e !== null && oh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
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
  function hh(t) {
    var e = Pl(t.target);
    if (e !== null) {
      var l = M(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = U(l), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              rh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = V(l), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              rh(l);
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
      var l = Ds(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        vc = a, l.target.dispatchEvent(a), vc = null;
      } else
        return e = Aa(l), e !== null && oh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function vh(t, e, l) {
    Xi(t) && l.delete(e);
  }
  function Vg() {
    Us = !1, Kl !== null && Xi(Kl) && (Kl = null), Jl !== null && Xi(Jl) && (Jl = null), Fl !== null && Xi(Fl) && (Fl = null), su.forEach(vh), ou.forEach(vh);
  }
  function Qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Us || (Us = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Vg
    )));
  }
  var Vi = null;
  function gh(t) {
    Vi !== t && (Vi = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Vi === t && (Vi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Rs(a || l) === null)
              continue;
            break;
          }
          var u = Aa(l);
          u !== null && (t.splice(e, 3), e -= 3, vf(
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
      hh(l), l.blockedOn === null && kl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[oe] || null;
        if (typeof u == "function")
          i || gh(l);
        else if (i) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[oe] || null)
              f = i.formAction;
            else if (Rs(n) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? l[a + 1] = f : (l.splice(a, 3), a -= 3), gh(l);
        }
      }
  }
  function yh() {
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
  function Hs(t) {
    this._internalRoot = t;
  }
  Zi.prototype.render = Hs.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Ae();
    fh(l, a, t, e, null, null);
  }, Zi.prototype.unmount = Hs.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      fh(t.current, 2, null, t, null, null), _i(), e[za] = null;
    }
  };
  function Zi(t) {
    this._internalRoot = t;
  }
  Zi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = no();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < kl.length && e !== 0 && e < kl[l].priority; l++) ;
      kl.splice(l, 0, t), l === 0 && hh(t);
    }
  };
  var Sh = y.version;
  if (Sh !== "19.3.1")
    throw Error(
      o(
        527,
        Sh,
        "19.3.1"
      )
    );
  ct.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = B(e), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Zg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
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
    var l = !1, a = "", n = cd, u = fd, i = sd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = ih(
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
      yh
    ), t[za] = e.current, rs(t), new Hs(e);
  }, mu.hydrateRoot = function(t, e, l) {
    if (!N(t)) throw Error(o(299));
    var a = !1, n = "", u = cd, i = fd, f = sd, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (f = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), e = ih(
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
      yh
    ), e.context = ch(null), l = e.current, a = Ae(), a = sc(a), n = Rl(a), n.callback = null, Ul(l, n, a), l = a, e.current.lanes = l, En(e, l), al(e), t[za] = e.current, rs(t), new Zi(e);
  }, mu.version = "19.3.1", mu;
}
var Oh;
function ty() {
  if (Oh) return Ys.exports;
  Oh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (y) {
        console.error(y);
      }
  }
  return s(), Ys.exports = Pg(), Ys.exports;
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
          ["dark", "light"].map((U) => /* @__PURE__ */ c.jsx(
            "img",
            {
              className: "shot " + U,
              loading: "lazy",
              width: 1100,
              height: 740,
              src: "assets/" + v.toLowerCase() + "-" + U + ".jpg",
              alt: v + " page with sample data"
            },
            U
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
  let M = !1, U, V, w = 0;
  const B = Array.from({ length: 420 }, () => [Math.random() * 1900, Math.random() * 980, Math.random()]);
  function z(Q, J, X, _, H) {
    o.fillStyle = H, o.fillRect(Math.round(Q), Math.round(J), Math.round(X), Math.round(_));
  }
  function d(Q, J, X, _) {
    const H = o.createRadialGradient(Q, J, 0, Q, J, X);
    H.addColorStop(0, _), H.addColorStop(1, "transparent"), o.fillStyle = H, o.fillRect(Q - X, J - X, X * 2, X * 2);
  }
  function j(Q, J, X, _, H) {
    const ot = Math.floor(Q * 12) % 6, gt = Math.max(0, 1 - Math.abs(H - Math.round(H)) * 6), Et = gt * (2 - gt) * 6, K = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][ot], nt = "#080e21", st = "#8296b9", it = "#253755";
    o.save(), o.translate(J, X), o.scale(_ / 34, _ / 34), z(-6, -1, 12, 1, "#0008"), o.translate(0, -Et - (ot % 3 === 0 ? 1 : 0));
    function R(D, Y, at, ht, ge) {
      const ye = Math.max(Math.abs(at - D), Math.abs(ht - Y));
      for (let _e = 0; _e <= ye; _e++) z(D + (at - D) * _e / ye, Y + (ht - Y) * _e / ye, 3, 3, ge);
    }
    for (const D of [0, 2]) {
      const Y = K[D], at = Math.round(Y / 2) + 1, ht = D ? nt : it;
      R(-2, -8, at, -6, ht), R(at, -6, Y, K[D + 1] - 3, ht), z(Y, K[D + 1] - 1, 4, 1, st);
    }
    R(-2, -9, 1, -13, nt), R(1, -12, -6, -10, it), z(-3, -9, 6, 2, "#c23322"), z(0, -18, 7, 6, nt), z(1, -19, 5, 1, st), z(1, -16, 6, 2, "#f4a55c"), z(4, -16, 2, 1, "white"), z(-1, -13, 6, 2, "#ff492a");
    for (let D = 0; D < 13; D++) {
      const Y = -13 - D * 0.21 + Math.sin(Q * 10 - D * 0.6) * D * 0.11;
      z(-D, Y, 1, 2, D < 7 ? "#ff5531" : "#dc2814");
    }
    R(2, -11, 5, -9, it), z(6, -11, 2, 3, nt), o.restore();
  }
  function q(Q, J) {
    const X = (Q + 8) % 24, _ = 3.04 - X * 0.19;
    if (_ < -1.65) return;
    const H = (K) => 590 + 940 / Math.max(0.77, K), ot = (K) => 710 + (K - 590) * 0.051, gt = (K) => (K - 590) * 0.205;
    function Et(K, nt, st, it, R) {
      o.fillStyle = R, o.beginPath(), o.moveTo(K, ot(K) - gt(K) * st), o.lineTo(nt, ot(nt) - gt(nt) * st), o.lineTo(nt, ot(nt) - gt(nt) * it), o.lineTo(K, ot(K) - gt(K) * it), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, X / 2);
    for (let K = 8; K >= 0; K--) {
      const nt = _ + K * 0.31, st = H(nt), it = H(nt + 0.305);
      if (it >= 1493) continue;
      const R = (D) => it + (st - it) * D;
      Et(it, st, 1, 0, J ? "#acb9be" : "#475568"), Et(it, st, 1, 0.97, "#bec7ce"), Et(it, st, 0.94, 0.88, "#253040"), Et(it, st, 0.25, 0.18, "#ec4931"), Et(it, st, 0.1, 0, "#142331");
      for (let D = 0; D < 9; D++) {
        const Y = R((D + 0.14) / 9), at = R((D + 0.92) / 9);
        D % 3 === 0 && Et(Y, at, 0.86, 0.12, "#273648"), Et(Y, at, 0.78, 0.41, "#0c1625"), Et(Y + 1, at - 1, 0.75, 0.44, J ? "#485c74" : D % 2 ? "#ffda98" : "#ffba77"), Et(Y, at, 0.56, 0.53, "#533c4477"), Et((Y + at) / 2, (Y + at) / 2 + 1, 0.77, 0.42, "#242733"), !J && D % 3 === 1 && Et(Y + 2, at - 2, 0.53, 0.44, "#6c4540");
      }
      if (K === 0) {
        const D = gt(st), Y = D * 0.72, at = ot(st) - D;
        z(st, at, Y, D, "#253340"), z(st + 2, at + 3, Y - 4, D * 0.69, "#080f1c"), z(st + Y * 0.21, at + D * 0.065, Y * 0.58, D * 0.067, "#fa603f"), z(st, at + D * 0.73, Y, D * 0.09, "#fa4425");
        for (const ht of [0.07, 0.57])
          z(st + ht * Y, at + D * 0.2, Y * 0.36, D * 0.37, "#18283b"), z(st + ht * Y, at + D * 0.7, Y * 0.24, D * 0.09, "#fff1cf"), d(st + (ht + 0.12) * Y, at + D * 0.75, Y * 0.38, "#ff9556cc");
      }
    }
    if (y) {
      const K = 4.25 - X * 0.31, nt = H(_ + K * 0.31);
      K > 0 && nt < 1470 && j(Q, nt, ot(nt) - gt(nt), gt(nt), K);
    }
    o.restore();
  }
  function k(Q, J) {
    if (J) {
      for (let H = 0; H < 24; H++) {
        const ot = 26 + H % 5 * 7, gt = Q * 1.6 + H * 3, Et = (H * 173 + Q * ot) % 980, K = (H * 719 + Q * ot * 1.5) % 1760 + Math.sin(gt) * 13 - 44, nt = 2 + Math.abs(Math.cos(gt)) * 6;
        z(K, Et, nt, 4, "#ea7586bb"), z(K + 2, Et - 2, nt * 0.6, 3, "#ffced3");
      }
      return;
    }
    const X = 520 + (Q + 6) % 27 * 34, _ = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let H = 0; H < 12; H++) z(X - 9 - H * 5, _ + 2 + H * 0.8, 5, 1, "#d2e5ff" + (85 - H * 6).toString(16).padStart(2, "0"));
      z(X - 10, _, 21, 3, "#111e32"), z(X - 9, _ - 4, 3, 5, "#111e32"), z(X - 3, _ - 3, 5, 9, "#111e32"), z(X + 9, _, 3, 2, "#ffeed5"), Q % 1.8 < 0.24 && (z(X - 10, _ - 5, 3, 3, "#ff5037"), d(X - 9, _ - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function I(Q) {
    const J = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), y && k(Q, J), q(Q, J);
    for (let X = 0; X < 17; X++) {
      const _ = 739 + Math.sin(X * 0.27 - Q * 3) * X * 0.42;
      z(208 - X * 2, _, 2, 12 - X * 0.6, J ? "#cc2716" : "#b92114"), z(208 - X * 2, _, 2, 2, "#ff4627");
    }
    if (J)
      for (let X = 0; X < 5; X++) {
        const _ = (Q * 38 + 710 + X * 25) % 1800, H = 145 + Math.abs(X - 2) * 12, ot = Math.sin(Q * 6 + X) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(_ - 8, H + ot), o.lineTo(_, H), o.lineTo(_ + 8, H + ot), o.stroke(), o.lineWidth = 1;
      }
    else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(Q * 2.4) + 0.08 * Math.sin(Q * 13), d(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const _ = 745 + X * 76, H = 741 + (_ - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(Q * 3 + X * 1.7), z(_, H, 7, 5, "#ffc496"), z(_ - 2, H + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(Q * 2.3), d(307, 627, 32, "#ff472f"), d(1233, 29, 18, "#ff4828"), o.globalAlpha = 1;
      for (const [X, _, H] of B) {
        const ot = (_ + Q * (320 + 400 * H)) % 980, gt = X - ot * 0.21;
        o.strokeStyle = H > 0.7 ? "#9acfff36" : "#a2c7ef20", o.beginPath(), o.moveTo(gt, ot), o.lineTo(gt - H * 6, ot + H * 29), o.stroke(), ot > 832 && ot < 853 && gt > 180 && gt < 490 && z(gt, ot, 7, 2, "#ffc7a799");
      }
    }
  }
  function P(Q) {
    Q - V >= 30 && (w += Math.min(Q - V, 90) / 1e3 * (y ? 1 : 0.5), V = Q, I(w)), U = requestAnimationFrame(P);
  }
  function p() {
    cancelAnimationFrame(U);
    const Q = v || N.matches || !M || document.hidden;
    I(w), V = performance.now(), Q || (U = requestAnimationFrame(P));
  }
  const Z = new IntersectionObserver(([Q]) => {
    M = Q.isIntersecting, p();
  });
  Z.observe(s);
  const rt = new MutationObserver(p);
  return rt.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", p), N.addEventListener("change", p), p(), () => {
    cancelAnimationFrame(U), Z.disconnect(), rt.disconnect(), document.removeEventListener("visibilitychange", p), N.removeEventListener("change", p);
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
const _h = [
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
    let U;
    const V = window.setInterval(() => {
      document.hidden || M.matches || (N(!0), U = window.setTimeout(() => {
        M.matches || v((w) => (w + 1) % _h.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(V), clearTimeout(U), N(!1);
    };
  }, [s]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: _h[y] });
}
let Ta = "", Wi = "", Js = 0, Yh, qh;
function Gh() {
  Ta && ($i(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= Js && Gh();
}
function iy(s) {
  try {
    const y = s.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: v } = JSON.parse(atob(y));
    if (Number.isSafeInteger(v) && v * 1e3 > Date.now()) return v * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function $i() {
  clearTimeout(Yh), clearTimeout(qh), Js = 0, Ta = "", Wi = "";
}
async function El(s, y, v = !0, o = "") {
  v && Ea();
  const N = Ta, M = { Accept: "application/json, text/plain" };
  if (v) {
    if (!N) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + N;
  }
  o && (M["X-Demo"] = o), y && (M["Content-Type"] = "application/json");
  let U;
  try {
    U = await fetch("/api/" + s, {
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
  if (!U.ok)
    throw v && U.status === 401 && Gh(), Error({
      400: "Check the fields and try again.",
      401: v ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[U.status] || "The server could not complete this request.");
  if (s === "auth/logout") return;
  if (y && s !== "auth/login" && s !== "arena") {
    if (U.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!U.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let V;
  try {
    V = await U.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (v && N !== Ta) throw Error("Session changed.");
  return V;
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
  $i(), Js = N;
  const M = N - Date.now();
  Yh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), qh = setTimeout(Ea, M + 10), Ta = o.token, Wi = o.username;
}
const Xh = (s) => El("auth/register", s, !1), Qh = () => El("auth/logout", {});
function Ii(s) {
  if (!s) throw Error("Unexpected data from CodeKar. Try again.");
}
const Vh = (s) => Number.isSafeInteger(s) && s > 0, Zh = (s) => gu(s?.slug) && typeof s.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(s.difficulty);
async function fy() {
  const s = await El("problems");
  return Ii(Array.isArray(s) && s.every(Zh)), s;
}
async function sy() {
  const s = await El("users/me/submissions");
  return Ii(Array.isArray(s) && s.every((y) => Vh(y?.id) && typeof y.language == "string" && typeof y.verdict == "string")), s;
}
async function oy(s) {
  if (!Vh(s)) throw Error("Invalid submission.");
  const y = await El("submissions/" + s);
  return Ii(y?.id === s && gu(y.problemSlug) && typeof y.code == "string"), y;
}
function gu(s) {
  return typeof s == "string" && /^[a-z0-9-]{1,220}$/i.test(s);
}
async function ry(s) {
  if (!gu(s)) throw Error("Invalid problem link.");
  const y = await El("problems/" + s);
  return Ii(Zh(y) && y.slug === s && typeof y.statement == "string"), y;
}
async function dy(s, y, v) {
  if (!gu(s)) throw Error("Invalid problem.");
  await El("problems/" + s + "/submissions", { language: y, code: v });
}
const my = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: cy,
  checkExpiry: Ea,
  clearSession: $i,
  history: sy,
  listProblems: fy,
  login: Lh,
  logout: Qh,
  problem: ry,
  register: Xh,
  submission: oy,
  submit: dy,
  get username() {
    return Wi;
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
  const [N, M] = L.useState(!1), [U, V] = L.useState(!1), [w, B] = L.useState(v), z = L.useRef(!0);
  L.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function d(j) {
    if (j.preventDefault(), N || hu) return;
    const q = Object.fromEntries(new FormData(j.currentTarget)), k = String(q.password);
    if (!k.trim() || k.length < 8 || k.length > 24 || new TextEncoder().encode(k).length > 72) {
      B(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), j.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), B("");
    try {
      s ? await Xh(q) : await Lh(q.username, k, () => z.current), z.current && o(s);
    } catch (I) {
      z.current && B(String(I));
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
                type: U ? "text" : "password",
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
                onClick: () => V(!U),
                "aria-label": U ? "Hide password" : "Show password",
                children: U ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : s ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { role: "status", id: "auth-status", children: w })
      ] }),
      /* @__PURE__ */ c.jsx("span", { id: "prompt", children: s ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ c.jsx("a", { id: "switch", href: s ? "#login" : "#signup", children: s ? "Log in" : "Create account" }),
      /* @__PURE__ */ c.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ c.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
var gy = wh();
function Mh(s) {
  try {
    return localStorage.getItem("codekar:" + s);
  } catch {
    return null;
  }
}
function yy() {
  const [s, y] = L.useState(
    () => Mh("theme") === "light" ? "light" : "dark"
  ), [v, o] = L.useState(() => Mh("dissolve") !== "false"), N = L.useRef(!1);
  L.useLayoutEffect(() => {
    document.documentElement.dataset.theme = s;
    try {
      localStorage.setItem("codekar:theme", s), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [s, v]);
  async function M(U) {
    if (N.current) return;
    const V = () => y((z) => z === "light" ? "dark" : "light");
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      V();
      return;
    }
    N.current = !0;
    const w = Sy(U.getBoundingClientRect()), B = document.startViewTransition(() => gy.flushSync(V));
    try {
      await B.ready, document.documentElement.animate(w, {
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
  const y = innerWidth, v = innerHeight, o = Math.max(18, Math.ceil(Math.max(y, v) / 52)), N = s.left + s.width / 2, M = s.top + s.height / 2, U = Math.hypot(Math.max(N, y - N), Math.max(M, v - M)), V = 26, w = Array.from(
    { length: Math.ceil(v / o) },
    (B, z) => Array.from({ length: Math.ceil(y / o) }, (d, j) => {
      const q = Math.hypot(
        (j + 0.5) * o - N,
        (z + 0.5) * o - M
      );
      return Math.min(1, 0.74 * q / U + 0.26 * Math.random());
    })
  );
  return Array.from({ length: V + 1 }, (B, z) => {
    let d = "M0 0Z";
    return w.forEach((j, q) => {
      let k = -1;
      for (let I = 0; I <= j.length; I++)
        I < j.length && j[I] <= z / V ? k < 0 && (k = I) : k >= 0 && (d += "M" + k * o + " " + q * o + "H" + I * o + "v" + o + "H" + k * o + "Z", k = -1);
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
  ), [N, M, U, V] = yy(), w = L.useRef(null), B = L.useRef(null), z = L.useRef(null), { username: d, guest: j, onLogout: q } = y, k = v === "profile" || v === "settings", I = s === "studio" ? "problems" : s, P = () => o(null);
  return L.useEffect(P, [s, d]), L.useEffect(() => {
    if (!v) return;
    function p(Q) {
      w.current?.contains(Q.target) || P();
    }
    function Z(Q) {
      Q.key === "Escape" && (P(), (v === "mobile" ? B : z).current?.focus());
    }
    const rt = matchMedia("(max-width: 1020px)");
    return rt.addEventListener("change", P), document.addEventListener("pointerdown", p), document.addEventListener("focusin", p), document.addEventListener("keydown", Z), () => {
      rt.removeEventListener("change", P), document.removeEventListener("pointerdown", p), document.removeEventListener("focusin", p), document.removeEventListener("keydown", Z);
    };
  }, [v]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: w,
      "aria-label": "Main",
      onClick: (p) => {
        p.target instanceof Element && p.target.closest("a") && P();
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
        /* @__PURE__ */ c.jsx("div", { id: "destinations", className: "links", "data-open": v === "mobile", children: by.map(([p, Z]) => /* @__PURE__ */ c.jsx(
          "a",
          {
            href: "#" + p,
            "aria-current": I === p ? "page" : void 0,
            children: Z
          },
          p
        )) }),
        /* @__PURE__ */ c.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (p) => {
                P(), M(p.currentTarget);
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
              "aria-expanded": k,
              "aria-controls": "profile-panel",
              onClick: () => o(k ? null : "profile"),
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
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !k, children: [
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
                    checked: U,
                    onChange: (p) => V(p.target.checked)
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
                  P(), q();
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
  }), [M, U] = L.useState("Number"), V = L.useRef(null), w = s.map((d, j) => ({ ...d, n: j + 1 })).filter(
    (d) => d.title.toLowerCase().includes(o.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (j) => !o[j] || d[j] === o[j]
    )
  ), B = ["EASY", "MEDIUM", "HARD"];
  M === "Title" && w.sort((d, j) => d.title.localeCompare(j.title)), M === "Difficulty" && w.sort(
    (d, j) => B.indexOf(d.difficulty) - B.indexOf(j.difficulty)
  );
  const z = /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((d) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: d === "status" && !v, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: d }),
    ["", ...new Set(s.map((j) => j[d]))].map((j) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          checked: o[d] === j,
          onChange: () => N({ ...o, [d]: j })
        }
      ),
      j || "All"
    ] }, j))
  ] }, d)) });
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
      /* @__PURE__ */ c.jsx("aside", { className: "panel hidden lg:block self-start", children: z }),
      /* @__PURE__ */ c.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search problems",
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
              onChange: (d) => U(d.target.value),
              children: ["Number", "Title", "Difficulty"].map((d) => /* @__PURE__ */ c.jsx("option", { children: d }, d))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden",
              onClick: () => V.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: V, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => V.current?.close(), children: [
            "Show ",
            w.length,
            " results"
          ] }),
          z
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          w.length,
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
          /* @__PURE__ */ c.jsx("tbody", { children: w.map((d) => /* @__PURE__ */ c.jsxs("tr", { children: [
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
        !w.length && /* @__PURE__ */ c.jsx("p", { children: s.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Ty = (s, y, v) => "codekar:draft:" + JSON.stringify([s, y, v]), Ji = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Fi = /* @__PURE__ */ new Map();
function xy(s, y) {
  if (Fi.has(s)) return Fi.get(s);
  try {
    return localStorage.getItem(s) ?? y;
  } catch {
    return y;
  }
}
function jy(s, y) {
  Fi.set(s, y);
  try {
    return localStorage.setItem(s, y), Fi.delete(s), !0;
  } catch {
    return !1;
  }
}
function Kh({ api: s, slug: y }) {
  const [v, o] = L.useState(""), [N, M] = L.useState(""), [U, V] = L.useState(""), [w, B] = L.useState(), [z, d] = L.useState(), [j, q] = L.useState(""), [k, I] = L.useState(0);
  if (L.useEffect(() => {
    let p = !0;
    async function Z() {
      const rt = await s.history();
      for (const Q of rt) {
        if (!p) return;
        if (!Q.problemSlug || Q.code === void 0) {
          const J = await s.submission(Q.id);
          Q.problemSlug = J.problemSlug, Q.code = J.code;
        }
      }
      p && d(
        rt.filter((Q) => !y || Q.problemSlug === y).sort((Q, J) => J.id - Q.id)
      );
    }
    return Z().catch((rt) => {
      p && q(rt.message);
    }), () => {
      p = !1;
    };
  }, [s, y, k]), j)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      j,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            q(""), I(k + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const P = z.filter(
    (p) => (!v || p.language === v) && (!N || p.verdict === N) && p.problemSlug?.replaceAll("-", " ").toLowerCase().includes(U.trim().toLowerCase())
  );
  return /* @__PURE__ */ c.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !y && /* @__PURE__ */ c.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: U,
          onChange: (p) => V(p.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: v,
          onChange: (p) => o(p.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((p) => p.language))].map((p) => /* @__PURE__ */ c.jsx("option", { value: p, children: Ji[p]?.[0] || p }, p))
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (p) => M(p.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(z.map((p) => p.verdict))].map((p) => /* @__PURE__ */ c.jsx("option", { children: p }, p))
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
      /* @__PURE__ */ c.jsx("tbody", { children: P.map((p) => /* @__PURE__ */ c.jsxs(L.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": p.id === w,
              onClick: () => B(w === p.id ? void 0 : p.id),
              children: [
                "#",
                p.id,
                " ",
                p.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: Ji[p.language]?.[0] || p.language }),
          /* @__PURE__ */ c.jsx("td", { children: p.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: p.createdAt ? new Date(p.createdAt).toLocaleString() : "—" })
        ] }),
        p.id === w && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + p.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: p.code })
        ] }) })
      ] }, p.id)) })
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
  const [o, ...N] = Ny[s], M = y === "JAVA", U = y === "C", V = zy[y], w = v.split(", ").map((j, q) => {
    const k = N[q];
    return U && k === "array" ? "int *" + j + ", int length" : U && k === "edges" ? "int edges[][2], int edgeCount" : (V[k] || k) + " " + j;
  }).join(", "), B = M ? `import java.util.*;
class Solution {
` : U ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, z = s === "tree-depth" ? `// Provided Node fields: int val, left and right child nodes.
` : U && o === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", d = M ? "    " : "";
  return B + z + d + (M ? "public static " : "") + (V[o] || o) + " solve(" + w + `) {
` + d + `    
` + d + "}" + (M ? `
}` : "");
}
let Ch;
function Oy() {
  return Ch ??= new Promise((s, y) => {
    const v = document.createElement("link");
    v.rel = "stylesheet", v.href = "assets/monaco.css", v.onload = () => s(), v.onerror = () => {
      Ch = void 0, v.remove(), y(Error("Styles unavailable"));
    }, document.head.append(v);
  });
}
function _y({ item: s, user: y, guest: v, api: o, children: N, submit: M }) {
  const { slug: U } = s, [V, w] = L.useState(!1), [B, z] = L.useState(40), [d, j] = L.useState(!1), [q, k] = L.useState("JS"), I = L.useRef(null), P = L.useRef(0);
  L.useEffect(() => {
    I.current?.focus({ preventScroll: !0 });
    let J = Date.now();
    const X = () => {
      J = Date.now();
    }, _ = ["keydown", "pointerdown", "wheel", "input"];
    _.forEach((ot) => document.addEventListener(ot, X));
    const H = setInterval(() => {
      !document.hidden && Date.now() - J < 6e4 && P.current++;
    }, 1e3);
    return () => {
      clearInterval(H), _.forEach((ot) => document.removeEventListener(ot, X));
    };
  }, []), L.useEffect(() => {
    if (!d) return;
    const J = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#studio > a"
    );
    J.forEach((_) => _.inert = !0);
    const X = (_) => {
      _.key === "Escape" && !_.defaultPrevented && j(!1);
    };
    return document.addEventListener("keydown", X), () => {
      document.removeEventListener("keydown", X), J.forEach((_) => _.inert = !1);
    };
  }, [d]);
  const p = (J) => z(Math.max(28, Math.min(60, Math.round(J)))), Z = xa[U]?.example, [rt, Q] = L.useState(!1);
  return /* @__PURE__ */ c.jsxs("div", { id: "split", style: { "--left": B + "%" }, children: [
    /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "tools", children: ["Description", "Submissions"].map((J, X) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": V === !!X,
          onClick: () => w(!!X),
          children: J
        },
        J
      )) }),
      /* @__PURE__ */ c.jsx("h1", { ref: I, tabIndex: -1, id: "title", children: s.title }),
      V ? /* @__PURE__ */ c.jsx(Kh, { api: o, slug: U }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("span", { className: s.difficulty, children: s.difficulty }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          s.timeLimitMs,
          " ms · ",
          s.memoryLimitMb,
          " MB"
        ] }),
        /* @__PURE__ */ c.jsx("div", { id: "statement", children: s.statement }),
        Z && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
          "Example · ",
          Z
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
        onPointerDown: (J) => J.currentTarget.setPointerCapture(J.pointerId),
        onPointerMove: (J) => {
          if (!J.currentTarget.hasPointerCapture(J.pointerId)) return;
          const X = J.currentTarget.parentElement.getBoundingClientRect();
          p(100 * (J.clientX - X.left) / X.width);
        },
        onKeyDown: (J) => {
          ["ArrowLeft", "ArrowRight"].includes(J.key) && (J.preventDefault(), p(B + (J.key === "ArrowLeft" ? -2 : 2)));
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("section", { id: "editor", className: "panel" + (d ? " full" : ""), children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Code editor" }),
      /* @__PURE__ */ c.jsx(
        My,
        {
          lang: q,
          language: k,
          slug: U,
          user: y,
          guest: v,
          full: d,
          expand: j,
          busy: rt,
          submit: async (J) => {
            Q(!0);
            try {
              const X = await M(J, q, P.current);
              return P.current = 0, w(!1), X;
            } finally {
              Q(!1);
            }
          }
        },
        q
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
  expand: U,
  busy: V,
  submit: w
}) {
  const B = Ty(N ? "guest" : "account:" + o, v, s), z = () => Object.hasOwn(xa, v) ? Ay(v, s) : "", [d, j] = L.useState(() => xy(B, z())), [q, k] = L.useState(
    N ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), [I, P] = L.useState(!1), p = L.useRef(null), Z = L.useRef(null), rt = L.useRef(d), Q = L.useRef(null);
  function J(_) {
    rt.current = _, j(_), k(
      jy(B, _) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  L.useEffect(() => {
    let _ = !0, H;
    const ot = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        ot
      ),
      Oy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([gt]) => {
      if (!_) return;
      const Et = gt.mount(
        p.current,
        rt.current,
        s,
        J,
        () => Z.current?.click()
      );
      Q.current = Et.set, H = Et.dispose, P(!0);
    }).catch(() => {
      _ && k("Basic editor active. Download and submit still work.");
    }), () => {
      _ = !1, H?.();
    };
  }, []);
  const X = Ji[s][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: V,
          "aria-label": "Programming language",
          value: s,
          onChange: (_) => y(_.target.value),
          children: Object.entries(Ji).map(([_, H]) => /* @__PURE__ */ c.jsx("option", { value: _, children: H[0] }, _))
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(d), k("Code copied.");
            } catch {
              k("Clipboard unavailable. Copy manually.");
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
            confirm("Replace this draft with starter code?") && (J(z()), Q.current?.(z()));
          },
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          ref: Z,
          onClick: () => {
            const _ = document.createElement("a");
            _.download = v + "." + X, _.href = URL.createObjectURL(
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
          onClick: () => U(!M),
          children: M ? "Exit fullscreen" : "Fullscreen"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "file-bar", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        "solution.",
        X
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        d.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: p, id: "monaco", hidden: !I }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: I,
        "aria-label": "Solution",
        spellCheck: !1,
        value: d,
        maxLength: 5e4,
        onChange: (_) => J(_.target.value)
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "primary action",
          id: "submit",
          disabled: V,
          onClick: async () => {
            if (!d.trim() || d.length > 5e4)
              return k("Enter 1–50,000 characters.");
            k("Submitting…");
            try {
              const _ = await w(d);
              k(
                _ + (rt.current !== d ? " Submitted the previous draft." : "")
              );
            } catch (_) {
              k(String(_));
            }
          },
          children: N ? "Save attempt" : "Submit solution"
        }
      ),
      /* @__PURE__ */ c.jsx("a", { href: "#history", children: "My submissions →" })
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: q })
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
function Dh({
  room: s,
  request: y,
  update: v,
  compact: o
}) {
  const [N, M] = L.useState(""), [U, V] = L.useState(""), w = s.rounds.length - 1, B = s.rounds.findLastIndex(
    (p) => p.some((Z) => Z.seat >= 0)
  ), [z, d] = L.useState(null);
  L.useEffect(() => d(null), [w, s.code]);
  const j = z ?? B, q = s.rounds[j]?.find((p) => p.seat >= 0), k = Math.max(0, Math.ceil(((q?.end || 0) - s.now) / 1e3)), I = q && !q.finished && w === j;
  async function P(p) {
    try {
      v(
        await y({
          action: "chat",
          room: s.code,
          round: j,
          help: p,
          text: p ? "Could I get a hint?" : N
        })
      ), p || M(""), V("");
    } catch (Z) {
      V(String(Z));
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
      I && /* @__PURE__ */ c.jsxs("b", { children: [
        q.overtime ? "Overtime · " : "",
        String(Math.floor(k / 60)).padStart(2, "0"),
        ":",
        String(k % 60).padStart(2, "0")
      ] }),
      !o && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => v(null), children: "Leave view" })
    ] }),
    q ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      s.finished && /* @__PURE__ */ c.jsx("h2", { children: s.champion ? s.champion + " wins!" : "Draw" }),
      s.size > 2 && !o && s.rounds.map((p, Z) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          Z + 1,
          " / ",
          Math.log2(s.size),
          " ·",
          " ",
          p.length === 1 ? "Final" : p.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        p.map((rt, Q) => /* @__PURE__ */ c.jsxs("p", { children: [
          rt.players.join(" vs "),
          " ·",
          " ",
          rt.winner ? rt.winner + (p.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          rt.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => d(Z),
              "aria-pressed": j === Z,
              children: "View round"
            }
          )
        ] }, Q))
      ] }, Z)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: q.players.map((p, Z) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          Cy,
          {
            name: p,
            sample: !!s.sample,
            self: q.seat === Z,
            winner: q.winner === p
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        q.scores[Z],
        " ",
        s.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        q.tries[Z],
        " ",
        q.tries[Z] === 1 ? "try" : "tries"
      ] }, Z)) }),
      I && !o && /* @__PURE__ */ c.jsxs("a", { className: "action primary", href: "#problem/" + q.slug, children: [
        "Open ",
        q.slug.replaceAll("-", " "),
        " →"
      ] }),
      o && /* @__PURE__ */ c.jsx("a", { href: s.size > 2 ? "#tournaments" : "#battles", children: s.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ c.jsx("h3", { children: I ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        s.sample ? "Simulated chat · " : "",
        I ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: q.messages.map((p, Z) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: p.from }),
        " ",
        p.help ? " · Hint request · " : " · ",
        p.text
      ] }, Z)) }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: (p) => {
            p.preventDefault(), N.trim() && P(!1);
          },
          children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                "aria-label": "Message opponent",
                placeholder: I ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: N,
                onChange: (p) => M(p.target.value)
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
              /* @__PURE__ */ c.jsx("button", { className: "action", disabled: !N.trim(), children: "Send" }),
              I && /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: "action",
                  onClick: () => P(!0),
                  children: "Ask for help"
                }
              )
            ] })
          ]
        }
      ),
      U && /* @__PURE__ */ c.jsx("p", { role: "alert", children: U })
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
  const [U, V] = L.useState(""), [w, B] = L.useState(!1);
  async function z(j) {
    B(!0), V("");
    try {
      N(await y({ action: "event", series: j }));
    } catch (q) {
      V(String(q));
    } finally {
      B(!1);
    }
  }
  async function d(j) {
    j.preventDefault();
    const q = Object.fromEntries(new FormData(j.currentTarget));
    B(!0), V("");
    try {
      N(
        await y(
          q.room ? { action: "join", room: String(q.room).trim().toUpperCase() } : {
            ...q,
            action: "create",
            size: Number(q.size),
            minutes: Number(q.minutes)
          }
        )
      );
    } catch (k) {
      V(String(k));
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
        disabled: w,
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
            disabled: w,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: w,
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
        /* @__PURE__ */ c.jsx("button", { className: "action primary", disabled: w, children: "Create room →" })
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
          /* @__PURE__ */ c.jsx("button", { className: "action", disabled: w, children: "Join room →" }),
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
    U && /* @__PURE__ */ c.jsx("p", { role: "alert", children: U }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Local rooms",
      " · This session"
    ] }),
    M.some((j) => j.size > 2 === s) ? M.filter((j) => j.size > 2 === s).map((j) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: w,
        onClick: async () => {
          B(!0);
          try {
            N(await y({ action: "state", room: j.code }));
          } catch (q) {
            V(String(q));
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
    o.ranking.length ? o.ranking.map((j, q) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      q + 1,
      " ",
      j.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        j.wins,
        " wins"
      ] }),
      q === 0 ? "Champion" : ""
    ] }, q)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Xs = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s", gn = (s) => new Date(s).toLocaleDateString("sv-SE"), Ry = (s, y) => y ? Math.round(100 * s / y) + "%" : "—", Qs = (s) => s.verdict === "ACCEPTED";
function Uy({ stats: s, catalog: y }) {
  const v = s.attempts.filter((p) => p.verdict !== "SAVED"), o = new Set(v.filter(Qs).map((p) => p.slug)), N = new Set(v.map((p) => p.slug)), M = (p) => p.reduce((Z, rt) => Z + rt.seconds, 0), U = /* @__PURE__ */ new Date(), V = /* @__PURE__ */ new Map();
  for (const p of v) V.set(gn(p.at), (V.get(gn(p.at)) || 0) + 1);
  let w = 0;
  for (V.has(gn(U)) || U.setDate(U.getDate() - 1); V.has(gn(U)); )
    w++, U.setDate(U.getDate() - 1);
  const B = y.reduce((p, Z) => {
    const rt = xa[Z.slug]?.topic || "Other";
    return (p[rt] ??= []).push(Z), p;
  }, {}), z = Object.entries(B).map(([p, Z]) => {
    const rt = v.filter((Q) => Z.some((J) => J.slug === Q.slug));
    return {
      name: p,
      items: Z,
      attempts: rt,
      rate: rt.filter(Qs).length / (rt.length || 1)
    };
  }), d = z.filter((p) => p.attempts.length && p.rate < 1).sort((p, Z) => p.rate - Z.rate)[0], j = /* @__PURE__ */ new Date(), q = Array.from(
    { length: 14 },
    (p, Z) => gn(
      new Date(j.getFullYear(), j.getMonth(), j.getDate() - 13 + Z)
    )
  ), k = (p) => Ry(p.filter(Qs).length, p.length), I = (p) => k(
    v.filter((Z) => q.slice(p, p + 7).includes(gn(Z.at)))
  ), P = [
    ["Solved", o.size + " / " + y.length],
    ["Success rate", k(v)],
    [
      "Avg. per problem",
      N.size ? Xs(M(v) / N.size) : "—"
    ],
    ["Active streak", w + (w === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(vu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      v.length ? v.length + (v.length === 1 ? " graded submission · " : " graded submissions · ") + Xs(M(v)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      s.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: P.map(([p, Z]) => /* @__PURE__ */ c.jsxs("div", { children: [
      p,
      /* @__PURE__ */ c.jsx("strong", { children: Z })
    ] }, p)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: q.map((p) => /* @__PURE__ */ c.jsxs("div", { title: p + " · " + (V.get(p) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: V.get(p) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (V.get(p) || 0) / Math.max(1, ...V.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: p.slice(-2) })
        ] }, p)) }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          I(0),
          " → latest 7 days",
          " ",
          I(7)
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Topic accuracy" }),
        z.map((p) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: p.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: p.rate }),
          k(p.attempts)
        ] }, p.name)),
        d && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (d.items.find((p) => !o.has(p.slug)) || d.items[0]).slug,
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
      w >= 3 && "Three-day streak",
      s.wins && "Match winner",
      s.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ c.jsx("h2", { children: "Time by problem" }),
    y.map((p) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + p.slug, children: [
      p.title,
      /* @__PURE__ */ c.jsx("span", { children: o.has(p.slug) ? "Solved" : N.has(p.slug) ? "Attempted" : "Unsolved" }),
      Xs(M(v.filter((Z) => Z.slug === p.slug)))
    ] }, p.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Hy = (s) => s.verdict === "ACCEPTED";
function wy({ stats: s, catalog: y }) {
  const v = s.custom || {}, [o, N] = L.useState(s.sample && v.name || s.name), [M, U] = L.useState(s.sample && v.icon || "byte"), V = new Set(s.attempts.filter(Hy).map((B) => B.slug)), w = [
    ["terminal", "First commit", "Submit a solution", s.attempts.length],
    ["mountain", "Summit", "Solve three problems", V.size >= 3],
    ["byte", "Duelist", "Win a match", s.wins],
    ["disk", "Cup holder", "Win a tournament", s.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      y.length && V.size === y.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: s.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: o.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          V.size,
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
            U(B), v.icon = B;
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
        w.filter((B) => B[3]).map((B) => B[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      w.filter((B) => B[3]).length,
      "/",
      w.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: w.map(([B, z, d, j]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + B + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: z }),
      /* @__PURE__ */ c.jsx("p", { children: d }),
      /* @__PURE__ */ c.jsx("strong", { children: j ? "Unlocked" : "Locked" })
    ] }, z)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Rh(s, { code: y, title: v, size: o, champion: N, finished: M }) {
  return [
    { code: y, title: v, size: o, champion: N, finished: M },
    ...s.filter((U) => U.code !== y)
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
let Pi = "";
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
  Pi = "Guest", Ky(), Vs("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Vs("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Vs(s, y, v, o = !1) {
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
  await Fh(s), Vs(s, y, v), yn[0].verdict = o;
}
const Ly = async () => yn.slice(), Xy = async (s) => yn.find((y) => y.id === s), Qy = () => {
}, Vy = async () => {
};
function Zs() {
  Pi = "", yn = [], ki.clear(), pl = null;
}
let pl;
const ki = /* @__PURE__ */ new Map(), Zy = ["Store earlier values in a map and look up the complement.", "Compare characters from opposite ends.", "Build answers from amount zero up.", "Shrink the window once every required character is present.", "Mark visited vertices before adding their neighbors.", "Take the larger subtree depth and add one."];
function Ky() {
  ki.clear();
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
function Uh(s, y) {
  const v = s.rounds.at(-1), o = v[0];
  if (o.finished = !0, o.winner = o.players[y ? 0 : 1], y && v.length > 1) {
    const N = ($l.findIndex((M) => M.slug === o.slug) + 1) % $l.length;
    Wh(s, v.map((M) => M.winner), $l[N].slug);
  } else
    s.finished = !0, s.champion = y ? "Guest" : o.winner, y && (pl.wins++, s.size > 2 && pl.cups++, pl.ranking.find((N) => N.name === "Guest").wins++, pl.ranking.sort((N, M) => M.wins - N.wins));
}
function Jy(s) {
  if (s.action === "stats") return { ...structuredClone(pl), custom: pl.custom };
  let y = ki.get(s.room);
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
    }, Wh(y, o, s.slug || "mirror-check"), ki.set(N, y);
  }
  if (y && !y.finished && Date.now() >= y.rounds.at(-1)[0].end && Uh(y, !1), s.action === "attempt") {
    const v = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (y) {
      const o = y.rounds.at(-1)[0];
      if (y.finished || s.round !== y.rounds.length - 1 || s.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, Uh(y, !0);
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
  clearSession: Zs,
  history: Ly,
  listProblems: qy,
  logout: Vy,
  problem: Fh,
  startGuest: Jh,
  submission: Xy,
  submit: kh,
  get username() {
    return Pi;
  },
  validSlug: Gy
}, Symbol.toStringTag, { value: "Module" }));
function ky(s) {
  return window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
}
const Hh = () => Yy(location.hash), Wy = {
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
  const s = L.useSyncExternalStore(ky, Hh), y = s.startsWith("problem/") ? "studio" : s, [v, o] = L.useState(!1), N = { paused: v, toggle: () => o((p) => !p) }, [M, U] = L.useState("visitor"), [V, w] = L.useState(""), [B, z] = L.useState(!1), d = L.useRef("problems"), j = L.useRef(null), q = y === "signup" || y === "login", k = !q && y !== "home";
  L.useEffect(() => {
    M === "visitor" && k && (Jh(), U("guest")), (y === "guest" || q && M === "account") && location.replace("#problems"), document.title = (Wy[y] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), j.current?.focus({ preventScroll: !0 });
  }, [s, y, k, q, M]), L.useEffect(() => {
    const p = () => {
      d.current = Hh(), z(!1), w("Your session expired. Log in again to continue."), U("visitor"), location.replace("#login");
    }, Z = () => z(!0);
    return window.addEventListener("signed-out", p), window.addEventListener("session-warning", Z), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", p), window.removeEventListener("session-warning", Z), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const I = M === "guest";
  function P() {
    I && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (I ? Zs() : (Qh().catch(() => {
    }), $i()), U("visitor"), w(""), z(!1), d.current = "problems", location.replace(I ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (p) => {
          p.preventDefault(), j.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      py,
      {
        page: y,
        session: {
          username: I ? Pi : Wi,
          guest: I,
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
      q && /* @__PURE__ */ c.jsx(
        vy,
        {
          motion: N,
          signup: y === "signup",
          notice: V,
          done: (p) => {
            if (p) {
              w("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            Zs(), U("account"), w(""), location.hash = d.current, d.current = "problems";
          }
        },
        y
      ),
      M !== "visitor" && /* @__PURE__ */ c.jsx(Iy, { sample: I, route: s, page: y }, M)
    ] })
  ] });
}
function Iy({
  sample: s,
  route: y,
  page: v
}) {
  const o = s ? Fy : my, [N, M] = L.useState(null), [U, V] = L.useState([]), [w, B] = L.useState(""), [z, d] = L.useState(""), [j, q] = L.useState(0), [k, I] = L.useState(), P = L.useRef(!0), p = L.useRef(/* @__PURE__ */ new Set()), Z = L.useRef(!0);
  L.useEffect(
    () => () => {
      Z.current = !1;
    },
    []
  );
  const rt = async (K) => {
    const nt = await o.arena(K, "");
    if (!Z.current) throw Error("Session ended.");
    return nt;
  };
  function Q(K) {
    M(K), B(""), K && V((nt) => Rh(nt, K));
  }
  L.useEffect(() => {
    if (!N) return;
    let K = !0, nt;
    async function st() {
      try {
        const it = await rt({ action: "state", room: N.code });
        K && Q(it);
      } catch (it) {
        K && (B(String(it)), nt = window.setTimeout(st, 3e3));
      }
    }
    return nt = window.setTimeout(st, N.finished ? 2500 : 1e3), () => {
      K = !1, clearTimeout(nt);
    };
  }, [N]), L.useEffect(() => {
    let K = !0;
    d(""), I(void 0);
    async function nt() {
      if (v === "studio") {
        const st = await o.problem(y.slice(8));
        K && I({ route: y, item: st, catalog: [] });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        v
      )) {
        const [st, it] = await Promise.all([
          o.listProblems(),
          Promise.resolve().then(() => o.arena({ action: "stats" }, "")).catch((R) => {
            if (v !== "problems") throw R;
          })
        ]);
        K && (P.current = !!it, I({ route: y, catalog: st, stats: it }));
      }
    }
    return nt().catch((st) => {
      K && d(String(st));
    }), () => {
      K = !1;
    };
  }, [v, y, j, o]);
  const J = N?.rounds.at(-1)?.find((K) => K.seat >= 0);
  async function X(K, nt, st) {
    const it = y.slice(8), R = N && J && !J.finished && J.slug === it;
    if (Object.hasOwn(xa, it) && (P.current || R)) {
      const D = await o.arena(
        {
          action: "attempt",
          slug: it,
          code: K,
          language: nt,
          seconds: st,
          ...R ? { room: N.code, round: N.rounds.length - 1 } : {}
        },
        ""
      );
      if (!Z.current) throw Error("Session ended.");
      if (s) {
        if (await kh(it, nt, K, "UNGRADED"), R) {
          const Y = await rt({ action: "state", room: N.code });
          M((at) => at?.code === Y.code ? Y : at), V((at) => Rh(at, Y));
        }
        return R ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded.";
      }
      return D.verdict.replaceAll("_", " ") + " · " + D.passed + "/" + D.total + " tests passed.";
    }
    return await o.submit(it, nt, K), p.current.add(it), "Saved without grading.";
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
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => q(j + 1), children: "Retry" })
    ] });
  if (!k || k.route !== y)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: _, stats: H, item: ot } = k, gt = { request: rt, update: Q };
  if (ot)
    return /* @__PURE__ */ c.jsxs("section", { id: "studio", className: "page", children: [
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
      /* @__PURE__ */ c.jsx(
        _y,
        {
          item: ot,
          api: o,
          guest: s,
          user: o.username,
          submit: X,
          children: N && J?.slug === ot.slug && /* @__PURE__ */ c.jsx(Dh, { room: N, compact: !0, ...gt })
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
          ready: !!H,
          rows: _.map((K) => {
            const nt = H?.attempts.filter((st) => st.slug === K.slug);
            return {
              ...K,
              topic: xa[K.slug]?.topic || "Other",
              status: nt ? nt.some((st) => st.verdict === "ACCEPTED") ? "Solved" : nt.length || p.current.has(K.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!H) return null;
  const Et = v === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: w }),
    v === "dashboard" ? /* @__PURE__ */ c.jsx(Uy, { stats: H, catalog: _ }) : v === "profile" ? /* @__PURE__ */ c.jsx(wy, { stats: H, catalog: _ }) : N && N.size > 2 === Et ? /* @__PURE__ */ c.jsx(Dh, { room: N, ...gt }) : /* @__PURE__ */ c.jsx(
      Dy,
      {
        request: rt,
        recent: U,
        tournament: Et,
        stats: H,
        catalog: _,
        join: (K) => {
          Q(K), location.hash = K.size > 2 ? "tournaments" : "battles";
        }
      },
      v
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : ey.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx($y, {}));
