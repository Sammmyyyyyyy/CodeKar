var Bf = { exports: {} }, du = {};
var Th;
function ty() {
  if (Th) return du;
  Th = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.fragment");
  function p(r, N, M) {
    var H = null;
    if (M !== void 0 && (H = "" + M), N.key !== void 0 && (H = "" + N.key), "key" in N) {
      M = {};
      for (var B in N)
        B !== "key" && (M[B] = N[B]);
    } else M = N;
    return N = M.ref, {
      $$typeof: f,
      type: r,
      key: H,
      ref: N !== void 0 ? N : null,
      props: M
    };
  }
  return du.Fragment = v, du.jsx = p, du.jsxs = p, du;
}
var jh;
function ey() {
  return jh || (jh = 1, Bf.exports = ty()), Bf.exports;
}
var c = ey(), Yf = { exports: {} }, vt = {};
var Nh;
function ly() {
  if (Nh) return vt;
  Nh = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), G = Symbol.iterator;
  function D(d) {
    return d === null || typeof d != "object" ? null : (d = G && d[G] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var X = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, nt = Object.assign, j = {};
  function $(d, C, tt) {
    this.props = d, this.context = C, this.refs = j, this.updater = tt || X;
  }
  $.prototype.isReactComponent = {}, $.prototype.setState = function(d, C) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, C, "setState");
  }, $.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function Z() {
  }
  Z.prototype = $.prototype;
  function J(d, C, tt) {
    this.props = d, this.context = C, this.refs = j, this.updater = tt || X;
  }
  var ct = J.prototype = new Z();
  ct.constructor = J, nt(ct, $.prototype), ct.isPureReactComponent = !0;
  var jt = Array.isArray;
  function F() {
  }
  var q = { H: null, A: null, T: null, S: null }, st = Object.prototype.hasOwnProperty;
  function Q(d, C, tt) {
    var I = tt.ref;
    return {
      $$typeof: f,
      type: d,
      key: C,
      ref: I !== void 0 ? I : null,
      props: tt
    };
  }
  function ft(d, C) {
    return Q(d.type, C, d.props);
  }
  function ut(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function Ct(d) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(tt) {
      return C[tt];
    });
  }
  var lt = /\/+/g;
  function P(d, C) {
    return typeof d == "object" && d !== null && d.key != null ? Ct("" + d.key) : C.toString(36);
  }
  function O(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(F, F) : (d.status = "pending", d.then(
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
  function R(d, C, tt, I, w) {
    var ot = typeof d;
    (ot === "undefined" || ot === "boolean") && (d = null);
    var pt = !1;
    if (d === null) pt = !0;
    else
      switch (ot) {
        case "bigint":
        case "string":
        case "number":
          pt = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case f:
            case v:
              pt = !0;
              break;
            case _:
              return pt = d._init, R(
                pt(d._payload),
                C,
                tt,
                I,
                w
              );
          }
      }
    if (pt)
      return w = w(d), pt = I === "" ? "." + P(d, 0) : I, jt(w) ? (tt = "", pt != null && (tt = pt.replace(lt, "$&/") + "/"), R(w, C, tt, "", function(nl) {
        return nl;
      })) : w != null && (ut(w) && (w = ft(
        w,
        tt + (w.key == null || d && d.key === w.key ? "" : ("" + w.key).replace(
          lt,
          "$&/"
        ) + "/") + pt
      )), C.push(w)), 1;
    pt = 0;
    var et = I === "" ? "." : I + ":";
    if (jt(d))
      for (var dt = 0; dt < d.length; dt++)
        I = d[dt], ot = et + P(I, dt), pt += R(
          I,
          C,
          tt,
          ot,
          w
        );
    else if (dt = D(d), typeof dt == "function")
      for (d = dt.call(d), dt = 0; !(I = d.next()).done; )
        I = I.value, ot = et + P(I, dt++), pt += R(
          I,
          C,
          tt,
          ot,
          w
        );
    else if (ot === "object") {
      if (typeof d.then == "function")
        return R(
          O(d),
          C,
          tt,
          I,
          w
        );
      throw C = String(d), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pt;
  }
  function K(d, C, tt) {
    if (d == null) return d;
    var I = [], w = 0;
    return R(d, I, "", "", function(ot) {
      return C.call(tt, ot, w++);
    }), I;
  }
  function at(d) {
    if (d._status === -1) {
      var C = d._result, tt = C();
      tt.then(
        function(I) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = I, tt.status === void 0 && (tt.status = "fulfilled", tt.value = I));
        },
        function(I) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = I, tt.status === void 0 && (tt.status = "rejected", tt.reason = I));
        }
      ), d._status === -1 && (d._status = 0, d._result = tt);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var rt = typeof reportError == "function" ? reportError : function(d) {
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
    var C = q.T, tt = {};
    tt.types = C !== null ? C.types : null, q.T = tt;
    try {
      var I = d(), w = q.S;
      w !== null && w(tt, I), typeof I == "object" && I !== null && typeof I.then == "function" && I.then(F, rt);
    } catch (ot) {
      rt(ot);
    } finally {
      C !== null && tt.types !== null && (C.types = tt.types), q.T = C;
    }
  }
  function ht(d) {
    var C = q.T;
    if (C !== null) {
      var tt = C.types;
      tt === null ? C.types = [d] : tt.indexOf(d) === -1 && tt.push(d);
    } else gt(ht.bind(null, d));
  }
  var xt = {
    map: K,
    forEach: function(d, C, tt) {
      K(
        d,
        function() {
          C.apply(this, arguments);
        },
        tt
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
      if (!ut(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return vt.Activity = m, vt.Children = xt, vt.Component = $, vt.Fragment = p, vt.Profiler = N, vt.PureComponent = J, vt.StrictMode = r, vt.Suspense = Y, vt.ViewTransition = E, vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, vt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return q.H.useMemoCache(d);
    }
  }, vt.addTransitionType = ht, vt.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, vt.cacheSignal = function() {
    return null;
  }, vt.cloneElement = function(d, C, tt) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var I = nt({}, d.props), w = d.key;
    if (C != null)
      for (ot in C.key !== void 0 && (w = "" + C.key), C)
        !st.call(C, ot) || ot === "key" || ot === "__self" || ot === "__source" || ot === "ref" && C.ref === void 0 || (I[ot] = C[ot]);
    var ot = arguments.length - 2;
    if (ot === 1) I.children = tt;
    else if (1 < ot) {
      for (var pt = Array(ot), et = 0; et < ot; et++)
        pt[et] = arguments[et + 2];
      I.children = pt;
    }
    return Q(d.type, w, I);
  }, vt.createContext = function(d) {
    return d = {
      $$typeof: H,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: M,
      _context: d
    }, d;
  }, vt.createElement = function(d, C, tt) {
    var I, w = {}, ot = null;
    if (C != null)
      for (I in C.key !== void 0 && (ot = "" + C.key), C)
        st.call(C, I) && I !== "key" && I !== "__self" && I !== "__source" && (w[I] = C[I]);
    var pt = arguments.length - 2;
    if (pt === 1) w.children = tt;
    else if (1 < pt) {
      for (var et = Array(pt), dt = 0; dt < pt; dt++)
        et[dt] = arguments[dt + 2];
      w.children = et;
    }
    if (d && d.defaultProps)
      for (I in pt = d.defaultProps, pt)
        w[I] === void 0 && (w[I] = pt[I]);
    return Q(d, ot, w);
  }, vt.createRef = function() {
    return { current: null };
  }, vt.forwardRef = function(d) {
    return { $$typeof: B, render: d };
  }, vt.isValidElement = ut, vt.lazy = function(d) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: d },
      _init: at
    };
  }, vt.memo = function(d, C) {
    return {
      $$typeof: L,
      type: d,
      compare: C === void 0 ? null : C
    };
  }, vt.startTransition = gt, vt.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, vt.use = function(d) {
    return q.H.use(d);
  }, vt.useActionState = function(d, C, tt) {
    return q.H.useActionState(d, C, tt);
  }, vt.useCallback = function(d, C) {
    return q.H.useCallback(d, C);
  }, vt.useContext = function(d) {
    return q.H.useContext(d);
  }, vt.useDebugValue = function() {
  }, vt.useDeferredValue = function(d, C) {
    return q.H.useDeferredValue(d, C);
  }, vt.useEffect = function(d, C) {
    return q.H.useEffect(d, C);
  }, vt.useEffectEvent = function(d) {
    return q.H.useEffectEvent(d);
  }, vt.useId = function() {
    return q.H.useId();
  }, vt.useImperativeHandle = function(d, C, tt) {
    return q.H.useImperativeHandle(d, C, tt);
  }, vt.useInsertionEffect = function(d, C) {
    return q.H.useInsertionEffect(d, C);
  }, vt.useLayoutEffect = function(d, C) {
    return q.H.useLayoutEffect(d, C);
  }, vt.useMemo = function(d, C) {
    return q.H.useMemo(d, C);
  }, vt.useOptimistic = function(d, C) {
    return q.H.useOptimistic(d, C);
  }, vt.useReducer = function(d, C, tt) {
    return q.H.useReducer(d, C, tt);
  }, vt.useRef = function(d) {
    return q.H.useRef(d);
  }, vt.useState = function(d) {
    return q.H.useState(d);
  }, vt.useSyncExternalStore = function(d, C, tt) {
    return q.H.useSyncExternalStore(
      d,
      C,
      tt
    );
  }, vt.useTransition = function() {
    return q.H.useTransition();
  }, vt.version = "19.3.1", vt;
}
var zh;
function Ff() {
  return zh || (zh = 1, Yf.exports = ly()), Yf.exports;
}
var U = Ff(), Lf = { exports: {} }, mu = {}, qf = { exports: {} }, Gf = {};
var Ah;
function ay() {
  return Ah || (Ah = 1, (function(f) {
    function v(O, R) {
      var K = O.length;
      O.push(R);
      t: for (; 0 < K; ) {
        var at = K - 1 >>> 1, rt = O[at];
        if (0 < N(rt, R))
          O[at] = R, O[K] = rt, K = at;
        else break t;
      }
    }
    function p(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var R = O[0], K = O.pop();
      if (K !== R) {
        O[0] = K;
        t: for (var at = 0, rt = O.length, gt = rt >>> 1; at < gt; ) {
          var ht = 2 * (at + 1) - 1, xt = O[ht], d = ht + 1, C = O[d];
          if (0 > N(xt, K))
            d < rt && 0 > N(C, xt) ? (O[at] = C, O[d] = K, at = d) : (O[at] = xt, O[ht] = K, at = ht);
          else if (d < rt && 0 > N(C, K))
            O[at] = C, O[d] = K, at = d;
          else break t;
        }
      }
      return R;
    }
    function N(O, R) {
      var K = O.sortIndex - R.sortIndex;
      return K !== 0 ? K : O.id - R.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      f.unstable_now = function() {
        return M.now();
      };
    } else {
      var H = Date, B = H.now();
      f.unstable_now = function() {
        return H.now() - B;
      };
    }
    var Y = [], L = [], _ = 1, m = null, E = 3, G = !1, D = !1, X = !1, nt = !1, j = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    function J(O) {
      for (var R = p(L); R !== null; ) {
        if (R.callback === null) r(L);
        else if (R.startTime <= O)
          r(L), R.sortIndex = R.expirationTime, v(Y, R);
        else break;
        R = p(L);
      }
    }
    function ct(O) {
      if (X = !1, J(O), !D)
        if (p(Y) !== null)
          D = !0, jt || (jt = !0, ut());
        else {
          var R = p(L);
          R !== null && P(ct, R.startTime - O);
        }
    }
    var jt = !1, F = -1, q = 5, st = -1;
    function Q() {
      return nt ? !0 : !(f.unstable_now() - st < q);
    }
    function ft() {
      if (nt = !1, jt) {
        var O = f.unstable_now();
        st = O;
        var R = !0;
        try {
          t: {
            D = !1, X && (X = !1, $(F), F = -1), G = !0;
            var K = E;
            try {
              e: {
                for (J(O), m = p(Y); m !== null && !(m.expirationTime > O && Q()); ) {
                  var at = m.callback;
                  if (typeof at == "function") {
                    m.callback = null, E = m.priorityLevel;
                    var rt = at(
                      m.expirationTime <= O
                    );
                    if (O = f.unstable_now(), typeof rt == "function") {
                      m.callback = rt, J(O), R = !0;
                      break e;
                    }
                    m === p(Y) && r(Y), J(O);
                  } else r(Y);
                  m = p(Y);
                }
                if (m !== null) R = !0;
                else {
                  var gt = p(L);
                  gt !== null && P(
                    ct,
                    gt.startTime - O
                  ), R = !1;
                }
              }
              break t;
            } finally {
              m = null, E = K, G = !1;
            }
            R = void 0;
          }
        } finally {
          R ? ut() : jt = !1;
        }
      }
    }
    var ut;
    if (typeof Z == "function")
      ut = function() {
        Z(ft);
      };
    else if (typeof MessageChannel < "u") {
      var Ct = new MessageChannel(), lt = Ct.port2;
      Ct.port1.onmessage = ft, ut = function() {
        lt.postMessage(null);
      };
    } else
      ut = function() {
        j(ft, 0);
      };
    function P(O, R) {
      F = j(function() {
        O(f.unstable_now());
      }, R);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, f.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < O ? Math.floor(1e3 / O) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, f.unstable_next = function(O) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = E;
      }
      var K = E;
      E = R;
      try {
        return O();
      } finally {
        E = K;
      }
    }, f.unstable_requestPaint = function() {
      nt = !0;
    }, f.unstable_runWithPriority = function(O, R) {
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
      var K = E;
      E = O;
      try {
        return R();
      } finally {
        E = K;
      }
    }, f.unstable_scheduleCallback = function(O, R, K) {
      var at = f.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? at + K : at) : K = at, O) {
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
      return rt = K + rt, O = {
        id: _++,
        callback: R,
        priorityLevel: O,
        startTime: K,
        expirationTime: rt,
        sortIndex: -1
      }, K > at ? (O.sortIndex = K, v(L, O), p(Y) === null && O === p(L) && (X ? ($(F), F = -1) : X = !0, P(ct, K - at))) : (O.sortIndex = rt, v(Y, O), D || G || (D = !0, jt || (jt = !0, ut()))), O;
    }, f.unstable_shouldYield = Q, f.unstable_wrapCallback = function(O) {
      var R = E;
      return function() {
        var K = E;
        E = R;
        try {
          return O.apply(this, arguments);
        } finally {
          E = K;
        }
      };
    };
  })(Gf)), Gf;
}
var Mh;
function ny() {
  return Mh || (Mh = 1, qf.exports = ay()), qf.exports;
}
var Xf = { exports: {} }, ce = {};
var Oh;
function uy() {
  if (Oh) return ce;
  Oh = 1;
  var f = Ff();
  function v(_) {
    var m = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        m += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return "Minified React error #" + _ + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p() {
  }
  var r = {
    d: {
      f: p,
      r: function() {
        throw Error(v(522));
      },
      D: p,
      C: p,
      L: p,
      m: p,
      X: p,
      S: p,
      M: p
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), H = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function B(_, m, E) {
    var G = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: G == null ? null : G === H ? H : "" + G,
      children: _,
      containerInfo: m,
      implementation: E
    };
  }
  var Y = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function L(_, m) {
    if (_ === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ce.browser = function(_) {
    return { $$typeof: M, _reason: _ };
  }, ce.createPortal = function(_, m) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(v(299));
    return B(_, m, null, E);
  }, ce.flushSync = function(_) {
    var m = Y.T, E = r.p;
    try {
      if (Y.T = null, r.p = 2, _) return _();
    } finally {
      Y.T = m, r.p = E, r.d.f();
    }
  }, ce.preconnect = function(_, m) {
    typeof _ == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, r.d.C(_, m));
  }, ce.prefetchDNS = function(_) {
    typeof _ == "string" && r.d.D(_);
  }, ce.preinit = function(_, m) {
    if (typeof _ == "string" && m && typeof m.as == "string") {
      var E = m.as, G = L(E, m.crossOrigin), D = typeof m.integrity == "string" ? m.integrity : void 0, X = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      E === "style" ? r.d.S(
        _,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: G,
          integrity: D,
          fetchPriority: X
        }
      ) : E === "script" && r.d.X(_, {
        crossOrigin: G,
        integrity: D,
        fetchPriority: X,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, ce.preinitModule = function(_, m) {
    if (typeof _ == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var E = L(
            m.as,
            m.crossOrigin
          );
          r.d.M(_, {
            crossOrigin: E,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && r.d.M(_);
  }, ce.preload = function(_, m) {
    if (typeof _ == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var E = m.as, G = L(E, m.crossOrigin);
      r.d.L(_, E, {
        crossOrigin: G,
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
  }, ce.preloadModule = function(_, m) {
    if (typeof _ == "string")
      if (m) {
        var E = L(m.as, m.crossOrigin);
        r.d.m(_, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: E,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else r.d.m(_);
  }, ce.requestFormReset = function(_) {
    r.d.r(_);
  }, ce.unstable_batchedUpdates = function(_, m) {
    return _(m);
  }, ce.useFormState = function(_, m, E) {
    return Y.H.useFormState(_, m, E);
  }, ce.useFormStatus = function() {
    return Y.H.useHostTransitionStatus();
  }, ce.version = "19.3.1", ce;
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
  if (Ch) return mu;
  Ch = 1;
  var f = ny(), v = Ff(), p = Xh();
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
  function H(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function B(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Y(t) {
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
          if (u === l) return Y(n), t;
          if (u === a) return Y(n), e;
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
  function E(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function G(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function D(t) {
    var e = [null, null], l = E(t);
    return l === null || X(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function X(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && X(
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
  function nt(t) {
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
  var j = null, $ = null;
  function Z(t, e, l) {
    return t === l ? !0 : t === e ? (j = t, !0) : !1;
  }
  function J(t, e, l) {
    return t === l ? ($ = t, !1) : t === e ? ($ !== null && (j = t), !0) : !1;
  }
  function ct(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function jt(t, e, l) {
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
  var F = Object.assign, q = /* @__PURE__ */ Symbol.for("react.element"), st = /* @__PURE__ */ Symbol.for("react.transitional.element"), Q = /* @__PURE__ */ Symbol.for("react.portal"), ft = /* @__PURE__ */ Symbol.for("react.fragment"), ut = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ct = /* @__PURE__ */ Symbol.for("react.profiler"), lt = /* @__PURE__ */ Symbol.for("react.consumer"), P = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), at = /* @__PURE__ */ Symbol.for("react.memo"), rt = /* @__PURE__ */ Symbol.for("react.lazy"), gt = /* @__PURE__ */ Symbol.for("react.activity"), ht = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), xt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), C = /* @__PURE__ */ Symbol.for("react.recoverable"), tt = Symbol.iterator;
  function I(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var w = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === w ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ft:
        return "Fragment";
      case Ct:
        return "Profiler";
      case ut:
        return "StrictMode";
      case R:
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
        case Q:
          return "Portal";
        case P:
          return t.displayName || "Context";
        case lt:
          return (t._context.displayName || "Context") + ".Consumer";
        case O:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case at:
          return e = t.displayName || null, e !== null ? e : ot(t.type) || "Memo";
        case rt:
          e = t._payload, t = t._init;
          try {
            return ot(t(e));
          } catch {
          }
      }
    return null;
  }
  var pt = Array.isArray, et = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, dt = p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ec = [], ja = -1;
  function Ze(t) {
    return { current: t };
  }
  function te(t) {
    0 > ja || (t.current = ec[ja], ec[ja] = null, ja--);
  }
  function Bt(t, e) {
    ja++, ec[ja] = t.current, t.current = e;
  }
  var Ke = Ze(null), bn = Ze(null), El = Ze(null), gu = Ze(null);
  function yu(t, e) {
    switch (Bt(El, e), Bt(bn, t), Bt(Ke, null), e.nodeType) {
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
    te(Ke), Bt(Ke, t);
  }
  function Na() {
    te(Ke), te(bn), te(El);
  }
  function lc(t) {
    var e = t.memoizedState;
    e !== null && (mn._currentValue = e.memoizedState, Bt(gu, t)), e = Ke.current;
    var l = Rm(e, t.type);
    e !== l && (Bt(bn, t), Bt(Ke, l));
  }
  function bu(t) {
    bn.current === t && (te(Ke), te(bn)), gu.current === t && (te(gu), mn._currentValue = nl);
  }
  var ac, If;
  function Tl(t) {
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
`), b = s.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === b.length)
          for (a = o.length - 1, n = b.length - 1; 1 <= a && 0 <= n && o[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== b[n]) {
                  var T = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", t.displayName)), T;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      nc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Tl(l) : "";
  }
  function n0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Tl(t.type);
      case 16:
        return Tl("Lazy");
      case 13:
        return t.child !== e && e !== null ? Tl("Suspense Fallback") : Tl("Suspense");
      case 19:
        return Tl("SuspenseList");
      case 0:
      case 15:
        return uc(t.type, !1);
      case 11:
        return uc(t.type.render, !1);
      case 1:
        return uc(t.type, !0);
      case 31:
        return Tl("Activity");
      case 30:
        return Tl("ViewTransition");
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
  var ic = Object.prototype.hasOwnProperty, cc = f.unstable_scheduleCallback, sc = f.unstable_cancelCallback, u0 = f.unstable_shouldYield, i0 = f.unstable_requestPaint, pe = f.unstable_now, c0 = f.unstable_getCurrentPriorityLevel, tr = f.unstable_ImmediatePriority, er = f.unstable_UserBlockingPriority, pu = f.unstable_NormalPriority, s0 = f.unstable_LowPriority, lr = f.unstable_IdlePriority, f0 = f.log, r0 = f.unstable_setDisableYieldValue, pn = null, Se = null;
  function jl(t) {
    if (typeof f0 == "function" && r0(t), Se && typeof Se.setStrictMode == "function")
      try {
        Se.setStrictMode(pn, t);
      } catch {
      }
  }
  var xe = Math.clz32 ? Math.clz32 : m0, o0 = Math.log, d0 = Math.LN2;
  function m0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (o0(t) / d0 | 0) | 0;
  }
  var Su = 256, xu = 262144, Eu = 4194304;
  function Pl(t) {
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
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = Pl(a) : (i &= s, i !== 0 ? n = Pl(i) : l || (l = s & ~t, l !== 0 && (n = Pl(l))))) : (s = a & ~u, s !== 0 ? n = Pl(s) : i !== 0 ? n = Pl(i) : l || (l = a & ~t, l !== 0 && (n = Pl(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Sn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ar(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - xe(l), n = 1 << a;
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
    var t = Eu;
    return Eu <<= 1, (Eu & 62914560) === 0 && (Eu = 4194304), t;
  }
  function fc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function xn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function v0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, b = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var T = 31 - xe(l), A = 1 << T;
      s[T] = 0, o[T] = -1;
      var g = b[T];
      if (g !== null)
        for (b[T] = null, T = 0; T < g.length; T++) {
          var x = g[T];
          x !== null && (x.lane &= -536870913);
        }
      l &= ~A;
    }
    a !== 0 && ur(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function ur(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - xe(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ir(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - xe(l), n = 1 << a;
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
    var t = dt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gh(t.type));
  }
  function fr(t, e) {
    var l = dt.p;
    try {
      return dt.p = t, e();
    } finally {
      dt.p = l;
    }
  }
  var ul = Math.random().toString(36).slice(2), ee = "__reactFiber$" + ul, me = "__reactProps$" + ul, za = "__reactContainer$" + ul, rr = "__reactEvents$" + ul, g0 = "__reactListeners$" + ul, y0 = "__reactHandles$" + ul, or = "__reactResources$" + ul, En = "__reactMarker$" + ul, ju = "__reactLoad$" + ul;
  function Nu(t) {
    delete t[ee], delete t[me], delete t[g0], delete t[y0];
  }
  function ta(t) {
    var e;
    if (e = t[ee]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[za] || l[ee]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Wm(t); t !== null; ) {
            if (l = t[ee]) return l;
            t = Wm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Aa(t) {
    if (t = t[ee] || t[za]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Tn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Ma(t) {
    var e = t[or];
    return e || (e = t[or] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Wt(t) {
    t[En] = !0;
  }
  function dr(t) {
    t[ju] = void 0;
  }
  var mr = /* @__PURE__ */ new Set(), hr = {};
  function ea(t, e) {
    Oa(t, e), Oa(t + "Capture", e);
  }
  function Oa(t, e) {
    for (hr[t] = e, t = 0; t < e.length; t++)
      mr.add(e[t]);
  }
  var b0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vr = {}, gr = {};
  function p0(t) {
    return ic.call(gr, t) ? !0 : ic.call(vr, t) ? !1 : b0.test(t) ? gr[t] = !0 : (vr[t] = !0, !1);
  }
  var Mt = !1;
  function yr() {
    var t = Mt;
    return Mt = !1, t;
  }
  function zu(t, e, l) {
    if (p0(e))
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
  function br(t) {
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
      var e = br(t) ? "checked" : "value";
      t._valueTracker = S0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function pr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = br(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var x0 = /[\n"\\]/g;
  function _e(t) {
    return t.replace(
      x0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mc(t, e, l, a, n, u, i, s) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ee(e)) : t.value !== "" + Ee(e) && (t.value = "" + Ee(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? hc(t, Ee(t.value)) : hc(t, Ee(e)) : l != null ? hc(t, Ee(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + Ee(s) : t.removeAttribute("name");
  }
  function Sr(t, e, l, a, n, u, i, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        dc(t);
        return;
      }
      l = l != null ? "" + Ee(l) : "", e = e != null ? "" + Ee(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), dc(t);
  }
  function hc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function _a(t, e, l, a) {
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
  function xr(t, e, l) {
    if (e != null && (e = "" + Ee(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ee(l) : "";
  }
  function Er(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (pt(a)) {
          if (1 < a.length) throw Error(r(93));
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
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Mt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Tr(t, n, a), Mt = !0);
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
  function Mu(t) {
    return j0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Je() {
  }
  var gc = null;
  function yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Da = null, Ra = null;
  function Nr(t) {
    var e = Aa(t);
    if (e && (t = e.stateNode)) {
      var l = t[me] || null;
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
              'input[name="' + _e(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[me] || null;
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
              a = l[e], a.form === t.form && pr(a);
          }
          break t;
        case "textarea":
          xr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && _a(t, !!l.multiple, e, !1);
      }
    }
  }
  var bc = !1;
  function zr(t, e, l) {
    if (bc) return t(e, l);
    bc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (bc = !1, (Da !== null || Ra !== null) && (Mi(), Da && (e = Da, t = Ra, Ra = Da = null, Nr(e), t)))
        for (e = 0; e < t.length; e++) Nr(t[e]);
    }
  }
  function jn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[me] || null;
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
  var cl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), pc = !1;
  if (cl)
    try {
      var Nn = {};
      Object.defineProperty(Nn, "passive", {
        get: function() {
          pc = !0;
        }
      }), window.addEventListener("test", Nn, Nn), window.removeEventListener("test", Nn, Nn);
    } catch {
      pc = !1;
    }
  var Nl = null, Sc = null, Ou = null;
  function Ar() {
    if (Ou) return Ou;
    var t, e = Sc, l = e.length, a, n = "value" in Nl ? Nl.value : Nl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Ou = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function _u(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Cu() {
    return !0;
  }
  function Mr() {
    return !1;
  }
  function fe(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Cu : Mr, this.isPropagationStopped = Mr, this;
    }
    return F(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Cu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Cu);
      },
      persist: function() {
      },
      isPersistent: Cu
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
  }, Du = fe(zl), zn = F({}, zl, { view: 0, detail: 0 }), N0 = fe(zn), xc, Ec, An, Ru = F({}, zn, {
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
      return "movementX" in t ? t.movementX : (t !== An && (An && t.type === "mousemove" ? (xc = t.screenX - An.screenX, Ec = t.screenY - An.screenY) : Ec = xc = 0, An = t), xc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ec;
    }
  }), Or = fe(Ru), z0 = F({}, Ru, { dataTransfer: 0 }), A0 = fe(z0), M0 = F({}, zn, { relatedTarget: 0 }), Tc = fe(M0), O0 = F({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _0 = fe(O0), C0 = F({}, zl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), D0 = fe(C0), R0 = F({}, zl, { data: 0 }), _r = fe(R0), U0 = {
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
  }, w0 = {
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
  function B0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = H0[t]) ? !!e[t] : !1;
  }
  function jc() {
    return B0;
  }
  var Y0 = F({}, zn, {
    key: function(t) {
      if (t.key) {
        var e = U0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = _u(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? w0[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? _u(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? _u(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), L0 = fe(Y0), q0 = F({}, Ru, {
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
  }), Cr = fe(q0), G0 = F({}, zl, { submitter: 0 }), X0 = fe(G0), Q0 = F({}, zn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), V0 = fe(Q0), Z0 = F({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), K0 = fe(Z0), J0 = F({}, Ru, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), k0 = fe(J0), F0 = F({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), W0 = fe(F0), $0 = [9, 13, 27, 32], Nc = cl && "CompositionEvent" in window, Mn = null;
  cl && "documentMode" in document && (Mn = document.documentMode);
  var I0 = cl && "TextEvent" in window && !Mn, Dr = cl && (!Nc || Mn && 8 < Mn && 11 >= Mn), Rr = " ", Ur = !1;
  function wr(t, e) {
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
  var Ua = !1;
  function P0(t, e) {
    switch (t) {
      case "compositionend":
        return Hr(e);
      case "keypress":
        return e.which !== 32 ? null : (Ur = !0, Rr);
      case "textInput":
        return t = e.data, t === Rr && Ur ? null : t;
      default:
        return null;
    }
  }
  function tv(t, e) {
    if (Ua)
      return t === "compositionend" || !Nc && wr(t, e) ? (t = Ar(), Ou = Sc = Nl = null, Ua = !1, t) : null;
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
  function Br(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!ev[t.type] : e === "textarea";
  }
  function Yr(t, e, l, a) {
    Da ? Ra ? Ra.push(a) : Ra = [a] : Da = a, e = Ui(e, "onChange"), 0 < e.length && (l = new Du(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var On = null, _n = null;
  function lv(t) {
    zm(t, 0);
  }
  function Uu(t) {
    var e = Tn(t);
    if (pr(e)) return t;
  }
  function Lr(t, e) {
    if (t === "change") return e;
  }
  var qr = !1;
  if (cl) {
    var zc;
    if (cl) {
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
    On && (On.detachEvent("onpropertychange", Qr), _n = On = null);
  }
  function Qr(t) {
    if (t.propertyName === "value" && Uu(_n)) {
      var e = [];
      Yr(
        e,
        _n,
        t,
        yc(t)
      ), zr(lv, e);
    }
  }
  function av(t, e, l) {
    t === "focusin" ? (Xr(), On = e, _n = l, On.attachEvent("onpropertychange", Qr)) : t === "focusout" && Xr();
  }
  function nv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Uu(_n);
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
  var Te = typeof Object.is == "function" ? Object.is : cv;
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
  var sv = cl && "documentMode" in document && 11 >= document.documentMode, wa = null, _c = null, Dn = null, Cc = !1;
  function kr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Cc || wa == null || wa !== Mc(a) || (a = wa, "selectionStart" in a && Oc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Dn && Cn(Dn, a) || (Dn = a, a = Ui(_c, "onSelect"), 0 < a.length && (e = new Du(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = wa)));
  }
  function la(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ha = {
    animationend: la("Animation", "AnimationEnd"),
    animationiteration: la("Animation", "AnimationIteration"),
    animationstart: la("Animation", "AnimationStart"),
    transitionrun: la("Transition", "TransitionRun"),
    transitionstart: la("Transition", "TransitionStart"),
    transitioncancel: la("Transition", "TransitionCancel"),
    transitionend: la("Transition", "TransitionEnd")
  }, Dc = {}, Fr = {};
  cl && (Fr = document.createElement("div").style, "AnimationEvent" in window || (delete Ha.animationend.animation, delete Ha.animationiteration.animation, delete Ha.animationstart.animation), "TransitionEvent" in window || delete Ha.transitionend.transition);
  function aa(t) {
    if (Dc[t]) return Dc[t];
    if (!Ha[t]) return t;
    var e = Ha[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Fr)
        return Dc[t] = e[l];
    return t;
  }
  var Wr = aa("animationend"), $r = aa("animationiteration"), Ir = aa("animationstart"), fv = aa("transitionrun"), rv = aa("transitionstart"), ov = aa("transitioncancel"), Pr = aa("transitionend"), to = /* @__PURE__ */ new Map(), Rc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rc.push("scrollEnd");
  function Le(t, e) {
    to.set(t, e), ea(e, [t]);
  }
  var dv = 0;
  function sl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Qe.identifierPrefix;
    var l = dv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function eo(t) {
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
  function fl(t, e) {
    return t = eo(t), e = eo(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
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
  function Hu() {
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
      u !== 0 && lo(l, n, u);
    }
  }
  function Bu(t, e, l, a) {
    Ce[Ba++] = t, Ce[Ba++] = e, Ce[Ba++] = l, Ce[Ba++] = a, Uc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function wc(t, e, l, a) {
    return Bu(t, e, l, a), Yu(t);
  }
  function na(t, e) {
    return Bu(t, null, null, e), Yu(t);
  }
  function lo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - xe(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Yu(t) {
    if (50 < tu)
      throw tu = 0, Ai = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ya = {};
  function mv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function he(t, e, l, a) {
    return new mv(t, e, l, a);
  }
  function Hc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function rl(t, e) {
    var l = t.alternate;
    return l === null ? (l = he(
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
  function Lu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Hc(a) && (i = 1);
    else if (typeof a == "string")
      i = Gg(
        t,
        l,
        Ke.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = he(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case ft:
          return ua(l.children, n, u, e);
        case ut:
          i = 8, n |= 24;
          break;
        case Ct:
          return t = he(12, l, e, n | 2), t.elementType = Ct, t.lanes = u, t;
        case R:
          return t = he(13, l, e, n), t.elementType = R, t.lanes = u, t;
        case K:
          return t = he(19, l, e, n), t.elementType = K, t.lanes = u, t;
        case ht:
        case d:
          return t = n | 32, t = he(30, l, e, t), t.elementType = d, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case P:
                i = 10;
                break t;
              case lt:
                i = 9;
                break t;
              case O:
                i = 11;
                break t;
              case at:
                i = 14;
                break t;
              case rt:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = he(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function ua(t, e, l, a) {
    return t = he(7, t, a, e), t.lanes = l, t;
  }
  function Bc(t, e, l) {
    return t = he(6, t, null, e), t.lanes = l, t;
  }
  function no(t) {
    var e = he(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Yc(t, e, l) {
    return e = he(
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
  function De(t, e) {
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
  var La = [], qa = 0, qu = null, Rn = 0, Re = [], Ue = 0, Al = null, ke = 1, Fe = "";
  function ol(t, e) {
    La[qa++] = Rn, La[qa++] = qu, qu = t, Rn = e;
  }
  function io(t, e, l) {
    Re[Ue++] = ke, Re[Ue++] = Fe, Re[Ue++] = Al, Al = t;
    var a = ke;
    t = Fe;
    var n = 32 - xe(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - xe(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, ke = 1 << 32 - xe(e) + n | l << n | a, Fe = u + t;
    } else
      ke = 1 << u | l << n | a, Fe = t;
  }
  function Gu(t) {
    t.return !== null && (ol(t, 1), io(t, 1, 0));
  }
  function Lc(t) {
    for (; t === qu; )
      qu = La[--qa], La[qa] = null, Rn = La[--qa], La[qa] = null;
    for (; t === Al; )
      Al = Re[--Ue], Re[Ue] = null, Fe = Re[--Ue], Re[Ue] = null, ke = Re[--Ue], Re[Ue] = null;
  }
  function co(t, e) {
    Re[Ue++] = ke, Re[Ue++] = Fe, Re[Ue++] = Al, ke = e.id, Fe = e.overflow, Al = t;
  }
  var $t = null, Yt = null, St = !1, Ml = null, we = !1, qc = Error(r(519));
  function Ol(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Un(De(e, t)), qc;
  }
  function so(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ee] = t, e[me] = a, l) {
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
        for (l = 0; l < lu.length; l++)
          Tt(lu[l], e);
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
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || _m(e.textContent, l) ? (a.popover != null && (Tt("beforetoggle", e), Tt("toggle", e)), a.onScroll != null && Tt("scroll", e), a.onScrollEnd != null && Tt("scrollend", e), a.onClick != null && (e.onclick = Je), e = !0) : e = !1, e || Ol(t, !0);
  }
  function Xu(t) {
    for ($t = t.return; $t; )
      switch ($t.tag) {
        case 5:
        case 31:
        case 13:
          we = !1;
          return;
        case 27:
        case 3:
          we = !0;
          return;
        default:
          $t = $t.return;
      }
  }
  function Ga(t) {
    if (t !== $t) return !1;
    if (!St) return Xu(t), St = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || yf(t.type, t.memoizedProps)), l = !l), l && Yt && Ol(t), Xu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Yt = Fm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Yt = Fm(t);
    } else
      e === 27 ? (e = Yt, Zl(t.type) ? (t = zf, zf = null, Yt = t) : Yt = e) : Yt = $t ? Be(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ia() {
    Yt = $t = null, St = !1;
  }
  function Gc() {
    var t = Ml;
    return t !== null && (ye === null ? ye = t : ye.push.apply(
      ye,
      t
    ), Ml = null), t;
  }
  function Un(t) {
    Ml === null ? Ml = [t] : Ml.push(t);
  }
  var Xc = Ze(null), ca = null, dl = null;
  function _l(t, e, l) {
    Bt(Xc, e._currentValue), e._currentValue = l;
  }
  function ml(t) {
    t._currentValue = Xc.current, te(Xc);
  }
  function Qu(t, e, l) {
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
              u.lanes |= l, s = u.alternate, s !== null && (s.lanes |= l), Qu(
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
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Qu(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), Qu(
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
  function sa(t, e, l, a) {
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
          Te(n.pendingProps.value, i.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === gu.current) {
        if (i = n.alternate, i === null) throw Error(r(387));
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
  function Vu(t) {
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
    ca = t, dl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function le(t) {
    return fo(ca, t);
  }
  function Zu(t, e) {
    return ca === null && fa(t), fo(t, e);
  }
  function fo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, dl === null) {
      if (t === null) throw Error(r(308));
      dl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else dl = dl.next = e;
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
  }, vv = f.unstable_scheduleCallback, gv = f.unstable_NormalPriority, Zt = {
    $$typeof: P,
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
  function wn(t) {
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
  var Hn = null;
  function yv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Bn = null, Zc = 0, ra = 0, Xa = null;
  function bv(t, e) {
    if (Bn === null) {
      var l = Bn = [];
      Zc = 0, ra = sf(), Xa = {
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
    if (--Zc === 0 && (Hn = null, Bn !== null)) {
      Xa !== null && (Xa.status = "fulfilled");
      var t = Bn;
      Bn = null, ra = 0, Xa = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function pv(t, e) {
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
  var mo = et.S;
  et.S = function(t, e) {
    if (um = pe(), typeof e == "object" && e !== null && typeof e.then == "function" && bv(t, e), Hn !== null)
      for (var l = cn; l !== null; )
        ro(l, Hn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = cn; a !== null; )
        ro(a, l), a = a.next;
      if (ra !== 0) {
        a = Hn, a === null && (a = Hn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    mo !== null && mo(t, e);
  };
  var oa = Ze(null);
  function Kc() {
    var t = oa.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function Ku(t, e) {
    e === null ? Bt(oa, oa.current) : Bt(oa, e.pool);
  }
  function ho() {
    var t = Kc();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Qa = Error(r(460)), Jc = Error(r(474)), Ju = Error(r(542)), ku = { then: function() {
  } };
  function vo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function go(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Je, Je), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, bo(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Je, Je);
        else {
          if (t = Ht, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, bo(t), t;
        }
        throw ma = e, Qa;
    }
  }
  function da(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ma = l, Qa) : l;
    }
  }
  var ma = null;
  function yo() {
    if (ma === null) throw Error(r(459));
    var t = ma;
    return ma = null, t;
  }
  function bo(t) {
    if (t === Qa || t === Ju)
      throw Error(r(483));
  }
  var Va = null, Yn = 0;
  function Fu(t) {
    var e = Yn;
    return Yn += 1, Va === null && (Va = []), go(Va, t, e);
  }
  function Cl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Wu(t, e) {
    throw e.$$typeof === q ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function po(t) {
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
      return y = rl(y, h), y.index = 0, y.sibling = null, y;
    }
    function u(y, h, S) {
      return y.index = S, t ? (S = y.alternate, S !== null ? (S = S.index, S < h ? (y.flags |= 2, h) : S) : (y.flags |= 134217730, h)) : (y.flags |= 1048576, h);
    }
    function i(y) {
      return t && y.alternate === null && (y.flags |= 134217730), y;
    }
    function s(y, h, S, z) {
      return h === null || h.tag !== 6 ? (h = Bc(S, y.mode, z), h.return = y, h) : (h = n(h, S), h.return = y, h);
    }
    function o(y, h, S, z) {
      var k = S.type;
      return k === ft ? (y = T(
        y,
        h,
        S.props.children,
        z,
        S.key
      ), Cl(y, S), y) : h !== null && (h.elementType === k || typeof k == "object" && k !== null && k.$$typeof === rt && da(k) === h.type) ? (h = n(h, S.props), Cl(h, S), h.return = y, h) : (h = Lu(
        S.type,
        S.key,
        S.props,
        null,
        y.mode,
        z
      ), Cl(h, S), h.return = y, h);
    }
    function b(y, h, S, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== S.containerInfo || h.stateNode.implementation !== S.implementation ? (h = Yc(S, y.mode, z), h.return = y, h) : (h = n(h, S.children || []), h.return = y, h);
    }
    function T(y, h, S, z, k) {
      return h === null || h.tag !== 7 ? (h = ua(
        S,
        y.mode,
        z,
        k
      ), h.return = y, h) : (h = n(h, S), h.return = y, h);
    }
    function A(y, h, S) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Bc(
          "" + h,
          y.mode,
          S
        ), h.return = y, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case st:
            return S = Lu(
              h.type,
              h.key,
              h.props,
              null,
              y.mode,
              S
            ), Cl(S, h), S.return = y, S;
          case Q:
            return h = Yc(
              h,
              y.mode,
              S
            ), h.return = y, h;
          case rt:
            return h = da(h), A(y, h, S);
        }
        if (pt(h) || I(h))
          return h = ua(
            h,
            y.mode,
            S,
            null
          ), h.return = y, h;
        if (typeof h.then == "function")
          return A(y, Fu(h), S);
        if (h.$$typeof === P)
          return A(
            y,
            Zu(y, h),
            S
          );
        Wu(y, h);
      }
      return null;
    }
    function g(y, h, S, z) {
      var k = h !== null ? h.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return k !== null ? null : s(y, h, "" + S, z);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case st:
            return S.key === k ? o(y, h, S, z) : null;
          case Q:
            return S.key === k ? b(y, h, S, z) : null;
          case rt:
            return S = da(S), g(y, h, S, z);
        }
        if (pt(S) || I(S))
          return k !== null ? null : T(y, h, S, z, null);
        if (typeof S.then == "function")
          return g(
            y,
            h,
            Fu(S),
            z
          );
        if (S.$$typeof === P)
          return g(
            y,
            h,
            Zu(y, S),
            z
          );
        Wu(y, S);
      }
      return null;
    }
    function x(y, h, S, z, k) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return y = y.get(S) || null, s(h, y, "" + z, k);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case st:
            return y = y.get(
              z.key === null ? S : z.key
            ) || null, o(h, y, z, k);
          case Q:
            return y = y.get(
              z.key === null ? S : z.key
            ) || null, b(h, y, z, k);
          case rt:
            return z = da(z), x(
              y,
              h,
              S,
              z,
              k
            );
        }
        if (pt(z) || I(z))
          return y = y.get(S) || null, T(h, y, z, k, null);
        if (typeof z.then == "function")
          return x(
            y,
            h,
            S,
            Fu(z),
            k
          );
        if (z.$$typeof === P)
          return x(
            y,
            h,
            S,
            Zu(h, z),
            k
          );
        Wu(h, z);
      }
      return null;
    }
    function V(y, h, S, z) {
      for (var k = null, zt = null, it = h, mt = h = 0, kt = null; it !== null && mt < S.length; mt++) {
        it.index > mt ? (kt = it, it = null) : kt = it.sibling;
        var At = g(
          y,
          it,
          S[mt],
          z
        );
        if (At === null) {
          it === null && (it = kt);
          break;
        }
        t && it && At.alternate === null && e(y, it), h = u(At, h, mt), zt === null ? k = At : zt.sibling = At, zt = At, it = kt;
      }
      if (mt === S.length)
        return l(y, it), St && ol(y, mt), k;
      if (it === null) {
        for (; mt < S.length; mt++)
          it = A(y, S[mt], z), it !== null && (h = u(
            it,
            h,
            mt
          ), zt === null ? k = it : zt.sibling = it, zt = it);
        return St && ol(y, mt), k;
      }
      for (it = a(it); mt < S.length; mt++)
        kt = x(
          it,
          y,
          mt,
          S[mt],
          z
        ), kt !== null && (t && (At = kt.alternate, At !== null && it.delete(At.key === null ? mt : At.key)), h = u(
          kt,
          h,
          mt
        ), zt === null ? k = kt : zt.sibling = kt, zt = kt);
      return t && it.forEach(function(Wl) {
        return e(y, Wl);
      }), St && ol(y, mt), k;
    }
    function W(y, h, S, z) {
      if (S == null) throw Error(r(151));
      for (var k = null, zt = null, it = h, mt = h = 0, kt = null, At = S.next(); it !== null && !At.done; mt++, At = S.next()) {
        it.index > mt ? (kt = it, it = null) : kt = it.sibling;
        var Wl = g(y, it, At.value, z);
        if (Wl === null) {
          it === null && (it = kt);
          break;
        }
        t && it && Wl.alternate === null && e(y, it), h = u(Wl, h, mt), zt === null ? k = Wl : zt.sibling = Wl, zt = Wl, it = kt;
      }
      if (At.done)
        return l(y, it), St && ol(y, mt), k;
      if (it === null) {
        for (; !At.done; mt++, At = S.next())
          At = A(y, At.value, z), At !== null && (h = u(At, h, mt), zt === null ? k = At : zt.sibling = At, zt = At);
        return St && ol(y, mt), k;
      }
      for (it = a(it); !At.done; mt++, At = S.next())
        At = x(it, y, mt, At.value, z), At !== null && (t && (kt = At.alternate, kt !== null && it.delete(
          kt.key === null ? mt : kt.key
        )), h = u(At, h, mt), zt === null ? k = At : zt.sibling = At, zt = At);
      return t && it.forEach(function(Pg) {
        return e(y, Pg);
      }), St && ol(y, mt), k;
    }
    function bt(y, h, S, z) {
      if (typeof S == "object" && S !== null && S.type === ft && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case st:
            t: {
              for (var k = S.key; h !== null; ) {
                if (h.key === k) {
                  if (k = S.type, k === ft) {
                    if (h.tag === 7) {
                      l(
                        y,
                        h.sibling
                      ), z = n(
                        h,
                        S.props.children
                      ), Cl(z, S), z.return = y, y = z;
                      break t;
                    }
                  } else if (h.elementType === k || typeof k == "object" && k !== null && k.$$typeof === rt && da(k) === h.type) {
                    l(
                      y,
                      h.sibling
                    ), z = n(h, S.props), Cl(z, S), z.return = y, y = z;
                    break t;
                  }
                  l(y, h);
                  break;
                } else e(y, h);
                h = h.sibling;
              }
              S.type === ft ? (z = ua(
                S.props.children,
                y.mode,
                z,
                S.key
              ), Cl(z, S), z.return = y, y = z) : (z = Lu(
                S.type,
                S.key,
                S.props,
                null,
                y.mode,
                z
              ), Cl(z, S), z.return = y, y = z);
            }
            return i(y);
          case Q:
            t: {
              for (k = S.key; h !== null; ) {
                if (h.key === k)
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
              z = Yc(S, y.mode, z), z.return = y, y = z;
            }
            return i(y);
          case rt:
            return S = da(S), bt(
              y,
              h,
              S,
              z
            );
        }
        if (pt(S))
          return V(
            y,
            h,
            S,
            z
          );
        if (I(S)) {
          if (k = I(S), typeof k != "function") throw Error(r(150));
          return S = k.call(S), W(
            y,
            h,
            S,
            z
          );
        }
        if (typeof S.then == "function")
          return bt(
            y,
            h,
            Fu(S),
            z
          );
        if (S.$$typeof === P)
          return bt(
            y,
            h,
            Zu(y, S),
            z
          );
        Wu(y, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, h !== null && h.tag === 6 ? (l(y, h.sibling), z = n(h, S), z.return = y, y = z) : (l(y, h), z = Bc(S, y.mode, z), z.return = y, y = z), i(y)) : l(y, h);
    }
    return function(y, h, S, z) {
      try {
        Yn = 0;
        var k = bt(
          y,
          h,
          S,
          z
        );
        return Va = null, k;
      } catch (it) {
        if (it === Qa || it === Ju) throw it;
        var zt = he(29, it, null, y.mode);
        return zt.lanes = z, zt.return = y, zt;
      }
    };
  }
  var ha = po(!0), So = po(!1), Dl = !1;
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
  function Rl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ul(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ot & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Yu(t), lo(t, null, l), e;
    }
    return Bu(t, a, e, l), Yu(t);
  }
  function Ln(t, e, l) {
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
  function qn() {
    if ($c) {
      var t = Xa;
      if (t !== null) throw t;
    }
  }
  function Gn(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Dl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, b = o.next;
      o.next = null, i === null ? u = b : i.next = b, i = o;
      var T = t.alternate;
      T !== null && (T = T.updateQueue, s = T.lastBaseUpdate, s !== i && (s === null ? T.firstBaseUpdate = b : s.next = b, T.lastBaseUpdate = o));
    }
    if (u !== null) {
      var A = n.baseState;
      i = 0, T = b = o = null, s = u;
      do {
        var g = s.lane & -536870913, x = g !== s.lane;
        if (x ? (Nt & g) === g : (a & g) === g) {
          g !== 0 && g === ra && ($c = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, W = s;
            g = e;
            var bt = l;
            switch (W.tag) {
              case 1:
                if (V = W.payload, typeof V == "function") {
                  A = V.call(bt, A, g);
                  break t;
                }
                A = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = W.payload, g = typeof V == "function" ? V.call(bt, A, g) : V, g == null) break t;
                A = F({}, A, g);
                break t;
              case 2:
                Dl = !0;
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
          }, T === null ? (b = T = x, o = A) : T = T.next = x, i |= g;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          x = s, s = x.next, x.next = null, n.lastBaseUpdate = x, n.shared.pending = null;
        }
      } while (!0);
      T === null && (o = A), n.baseState = o, n.firstBaseUpdate = b, n.lastBaseUpdate = T, u === null && (n.shared.lanes = 0), Gl |= i, t.lanes = i, t.memoizedState = A;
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
  var wl = Ze(null), $u = Ze(0);
  function To(t, e) {
    t = bl, Bt($u, t), Bt(wl, e), bl = t | e.baseLanes;
  }
  function Ic() {
    Bt($u, bl), Bt(wl, wl.current);
  }
  function Pc() {
    bl = $u.current, te(wl), te($u);
  }
  var ae = Ze(null), se = null;
  function Hl(t) {
    var e = t.alternate;
    Bt(ne, ne.current & 1), Bt(ae, t), se === null && (e === null || wl.current !== null || e.memoizedState !== null) && (se = t);
  }
  function ts(t) {
    Bt(ne, ne.current), Bt(ae, t), se === null && (se = t);
  }
  function jo(t) {
    t.tag === 22 ? (Bt(ne, ne.current), Bt(ae, t), se === null && (se = t)) : Bl();
  }
  function Bl() {
    Bt(ne, ne.current), Bt(ae, ae.current);
  }
  function je(t) {
    te(ae), se === t && (se = null), te(ne);
  }
  var ne = Ze(0);
  function Xn(t, e) {
    Bt(ae, ae.current), Bt(ne, e);
  }
  function es(t) {
    te(ne), te(ae), se === t && (se = null);
  }
  function Iu(t) {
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
  var hl = 0, yt = null, wt = null, Kt = null, Pu = !1, Za = !1, va = !1, ti = 0, Qn = 0, Ka = null, Sv = 0;
  function Xt() {
    throw Error(r(321));
  }
  function ls(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Te(t[l], e[l])) return !1;
    return !0;
  }
  function as(t, e, l, a, n, u) {
    return hl = u, yt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, et.H = t === null || t.memoizedState === null ? cd : sd, va = !1, u = l(a, n), va = !1, Za && (u = zo(
      e,
      l,
      a,
      n
    )), No(t), u;
  }
  function No(t) {
    et.H = ci;
    var e = wt !== null && wt.next !== null;
    if (hl = 0, Kt = wt = yt = null, Pu = !1, Qn = 0, Ka = null, e) throw Error(r(300));
    t === null || Jt || (t = t.dependencies, t !== null && Vu(t) && (Jt = !0));
  }
  function zo(t, e, l, a) {
    yt = t;
    var n = 0;
    do {
      if (Za && (Ka = null), Qn = 0, Za = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Kt = wt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      et.H = Mv, u = e(l, a);
    } while (Za);
    return u;
  }
  function xv() {
    var t = et.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vn(e) : e, t = t.useState()[0], (wt !== null ? wt.memoizedState : null) !== t && (yt.flags |= 1024), e;
  }
  function ns() {
    var t = ti !== 0;
    return ti = 0, t;
  }
  function us(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function is(t) {
    if (Pu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Pu = !1;
    }
    hl = 0, Kt = wt = yt = null, Za = !1, Qn = ti = 0, Ka = null;
  }
  function re() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Kt === null ? yt.memoizedState = Kt = t : Kt = Kt.next = t, Kt;
  }
  function Vt() {
    if (wt === null) {
      var t = yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = wt.next;
    var e = Kt === null ? yt.memoizedState : Kt.next;
    if (e !== null)
      Kt = e, wt = t;
    else {
      if (t === null)
        throw yt.alternate === null ? Error(r(467)) : Error(r(310));
      wt = t, t = {
        memoizedState: wt.memoizedState,
        baseState: wt.baseState,
        baseQueue: wt.baseQueue,
        queue: wt.queue,
        next: null
      }, Kt === null ? yt.memoizedState = Kt = t : Kt = Kt.next = t;
    }
    return Kt;
  }
  function ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vn(t) {
    var e = Qn;
    return Qn += 1, Ka === null && (Ka = []), t = go(Ka, t, e), e = yt, (Kt === null ? e.memoizedState : Kt.next) === null && (e = e.alternate, et.H = e === null || e.memoizedState === null ? cd : sd), t;
  }
  function li(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vn(t);
      if (t.$$typeof === C) return;
      if (t.$$typeof === P) return le(t);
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ei(), yt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = xt;
    return e.index++, l;
  }
  function vl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ai(t) {
    var e = Vt();
    return ss(e, wt, t);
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
      var s = i = null, o = null, b = e, T = !1;
      do {
        var A = b.lane & -536870913;
        if (A !== b.lane ? (Nt & A) === A : (hl & A) === A) {
          var g = b.revertLane;
          if (g === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), A === ra && (T = !0);
          else if ((hl & g) === g) {
            b = b.next, g === ra && (T = !0);
            continue;
          } else
            A = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, o === null ? (s = o = A, i = u) : o = o.next = A, yt.lanes |= g, Gl |= g;
          A = b.action, va && l(u, A), u = b.hasEagerState ? b.eagerState : l(u, A);
        } else
          g = {
            lane: A,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, o === null ? (s = o = g, i = u) : o = o.next = g, yt.lanes |= A, Gl |= A;
        b = b.next;
      } while (b !== null && b !== e);
      if (o === null ? i = u : o.next = s, !Te(u, t.memoizedState) && (Jt = !0, T && (l = Xa, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function fs(t) {
    var e = Vt(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Te(u, e.memoizedState) || (Jt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Ao(t, e, l) {
    var a = yt, n = Vt(), u = St;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var i = !Te(
      (wt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Jt = !0), n = n.queue, ds(_o.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Kt !== null && (Kt.memoizedState.tag & 1) !== 0, Ja(
      t ? 9 : 8,
      { destroy: void 0 },
      Oo.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Ht === null) throw Error(r(349));
      u || (hl & 127) !== 0 || Mo(a, e, l);
    }
    return l;
  }
  function Mo(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = yt.updateQueue, e === null ? (e = ei(), yt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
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
      return !Te(t, l);
    } catch {
      return !0;
    }
  }
  function Do(t) {
    var e = na(t, 2);
    e !== null && be(e, t, 2);
  }
  function rs(t) {
    var e = re();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), va) {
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
  function Ro(t, e, l, a) {
    return t.baseState = l, ss(
      t,
      wt,
      typeof a == "function" ? a : vl
    );
  }
  function Ev(t, e, l, a, n) {
    if (ii(t)) throw Error(r(485));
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
      et.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Uo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Uo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = et.T, i = {};
      i.types = u !== null ? u.types : null, et.T = i;
      try {
        var s = l(n, a), o = et.S;
        o !== null && o(i, s), wo(t, e, s);
      } catch (b) {
        os(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), et.T = u;
      }
    } else
      try {
        u = l(n, a), wo(t, e, u);
      } catch (b) {
        os(t, e, b);
      }
  }
  function wo(t, e, l) {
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
    e.status = "fulfilled", e.value = l, Bo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Uo(t, l)));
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
      var l = Ht.formState;
      if (l !== null) {
        t: {
          var a = yt;
          if (St) {
            if (Yt) {
              e: {
                for (var n = Yt, u = we; n.nodeType !== 8; ) {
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
                Yt = Be(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Ol(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = re(), l.memoizedState = l.baseState = e, a = {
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
    ), a = re(), n = {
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
    var e = Vt();
    return Go(e, wt, t);
  }
  function Go(t, e, l) {
    if (e = ss(
      t,
      e,
      Yo
    )[0], t = ai(vl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Vn(e);
      } catch (i) {
        throw i === Qa ? Ju : i;
      }
    else a = e;
    e = Vt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (yt.flags |= 2048, Ja(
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
    var e = Vt(), l = wt;
    if (l !== null)
      return Go(e, l, t);
    Vt(), e = e.memoizedState, l = Vt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ja(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = yt.updateQueue, e === null && (e = ei(), yt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Qo() {
    return Vt().memoizedState;
  }
  function ni(t, e, l, a) {
    var n = re();
    yt.flags |= t, n.memoizedState = Ja(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ui(t, e, l, a) {
    var n = Vt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    wt !== null && a !== null && ls(a, wt.memoizedState.deps) ? n.memoizedState = Ja(e, u, l, a) : (yt.flags |= t, n.memoizedState = Ja(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Vo(t, e) {
    ni(8390656, 8, t, e);
  }
  function ds(t, e) {
    ui(2048, 8, t, e);
  }
  function jv(t) {
    yt.flags |= 4;
    var e = yt.updateQueue;
    if (e === null)
      e = ei(), yt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Zo(t) {
    var e = Vt().memoizedState;
    return jv({ ref: e, nextImpl: t }), function() {
      if ((Ot & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Ko(t, e) {
    return ui(4, 2, t, e);
  }
  function Jo(t, e) {
    return ui(4, 4, t, e);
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
    l = l != null ? l.concat([t]) : null, ui(4, 4, ko.bind(null, e, t), l);
  }
  function ms() {
  }
  function Wo(t, e) {
    var l = Vt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ls(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function $o(t, e) {
    var l = Vt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ls(e, a[1]))
      return a[0];
    if (a = t(), va) {
      jl(!0);
      try {
        t();
      } finally {
        jl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function hs(t, e, l) {
    return l === void 0 || (hl & 1073741824) !== 0 && (Nt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = cm(), yt.lanes |= t, Gl |= t, l);
  }
  function Io(t, e, l, a) {
    return Te(l, e) ? l : wl.current !== null ? (t = hs(t, l, a), Te(t, e) || (Jt = !0), t) : (hl & 106) === 0 || (hl & 1073741824) !== 0 && (Nt & 261930) === 0 ? (Jt = !0, t.memoizedState = l) : (t = cm(), yt.lanes |= t, Gl |= t, e);
  }
  function Po(t, e, l, a, n) {
    var u = dt.p;
    dt.p = u !== 0 && 8 > u ? u : 8;
    var i = et.T, s = {};
    s.types = i !== null ? i.types : null, et.T = s, ys(t, !1, e, l);
    try {
      var o = n(), b = et.S;
      if (b !== null && b(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var T = pv(
          o,
          a
        );
        Zn(
          t,
          e,
          T,
          Me(t)
        );
      } else
        Zn(
          t,
          e,
          a,
          Me(t)
        );
    } catch (A) {
      Zn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: A },
        Me()
      );
    } finally {
      dt.p = u, i !== null && s.types !== null && (i.types = s.types), et.T = i;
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
      nl,
      l === null ? Nv : function() {
        return ed(t), l(a);
      }
    );
  }
  function td(t) {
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
  function ed(t) {
    var e = td(t);
    e.next === null && (e = t.alternate.memoizedState), Zn(
      t,
      e.next.queue,
      {},
      Me()
    );
  }
  function gs() {
    return le(mn);
  }
  function ld() {
    return Vt().memoizedState;
  }
  function ad() {
    return Vt().memoizedState;
  }
  function zv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Me();
          t = Rl(l);
          var a = Ul(e, t, l);
          a !== null && (be(a, e, l), Ln(a, e, l)), e = { cache: Vc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Av(t, e, l) {
    var a = Me();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ii(t) ? ud(e, l) : (l = wc(t, e, l, a), l !== null && (be(l, t, a), id(l, e, a)));
  }
  function nd(t, e, l) {
    var a = Me();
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
    if (ii(t)) ud(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, s = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = s, Te(s, i))
            return Bu(t, e, n, 0), Ht === null && Hu(), !1;
        } catch {
        }
      if (l = wc(t, e, n, a), l !== null)
        return be(l, t, a), id(l, e, a), !0;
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
    }, ii(t)) {
      if (e) throw Error(r(479));
    } else
      e = wc(
        t,
        l,
        a,
        2
      ), e !== null && be(e, t, 2);
  }
  function ii(t) {
    var e = t.alternate;
    return t === yt || e !== null && e === yt;
  }
  function ud(t, e) {
    Za = Pu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function id(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ir(t, l);
    }
  }
  var ci = {
    readContext: le,
    use: li,
    useCallback: Xt,
    useContext: Xt,
    useEffect: Xt,
    useImperativeHandle: Xt,
    useLayoutEffect: Xt,
    useInsertionEffect: Xt,
    useMemo: Xt,
    useReducer: Xt,
    useRef: Xt,
    useState: Xt,
    useDebugValue: Xt,
    useDeferredValue: Xt,
    useTransition: Xt,
    useSyncExternalStore: Xt,
    useId: Xt,
    useHostTransitionStatus: Xt,
    useFormState: Xt,
    useActionState: Xt,
    useOptimistic: Xt,
    useMemoCache: Xt,
    useCacheRefresh: Xt,
    useEffectEvent: Xt
  }, cd = {
    readContext: le,
    use: li,
    useCallback: function(t, e) {
      return re().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: le,
    useEffect: Vo,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ni(
        4194308,
        4,
        ko.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ni(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ni(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = re();
      e = e === void 0 ? null : e;
      var a = t();
      if (va) {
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
      var a = re();
      if (l !== void 0) {
        var n = l(e);
        if (va) {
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
      }, a.queue = t, t = t.dispatch = Av.bind(
        null,
        yt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = re();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rs(t);
      var e = t.queue, l = nd.bind(null, yt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ms,
    useDeferredValue: function(t, e) {
      var l = re();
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
      ), re().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = yt, n = re();
      if (St) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Ht === null)
          throw Error(r(349));
        (Nt & 127) !== 0 || Mo(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Vo(_o.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Ja(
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
      var t = re(), e = Ht.identifierPrefix;
      if (St) {
        var l = Fe, a = ke;
        l = (a & ~(1 << 32 - xe(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ti++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Sv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: gs,
    useFormState: Lo,
    useActionState: Lo,
    useOptimistic: function(t) {
      var e = re();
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
      return re().memoizedState = zv.bind(
        null,
        yt
      );
    },
    useEffectEvent: function(t) {
      var e = re(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Ot & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: le,
    use: li,
    useCallback: Wo,
    useContext: le,
    useEffect: ds,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: ai,
    useRef: Qo,
    useState: function() {
      return ai(vl);
    },
    useDebugValue: ms,
    useDeferredValue: function(t, e) {
      var l = Vt();
      return Io(
        l,
        wt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ai(vl)[0], e = Vt().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: Ao,
    useId: ld,
    useHostTransitionStatus: gs,
    useFormState: qo,
    useActionState: qo,
    useOptimistic: function(t, e) {
      var l = Vt();
      return Ro(l, wt, t, e);
    },
    useMemoCache: cs,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  }, Mv = {
    readContext: le,
    use: li,
    useCallback: Wo,
    useContext: le,
    useEffect: ds,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: fs,
    useRef: Qo,
    useState: function() {
      return fs(vl);
    },
    useDebugValue: ms,
    useDeferredValue: function(t, e) {
      var l = Vt();
      return wt === null ? hs(l, t, e) : Io(
        l,
        wt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = fs(vl)[0], e = Vt().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: Ao,
    useId: ld,
    useHostTransitionStatus: gs,
    useFormState: Xo,
    useActionState: Xo,
    useOptimistic: function(t, e) {
      var l = Vt();
      return wt !== null ? Ro(l, wt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: cs,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  };
  function bs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : F({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var ps = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Me(), n = Rl(a);
      n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (be(e, t, a), Ln(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Me(), n = Rl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (be(e, t, a), Ln(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Me(), a = Rl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ul(t, a, l), e !== null && (be(e, t, l), Ln(e, t, l));
    }
  };
  function fd(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Cn(l, a) || !Cn(n, u) : !0;
  }
  function rd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && ps.enqueueReplaceState(e, e.state, null);
  }
  function ga(t, e) {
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
    wu(t);
  }
  function dd(t) {
    console.error(t);
  }
  function md(t) {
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
    return l = Rl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      si(t, e);
    }, l;
  }
  function vd(t) {
    return t = Rl(t), t.tag = 3, t;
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
      hd(e, l, a), typeof n != "function" && (Xl === null ? Xl = /* @__PURE__ */ new Set([this]) : Xl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function Ov(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && sa(
        e,
        l,
        n,
        !0
      ), l = ae.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return se === null ? Oi() : l.alternate === null && Qt === 0 && (Qt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), nf(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), nf(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return nf(t, a, n), Oi(), !1;
    }
    if (St)
      return e = ae.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(r(422), { cause: a }), Un(De(t, l)))) : (a !== qc && (e = Error(r(423), {
        cause: a
      }), Un(
        De(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = De(a, l), n = Ss(
        t.stateNode,
        a,
        n
      ), Wc(t, n), Qt !== 4 && (Qt = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = De(u, l), Pn === null ? Pn = [u] : Pn.push(u), Qt !== 4 && (Qt = 2), e === null) return !0;
    a = De(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ss(l.stateNode, a, t), Wc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Xl === null || !Xl.has(u))))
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
  var xs = Error(r(461)), Jt = !1;
  function Ft(t, e, l, a) {
    e.child = t === null ? So(e, null, l, a) : ha(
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
    return fa(e), a = as(
      t,
      e,
      l,
      i,
      u,
      n
    ), s = ns(), t !== null && !Jt ? (us(t, e, n), gl(t, e, n)) : (St && s && Gu(e), e.flags |= 1, Ft(t, e, a, n), e.child);
  }
  function bd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Hc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, pd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Lu(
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
      if (l = l.compare, l = l !== null ? l : Cn, l(i, a) && t.ref === e.ref)
        return gl(t, e, n);
    }
    return e.flags |= 1, t = rl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function pd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Cn(u, a) && t.ref === e.ref)
        if (Jt = !1, e.pendingProps = a = u, Os(t, n))
          (t.flags & 131072) !== 0 && (Jt = !0);
        else
          return e.lanes = t.lanes, gl(t, e, n);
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
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ku(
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
      u !== null ? (Ku(e, u.cachePool), To(e, u), Bl(), e.memoizedState = null) : (t !== null && Ku(e, null), Ic(), Bl());
    return Ft(t, e, n, l), e.child;
  }
  function Kn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function xd(t, e, l, a, n) {
    var u = Kc();
    return u = u === null ? null : { parent: Zt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ku(e, null), Ic(), jo(e), t !== null && sa(t, e, a, !0), e.childLanes = n, null;
  }
  function fi(t, e) {
    return e = ri(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ed(t, e, l) {
    return ha(e, t.child, null, l), t = fi(e, e.pendingProps), t.flags |= 2, je(e), e.memoizedState = null, t;
  }
  function _v(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (St) {
        if (a.mode === "hidden")
          return t = fi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Kn(null, t);
        if (ts(e), (t = Yt) ? (t = km(
          t,
          we
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: ke, overflow: Fe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, $t = e, Yt = null)) : t = null, t === null) throw Ol(e);
        return e.lanes = 536870912, null;
      }
      return fi(e, a);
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
      else if (Jt || sa(t, e, l, !1), n = (l & t.childLanes) !== 0, Jt || n) {
        if (wl.current === null) {
          if (a = Ht, a !== null && (i = cr(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, na(t, i), be(a, t, i), xs;
          Oi();
        }
        e = Ed(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Yt = Be(i.nextSibling), $t = e, St = !0, Ml = null, we = !1, t !== null && co(e, t), e = fi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = rl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ka(t, e) {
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
    return fa(e), l = as(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ns(), t !== null && !Jt ? (us(t, e, n), gl(t, e, n)) : (St && a && Gu(e), e.flags |= 1, Ft(t, e, l, n), e.child);
  }
  function Td(t, e, l, a, n, u) {
    return fa(e), e.updateQueue = null, l = zo(
      e,
      a,
      l,
      n
    ), No(t), a = ns(), t !== null && !Jt ? (us(t, e, u), gl(t, e, u)) : (St && a && Gu(e), e.flags |= 1, Ft(t, e, l, u), e.child);
  }
  function jd(t, e, l, a, n) {
    if (fa(e), e.stateNode === null) {
      var u = Ya, i = l.contextType;
      typeof i == "object" && i !== null && (u = le(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = ps, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, kc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? le(i) : Ya, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (bs(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && ps.enqueueReplaceState(u, u.state, null), Gn(e, a, u, n), qn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, o = ga(l, s);
      u.props = o;
      var b = u.context, T = l.contextType;
      i = Ya, typeof T == "object" && T !== null && (i = le(T));
      var A = l.getDerivedStateFromProps;
      T = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, T || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || b !== i) && rd(
        e,
        u,
        a,
        i
      ), Dl = !1;
      var g = e.memoizedState;
      u.state = g, Gn(e, a, u, n), qn(), b = e.memoizedState, s || g !== b || Dl ? (typeof A == "function" && (bs(
        e,
        l,
        A,
        a
      ), b = e.memoizedState), (o = Dl || fd(
        e,
        l,
        o,
        a,
        g,
        b,
        i
      )) ? (T || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Fc(t, e), i = e.memoizedProps, T = ga(l, i), u.props = T, A = e.pendingProps, g = u.context, b = l.contextType, o = Ya, typeof b == "object" && b !== null && (o = le(b)), s = l.getDerivedStateFromProps, (b = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== A || g !== o) && rd(
        e,
        u,
        a,
        o
      ), Dl = !1, g = e.memoizedState, u.state = g, Gn(e, a, u, n), qn();
      var x = e.memoizedState;
      i !== A || g !== x || Dl || t !== null && t.dependencies !== null && Vu(t.dependencies) ? (typeof s == "function" && (bs(
        e,
        l,
        s,
        a
      ), x = e.memoizedState), (T = Dl || fd(
        e,
        l,
        T,
        a,
        g,
        x,
        o
      ) || t !== null && t.dependencies !== null && Vu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, x, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        x,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = o, a = T) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, ka(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = ha(
      e,
      t.child,
      null,
      n
    ), e.child = ha(
      e,
      null,
      l,
      n
    )) : Ft(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = gl(
      t,
      e,
      n
    ), t;
  }
  function Nd(t, e, l, a) {
    return ia(), e.flags |= 256, Ft(t, e, l, a), e.child;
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
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ae), t;
  }
  function zd(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ne.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (St) {
        if (n ? Hl(e) : Bl(), (t = Yt) ? (t = km(
          t,
          we
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: ke, overflow: Fe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, $t = e, Yt = null)) : t = null, t === null) throw Ol(e);
        return Nf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Bl(), n = e.mode, u = ri(
        { mode: "hidden", children: u },
        n
      ), a = ua(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = js(l), a.childLanes = Ns(
        t,
        i,
        l
      ), e.memoizedState = Ts, Kn(null, a)) : (Hl(e), zs(e, u));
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
    return n ? (Bl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = rl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, o !== null ? n = rl(o, n) : (n = ua(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = js(l) : (u = n.cachePool, u !== null ? (s = Zt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = ho(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Ns(
      t,
      i,
      l
    ), e.memoizedState = Ts, Kn(t.child, a)) : (Hl(e), l = t.child, t = l.sibling, l = rl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function zs(t, e) {
    return e = ri(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ri(t, e) {
    return t = he(22, t, null, e), t.lanes = 0, t;
  }
  function oi(t, e, l) {
    return ha(e, t.child, null, l), t = zs(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Cv(t, e, l, a, n, u, i, s) {
    if (l)
      return e.flags & 256 ? (Hl(e), e.flags &= -257, oi(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Bl(), e.child = t.child, e.flags |= 128, null) : (Bl(), u = n.fallback, i = e.mode, n = ri(
        { mode: "visible", children: n.children },
        i
      ), u = ua(
        u,
        i,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ha(e, t.child, null, s), n = e.child, n.memoizedState = js(s), n.childLanes = Ns(
        t,
        a,
        s
      ), e.memoizedState = Ts, Kn(null, n));
    if (Hl(e), Nf(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, Un({ value: n, source: null, stack: null })), oi(
        t,
        e,
        s
      );
    }
    if (Jt || sa(t, e, s, !1), a = (s & t.childLanes) !== 0, Jt || a) {
      if (wl.current !== null)
        return oi(
          t,
          e,
          s
        );
      if (a = Ht, a !== null && (n = cr(
        a,
        s
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, na(t, n), be(a, t, n), xs;
      return jf(u) || Oi(), oi(
        t,
        e,
        s
      );
    }
    return jf(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Yt = Be(u.nextSibling), $t = e, St = !0, Ml = null, we = !1, t !== null && co(e, t), e = zs(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Ad(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Qu(t.return, e, l);
  }
  function Md(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Iu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function di(t, e, l, a, n, u) {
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
    var i = ne.current;
    if (e.flags & 128)
      return Xn(e, i), null;
    var s = (i & 2) !== 0;
    if (s ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Xn(e, i), n === "backwards" && t !== null ? (As(t), Ft(t, e, a, l), As(t)) : Ft(t, e, a, l), a = St ? Rn : 0, !s && t !== null && (t.flags & 128) !== 0)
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
        l = Md(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, As(e)), di(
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
          if (t = n.alternate, t !== null && Iu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        di(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        di(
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
        l = Md(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), di(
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
    return _l(e, e.type, a.value), Ft(t, e, a.children, l), e.child;
  }
  function gl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Gl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (sa(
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
      for (t = e.child, l = rl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = rl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Os(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Vu(t)));
  }
  function Dv(t, e, l) {
    switch (e.tag) {
      case 3:
        yu(e, e.stateNode.containerInfo), _l(e, Zt, t.memoizedState.cache), ia();
        break;
      case 27:
      case 5:
        lc(e);
        break;
      case 4:
        yu(e, e.stateNode.containerInfo);
        break;
      case 10:
        _l(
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
            return Hl(e), e.flags |= 128, null;
          a = sa(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? zd(t, e, l) : (Hl(e), t = gl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Hl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ms(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (sa(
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
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Xn(e, ne.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Sd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        _l(e, Zt, t.memoizedState.cache);
    }
    return gl(t, e, l);
  }
  function _d(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Jt = !0;
      else {
        if (!Os(t, l) && (e.flags & 128) === 0)
          return Jt = !1, Dv(
            t,
            e,
            l
          );
        Jt = (t.flags & 131072) !== 0;
      }
    else
      Jt = !1, St && (e.flags & 1048576) !== 0 && io(e, Rn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = da(e.elementType), e.type = t, typeof t == "function")
            Hc(t) ? (a = ga(t, a), e.tag = 1, e = jd(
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
              } else if (n === at) {
                e.tag = 14, e = bd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === P) {
                e.tag = 10, e.type = t, e = Od(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = ot(t) || t, Error(r(306, e, ""));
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
        return a = e.type, n = ga(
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
          if (yu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Fc(t, e), Gn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, _l(e, Zt, a), a !== u.cache && Qc(
            e,
            [Zt],
            l,
            !0
          ), qn(), a = i.element, u.isDehydrated)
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
              n = De(
                Error(r(424)),
                e
              ), Un(n), e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Yt = Be(t.firstChild), $t = e, St = !0, Ml = null, we = !0, l = So(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ia(), a === n) {
              e = gl(
                t,
                e,
                l
              );
              break t;
            }
            Ft(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return ka(t, e), t === null ? (l = eh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : St || (e.stateNode = Um(
          e.type,
          e.pendingProps,
          El.current,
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
          El.current
        ), $t = e, we = !0, n = Yt, Zl(e.type) ? (zf = n, Yt = Be(a.firstChild)) : Yt = n), Ft(
          t,
          e,
          e.pendingProps.children,
          l
        ), ka(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && St && ((n = a = Yt) && (a = zg(
          a,
          e.type,
          e.pendingProps,
          we
        ), a !== null ? (e.stateNode = a, $t = e, Yt = Be(a.firstChild), we = !1, n = !0) : n = !1), n || Ol(e)), lc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, yf(n, u) ? a = null : i !== null && yf(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = as(
          t,
          e,
          xv,
          null,
          null,
          l
        ), mn._currentValue = n), ka(t, e), Ft(t, e, a, l), e.child;
      case 6:
        return t === null && St && ((t = l = Yt) && (l = Ag(
          l,
          e.pendingProps,
          we
        ), l !== null ? (e.stateNode = l, $t = e, Yt = null, t = !0) : t = !1), t || Ol(e)), null;
      case 13:
        return zd(t, e, l);
      case 4:
        return yu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ha(
          e,
          null,
          a,
          l
        ) : Ft(t, e, a, l), e.child;
      case 11:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, ka(t, e), Ft(t, e, a, l), e.child;
      case 8:
        return Ft(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Ft(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Od(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, fa(e), n = le(n), a = a(n), e.flags |= 1, Ft(t, e, a, l), e.child;
      case 14:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return pd(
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
        return fa(e), a = le(Zt), t === null ? (n = Kc(), n === null && (n = Ht, u = Vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, kc(e), _l(e, Zt, n)) : ((t.lanes & l) !== 0 && (Fc(t, e), Gn(e, null, null, l), qn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), _l(e, Zt, a)) : (a = u.cache, _l(e, Zt, a), a !== n.cache && Qc(
          e,
          [Zt],
          l,
          !0
        ))), Ft(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : St && Gu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : ka(t, e), Ft(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function yl(t) {
    t.flags |= 4;
  }
  function _s(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? uh(e, a) : uh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (om()) t.flags |= 8192;
        else
          throw ma = ku, Jc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ih(e))
      if (om()) t.flags |= 8192;
      else
        throw ma = ku, Jc;
  }
  function mi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? nr() : 536870912, t.lanes |= e, Pa |= e);
  }
  function Jn(t, e) {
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
  function Lt(t) {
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
        return Lt(e), null;
      case 1:
        return Lt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ml(Zt), Na(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ga(e) ? yl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), Lt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (yl(e), u !== null ? (Lt(e), Cd(e, u)) : (Lt(e), _s(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (yl(e), Lt(e), Cd(e, u)) : (Lt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && yl(e), Lt(e), _s(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bu(e), l = El.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ke.current, Ga(e) ? so(e) : (t = $m(n, a, l), e.stateNode = t, yl(e));
        }
        return Lt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Ke.current, Ga(e))
            so(e);
          else {
            var i = nu(
              El.current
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
            u[ee] = e, u[me] = a;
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
            t: switch (ie(u, n, a), n) {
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
        return Lt(e), e.subtreeFlags &= -33554433, _s(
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
            throw Error(r(166));
          if (t = El.current, Ga(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = $t, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ee] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || _m(t.nodeValue, l)), t || Ol(e, !0);
          } else
            t = nu(t).createTextNode(
              a
            ), t[ee] = e, e.stateNode = t;
        }
        return Lt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ga(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ee] = e;
            } else
              ia(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), t = !1;
          } else
            l = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Lt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ga(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ee] = e;
            } else
              ia(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), n = !1;
          } else
            n = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
        }
        return je(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), mi(e, e.updateQueue), Lt(e), null);
      case 4:
        return Na(), t === null && df(e.stateNode.containerInfo), e.flags |= 67108864, Lt(e), null;
      case 10:
        return ml(e.type), Lt(e), null;
      case 19:
        if (es(e), a = e.memoizedState, a === null) return Lt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Jn(a, !1);
          else {
            if (Qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Iu(t), u !== null) {
                  for (e.flags |= 128, Jn(a, !1), t = u.updateQueue, e.updateQueue = t, mi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    ao(l, t), l = l.sibling;
                  return Xn(
                    e,
                    ne.current & 1 | 2
                  ), St && ol(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && pe() > Ni && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Iu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, mi(e, t), Jn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !St)
                return Lt(e), null;
            } else
              2 * pe() - a.renderingStartTime > Ni && l !== 536870912 && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = pe(), t.sibling = null, u = ne.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || St ? Xn(e, u) : (l = u, Bt(ae, e), Bt(ne, l), se === null && (se = e)), St && ol(e, a.treeForkCount), t;
        }
        return Lt(e), null;
      case 22:
      case 23:
        return je(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Lt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Lt(e), l = e.updateQueue, l !== null && mi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && te(oa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ml(Zt), Lt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Lt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function Uv(t, e) {
    switch (Lc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ml(Zt), Na(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (je(e), e.alternate === null)
            throw Error(r(340));
          ia();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (je(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          ia();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return es(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Na(), null;
      case 10:
        return ml(e.type), null;
      case 22:
      case 23:
        return je(e), Pc(), t !== null && te(oa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ml(Zt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Dd(t, e) {
    switch (Lc(e), e.tag) {
      case 3:
        ml(Zt), Na();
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
        e.memoizedState !== null && je(e);
        break;
      case 13:
        je(e);
        break;
      case 19:
        es(e);
        break;
      case 10:
        ml(e.type);
        break;
      case 22:
      case 23:
        je(e), Pc(), t !== null && te(oa);
        break;
      case 24:
        ml(Zt);
    }
  }
  function kn(t, e) {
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
      Rt(e, e.return, s);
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
            var i = a.inst, s = i.destroy;
            if (s !== void 0) {
              i.destroy = void 0, n = e;
              var o = l, b = s;
              try {
                b();
              } catch (T) {
                Rt(
                  n,
                  o,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (T) {
      Rt(e, e.return, T);
    }
  }
  function Rd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Eo(e, l);
      } catch (a) {
        Rt(t, t.return, a);
      }
    }
  }
  function Ud(t, e, l) {
    l.props = ga(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Rt(t, e, a);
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
            var n = t.stateNode, u = sl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Gm(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Oe(t);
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
      Rt(t, e, s);
    }
  }
  function ue(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Rt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Rt(t, e, n);
        }
      else l.current = null;
  }
  function hi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Jm(
          t.stateNode,
          e[l]
        );
  }
  function wd(t) {
    for (var e = t.return; e !== null && (Ds(e) && Jm(t.stateNode, e.stateNode), !Cs(e)); )
      e = e.return;
  }
  function Fn(t) {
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
      Rt(t, t.return, n);
    }
  }
  function Us(t, e, l) {
    try {
      var a = t.stateNode;
      ig(a, t.type, l, e), a[me] = e;
    } catch (n) {
      Rt(t, t.return, n);
    }
  }
  function Hd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Zl(t.type) || t.tag === 4;
  }
  function ws(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Hd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Zl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Hs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Je)), hi(t, a), Mt = !0;
    else if (n !== 4 && (n === 27 && (hi(t, a), a = null, Zl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
  function vi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), hi(t, a), Mt = !0;
    else if (n !== 4 && (n === 27 && (hi(t, a), a = null, Zl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (vi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        vi(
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
      ie(e, a, l), e[ee] = t, e[me] = l;
    } catch (u) {
      Rt(t, t.return, u);
    }
  }
  var gi = !1, Ne = null;
  function Yd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (gi = !0);
  }
  var $e = null;
  function Ld() {
    var t = $e;
    return $e = null, t;
  }
  var ve = 0;
  function Fa(t, e, l, a, n) {
    return ve = 0, qd(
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
        gi = !0, Lm(
          i,
          ve === 0 ? e : e + "_" + ve,
          l
        ), ve++;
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
  function Ie(t, e) {
    for (; t !== null; )
      t.tag === 5 ? qm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Ie(
        t.child,
        e
      )), t = t.sibling;
  }
  function yi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (yi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = fl(e.default, e.share), e !== "none" && (Fa(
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
  function Bs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = sl(a, l), u = fl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Fa(t, n, u, null, !1) ? (yi(t), l.paired || e || an(t, a.onEnter)) : Ie(t.child, !1) : yi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Bs(t, e), t = t.sibling;
    else yi(t);
  }
  function Ys(t) {
    if (Ne !== null && Ne.size !== 0) {
      var e = Ne;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = fl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Fa(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, an(t, l.onShare)) : Ie(t.child, !1)), e.delete(a), e.size === 0) break;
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
      var e = t.memoizedProps, l = sl(e, t.stateNode), a = Ne !== null ? Ne.get(l) : void 0, n = fl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Fa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Ne.delete(l), an(t, e.onShare)) : an(t, e.onExit) : Ie(t.child, !1)), Ne !== null && Ys(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ls(t), t = t.sibling;
    else
      Ne !== null && Ys(t);
  }
  function Gd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = sl(e, t.stateNode);
        e = fl(e.default, e.update), t.flags &= -5, e !== "none" && Fa(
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
            e.paired !== null && (e.paired = null, Ie(t.child, !1));
          }
          qs(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ie(t.child, !1), qs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else qs(t);
  }
  function Xd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Ie(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Xd(t), t = t.sibling;
  }
  function Gs(t, e, l, a, n, u, i) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && ve < u.length) {
          var b = u[ve], T = Sf(o);
          (b.view || T.view) && (s = !0);
          var A;
          if (A = (t.flags & 4) === 0)
            if (T.clip) A = !0;
            else {
              A = b.rect;
              var g = T.rect;
              A = A.y !== g.y || A.x !== g.x || A.height !== g.height || A.width !== g.width;
            }
          A && (t.flags |= 4), T.abs ? T = !b.abs : (b = b.rect, T = T.rect, T = b.height !== T.height || b.width !== T.width), T && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Lm(
          o,
          ve === 0 ? l : l + "_" + ve,
          n
        ), s && (t.flags & 4) !== 0 || ($e === null && ($e = []), $e.push(
          o,
          ve === 0 ? a : a + "_" + ve,
          e.memoizedProps
        )), ve++;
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
        var l = t.memoizedProps, a = t.stateNode, n = sl(l, a), u = fl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        ve = 0, n = Gs(
          a,
          s,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Qd(t);
      t = t.sibling;
    }
  }
  var It = !1, _t = !1, Pe = !1, Xs = !1, Vd = typeof WeakSet == "function" ? WeakSet : Set, Pt = null, tl = !1, Wn = !1, pi = !1, Qs = !1;
  function wv(t, e, l) {
    if (t = t.containerInfo, vf = hn, t = Jr(t), Oc(t)) {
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
            var s = 0, o = -1, b = -1, T = 0, A = 0, g = t, x = null;
            e: for (; ; ) {
              for (var V; g !== a || u !== 0 && g.nodeType !== 3 || (o = s + u), g !== i || n !== 0 && g.nodeType !== 3 || (b = s + n), g.nodeType === 3 && (s += g.nodeValue.length), (V = g.firstChild) !== null; )
                x = g, g = V;
              for (; ; ) {
                if (g === t) break e;
                if (x === a && ++T === u && (o = s), x === i && ++A === n && (b = s), (V = g.nextSibling) !== null) break;
                g = x, x = g.parentNode;
              }
              g = V;
            }
            a = o === -1 || b === -1 ? null : { start: o, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gf = { focusedElem: t, selectionRange: a }, hn = !1, l = (l & 335544064) === l, Pt = e, e = l ? 9270 : 1024; Pt !== null; ) {
      if (t = Pt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Ls(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Yd(t), Si(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Ls(a), Si(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Yd(t), Si(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Pt = a) : (l && Gd(t), Si(l));
      }
    }
    Ne = null;
  }
  function Si(t) {
    for (; Pt !== null; ) {
      var e = Pt, l = t, a = e.alternate, n = e.flags;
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
              var i = ga(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (s) {
              Rt(e, e.return, s);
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
          l && a !== null && (l = sl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = fl(n.default, n.update), n !== "none" && Fa(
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
        a.return = e.return, Pt = a;
        break;
      }
      Pt = e.return;
    }
  }
  function Zd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        el(t, l), a & 4 && kn(5, l);
        break;
      case 1:
        if (el(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Rt(l, l.return, i);
            }
          else {
            var n = ga(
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
              Rt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && Rd(l), a & 512 && We(l, l.return);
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
            Eo(t, e);
          } catch (i) {
            Rt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Bd(l);
      case 26:
      case 5:
        el(t, l), e === null && a & 4 && Rs(l), a & 512 && We(l, l.return);
        break;
      case 12:
        el(t, l);
        break;
      case 31:
        el(t, l), a & 4 && Fd(t, l);
        break;
      case 13:
        el(t, l), a & 4 && Wd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Jv.bind(
          null,
          l
        ), Mg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || It, !a) {
          var u = e !== null && e.memoizedState !== null || _t;
          e = It, n = _t, It = a, (_t = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xe(
            t,
            l,
            a
          )) : el(t, l), It = e, _t = n;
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
          Rt(t, t.return, o);
        }
        Zs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Mt = !0;
        } catch (o) {
          Rt(t, t.return, o);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Ym(s, !0) : Ym(t.stateNode, !1);
        } catch (o) {
          Rt(t, t.return, o);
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
    e !== null && (t.alternate = null, Jd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Nu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var qt = null, ge = !1;
  function qe(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(pn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        _t || ue(l, e), qe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !_t && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        _t || ue(l, e), Fn(l);
        var a = qt, n = ge;
        Zl(l.type) && (qt = l.stateNode, ge = !1), qe(
          t,
          e,
          l
        ), Im(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), qt = a, ge = n;
        break;
      case 5:
        _t || ue(l, e), Fn(l);
      case 6:
        if (l.tag === 6 && Fn(l), a = qt, n = ge, qt = null, qe(
          t,
          e,
          l
        ), qt = a, ge = n, qt !== null)
          if (ge)
            try {
              (qt.nodeType === 9 ? qt.body : qt.nodeName === "HTML" ? qt.ownerDocument.body : qt).removeChild(l.stateNode), Mt = !0;
            } catch (u) {
              Rt(
                l,
                e,
                u
              );
            }
          else
            try {
              qt.removeChild(l.stateNode), Mt = !0;
            } catch (u) {
              Rt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        qt !== null && (ge ? (t = qt, Bm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), vn(t)) : Bm(qt, l.stateNode));
        break;
      case 4:
        a = qt, n = ge, qt = l.stateNode.containerInfo, ge = !0, qe(
          t,
          e,
          l
        ), qt = a, ge = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yl(2, l, e), _t || Yl(4, l, e), qe(
          t,
          e,
          l
        );
        break;
      case 1:
        _t || (ue(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Ud(
          l,
          e,
          a
        )), qe(
          t,
          e,
          l
        );
        break;
      case 21:
        qe(
          t,
          e,
          l
        );
        break;
      case 22:
        _t = (a = _t) || l.memoizedState !== null, qe(
          t,
          e,
          l
        ), _t = a;
        break;
      case 30:
        ue(l, e), qe(
          t,
          e,
          l
        );
        break;
      case 7:
        _t || ue(l, e), qe(
          t,
          e,
          l
        );
        break;
      default:
        qe(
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
        vn(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
    }
  }
  function Wd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        vn(t);
      } catch (l) {
        Rt(e, e.return, l);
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
  function xi(t, e) {
    var l = Hv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = kv.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function oe(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, s = e, o = s;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Zl(o.type)) {
                qt = o.stateNode, ge = !1;
                break t;
              }
              break;
            case 5:
              qt = o.stateNode, ge = !1;
              break t;
            case 3:
            case 4:
              qt = o.stateNode.containerInfo, ge = !0;
              break t;
          }
          o = o.return;
        }
        if (qt === null) throw Error(r(160));
        kd(i, s, u), qt = null, ge = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        $d(e, t, l), e = e.sibling;
  }
  var Ge = null;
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
        oe(e, t, l), de(t), n & 4 && (Yl(3, t, t.return), kn(3, t), Yl(5, t, t.return));
        break;
      case 1:
        oe(e, t, l), de(t), n & 512 && (_t || a === null || ue(a, a.return)), n & 64 && It && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Ge, oe(e, t, l), de(t), n & 512 && (_t || a === null || ue(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (It)
                  t.stateNode = Um(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[En] || a[ee] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ie(a, e, l), a[ee] = t, Wt(a), e = a;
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
                        a = n.createElement(e), ie(a, e, l), n.head.appendChild(a);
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
                        a = n.createElement(e), ie(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[ee] = t, Wt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                It || _f(u, t.type, t.stateNode);
            else
              t.stateNode = ah(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || _t || e.parentNode.removeChild(e)) : n.count--, l === null ? It || _f(u, t.type, t.stateNode) : ah(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Us(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        oe(e, t, l), de(t), n & 512 && (_t || a === null || ue(a, a.return)), a !== null && n & 4 && Us(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Pe, Pe = !1, oe(e, t, l), Pe = u, de(t), n & 512 && (_t || a === null || ue(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ca(e, ""), Mt = !0;
          } catch (T) {
            Rt(t, t.return, T);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Us(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Xs = !0);
        break;
      case 6:
        if (oe(e, t, l), de(t), n & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Mt = !0;
          } catch (T) {
            Rt(t, t.return, T);
          }
        }
        break;
      case 3:
        if (Mt = !1, Hi = null, u = Ge, Ge = uu(e.containerInfo), oe(e, t, l), Ge = u, de(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vn(e.containerInfo);
          } catch (T) {
            Rt(t, t.return, T);
          }
        Xs && (Xs = !1, Id(t)), Mt = !1;
        break;
      case 4:
        n = Pe, Pe = It, a = yr(), u = Ge, Ge = uu(
          t.stateNode.containerInfo
        ), oe(e, t, l), de(t), Ge = u, Mt && Wn && (pi = !0), Mt = a, Pe = n;
        break;
      case 12:
        oe(e, t, l), de(t);
        break;
      case 31:
        oe(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, xi(t, e)));
        break;
      case 13:
        oe(e, t, l), de(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ji = pe()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, xi(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var s = It, o = _t, b = Pe;
        It = s || u, Pe = b || u, _t = o || i, oe(e, t, l), _t = o, Pe = b, It = s, de(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || It || _t || (e = i || _t, l = It, a = _t, It = u || It, _t = e, Ll(t, 2), It = l, _t = a), !u && Pe || Vs(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, xi(t, l))));
        break;
      case 19:
        oe(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, xi(t, e)));
        break;
      case 30:
        n & 512 && (_t || a === null || ue(a, a.return)), n = yr(), u = Wn, i = (l & 335544064) === l, s = t.memoizedProps, Wn = i && fl(
          s.default,
          s.update
        ) !== "none", oe(e, t, l), de(t), i && a !== null && Mt && (t.flags |= 4), Wn = u, Mt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (_t || a === null || ue(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        oe(e, t, l), de(t);
    }
  }
  function de(t) {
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
            var s = l.stateNode, o = ws(t);
            vi(
              t,
              o,
              s,
              i
            );
            break;
          case 5:
            var b = l.stateNode;
            l.flags & 32 && (Ca(b, ""), l.flags &= -33);
            var T = ws(t);
            vi(
              t,
              T,
              b,
              i
            );
            break;
          case 3:
          case 4:
            var A = l.stateNode.containerInfo, g = ws(t);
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
        Rt(t, t.return, x);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Id(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Id(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, hn = !0, e.reset(), hn = !1), t = t.sibling;
      }
  }
  function Wa(t, e) {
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
          if (Qs = tl = !1, Ld(), Wa(e, t), !tl && !pi) {
            if (t = $e, t !== null)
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
          $e = null;
          break;
        case 5:
          Wa(e, t);
          break;
        case 4:
          a = tl, tl = !1, Wa(e, t), tl && (pi = !0), tl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Bs(t, !1) : Wa(e, t));
          break;
        case 30:
          a = tl, n = Ld(), tl = !1, Wa(e, t), tl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = sl(u, i), i = sl(l.memoizedProps, i);
          var s = fl(u.default, u.update);
          s === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, ve = 0, e = Gs(
            t,
            l,
            e,
            i,
            s,
            u,
            !0
          ), ve !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (an(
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
        Zd(t, e.alternate, e), e = e.sibling;
  }
  function Ll(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Yl(4, l, l.return), Ll(
            l,
            a
          );
          break;
        case 1:
          ue(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Ud(
            l,
            l.return,
            n
          ), Ll(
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
          ue(l, l.return), l.tag !== 5 && l.tag !== 27 || Fn(l), Ll(
            l,
            a
          );
          break;
        case 6:
          Fn(l);
          break;
        case 26:
          ue(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || _t || n.parentNode.removeChild(n), Ll(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Ll(
            l,
            a
          );
          break;
        case 30:
          ue(l, l.return), Ll(
            l,
            a
          );
          break;
        case 7:
          ue(l, l.return);
        default:
          Ll(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Xe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Xe(
            n,
            u,
            l
          ), kn(4, u);
          break;
        case 1:
          if (Xe(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (T) {
              Rt(a, a.return, T);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var b = n.shared.hiddenCallbacks;
              if (b !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < b.length; n++)
                  xo(b[n], o);
            } catch (T) {
              Rt(a, a.return, T);
            }
          }
          s && i & 64 && Rd(u), We(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Bd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || wd(u), Xe(
            n,
            u,
            l
          ), s && a === null && i & 4 && Rs(u), We(u, u.return);
          break;
        case 6:
          wd(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || It || _f(
            uu(o.ownerDocument),
            u.type,
            o
          ), Xe(
            n,
            u,
            l
          ), s && a === null && i & 4 && Rs(u), We(u, u.return);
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
          ), s && i & 4 && Fd(n, u);
          break;
        case 13:
          Xe(
            n,
            u,
            l
          ), s && i & 4 && Wd(n, u);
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
  function Ks(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && wn(l));
  }
  function Js(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && wn(t));
  }
  function He(t, e, l, a) {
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
        He(
          t,
          e,
          l,
          a
        ), u & 2048 && kn(9, e);
        break;
      case 1:
        He(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        He(
          t,
          e,
          l,
          a
        ), n && Qs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && wn(u)));
        break;
      case 12:
        if (u & 2048) {
          He(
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
          } catch (b) {
            Rt(e, e.return, b);
          }
        } else
          He(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        He(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        He(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && bi(s), i._visibility & 2 ? He(
          t,
          e,
          l,
          a
        ) : $n(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && bi(e), i._visibility & 2 ? He(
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
        ))), u & 2048 && Ks(s, e);
        break;
      case 24:
        He(
          t,
          e,
          l,
          a
        ), u & 2048 && Js(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (Ie(u.child, !0), Ie(e.child, !0))), He(
          t,
          e,
          l,
          a
        );
        break;
      default:
        He(
          t,
          e,
          l,
          a
        );
    }
  }
  function $a(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, s = l, o = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $a(
            u,
            i,
            s,
            o,
            n
          ), kn(8, i);
          break;
        case 23:
          break;
        case 22:
          var T = i.stateNode;
          i.memoizedState !== null ? T._visibility & 2 ? $a(
            u,
            i,
            s,
            o,
            n
          ) : $n(
            u,
            i
          ) : (T._visibility |= 2, $a(
            u,
            i,
            s,
            o,
            n
          )), n && b & 2048 && Ks(
            i.alternate,
            i
          );
          break;
        case 24:
          $a(
            u,
            i,
            s,
            o,
            n
          ), n && b & 2048 && Js(i.alternate, i);
          break;
        default:
          $a(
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
  function $n(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            $n(l, a), n & 2048 && Ks(
              a.alternate,
              a
            );
            break;
          case 24:
            $n(l, a), n & 2048 && Js(a.alternate, a);
            break;
          default:
            $n(l, a);
        }
        e = e.sibling;
      }
  }
  var ya = 8192;
  function ba(t, e, l) {
    if (t.subtreeFlags & ya)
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
        ba(
          t,
          e,
          l
        ), t.flags & ya && (t.memoizedState !== null ? Xg(
          l,
          Ge,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && sh(l, t)));
        break;
      case 5:
        ba(
          t,
          e,
          l
        ), t.flags & ya && (t = t.stateNode, (e & 335544128) === e && sh(l, t));
        break;
      case 3:
      case 4:
        var a = Ge;
        Ge = uu(t.stateNode.containerInfo), ba(
          t,
          e,
          l
        ), Ge = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = ya, ya = 16777216, ba(
          t,
          e,
          l
        ), ya = a) : ba(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ya) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Ne === null && (Ne = /* @__PURE__ */ new Map()), Ne.set(a, n);
        }
        ba(
          t,
          e,
          l
        );
        break;
      default:
        ba(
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
  function In(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Pt = a, nm(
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
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ei(t)) : In(t);
        break;
      default:
        In(t);
    }
  }
  function Ei(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Pt = a, nm(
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
          Yl(8, e, e.return), Ei(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ei(e));
          break;
        default:
          Ei(e);
      }
      t = t.sibling;
    }
  }
  function nm(t, e) {
    for (; Pt !== null; ) {
      var l = Pt;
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
          wn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Pt = a;
      else
        t: for (l = t; Pt !== null; ) {
          a = Pt;
          var n = a.sibling, u = a.return;
          if (Jd(a), a === l) {
            Pt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Pt = n;
            break t;
          }
          Pt = u;
        }
    }
  }
  var Bv = {
    getCacheForType: function(t) {
      var e = le(Zt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return le(Zt).controller.signal;
    }
  }, Yv = typeof WeakMap == "function" ? WeakMap : Map, Ot = 0, Ht = null, Et = null, Nt = 0, Dt = 0, ze = null, ql = !1, Ia = !1, ks = !1, bl = 0, Qt = 0, Gl = 0, pa = 0, Ti = 0, Ae = 0, Pa = 0, Pn = null, ye = null, Fs = !1, ji = 0, um = 0, Ni = 1 / 0, zi = null, Xl = null, Gt = 0, Qe = null, Sa = null, ll = 0, Ws = 0, $s = null, im = null, tn = null, en = null, ln = null, tu = 0, Ai = null;
  function Me() {
    return (Ot & 2) !== 0 && Nt !== 0 ? Nt & -Nt : et.T !== null ? sf() : sr();
  }
  function cm() {
    if (Ae === 0)
      if ((Nt & 536870912) === 0 || St) {
        var t = xu;
        xu <<= 1, (xu & 3932160) === 0 && (xu = 262144), Ae = t;
      } else Ae = 536870912;
    return t = ae.current, t !== null && (t.flags |= 32), Ae;
  }
  function an(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Gm(
        sl(t.memoizedProps, l)
      )), en === null && (en = []), en.push(e.bind(null, a));
    }
  }
  function be(t, e, l) {
    (t === Ht && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (nn(t, 0), Ql(
      t,
      Nt,
      Ae,
      !1
    )), xn(t, l), ((Ot & 2) === 0 || t !== Ht) && (t === Ht && ((Ot & 2) === 0 && (pa |= l), Qt === 4 && Ql(
      t,
      Nt,
      Ae,
      !1
    )), al(t));
  }
  function sm(t, e, l) {
    if ((Ot & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Sn(t, e), n = a ? Gv(t, e) : Ps(t, e, !0), u = a;
    do {
      if (n === 0) {
        Ia && !a && Ql(t, e, 0, !1);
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
              n = Pn;
              var o = s.current.memoizedState.isDehydrated;
              if (o && (nn(s, i).flags |= 256), i = Ps(
                s,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (ks && !o) {
                  s.errorRecoveryDisabledLanes |= u, pa |= u, n = 4;
                  break t;
                }
                u = ye, ye = n, u !== null && (ye === null ? ye = u : ye.push.apply(
                  ye,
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
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Ql(
                a,
                e,
                Ae,
                !ql
              );
              break t;
            case 2:
              ye = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (n = ji + 300 - pe(), 10 < n)) {
            if (Ql(
              a,
              e,
              Ae,
              !ql
            ), Tu(a, 0, !0) !== 0) break t;
            ll = e, a.timeoutHandle = pf(
              fm.bind(
                null,
                a,
                l,
                ye,
                zi,
                Fs,
                e,
                Ae,
                pa,
                Pa,
                ql,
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
            ye,
            zi,
            Fs,
            e,
            Ae,
            pa,
            Pa,
            ql,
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
  function fm(t, e, l, a, n, u, i, s, o, b, T, A, g, x) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, W = (u & 335544064) === u;
    if (A = null, (W || V & 8192 || (V & 16785408) === 16785408) && (A = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Je
    }, Ne = null, em(
      e,
      u,
      A
    ), W && (V = A, W = t.containerInfo, W = (W.nodeType === 9 ? W : W.ownerDocument).__reactViewTransition, W != null && (V.count++, V.waitingForViewTransition = !0, V = su.bind(V), W.finished.then(V, V))), V = (u & 62914560) === u ? ji - pe() : (u & 4194048) === u ? um - pe() : 0, V = Qg(
      A,
      V
    ), V !== null)) {
      ll = u, t.cancelPendingCommit = V(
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
          b,
          T,
          A,
          null,
          g,
          x
        )
      ), Ql(t, u, i, !b);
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
      b,
      T,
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
    e = ar(t, e), e &= ~Ti, e &= ~pa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - xe(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && ur(t, l, e);
  }
  function Mi() {
    return (Ot & 6) === 0 ? (eu(0), !1) : !0;
  }
  function Is() {
    if (Et !== null) {
      if (Dt === 0)
        var t = Et.return;
      else
        t = Et, dl = ca = null, is(t), Va = null, Yn = 0, t = Et;
      for (; t !== null; )
        Dd(t.alternate, t), t = t.return;
      Et = null;
    }
  }
  function nn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, fg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ll = 0, Is(), Ht = t, Et = l = rl(t.current, null), Nt = e, Dt = 0, ze = null, ql = !1, Ia = Sn(t, e), ks = !1, Pa = Ae = Ti = pa = Gl = Qt = 0, ye = Pn = null, Fs = !1, bl = ar(t, e), Hu(), l;
  }
  function rm(t, e) {
    yt = null, et.H = ci, e === Qa || e === Ju ? (e = yo(), Dt = 3) : e === Jc ? (e = yo(), Dt = 4) : Dt = e === xs ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ze = e, Et === null && (Qt = 1, si(
      t,
      De(e, t.current)
    ));
  }
  function om() {
    var t = ae.current;
    return t === null ? !0 : (Nt & 4194048) === Nt ? se === null : (Nt & 62914560) === Nt || (Nt & 536870912) !== 0 ? t === se : !1;
  }
  function dm() {
    var t = et.H;
    return et.H = ci, t === null ? ci : t;
  }
  function mm() {
    var t = et.A;
    return et.A = Bv, t;
  }
  function Oi() {
    Qt = 4, ql || (Nt & 4194048) !== Nt && ae.current !== null || (Ia = !0), (Gl & 134217727) === 0 && (pa & 134217727) === 0 || Ht === null || Ql(
      Ht,
      Nt,
      Ae,
      !1
    );
  }
  function Ps(t, e, l) {
    var a = Ot;
    Ot |= 2;
    var n = dm(), u = mm();
    (Ht !== t || Nt !== e) && (zi = null, nn(t, e)), e = !1;
    var i = Qt;
    t: do
      try {
        if (Dt !== 0 && Et !== null) {
          var s = Et, o = ze;
          switch (Dt) {
            case 8:
              Is(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var b = Dt;
              if (Dt = 0, ze = null, un(t, s, o, b), l && Ia) {
                i = 0;
                break t;
              }
              break;
            default:
              b = Dt, Dt = 0, ze = null, un(t, s, o, b);
          }
        }
        qv(), i = Qt;
        break;
      } catch (T) {
        rm(t, T);
      }
    while (!0);
    return e && t.shellSuspendCounter++, dl = ca = null, Ot = a, et.H = n, et.A = u, Et === null && (Ht = null, Nt = 0, Hu()), i;
  }
  function qv() {
    for (; Et !== null; ) hm(Et);
  }
  function Gv(t, e) {
    var l = Ot;
    Ot |= 2;
    var a = dm(), n = mm();
    Ht !== t || Nt !== e ? (zi = null, Ni = pe() + 500, nn(t, e)) : Ia = Sn(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && Et !== null) {
          e = Et;
          var u = ze;
          e: switch (Dt) {
            case 1:
              Dt = 0, ze = null, un(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (vo(u)) {
                Dt = 0, ze = null, vm(e);
                break;
              }
              e = function() {
                Dt !== 2 && Dt !== 9 || Ht !== t || (Dt = 7), al(t);
              }, u.then(e, e);
              break t;
            case 3:
              Dt = 7;
              break t;
            case 4:
              Dt = 5;
              break t;
            case 7:
              vo(u) ? (Dt = 0, ze = null, vm(e)) : (Dt = 0, ze = null, un(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (Et.tag) {
                case 26:
                  i = Et.memoizedState;
                case 5:
                case 27:
                  var s = Et;
                  if (i ? ih(i) : s.stateNode.complete) {
                    Dt = 0, ze = null;
                    var o = s.sibling;
                    if (o !== null) Et = o;
                    else {
                      var b = s.return;
                      b !== null ? (Et = b, _i(b)) : Et = null;
                    }
                    break e;
                  }
              }
              Dt = 0, ze = null, un(t, e, u, 5);
              break;
            case 6:
              Dt = 0, ze = null, un(t, e, u, 6);
              break;
            case 8:
              Is(), Qt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Xv();
        break;
      } catch (T) {
        rm(t, T);
      }
    while (!0);
    return dl = ca = null, et.H = a, et.A = n, Ot = l, Et !== null ? 0 : (Ht = null, Nt = 0, Hu(), Qt);
  }
  function Xv() {
    for (; Et !== null && !u0(); )
      hm(Et);
  }
  function hm(t) {
    var e = _d(t.alternate, t, bl);
    t.memoizedProps = t.pendingProps, e === null ? _i(t) : Et = e;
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
          Nt
        );
        break;
      case 11:
        e = Td(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Nt
        );
        break;
      case 5:
        is(e);
        var a = e;
        a === $t && (St ? (Xu(a), a.tag === 5 && a.stateNode != null && (Yt = a.stateNode)) : (Xu(a), St = !0));
      default:
        Dd(l, e), e = Et = ao(e, bl), e = _d(l, e, bl);
    }
    t.memoizedProps = t.pendingProps, e === null ? _i(t) : Et = e;
  }
  function un(t, e, l, a) {
    dl = ca = null, is(e), Va = null, Yn = 0;
    var n = e.return;
    try {
      if (Ov(
        t,
        n,
        e,
        l,
        Nt
      )) {
        Qt = 1, si(
          t,
          De(l, t.current)
        ), Et = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw Et = n, u;
      Qt = 1, si(
        t,
        De(l, t.current)
      ), Et = null;
      return;
    }
    e.flags & 32768 ? (St || a === 1 ? t = !0 : Ia || (Nt & 536870912) !== 0 ? t = !1 : (ql = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ae.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gm(e, t)) : _i(e);
  }
  function _i(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        gm(
          e,
          ql
        );
        return;
      }
      t = e.return;
      var l = Rv(
        e.alternate,
        e,
        bl
      );
      if (l !== null) {
        Et = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Et = e;
        return;
      }
      Et = e = t;
    } while (e !== null);
    Qt === 0 && (Qt = 5);
  }
  function gm(t, e) {
    do {
      var l = Uv(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Et = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Et = t;
        return;
      }
      Et = t = l;
    } while (t !== null);
    Qt = 6, Et = null;
  }
  function ym(t, e, l, a, n, u, i, s, o, b, T, A) {
    t.cancelPendingCommit = null;
    do
      Ci();
    while (Gt !== 0);
    if ((Ot & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Ht && (Et = Ht = null, Nt = 0), Sa = e, Qe = t, ll = l, $s = n, im = a, Qv(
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
    if (Ws = s, s |= Uc, v0(
      t,
      l,
      s,
      a,
      n,
      u
    ), en = null, (l & 335544064) === l ? (ln = yv(t), a = 10262) : (ln = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Fv(pu, function() {
      return af(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), gi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = et.T, et.T = null, n = dt.p, dt.p = 2, u = Ot, Ot |= 4;
      try {
        wv(t, e, l);
      } finally {
        Ot = u, dt.p = n, et.T = a;
      }
    }
    Gt = 1, gi ? tn = vg(
      i,
      t.containerInfo,
      ln,
      tf,
      ef,
      Zv,
      lf,
      af,
      Vv
    ) : (tf(), ef(), lf());
  }
  function Vv(t) {
    if (Gt !== 0) {
      var e = Qe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Zv() {
    Gt === 3 && (Gt = 0, Pd(Sa, Qe), Gt = 4);
  }
  function tf() {
    if (Gt === 1) {
      Gt = 0;
      var t = Qe, e = Sa, l = ll, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = et.T, et.T = null;
        var n = dt.p;
        dt.p = 2;
        var u = Ot;
        Ot |= 4;
        try {
          Wn = pi = !1, $d(e, t, l), l = gf;
          var i = Jr(t.containerInfo), s = l.focusedElem, o = l.selectionRange;
          if (i !== s && s && s.ownerDocument && Kr(
            s.ownerDocument.documentElement,
            s
          )) {
            if (o !== null && Oc(s)) {
              var b = o.start, T = o.end;
              if (T === void 0 && (T = b), "selectionStart" in s)
                s.selectionStart = b, s.selectionEnd = Math.min(
                  T,
                  s.value.length
                );
              else {
                var A = s.ownerDocument || document, g = A && A.defaultView || window;
                if (g.getSelection) {
                  var x = g.getSelection(), V = s.textContent.length, W = Math.min(o.start, V), bt = o.end === void 0 ? W : Math.min(o.end, V);
                  !x.extend && W > bt && (i = bt, bt = W, W = i);
                  var y = Zr(
                    s,
                    W
                  ), h = Zr(
                    s,
                    bt
                  );
                  if (y && h && (x.rangeCount !== 1 || x.anchorNode !== y.node || x.anchorOffset !== y.offset || x.focusNode !== h.node || x.focusOffset !== h.offset)) {
                    var S = A.createRange();
                    S.setStart(y.node, y.offset), x.removeAllRanges(), W > bt ? (x.addRange(S), x.extend(h.node, h.offset)) : (S.setEnd(h.node, h.offset), x.addRange(S));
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
          hn = !!vf, gf = vf = null;
        } finally {
          Ot = u, dt.p = n, et.T = a;
        }
      }
      t.current = e, Gt = 2;
    }
  }
  function ef() {
    if (Gt === 2) {
      Gt = 0;
      var t = Qe, e = Sa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = et.T, et.T = null;
        var a = dt.p;
        dt.p = 2;
        var n = Ot;
        Ot |= 4;
        try {
          Zd(t, e.alternate, e);
        } finally {
          Ot = n, dt.p = a, et.T = l;
        }
      }
      Gt = 3;
    }
  }
  function lf() {
    if (Gt === 4 || Gt === 3) {
      Gt = 0;
      var t = tn;
      tn = null, i0();
      var e = Qe, l = Sa, a = ll, n = im, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Gt = 5 : (Gt = 0, Sa = Qe = null, bm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Xl = null), oc(a), l = l.stateNode, Se && typeof Se.onCommitFiberRoot == "function")
        try {
          Se.onCommitFiberRoot(
            pn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = et.T, u = dt.p, dt.p = 2, et.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          et.T = l, dt.p = u;
        }
      }
      if (n = en, i = ln, ln = null, n !== null && (en = null, i === null && (i = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (ll & 3) !== 0 && Ci(), al(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ai ? tu++ : (tu = 0, Ai = e) : (tu = 0, Ai = null), eu(0);
    }
  }
  function bm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, wn(e)));
  }
  function Ci() {
    return tn !== null && (tn.skipTransition(), tn = null), tf(), ef(), lf(), af();
  }
  function af() {
    if (Gt !== 5) return !1;
    var t = Qe, e = Ws;
    Ws = 0;
    var l = oc(ll), a = et.T, n = dt.p;
    try {
      dt.p = 32 > l ? 32 : l, et.T = null, l = $s, $s = null;
      var u = Qe, i = ll;
      if (Gt = 0, Sa = Qe = null, ll = 0, (Ot & 6) !== 0) throw Error(r(331));
      var s = Ot;
      if (Ot |= 4, am(u.current), tm(
        u,
        u.current,
        i,
        l
      ), Ot = s, eu(0, !1), Se && typeof Se.onPostCommitFiberRoot == "function")
        try {
          Se.onPostCommitFiberRoot(pn, u);
        } catch {
        }
      return !0;
    } finally {
      dt.p = n, et.T = a, bm(t, e);
    }
  }
  function pm(t, e, l) {
    e = De(l, e), e = Ss(t.stateNode, e, 2), t = Ul(t, e, 2), t !== null && (xn(t, 2), al(t));
  }
  function Rt(t, e, l) {
    if (t.tag === 3)
      pm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          pm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xl === null || !Xl.has(a))) {
            t = De(l, t), l = vd(2), a = Ul(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), xn(a, 2), al(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function nf(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Yv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (ks = !0, n.add(l), t = Kv.bind(null, t, e, l), e.then(t, t));
  }
  function Kv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ht === t && (Nt & l) === l && ((Qt === 4 || Qt === 3 && (Nt & 62914560) === Nt && 300 > pe() - ji) && (Ot & 2) === 0 ? nn(t, 0) : Ti |= l, Pa === Nt && (Pa = 0)), al(t);
  }
  function Sm(t, e) {
    e === 0 && (e = nr()), t = na(t, e), t !== null && (xn(t, e), al(t));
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
  var cn = null, sn = null, uf = !1, Di = !1, cf = !1, Vl = 0;
  function al(t) {
    t !== sn && t.next === null && (sn === null ? cn = sn = t : sn = sn.next = t), Di = !0, uf || (uf = !0, $v());
  }
  function eu(t, e) {
    if (!cf && Di) {
      cf = !0;
      do
        for (var l = !1, a = cn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - xe(42 | t) + 1) - 1, u &= n & ~(i & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, jm(a, u));
          } else
            u = Nt, u = Tu(
              a,
              a === Ht ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Sn(a, u) || (l = !0, jm(a, u));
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
    Di = uf = !1;
    var t = 0;
    Vl !== 0 && sg() && (t = Vl);
    for (var e = pe(), l = null, a = cn; a !== null; ) {
      var n = a.next, u = Em(a, e);
      u === 0 ? (a.next = null, l === null ? cn = n : l.next = n, n === null && (sn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Di = !0)), a = n;
    }
    Gt !== 0 && Gt !== 5 || eu(t), Vl !== 0 && (Vl = 0);
  }
  function Em(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - xe(u), s = 1 << i, o = n[i];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[i] = h0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Ht, l = Nt, l = Tu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && sc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Sn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && sc(a), oc(l)) {
        case 2:
        case 8:
          l = er;
          break;
        case 32:
          l = pu;
          break;
        case 268435456:
          l = lr;
          break;
        default:
          l = pu;
      }
      return a = Tm.bind(null, t), l = cc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && sc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Tm(t, e) {
    if (Gt !== 0 && Gt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ci() && t.callbackNode !== l)
      return null;
    var a = Nt;
    return a = Tu(
      t,
      t === Ht ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (sm(t, a, e), Em(t, pe()), t.callbackNode != null && t.callbackNode === l ? Tm.bind(null, t) : null);
  }
  function jm(t, e) {
    if (Ci()) return null;
    sm(t, e, !0);
  }
  function $v() {
    rg(function() {
      (Ot & 6) !== 0 ? cc(
        tr,
        Wv
      ) : xm();
    });
  }
  function sf() {
    if (Vl === 0) {
      var t = ra;
      t === 0 && (t = Su, Su <<= 1, (Su & 261888) === 0 && (Su = 256)), Vl = t;
    }
    return Vl;
  }
  function Nm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Mu(t);
  }
  function Iv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Nm(
        (n[me] || null).action
      ), i = a.submitter;
      i && (e = (e = i[me] || null) ? Nm(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var s = new Du(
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
                if (Vl !== 0) {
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
    Le(
      Pv,
      "on" + tg
    );
  }
  Le(Wr, "onAnimationEnd"), Le($r, "onAnimationIteration"), Le(Ir, "onAnimationStart"), Le("dblclick", "onDoubleClick"), Le("focusin", "onFocus"), Le("focusout", "onBlur"), Le(fv, "onTransitionRun"), Le(rv, "onTransitionStart"), Le(ov, "onTransitionCancel"), Le(Pr, "onTransitionEnd"), Oa("onMouseEnter", ["mouseout", "mouseover"]), Oa("onMouseLeave", ["mouseout", "mouseover"]), Oa("onPointerEnter", ["pointerout", "pointerover"]), Oa("onPointerLeave", ["pointerout", "pointerover"]), ea(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ea(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ea("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ea(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var lu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), eg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lu)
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
            var s = a[i], o = s.instance, b = s.currentTarget;
            if (s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = b;
            try {
              u(n);
            } catch (T) {
              wu(T);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (s = a[i], o = s.instance, b = s.currentTarget, s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = b;
            try {
              u(n);
            } catch (T) {
              wu(T);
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
  var Ri = "_reactListening" + Math.random().toString(36).slice(2);
  function df(t) {
    if (!t[Ri]) {
      t[Ri] = !0, mr.forEach(function(l) {
        l !== "selectionchange" && (eg.has(l) || of(l, !1, t), of(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ri] || (e[Ri] = !0, of("selectionchange", !1, e));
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
    ), n = void 0, !pc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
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
            if (i = ta(s), i === null) return;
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
      var b = u, T = yc(l), A = [];
      t: {
        var g = to.get(t);
        if (g !== void 0) {
          var x = Du, V = t;
          switch (t) {
            case "keypress":
              if (_u(l) === 0) break t;
            case "keydown":
            case "keyup":
              x = L0;
              break;
            case "focusin":
              V = "focus", x = Tc;
              break;
            case "focusout":
              V = "blur", x = Tc;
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
          var W = (e & 4) !== 0, bt = !W && (t === "scroll" || t === "scrollend"), y = W ? g !== null ? g + "Capture" : null : g;
          W = [];
          for (var h = b, S; h !== null; ) {
            var z = h;
            if (S = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || S === null || y === null || (z = jn(h, y), z != null && W.push(
              au(h, z, S)
            )), bt) break;
            h = h.return;
          }
          0 < W.length && (g = new x(
            g,
            V,
            null,
            l,
            T
          ), A.push({ event: g, listeners: W }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (x = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", x && l !== gc && (V = l.relatedTarget || l.fromElement) && (ta(V) || V[za]))
            break t;
          (g || x) && (V = T.window === T ? T : (x = T.ownerDocument) ? x.defaultView || x.parentWindow : window, g ? (x = l.relatedTarget || l.toElement, g = b, x = x ? ta(x) : null, x !== null && (bt = M(x), W = x.tag, x !== bt || W !== 5 && W !== 27 && W !== 6) && (x = null)) : (g = null, x = b), g !== x && (W = Or, z = "onMouseLeave", y = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (W = Cr, z = "onPointerLeave", y = "onPointerEnter", h = "pointer"), bt = g == null ? V : Tn(g), S = x == null ? V : Tn(x), V = new W(
            z,
            h + "leave",
            g,
            l,
            T
          ), V.target = bt, V.relatedTarget = S, z = null, ta(T) === b && (W = new W(
            y,
            h + "enter",
            x,
            l,
            T
          ), W.target = S, W.relatedTarget = bt, z = W), bt = z, W = g && x ? jt(
            g,
            x,
            lg
          ) : null, g !== null && Mm(
            A,
            V,
            g,
            W,
            !1
          ), x !== null && bt !== null && Mm(
            A,
            bt,
            x,
            W,
            !0
          )));
        }
        t: {
          if (g = b ? Tn(b) : window, x = g.nodeName && g.nodeName.toLowerCase(), x === "select" || x === "input" && g.type === "file")
            var k = Lr;
          else if (Br(g))
            if (qr)
              k = iv;
            else {
              k = nv;
              var zt = av;
            }
          else
            x = g.nodeName, !x || x.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? b && vc(b.elementType) && (k = Lr) : k = uv;
          if (k && (k = k(t, b))) {
            Yr(
              A,
              k,
              l,
              T
            );
            break t;
          }
          zt && zt(t, g, b);
        }
        switch (zt = b ? Tn(b) : window, t) {
          case "focusin":
            (Br(zt) || zt.contentEditable === "true") && (wa = zt, _c = b, Dn = null);
            break;
          case "focusout":
            Dn = _c = wa = null;
            break;
          case "mousedown":
            Cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cc = !1, kr(A, l, T);
            break;
          case "selectionchange":
            if (sv) break;
          case "keydown":
          case "keyup":
            kr(A, l, T);
        }
        var it;
        if (Nc)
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
          Ua ? wr(t, l) && (mt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (mt = "onCompositionStart");
        mt && (Dr && l.locale !== "ko" && (Ua || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && Ua && (it = Ar()) : (Nl = T, Sc = "value" in Nl ? Nl.value : Nl.textContent, Ua = !0)), zt = Ui(b, mt), 0 < zt.length && (mt = new _r(
          mt,
          t,
          null,
          l,
          T
        ), A.push({ event: mt, listeners: zt }), it ? mt.data = it : (it = Hr(l), it !== null && (mt.data = it)))), (it = I0 ? P0(t, l) : tv(t, l)) && (mt = Ui(b, "onBeforeInput"), 0 < mt.length && (zt = new _r(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), A.push({
          event: zt,
          listeners: mt
        }), zt.data = it)), Iv(
          A,
          t,
          b,
          l,
          T
        );
      }
      zm(A, e);
    });
  }
  function au(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Ui(t, e) {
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
  function lg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Mm(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var s = l, o = s.alternate, b = s.stateNode;
      if (s = s.tag, o !== null && o === a) break;
      s !== 5 && s !== 26 && s !== 27 || b === null || (o = b, n ? (b = jn(l, u), b != null && i.unshift(
        au(l, b, o)
      )) : n || (b = jn(l, u), b != null && i.push(
        au(l, b, o)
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
  function Ut(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ca(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ca(t, "" + a);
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
        jr(t, a, u);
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
        a = Mu(a), t.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Ut(t, e, "name", n.name, n, null), Ut(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ut(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ut(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ut(t, e, "encType", n.encType, n, null), Ut(t, e, "method", n.method, n, null), Ut(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Mu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Je);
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
        l = Mu(a), t.setAttributeNS(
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
    Mt = !0;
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
        if (typeof a == "string") Ca(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ca(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Tt("scrollend", t);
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
        if (!hr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[me] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            Mt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : zu(t, l, a);
          }
        return;
    }
    Mt = !0;
  }
  function ie(t, e, l) {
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
                  Ut(t, e, u, i, l, null);
              }
          }
        n && Ut(t, e, "srcSet", l.srcSet, l, null), a && Ut(t, e, "src", l.src, l, null);
        return;
      case "input":
        Tt("invalid", t);
        var s = u = i = n = null, o = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var T = l[a];
            if (T != null)
              switch (a) {
                case "name":
                  n = T;
                  break;
                case "type":
                  i = T;
                  break;
                case "checked":
                  o = T;
                  break;
                case "defaultChecked":
                  b = T;
                  break;
                case "value":
                  u = T;
                  break;
                case "defaultValue":
                  s = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Ut(t, e, a, T, l, null);
              }
          }
        Sr(
          t,
          u,
          s,
          o,
          b,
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
                Ut(t, e, n, s, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? _a(t, !!a, e, !1) : l != null && _a(t, !!a, l, !0);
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
                Ut(t, e, i, s, l, null);
            }
        Er(t, a, n, u);
        return;
      case "option":
        for (o in l)
          l.hasOwnProperty(o) && (a = l[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ut(t, e, o, a, l, null));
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
        for (a = 0; a < lu.length; a++)
          Tt(lu[a], t);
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
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Ut(t, e, b, a, l, null);
            }
        return;
      default:
        if (vc(e)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && hf(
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
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && Ut(t, e, s, a, l, null));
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
        var n = null, u = null, i = null, s = null, o = null, b = null, T = null;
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
                a.hasOwnProperty(x) || Ut(t, e, x, null, a, A);
            }
        }
        for (var g in a) {
          var x = a[g];
          if (A = l[g], a.hasOwnProperty(g) && (x != null || A != null))
            switch (g) {
              case "type":
                x !== A && (Mt = !0), u = x;
                break;
              case "name":
                x !== A && (Mt = !0), n = x;
                break;
              case "checked":
                x !== A && (Mt = !0), b = x;
                break;
              case "defaultChecked":
                x !== A && (Mt = !0), T = x;
                break;
              case "value":
                x !== A && (Mt = !0), i = x;
                break;
              case "defaultValue":
                x !== A && (Mt = !0), s = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(r(137, e));
                break;
              default:
                x !== A && Ut(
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
          b,
          T,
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
                a.hasOwnProperty(u) || Ut(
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
                u !== o && (Mt = !0), g = u;
                break;
              case "defaultValue":
                u !== o && (Mt = !0), s = u;
                break;
              case "multiple":
                u !== o && (Mt = !0), i = u;
              default:
                u !== o && Ut(
                  t,
                  e,
                  n,
                  u,
                  a,
                  o
                );
            }
        e = s, l = i, a = x, g != null ? _a(t, !!l, g, !1) : !!a != !!l && (e != null ? _a(t, !!l, e, !0) : _a(t, !!l, l ? [] : "", !1));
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
                Ut(t, e, s, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (Mt = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (Mt = !0), x = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && Ut(t, e, i, n, a, u);
            }
        xr(t, g, x);
        return;
      case "option":
        for (var V in l)
          g = l[V], l.hasOwnProperty(V) && g != null && !a.hasOwnProperty(V) && (V === "selected" ? t.selected = !1 : Ut(
            t,
            e,
            V,
            null,
            a,
            g
          ));
        for (o in a)
          g = a[o], x = l[o], a.hasOwnProperty(o) && g !== x && (g != null || x != null) && (o === "selected" ? (g !== x && (Mt = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ut(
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
        for (var W in l)
          g = l[W], l.hasOwnProperty(W) && g != null && !a.hasOwnProperty(W) && Ut(t, e, W, null, a, g);
        for (b in a)
          if (g = a[b], x = l[b], a.hasOwnProperty(b) && g !== x && (g != null || x != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, e));
                break;
              default:
                Ut(
                  t,
                  e,
                  b,
                  g,
                  a,
                  x
                );
            }
        return;
      default:
        if (vc(e)) {
          for (var bt in l)
            g = l[bt], l.hasOwnProperty(bt) && g !== void 0 && !a.hasOwnProperty(bt) && hf(
              t,
              e,
              bt,
              void 0,
              a,
              g
            );
          for (T in a)
            g = a[T], x = l[T], !a.hasOwnProperty(T) || g === x || g === void 0 && x === void 0 || hf(
              t,
              e,
              T,
              g,
              a,
              x
            );
          return;
        }
    }
    for (var y in l)
      g = l[y], l.hasOwnProperty(y) && g != null && !a.hasOwnProperty(y) && Ut(t, e, y, null, a, g);
    for (A in a)
      g = a[A], x = l[A], !a.hasOwnProperty(A) || g === x || g == null && x == null || Ut(t, e, A, g, a, x);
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
            var o = l[a], b = o.startTime;
            if (b > s) break;
            var T = o.transferSize, A = o.initiatorType;
            T && Cm(A) && (o = o.responseEnd, i += T * (o < s ? 1 : (s - b) / (o - b)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var vf = null, gf = null;
  function nu(t) {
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
  function Um(t, e, l, a) {
    return l = nu(
      l
    ).createElement(t), l[ee] = a, l[me] = e, ie(l, t, e), Wt(l), l;
  }
  function yf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var bf = null;
  function sg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === bf ? !1 : (bf = t, !0) : (bf = null, !1);
  }
  var pf = typeof setTimeout == "function" ? setTimeout : void 0, fg = typeof clearTimeout == "function" ? clearTimeout : void 0, wm = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : pf, rg = typeof queueMicrotask == "function" ? queueMicrotask : typeof wm < "u" ? function(t) {
    return wm.resolve(null).then(t).catch(og);
  } : pf;
  function og(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Zl(t) {
    return t === "head";
  }
  function Bm(t, e) {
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
          Af(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Af(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, s = u.nodeName;
            u[En] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Af(t.ownerDocument.body);
      l = n;
    } while (l);
    vn(e);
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
    var b = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var T = b.startViewTransition({
        update: function() {
          var g = b.defaultView, x = g.navigation && g.navigation.transition, V = b.fonts.status;
          a();
          var W = [];
          if (V === "loaded" && (mg(b), b.fonts.status === "loading" && W.push(b.fonts.ready)), V = W.length, t !== null)
            for (var bt = t.suspenseyImages, y = 0, h = 0; h < bt.length; h++) {
              var S = bt[h];
              if (!S.complete) {
                var z = S.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < g.innerHeight && z.left < g.innerWidth) {
                  if (y += ch(S), y > Bi) {
                    W.length = V;
                    break;
                  }
                  S = new Promise(
                    hg.bind(S)
                  ), W.push(S);
                }
              }
            }
          if (0 < W.length)
            return g = Promise.race([
              Promise.all(W),
              new Promise(function(k) {
                return setTimeout(k, 500);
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
      b.__reactViewTransition = T;
      var A = [];
      return T.ready.then(
        function() {
          for (var g = b.documentElement.getAnimations({
            subtree: !0
          }), x = 0; x < g.length; x++) {
            var V = g[x], W = V.effect, bt = W.pseudoElement;
            if (bt != null && bt.startsWith("::view-transition")) {
              A.push(V), V = W.getKeyframes();
              for (var y = bt = void 0, h = !0, S = 0; S < V.length; S++) {
                var z = V[S], k = z.width;
                if (bt === void 0) bt = k;
                else if (bt !== k) {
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
              h && bt !== void 0 && y !== void 0 && (W.setKeyframes(V), h = getComputedStyle(
                W.target,
                W.pseudoElement
              ), h.width !== bt || h.height !== y) && (h = V[0], h.width = bt, h.height = y, h = V[V.length - 1], h.width = bt, h.height = y, W.setKeyframes(V));
            }
          }
          i();
        },
        function(g) {
          b.__reactViewTransition === T && (b.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && o(g);
          } finally {
            a(), n(), i();
          }
        }
      ), T.finished.finally(function() {
        for (var g = 0; g < A.length; g++)
          A[g].cancel();
        b.__reactViewTransition === T && (b.__reactViewTransition = null), s();
      }), T;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function xa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  xa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : F({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, xa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, xa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Gm(t) {
    return {
      name: t,
      group: new xa("group", t),
      imagePair: new xa("image-pair", t),
      old: new xa("old", t),
      new: new xa("new", t)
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
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = fn(l), u.push({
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
    return nt(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, l) {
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
      n = fn(n.optionsOrUseCapture), m(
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
    return nt(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function fn(t) {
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
  Oe.prototype.dispatchEvent = function(t) {
    var e = E(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = nt(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            fn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            fn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Oe.prototype.focus = function(t) {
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
    return t.tag === 6 ? !1 : (t = nt(t), Og(t, e));
  }
  Oe.prototype.focusLast = function(t) {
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
  Oe.prototype.blur = function() {
    var t = E(
      this._fragmentFiber
    );
    t !== null && (t = nt(t), t = nu(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    ));
  };
  function bg(t, e) {
    return t.tag === 6 ? !1 : (t = nt(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      pg,
      t,
      void 0,
      void 0
    );
  };
  function pg(t, e) {
    return t.tag === 6 || (t = nt(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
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
      for (var l = e = 0; l < Ve.length; l++) {
        var a = Ve[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ve[e++] = a;
      }
      Ve.length = e;
    }
  };
  function Sg(t, e) {
    return t.tag === 6 || (t = nt(t), e.unobserve(t)), !1;
  }
  var Ve = [], Ef = !1;
  function xg(t, e, l) {
    Ve.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ef || (Ef = !0, _g(function() {
      Ef = !1;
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
      t = nt(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Oe.prototype.getRootNode = function(t) {
    var e = E(
      this._fragmentFiber
    );
    return e === null ? this : nt(e).getRootNode(t);
  }, Oe.prototype.compareDocumentPosition = function(t) {
    var e = E(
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
    var a = nt(e);
    if (l.length === 0) {
      if (l = a, G(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = D(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = nt(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = nt(l[0]), n = nt(l[l.length - 1]);
    var u = G(this._fragmentFiber) ? e.parentElement : a;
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
    var u = ta(n);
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
        for (u = e, e = E(e); u !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = jt(
      l,
      u,
      ct
    ), e === null ? e = !1 : (m(
      e,
      !0,
      Z,
      u,
      l
    ), u = j, j = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = jt(
      a,
      u,
      ct
    ), e === null ? e = !1 : (m(
      e,
      !0,
      J,
      u,
      a
    ), u = j, $ = j = null, e = u !== null)), e) : !1;
  }
  function Zm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Oe.prototype.scrollIntoView = function(t) {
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
      var a = D(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || E(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = nt(a), Zm(t, l);
        return;
      }
      if (a = nt(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = nt(n), Zm(n, l)) : nt(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function jg(t, e) {
    return t = nt(t), Km(t, e), !1;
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
          fn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, s = 0; s < Ve.length; s++) {
        var o = Ve[s];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (Ve[i++] = o);
      }
      Ve.length = i, u.observe(t);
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
          fn(n.optionsOrUseCapture)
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
          Tf(l), Nu(l);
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
        if (!t[En])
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
  function Ag(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Be(t.nextSibling), t === null)) return null;
    return t;
  }
  function km(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Be(t.nextSibling), t === null)) return null;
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
  var zf = null;
  function Fm(t) {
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
    switch (e = nu(l), t) {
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
      l.hasOwnProperty(a) && n != null && Ut(t, e, a, null, ug, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Je && (t.onclick = null), Nu(t);
  }
  function Af(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Nu(t);
  }
  var Ye = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Set();
  function uu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var pl = dt.d;
  dt.d = {
    f: Cg,
    r: Dg,
    D: Rg,
    C: Ug,
    L: wg,
    m: Hg,
    X: Yg,
    S: Bg,
    M: Lg
  };
  function Cg() {
    var t = pl.f(), e = Mi();
    return t || e;
  }
  function Dg(t) {
    var e = Aa(t);
    e !== null && e.tag === 5 && e.type === "form" ? ed(e) : pl.r(t);
  }
  var rn = typeof document > "u" ? null : document;
  function th(t, e, l) {
    var a = rn;
    if (a && typeof e == "string" && e) {
      var n = _e(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Pm.has(n) || (Pm.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ie(e, "link", t), Wt(e), a.head.appendChild(e)));
    }
  }
  function Rg(t) {
    pl.D(t), th("dns-prefetch", t, null);
  }
  function Ug(t, e) {
    pl.C(t, e), th("preconnect", t, e);
  }
  function wg(t, e, l) {
    pl.L(t, e, l);
    var a = rn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + _e(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + _e(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + _e(
        l.imageSizes
      ) + '"]')) : n += '[href="' + _e(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = on(t);
          break;
        case "script":
          u = dn(t);
      }
      if (!(Ye.has(u) || (t = F(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(iu(u)) || e === "script" && a.querySelector(cu(u))))) {
        var i = a.createElement("link");
        ie(i, "link", t), e === "style" && (i[ju] = !0, i.onload = i.onerror = function() {
          dr(i);
        }), Wt(i), a.head.appendChild(i);
      }
    }
  }
  function Hg(t, e) {
    pl.m(t, e);
    var l = rn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + _e(a) + '"][href="' + _e(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = dn(t);
      }
      if (!Ye.has(u) && (t = F({ rel: "modulepreload", href: t }, e), Ye.set(u, t), l.querySelector(n) === null)) {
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
        a = l.createElement("link"), ie(a, "link", t), Wt(a), l.head.appendChild(a);
      }
    }
  }
  function Bg(t, e, l) {
    pl.S(t, e, l);
    var a = rn;
    if (a && t) {
      var n = Ma(a).hoistableStyles, u = on(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var s = { loading: 0, preload: null };
        if (i = a.querySelector(
          iu(u)
        ))
          s.loading = 5;
        else {
          t = F(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(u)) && Mf(t, l);
          var o = i = a.createElement("link");
          Wt(o), ie(o, "link", t), o._p = new Promise(function(b, T) {
            o.onload = b, o.onerror = T;
          }), o.addEventListener("load", function() {
            s.loading |= 1;
          }), o.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, wi(i, e, a);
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
  function Yg(t, e) {
    pl.X(t, e);
    var l = rn;
    if (l && t) {
      var a = Ma(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = F({ src: t, async: !0 }, e), (e = Ye.get(n)) && Of(t, e), u = l.createElement("script"), Wt(u), ie(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Lg(t, e) {
    pl.M(t, e);
    var l = rn;
    if (l && t) {
      var a = Ma(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = F({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && Of(t, e), u = l.createElement("script"), Wt(u), ie(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function eh(t, e, l, a) {
    var n = (n = El.current) ? uu(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = on(l.href), e = Ma(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = on(l.href);
          var u = Ma(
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
          }, Ye.set(t, u)), qg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = dn(l), e = Ma(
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
  function on(t) {
    return 'href="' + _e(t) + '"';
  }
  function iu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function lh(t) {
    return F({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function qg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ju] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ju] = !0, e.onload = e.onerror = dr.bind(null, e), ie(e, "link", l), Wt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function dn(t) {
    return '[src="' + _e(t) + '"]';
  }
  function cu(t) {
    return "script[async]" + t;
  }
  function ah(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + _e(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Wt(a), a;
          var n = F({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Wt(a), ie(a, "style", n), wi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = on(l.href);
          var u = t.querySelector(
            iu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Wt(u), u;
          a = lh(l), (n = Ye.get(n)) && Mf(a, n), u = (t.ownerDocument || t).createElement("link"), Wt(u);
          var i = u;
          return i._p = new Promise(function(s, o) {
            i.onload = s, i.onerror = o;
          }), ie(u, "link", a), e.state.loading |= 4, wi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = dn(l.src), (n = t.querySelector(
            cu(u)
          )) ? (e.instance = n, Wt(n), n) : (a = l, (n = Ye.get(u)) && (a = F({}, l), Of(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Wt(n), ie(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, wi(a, l.precedence, t));
    return e.instance;
  }
  function wi(t, e, l) {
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
  var Hi = null;
  function nh(t, e, l) {
    if (Hi === null) {
      var a = /* @__PURE__ */ new Map(), n = Hi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Hi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[En] || u[ee] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
        var n = on(a.href), u = e.querySelector(
          iu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = su.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Wt(u);
          return;
        }
        u = e.ownerDocument || e, a = lh(a), (n = Ye.get(n)) && Mf(a, n), u = u.createElement("link"), Wt(u);
        var i = u;
        i._p = new Promise(function(s, o) {
          i.onload = s, i.onerror = o;
        }), ie(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = su.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Bi = 0;
  function Qg(t, e) {
    return t.stylesheets && t.count === 0 && Li(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Li(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Bi === 0 && (Bi = 62500 * cg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Li(t, t.stylesheets), t.unsuspend)) {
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
      if (t.stylesheets) Li(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function su() {
    this.count--, fh(this);
  }
  function Vg() {
    this.imgCount--, fh(this);
  }
  var Yi = null;
  function Li(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Yi = /* @__PURE__ */ new Map(), e.forEach(Zg, t), Yi = null, su.call(t));
  }
  function Zg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Yi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Yi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = su.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var mn = {
    $$typeof: P,
    Provider: null,
    Consumer: null,
    _currentValue: nl,
    _currentValue2: nl,
    _threadCount: 0
  };
  function Kg(t, e, l, a, n, u, i, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fc(0), this.hiddenUpdates = fc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rh(t, e, l, a, n, u, i, s, o, b, T, A) {
    return t = new Kg(
      t,
      e,
      l,
      i,
      o,
      b,
      T,
      A,
      s
    ), e = 1, u === !0 && (e |= 24), u = he(3, null, null, e), t.current = u, u.stateNode = t, e = Vc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, kc(u), t;
  }
  function oh(t) {
    return t ? (t = Ya, t) : Ya;
  }
  function dh(t, e, l, a, n, u) {
    n = oh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Rl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ul(t, a, e), l !== null && (be(l, t, e), Ln(l, t, e));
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
      var e = na(t, 67108864);
      e !== null && be(e, t, 67108864), Cf(t, 67108864);
    }
  }
  function vh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Me();
      e = rc(e);
      var l = na(t, e);
      l !== null && be(l, t, e), Cf(t, e);
    }
  }
  var hn = !0;
  function Jg(t, e, l, a) {
    var n = et.T;
    et.T = null;
    var u = dt.p;
    try {
      dt.p = 2, Df(t, e, l, a);
    } finally {
      dt.p = u, et.T = n;
    }
  }
  function kg(t, e, l, a) {
    var n = et.T;
    et.T = null;
    var u = dt.p;
    try {
      dt.p = 8, Df(t, e, l, a);
    } finally {
      dt.p = u, et.T = n;
    }
  }
  function Df(t, e, l, a) {
    if (hn) {
      var n = Rf(a);
      if (n === null)
        mf(
          t,
          e,
          a,
          qi,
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
          var u = Aa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Pl(u.pendingLanes);
                  if (i !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - xe(i);
                      s.entanglements[1] |= o, i &= ~o;
                    }
                    al(u), (Ot & 6) === 0 && (Ni = pe() + 500, eu(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = na(u, 2), s !== null && be(s, u, 2), Mi(), Cf(u, 2);
            }
          if (u = Rf(a), u === null && mf(
            t,
            e,
            a,
            qi,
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
    return t = yc(t), Uf(t);
  }
  var qi = null;
  function Uf(t) {
    if (qi = null, t = ta(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = H(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = B(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return qi = t, null;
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
          case pu:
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
  var wf = !1, Kl = null, Jl = null, kl = null, fu = /* @__PURE__ */ new Map(), ru = /* @__PURE__ */ new Map(), Fl = [], Fg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function yh(t, e) {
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
        kl = null;
        break;
      case "pointerover":
      case "pointerout":
        fu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ru.delete(e.pointerId);
    }
  }
  function ou(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Aa(e), e !== null && hh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Wg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Kl = ou(
          Kl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Jl = ou(
          Jl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return kl = ou(
          kl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return fu.set(
          u,
          ou(
            fu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, ru.set(
          u,
          ou(
            ru.get(u) || null,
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
  function bh(t) {
    var e = ta(t.target);
    if (e !== null) {
      var l = M(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = H(l), e !== null) {
            t.blockedOn = e, fr(t.priority, function() {
              vh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = B(l), e !== null) {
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
  function Gi(t) {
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
        return e = Aa(l), e !== null && hh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function ph(t, e, l) {
    Gi(t) && l.delete(e);
  }
  function $g() {
    wf = !1, Kl !== null && Gi(Kl) && (Kl = null), Jl !== null && Gi(Jl) && (Jl = null), kl !== null && Gi(kl) && (kl = null), fu.forEach(ph), ru.forEach(ph);
  }
  function Xi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, wf || (wf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      $g
    )));
  }
  var Qi = null;
  function Sh(t) {
    Qi !== t && (Qi = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Qi === t && (Qi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Uf(a || l) === null)
              continue;
            break;
          }
          var u = Aa(l);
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
  function vn(t) {
    function e(o) {
      return Xi(o, t);
    }
    Kl !== null && Xi(Kl, t), Jl !== null && Xi(Jl, t), kl !== null && Xi(kl, t), fu.forEach(e), ru.forEach(e);
    for (var l = 0; l < Fl.length; l++) {
      var a = Fl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Fl.length && (l = Fl[0], l.blockedOn === null); )
      bh(l), l.blockedOn === null && Fl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[me] || null;
        if (typeof u == "function")
          i || Sh(l);
        else if (i) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[me] || null)
              s = i.formAction;
            else if (Uf(n) !== null) continue;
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
  Vi.prototype.render = Hf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = Me();
    dh(l, a, t, e, null, null);
  }, Vi.prototype.unmount = Hf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      dh(t.current, 2, null, t, null, null), Mi(), e[za] = null;
    }
  };
  function Vi(t) {
    this._internalRoot = t;
  }
  Vi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = sr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Fl.length && e !== 0 && e < Fl[l].priority; l++) ;
      Fl.splice(l, 0, t), l === 0 && bh(t);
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
  dt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = L(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Ig = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: et,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zi.isDisabled && Zi.supportsFiber)
      try {
        pn = Zi.inject(
          Ig
        ), Se = Zi;
      } catch {
      }
  }
  return mu.createRoot = function(t, e) {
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
    ), t[za] = e.current, df(t), new Hf(e);
  }, mu.hydrateRoot = function(t, e, l) {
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
    ), e.context = oh(null), l = e.current, a = Me(), a = rc(a), n = Rl(a), n.callback = null, Ul(l, n, a), l = a, e.current.lanes = l, xn(e, l), al(e), t[za] = e.current, df(t), new Vi(e);
  }, mu.version = "19.3.1", mu;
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
  return U.useSyncExternalStore(ry, () => Zf);
}
function oy() {
  const f = Wf(), [v, p] = U.useState(() => Qh("dissolve") !== "false"), r = U.useRef(!1);
  U.useLayoutEffect(() => {
    document.documentElement.dataset.theme = f;
    try {
      localStorage.setItem("codekar:theme", f), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [f, v]);
  async function N(M) {
    if (r.current) return;
    const H = () => {
      Zf = Zf === "light" ? "dark" : "light", Kf.forEach((L) => L());
    };
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H();
      return;
    }
    r.current = !0;
    const B = dy(M.getBoundingClientRect()), Y = document.startViewTransition(() => fy.flushSync(H));
    try {
      await Y.ready, document.documentElement.animate(B, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await Y.finished;
      } finally {
        r.current = !1;
      }
    }
  }
  return [f, N, v, p];
}
function dy(f) {
  const v = innerWidth, p = innerHeight, r = Math.max(18, Math.ceil(Math.max(v, p) / 52)), N = f.left + f.width / 2, M = f.top + f.height / 2, H = Math.hypot(Math.max(N, v - N), Math.max(M, p - M)), B = 26, Y = Array.from(
    { length: Math.ceil(p / r) },
    (L, _) => Array.from({ length: Math.ceil(v / r) }, (m, E) => {
      const G = Math.hypot(
        (E + 0.5) * r - N,
        (_ + 0.5) * r - M
      );
      return Math.min(1, 0.74 * G / H + 0.26 * Math.random());
    })
  );
  return Array.from({ length: B + 1 }, (L, _) => {
    let m = "M0 0Z";
    return Y.forEach((E, G) => {
      let D = -1;
      for (let X = 0; X <= E.length; X++)
        X < E.length && E[X] <= _ / B ? D < 0 && (D = X) : D >= 0 && (m += "M" + D * r + " " + G * r + "H" + X * r + "v" + r + "H" + D * r + "Z", D = -1);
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
  const v = Wf(), p = U.useRef(null);
  return U.useEffect(() => {
    const r = new IntersectionObserver(
      (N) => {
        for (const M of N)
          M.isIntersecting && (M.target.classList.add("seen"), r.unobserve(M.target));
      },
      { threshold: 0.1 }
    );
    return p.current?.querySelectorAll("section").forEach((N) => r.observe(N)), () => r.disconnect();
  }, []), /* @__PURE__ */ c.jsx("section", { className: "guide", ref: p, "data-paused": f, children: /* @__PURE__ */ c.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ c.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((r) => /* @__PURE__ */ c.jsx("li", { children: r }, r)) }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "What is CodeKar?" }),
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Practice DSA, race a friend, ",
        /* @__PURE__ */ c.jsx("span", { children: "trade hints." })
      ] })
    ] }),
    my.map(([r, N, M], H) => /* @__PURE__ */ c.jsxs(
      "section",
      {
        className: "grid items-center gap-8 md:grid-cols-2",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: H === 1 ? "md:order-last" : "", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "kicker", children: [
              "0",
              H + 1,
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
function vy(f, v, p) {
  const r = f.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, H = !1, B, Y, L = 0;
  const _ = [0, 1].map((q) => Array.from({ length: q ? 72 : 176 }, (st, Q) => [Math.random() * 1720, Math.random() * 980, Math.random(), Q * 1.7]));
  function m(q, st) {
    const Q = st === 1, ft = Q ? 4 : 2;
    for (const [ut, Ct, lt, P] of _[st]) {
      const O = (Ct + q * ((Q ? 78 : 38) + lt * 24)) % 980 - 16, R = (ut + Math.sin(q * (Q ? 0.85 : 0.55) + P) * (Q ? 18 : 9) + q * (Q ? 10 : 4)) % 1700 - 14;
      D(R, O, ft, ft, Q ? lt > 0.5 ? "#fff5e5cc" : "#d7ebffcc" : "#b9d8ff77");
    }
  }
  function E(q) {
    for (let st = 0; st < 26; st++) {
      const Q = 26 + st % 5 * 7, ft = q * 1.6 + st * 3, ut = (st * 173 + q * Q) % 980, Ct = (st * 719 + q * Q * 1.5) % 1760 + Math.sin(ft) * 13 - 44, lt = 2 + Math.abs(Math.cos(ft)) * 6;
      D(Ct, ut, lt, 4, "#ea7586bb"), D(Ct + 2, ut - 2, lt * 0.6, 3, "#ffced3");
    }
  }
  let G = -1;
  function D(q, st, Q, ft, ut) {
    r.fillStyle = ut, r.fillRect(Math.round(q), Math.round(st), Math.round(Q), Math.round(ft));
  }
  function X(q, st, Q, ft) {
    const ut = r.createRadialGradient(q, st, 0, q, st, Q);
    ut.addColorStop(0, ft), ut.addColorStop(1, "transparent"), r.fillStyle = ut, r.fillRect(q - Q, st - Q, Q * 2, Q * 2);
  }
  function nt(q, st, Q, ft, ut) {
    const Ct = Math.floor(q * 12) % 6, lt = Math.max(0, 1 - Math.abs(ut - Math.round(ut)) * 6), P = lt * (2 - lt) * 6, O = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Ct], R = "#080e21", K = "#8296b9", at = "#253755";
    r.save(), r.translate(st, Q), r.scale(ft / 34, ft / 34), D(-6, -1, 12, 1, "#0008"), r.translate(0, -P - (Ct % 3 === 0 ? 1 : 0));
    function rt(gt, ht, xt, d, C) {
      const tt = Math.max(Math.abs(xt - gt), Math.abs(d - ht));
      for (let I = 0; I <= tt; I++) D(gt + (xt - gt) * I / tt, ht + (d - ht) * I / tt, 3, 3, C);
    }
    for (const gt of [0, 2]) {
      const ht = O[gt], xt = Math.round(ht / 2) + 1, d = gt ? R : at;
      rt(-2, -8, xt, -6, d), rt(xt, -6, ht, O[gt + 1] - 3, d), D(ht, O[gt + 1] - 1, 4, 1, K);
    }
    rt(-2, -9, 1, -13, R), rt(1, -12, -6, -10, at), D(-3, -9, 6, 2, "#c23322"), D(0, -18, 7, 6, R), D(1, -19, 5, 1, K), D(1, -16, 6, 2, "#f4a55c"), D(4, -16, 2, 1, "white"), D(-1, -13, 6, 2, "#ff492a");
    for (let gt = 0; gt < 13; gt++) {
      const ht = -13 - gt * 0.21 + Math.sin(q * 10 - gt * 0.6) * gt * 0.11;
      D(-gt, ht, 1, 2, gt < 7 ? "#ff5531" : "#dc2814");
    }
    rt(2, -11, 5, -9, at), D(6, -11, 2, 3, R), r.restore();
  }
  function j(q, st) {
    const Q = (q + 8) % 24, ft = Math.floor((q + 8) / 24);
    v && Q >= 6 && G !== ft && (G = ft, p(ft));
    const ut = 3.04 - Q * 0.19;
    if (ut < -1.65) return;
    const Ct = (R) => 590 + 940 / Math.max(0.77, R), lt = (R) => 710 + (R - 590) * 0.051, P = (R) => (R - 590) * 0.205;
    function O(R, K, at, rt, gt) {
      r.fillStyle = gt, r.beginPath(), r.moveTo(R, lt(R) - P(R) * at), r.lineTo(K, lt(K) - P(K) * at), r.lineTo(K, lt(K) - P(K) * rt), r.lineTo(R, lt(R) - P(R) * rt), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, Q / 2);
    for (let R = 8; R >= 0; R--) {
      const K = ut + R * 0.31, at = Ct(K), rt = Ct(K + 0.305);
      if (rt >= 1493) continue;
      const gt = (ht) => rt + (at - rt) * ht;
      O(rt, at, 1, 0, st ? "#acb9be" : "#475568"), O(rt, at, 1, 0.97, "#bec7ce"), O(rt, at, 0.94, 0.88, "#253040"), O(rt, at, 0.25, 0.18, "#ec4931"), O(rt, at, 0.1, 0, "#142331");
      for (let ht = 0; ht < 9; ht++) {
        const xt = gt((ht + 0.14) / 9), d = gt((ht + 0.92) / 9);
        ht % 3 === 0 && O(xt, d, 0.86, 0.12, "#273648"), O(xt, d, 0.78, 0.41, "#0c1625"), O(xt + 1, d - 1, 0.75, 0.44, st ? "#485c74" : ht % 2 ? "#ffda98" : "#ffba77"), O(xt, d, 0.56, 0.53, "#533c4477"), O((xt + d) / 2, (xt + d) / 2 + 1, 0.77, 0.42, "#242733"), !st && ht % 3 === 1 && O(xt + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (R === 0) {
        const ht = P(at), xt = ht * 0.72, d = lt(at) - ht;
        D(at, d, xt, ht, "#253340"), D(at + 2, d + 3, xt - 4, ht * 0.69, "#080f1c"), D(at + xt * 0.21, d + ht * 0.065, xt * 0.58, ht * 0.067, "#fa603f"), D(at, d + ht * 0.73, xt, ht * 0.09, "#fa4425");
        for (const C of [0.07, 0.57])
          D(at + C * xt, d + ht * 0.2, xt * 0.36, ht * 0.37, "#18283b"), D(at + C * xt, d + ht * 0.7, xt * 0.24, ht * 0.09, "#fff1cf"), X(at + (C + 0.12) * xt, d + ht * 0.75, xt * 0.38, "#ff9556cc");
      }
    }
    if (v) {
      const R = 4.25 - Q * 0.31, K = Ct(ut + R * 0.31);
      R > 0 && K < 1470 && nt(q, K, lt(K) - P(K), P(K), R);
    }
    r.restore();
  }
  function $(q, st) {
    if (st) return;
    const Q = 520 + (q + 6) % 27 * 34, ft = 205 - (Q - 520) * 0.157;
    if (!(Q >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (Q - 520) / 130, (1220 - Q) / 80));
      for (let ut = 0; ut < 12; ut++) D(Q - 9 - ut * 5, ft + 2 + ut * 0.8, 5, 1, "#d2e5ff" + (85 - ut * 6).toString(16).padStart(2, "0"));
      D(Q - 10, ft, 21, 3, "#111e32"), D(Q - 9, ft - 4, 3, 5, "#111e32"), D(Q - 3, ft - 3, 5, 9, "#111e32"), D(Q + 9, ft, 3, 2, "#ffeed5"), q % 1.8 < 0.24 && (D(Q - 10, ft - 5, 3, 3, "#ff5037"), X(Q - 9, ft - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function Z(q) {
    const st = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), v && $(q, st), st || m(q, 0), j(q, st);
    for (let Q = 0; Q < 17; Q++) {
      const ft = 739 + Math.sin(Q * 0.27 - q * 3) * Q * 0.42;
      D(208 - Q * 2, ft, 2, 12 - Q * 0.6, st ? "#cc2716" : "#b92114"), D(208 - Q * 2, ft, 2, 2, "#ff4627");
    }
    if (st) {
      E(q);
      for (let Q = 0; Q < 5; Q++) {
        const ft = (q * 38 + 710 + Q * 25) % 1800, ut = 145 + Math.abs(Q - 2) * 12, Ct = Math.sin(q * 6 + Q) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo(ft - 8, ut + Ct), r.lineTo(ft, ut), r.lineTo(ft + 8, ut + Ct), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(q * 2.4) + 0.08 * Math.sin(q * 13), X(1474, 350, 124, "#ff301642");
      for (let Q = 0; Q < 10; Q++) {
        const ft = 745 + Q * 76, ut = 741 + (ft - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(q * 3 + Q * 1.7), D(ft, ut, 7, 5, "#ffc496"), D(ft - 2, ut + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(q * 2.3), X(307, 627, 32, "#ff472f"), X(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, m(q, 1);
    }
  }
  function J(q) {
    q - Y >= 30 && (L += Math.min(q - Y, 90) / 1e3 * (v ? 1 : 0.5), Y = q, Z(L)), B = requestAnimationFrame(J);
  }
  function ct() {
    cancelAnimationFrame(B);
    const q = M || N.matches || !H || document.hidden;
    Z(L), Y = performance.now(), q || (B = requestAnimationFrame(J));
  }
  const jt = new IntersectionObserver(([q]) => {
    H = q.isIntersecting, ct();
  });
  jt.observe(f);
  const F = new MutationObserver(ct);
  return F.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", ct), N.addEventListener("change", ct), ct(), { pause(q) {
    M = q, ct();
  }, dispose() {
    cancelAnimationFrame(B), jt.disconnect(), F.disconnect(), document.removeEventListener("visibilitychange", ct), N.removeEventListener("change", ct);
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
  toggle: p
}) {
  const r = Wf(), N = U.useRef(null), M = U.useRef(null), [H, B] = U.useState(0), [Y, L, _] = Rh[H % Rh.length];
  U.useEffect(() => {
    const E = vy(N.current, f, B);
    return M.current = E, () => {
      E.dispose(), M.current = null;
    };
  }, [f]), U.useEffect(() => M.current?.pause(v), [v]);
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
    f && /* @__PURE__ */ c.jsx("a", { href: "#problem/" + Y, className: "departure", children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Next stop: ",
      L,
      " · ",
      _
    ] }, H) }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": m,
        title: m,
        onClick: p,
        children: v ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Uh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function gy({ paused: f }) {
  const [v, p] = U.useState(0), [r, N] = U.useState(!1);
  return U.useEffect(() => {
    if (f) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let H;
    const B = window.setInterval(() => {
      document.hidden || M.matches || (N(!0), H = window.setTimeout(() => {
        M.matches || p((Y) => (Y + 1) % Uh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(B), clearTimeout(H), N(!1);
    };
  }, [f]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: Uh[v] });
}
let Ta = "", $i = "", $f = 0, Zh, Kh;
function Jh() {
  Ta && (Ii(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= $f && Jh();
}
function yy(f) {
  try {
    const v = f.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: p } = JSON.parse(atob(v));
    if (Number.isSafeInteger(p) && p * 1e3 > Date.now()) return p * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function Ii() {
  clearTimeout(Zh), clearTimeout(Kh), $f = 0, Ta = "", $i = "";
}
async function xl(f, v, p = !0, r = "") {
  p && Ea();
  const N = Ta, M = { Accept: "application/json, text/plain" };
  if (p) {
    if (!N) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + N;
  }
  r && (M["X-Demo"] = r), v && (M["Content-Type"] = "application/json");
  let H;
  try {
    H = await fetch("/api/" + f, {
      method: v ? "POST" : "GET",
      body: JSON.stringify(v),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(f === "arena" && v?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(f === "arena" ? "Local arena unavailable." : v && p ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (p && N !== Ta) throw Error("Session changed.");
  if (!H.ok)
    throw p && H.status === 401 && Jh(), Error({
      400: "Check the fields and try again.",
      401: p ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[H.status] || "The server could not complete this request.");
  if (f === "auth/logout") return;
  if (v && f !== "auth/login" && f !== "arena") {
    if (H.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!H.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let B;
  try {
    B = await H.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (p && N !== Ta) throw Error("Session changed.");
  return B;
}
async function by(f, v) {
  const p = await xl("arena", f, !v, v);
  if (p.error) throw Error(p.error);
  return p;
}
async function kh(f, v, p = () => !0) {
  const r = await xl("auth/login", { username: f, password: v }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!p()) return;
  const N = yy(r.token);
  Ii(), $f = N;
  const M = N - Date.now();
  Zh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), Kh = setTimeout(Ea, M + 10), Ta = r.token, $i = r.username;
}
const Fh = (f) => xl("auth/register", f, !1), Wh = () => xl("auth/logout", {});
function Pi(f) {
  if (!f) throw Error("Unexpected data from CodeKar. Try again.");
}
const $h = (f) => Number.isSafeInteger(f) && f > 0, Ih = (f) => vu(f?.slug) && typeof f.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(f.difficulty);
async function py() {
  const f = await xl("problems");
  return Pi(Array.isArray(f) && f.every(Ih)), f;
}
async function Sy() {
  const f = await xl("users/me/submissions");
  return Pi(Array.isArray(f) && f.every((v) => $h(v?.id) && typeof v.language == "string" && typeof v.verdict == "string")), f;
}
async function xy(f) {
  if (!$h(f)) throw Error("Invalid submission.");
  const v = await xl("submissions/" + f);
  return Pi(v?.id === f && vu(v.problemSlug) && typeof v.code == "string"), v;
}
function vu(f) {
  return typeof f == "string" && /^[a-z0-9-]{1,220}$/i.test(f);
}
async function Ey(f) {
  if (!vu(f)) throw Error("Invalid problem link.");
  const v = await xl("problems/" + f);
  return Pi(Ih(v) && v.slug === f && typeof v.statement == "string"), v;
}
async function Ty(f, v, p) {
  if (!vu(f)) throw Error("Invalid problem.");
  await xl("problems/" + f + "/submissions", { language: v, code: p });
}
const jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: by,
  checkExpiry: Ea,
  clearSession: Ii,
  history: Sy,
  listProblems: py,
  login: kh,
  logout: Wh,
  problem: Ey,
  register: Fh,
  submission: xy,
  submit: Ty,
  get username() {
    return $i;
  },
  validSlug: vu
}, Symbol.toStringTag, { value: "Module" })), Ji = document.documentElement.dataset.preview === "true";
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
      /* @__PURE__ */ c.jsx("p", { className: "hero-description", children: Ji ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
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
  notice: p,
  done: r
}) {
  const [N, M] = U.useState(!1), [H, B] = U.useState(!1), [Y, L] = U.useState(p), _ = U.useRef(!0);
  U.useEffect(
    () => () => {
      _.current = !1;
    },
    []
  );
  async function m(E) {
    if (E.preventDefault(), N || Ji) return;
    const G = Object.fromEntries(new FormData(E.currentTarget)), D = String(G.password);
    if (!D.trim() || D.length < 8 || D.length > 24 || new TextEncoder().encode(D).length > 72) {
      L(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), E.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), L("");
    try {
      f ? await Fh(G) : await kh(G.username, D, () => _.current), _.current && r(f);
    } catch (X) {
      _.current && L(String(X));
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
      /* @__PURE__ */ c.jsx("p", { id: "intro", children: Ji ? "Sign-in is unavailable on this preview. Continue as a guest." : f ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ c.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ c.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { onSubmit: m, method: "post", id: "credentials", children: [
        /* @__PURE__ */ c.jsxs("fieldset", { disabled: Ji || N, children: [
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
                type: H ? "text" : "password",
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
                onClick: () => B(!H),
                "aria-label": H ? "Hide password" : "Show password",
                children: H ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : f ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { role: "status", id: "auth-status", children: Y })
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
  const [p, r] = U.useState(
    null
  ), [N, M, H, B] = oy(), Y = U.useRef(null), L = U.useRef(null), _ = U.useRef(null), m = U.useRef(null), [E, G] = U.useState({
    x: 0,
    visible: !1
  }), { username: D, guest: X, onLogout: nt } = v, j = p === "profile" || p === "settings", $ = f === "studio" ? "problems" : f, Z = () => r(null);
  return U.useEffect(Z, [f, D]), U.useLayoutEffect(() => {
    const J = L.current;
    if (!J) return;
    const ct = () => {
      const F = J.querySelector(
        'a[aria-current="page"]'
      );
      if (!F || J.offsetParent === null) {
        G((st) => st.visible ? { x: 0, visible: !1 } : st);
        return;
      }
      const q = Math.round(F.offsetLeft + F.offsetWidth / 2);
      G({ x: q, visible: !0 });
    };
    ct();
    const jt = new ResizeObserver(ct);
    return jt.observe(J), () => jt.disconnect();
  }, [$]), U.useEffect(() => {
    if (!p) return;
    function J(F) {
      Y.current?.contains(F.target) || Z();
    }
    function ct(F) {
      F.key === "Escape" && (Z(), (p === "mobile" ? _ : m).current?.focus());
    }
    const jt = matchMedia("(max-width: 1020px)");
    return jt.addEventListener("change", Z), document.addEventListener("pointerdown", J), document.addEventListener("focusin", J), document.addEventListener("keydown", ct), () => {
      jt.removeEventListener("change", Z), document.removeEventListener("pointerdown", J), document.removeEventListener("focusin", J), document.removeEventListener("keydown", ct);
    };
  }, [p]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: Y,
      "aria-label": "Main",
      onClick: (J) => {
        J.target instanceof Element && J.target.closest("a") && Z();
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
            "aria-expanded": p === "mobile",
            onClick: () => r(p === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(
              "path",
              {
                d: p === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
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
            "data-open": p === "mobile",
            children: [
              Ay.map(([J, ct]) => /* @__PURE__ */ c.jsx(
                "a",
                {
                  href: "#" + J,
                  "aria-current": $ === J ? "page" : void 0,
                  children: ct
                },
                J
              )),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": E.visible,
                  style: { transform: `translateX(${E.x}px)` },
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
              onClick: (J) => {
                Z(), M(J.currentTarget);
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
              "aria-label": "Profile menu, " + (D || "signed out"),
              "aria-expanded": j,
              "aria-controls": "profile-panel",
              onClick: () => r(j ? null : "profile"),
              children: [
                /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ c.jsx("span", { children: X ? "Guest" : D || "Account" }),
                /* @__PURE__ */ c.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !j, children: [
            /* @__PURE__ */ c.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": f === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !D && /* @__PURE__ */ c.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": p === "settings",
                onClick: () => r(p === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: p === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { id: "preferences", hidden: p !== "settings", children: [
              /* @__PURE__ */ c.jsxs("label", { children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: H,
                    onChange: (J) => B(J.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ c.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!D || X) && /* @__PURE__ */ c.jsx("a", { href: "#login", children: "Log in" }),
            !D && /* @__PURE__ */ c.jsx("a", { href: "#signup", children: "Create account" }),
            D && /* @__PURE__ */ c.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  Z(), nt();
                },
                children: X ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const wh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function Oy({
  trigger: f,
  paused: v
}) {
  const p = U.useRef(null);
  return U.useEffect(() => {
    if (!f || v) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const N = p.current;
    if (!N) return;
    const M = N.getContext("2d");
    if (!M) return;
    const H = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    H(), window.addEventListener("resize", H);
    const B = [], Y = 5;
    for (let E = 0; E < Y; E++) {
      const G = N.width * (0.2 + 0.6 * Math.random()), D = N.height * (0.18 + 0.35 * Math.random()), X = wh[E % wh.length];
      for (let nt = 0; nt < 24; nt++) {
        const j = Math.PI * 2 * nt / 24 + (Math.random() - 0.5) * 0.2, $ = 2.2 + Math.random() * 4.2;
        B.push({
          x: G,
          y: D,
          vx: Math.cos(j) * $,
          vy: Math.sin(j) * $ - 1,
          color: X,
          life: 1 + E * 0.14
        });
      }
    }
    let L = 0, _ = performance.now();
    function m(E) {
      if (v || r.matches) {
        M.clearRect(0, 0, N.width, N.height);
        return;
      }
      const G = Math.min(0.05, (E - _) / 1e3);
      _ = E, M.clearRect(0, 0, N.width, N.height);
      let D = !1;
      for (const X of B) {
        if (X.life > 1) {
          X.life -= G, D = !0;
          continue;
        }
        X.life <= 0 || (D = !0, X.x += X.vx * 60 * G, X.y += X.vy * 60 * G, X.vy += 4.5 * G, X.life -= G * 0.72, M.globalAlpha = Math.max(0, Math.min(1, X.life)), M.fillStyle = X.color, M.fillRect(Math.round(X.x / 3) * 3, Math.round(X.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, D ? L = requestAnimationFrame(m) : M.clearRect(0, 0, N.width, N.height);
    }
    return L = requestAnimationFrame(m), () => {
      cancelAnimationFrame(L), window.removeEventListener("resize", H), M.clearRect(0, 0, N.width, N.height);
    };
  }, [f, v]), !f || v ? null : /* @__PURE__ */ c.jsx(
    "canvas",
    {
      ref: p,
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
function hu({ label: f, title: v }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: f }),
    /* @__PURE__ */ c.jsx("h1", { children: v })
  ] });
}
function _y({
  rows: f,
  guest: v,
  ready: p
}) {
  const [r, N] = U.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [M, H] = U.useState("Number"), B = U.useRef(null), Y = f.map((m, E) => ({ ...m, n: E + 1 })).filter(
    (m) => m.title.toLowerCase().includes(r.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (E) => !r[E] || m[E] === r[E]
    )
  ), L = ["EASY", "MEDIUM", "HARD"];
  M === "Title" && Y.sort((m, E) => m.title.localeCompare(E.title)), M === "Difficulty" && Y.sort(
    (m, E) => L.indexOf(m.difficulty) - L.indexOf(E.difficulty)
  );
  const _ = (m) => /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((E) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: E === "status" && !p, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: E }),
    ["", ...new Set(f.map((G) => G[E]))].map((G) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          name: m + E,
          checked: r[E] === G,
          onChange: () => N({ ...r, [E]: G })
        }
      ),
      G || "All"
    ] }, G))
  ] }, E)) });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("p", { children: v ? "Guest mode · Sample progress and ungraded attempts" : p ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    p && /* @__PURE__ */ c.jsxs("p", { className: "my-4", children: [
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
              onChange: (m) => H(m.target.value),
              children: ["Number", "Title", "Difficulty"].map((m) => /* @__PURE__ */ c.jsx("option", { children: m }, m))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => B.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: B, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => B.current?.close(), children: [
            "Show ",
            Y.length,
            " results"
          ] }),
          _("drawer")
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          Y.length,
          " of ",
          f.length,
          " problems",
          Object.entries(r).map(
            ([m, E]) => E && /* @__PURE__ */ c.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...r, [m]: "" }),
                children: [
                  E,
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
          /* @__PURE__ */ c.jsx("tbody", { children: Y.map((m) => /* @__PURE__ */ c.jsxs("tr", { children: [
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
        !Y.length && /* @__PURE__ */ c.jsx("p", { children: f.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Cy = (f, v, p) => "codekar:draft:" + JSON.stringify([f, v, p]), ki = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Fi = /* @__PURE__ */ new Map();
function Hh(f, v) {
  if (Fi.has(f)) return Fi.get(f);
  try {
    return localStorage.getItem(f) ?? v;
  } catch {
    return v;
  }
}
function Dy(f, v) {
  Fi.set(f, v);
  try {
    return localStorage.setItem(f, v), Fi.delete(f), !0;
  } catch {
    return !1;
  }
}
function Ph({ api: f, slug: v }) {
  const [p, r] = U.useState(""), [N, M] = U.useState(""), [H, B] = U.useState(""), [Y, L] = U.useState(), [_, m] = U.useState(), [E, G] = U.useState(""), [D, X] = U.useState(0);
  if (U.useEffect(() => {
    let j = !0;
    async function $() {
      const Z = (await f.history()).slice().sort((ct, jt) => jt.id - ct.id), J = [];
      for (let ct = 0; ct < Z.length; ct += 4) {
        if (!j) return;
        const jt = await Promise.all(
          Z.slice(ct, ct + 4).map(async (F) => F.problemSlug && F.code !== void 0 ? F : { ...F, ...await f.submission(F.id) })
        );
        J.push(...jt.filter((F) => !v || F.problemSlug === v)), j && J.length && m([...J]);
      }
      j && m(J);
    }
    return $().catch((Z) => {
      j && G(Z.message);
    }), () => {
      j = !1;
    };
  }, [f, v, D]), E)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      E,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            G(""), X(D + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!_) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const nt = _.filter(
    (j) => (!p || j.language === p) && (!N || j.verdict === N) && j.problemSlug?.replaceAll("-", " ").toLowerCase().includes(H.trim().toLowerCase())
  );
  return /* @__PURE__ */ c.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !v && /* @__PURE__ */ c.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: H,
          onChange: (j) => B(j.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: p,
          onChange: (j) => r(j.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(_.map((j) => j.language))].map((j) => /* @__PURE__ */ c.jsx("option", { value: j, children: ki[j]?.[0] || j }, j))
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (j) => M(j.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(_.map((j) => j.verdict))].map((j) => /* @__PURE__ */ c.jsx("option", { children: j }, j))
          ]
        }
      )
    ] }),
    nt.length ? /* @__PURE__ */ c.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ c.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ c.jsx("th", { children: "Language" }),
        /* @__PURE__ */ c.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ c.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: nt.map((j) => /* @__PURE__ */ c.jsxs(U.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": j.id === Y,
              onClick: () => L(Y === j.id ? void 0 : j.id),
              children: [
                "#",
                j.id,
                " ",
                j.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: ki[j.language]?.[0] || j.language }),
          /* @__PURE__ */ c.jsx("td", { children: j.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: j.createdAt ? new Date(j.createdAt).toLocaleString() : "—" })
        ] }),
        j.id === Y && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + j.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: j.code })
        ] }) })
      ] }, j.id)) })
    ] }) }) : /* @__PURE__ */ c.jsxs("p", { children: [
      _.length ? "No matching submissions." : "No submissions yet.",
      " ",
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const $l = {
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
  },
  "peak-profit": {
    topic: "Arrays",
    args: "prices",
    example: "solve([7,1,5,3,6,4]) → 5"
  },
  "step-ways": {
    topic: "Dynamic programming",
    args: "steps",
    example: "solve(1) → 1"
  },
  "bracket-balance": {
    topic: "Stacks",
    args: "text",
    example: 'solve("()[]{}") → true'
  },
  "first-unique": {
    topic: "Strings",
    args: "word",
    example: 'solve("codekar") → 0'
  },
  "missing-badge": {
    topic: "Bitwise",
    args: "nums",
    example: "solve([3,0,1]) → 2"
  },
  "majority-vote": {
    topic: "Arrays",
    args: "nums",
    example: "solve([3,2,3]) → 3"
  },
  "binary-locate": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([-1,0,3,5,9,12], 9) → 4"
  },
  "anagram-pair": {
    topic: "Strings",
    args: "first, second",
    example: 'solve("listen", "silent") → true'
  },
  "max-streak": {
    topic: "Arrays",
    args: "nums",
    example: "solve([-2,1,-3,4,-1,2,1,-5,4]) → 6"
  },
  "robber-line": {
    topic: "Dynamic programming",
    args: "houses",
    example: "solve([1,2,3,1]) → 4"
  },
  "jump-reach": {
    topic: "Greedy",
    args: "jumps",
    example: "solve([2,3,1,1,4]) → true"
  },
  "unique-span": {
    topic: "Sliding window",
    args: "text",
    example: 'solve("abcabcbb") → 3'
  },
  "top-k-pair": {
    topic: "Sliding window",
    args: "nums, k",
    example: "solve([1,12,-5,-6,50,3], 4) → [1,4]"
  },
  "kth-largest": {
    topic: "Heaps",
    args: "nums, k",
    example: "solve([3,2,1,5,6,4], 2) → 5"
  },
  "reach-count": {
    topic: "Graphs",
    args: "n, edges",
    example: "solve(5, [[0,1],[1,2],[3,4]]) → 2"
  },
  "cycle-check": {
    topic: "Graphs",
    args: "n, edges",
    example: "solve(3, [[0,1],[1,2],[2,0]]) → true"
  },
  "tree-sum": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 10"
  },
  "edit-steps": {
    topic: "Dynamic programming",
    args: "source, target",
    example: 'solve("horse", "ros") → 3'
  },
  "trap-rain": {
    topic: "Two pointers",
    args: "heights",
    example: "solve([0,1,0,2,1,0,1,3,2,1,2,1]) → 6"
  }
}, Ry = {
  "two-sum": ["pair", "array", "int"],
  "mirror-check": ["bool", "string"],
  "coin-change": ["int", "array", "int"],
  "minimum-window": ["string", "string", "string"],
  "path-exists": ["bool", "int", "edges", "int", "int"],
  "tree-depth": ["int", "tree"],
  "peak-profit": ["int", "array"],
  "step-ways": ["int", "int"],
  "bracket-balance": ["bool", "string"],
  "first-unique": ["int", "string"],
  "missing-badge": ["int", "array"],
  "majority-vote": ["int", "array"],
  "binary-locate": ["int", "array", "int"],
  "anagram-pair": ["bool", "string", "string"],
  "max-streak": ["int", "array"],
  "robber-line": ["int", "array"],
  "jump-reach": ["bool", "array"],
  "unique-span": ["int", "string"],
  "top-k-pair": ["pair", "array", "int"],
  "kth-largest": ["int", "array", "int"],
  "reach-count": ["int", "int", "edges"],
  "cycle-check": ["bool", "int", "edges"],
  "tree-sum": ["int", "tree"],
  "edit-steps": ["int", "string", "string"],
  "trap-rain": ["int", "array"]
}, Uy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", edges: "vector<vector<int>>", tree: "Node*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", edges: "int (*edges)[2]", tree: "Node*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", edges: "int[][]", tree: "Node" }
};
function Bh(f, v) {
  const { args: p } = $l[f];
  if (v === "JS") return "function solve(" + p + `) {
    
}`;
  if (v === "PYTHON") return "def solve(" + p + `):
    pass`;
  const [r, ...N] = Ry[f], M = v === "JAVA", H = v === "C", B = Uy[v], Y = p.split(", ").map((E, G) => {
    const D = N[G];
    return H && D === "array" ? "int *" + E + ", int length" : H && D === "edges" ? "int edges[][2], int edgeCount" : (B[D] || D) + " " + E;
  }).join(", "), L = M ? `import java.util.*;
class Solution {
` : H ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, _ = f === "tree-depth" || f === "tree-sum" ? `// Provided Node fields: int val, left and right child nodes.
` : H && r === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", m = M ? "    " : "";
  return L + _ + m + (M ? "public static " : "") + (B[r] || r) + " solve(" + Y + `) {
` + m + `    
` + m + "}" + (M ? `
}` : "");
}
let Yh;
function wy() {
  return Yh ??= new Promise((f, v) => {
    const p = document.createElement("link");
    p.rel = "stylesheet", p.href = "assets/monaco.css", p.onload = () => f(), p.onerror = () => {
      Yh = void 0, p.remove(), v(Error("Styles unavailable"));
    }, document.head.append(p);
  });
}
function Hy({
  item: f,
  catalog: v = [],
  user: p,
  guest: r,
  api: N,
  children: M,
  submit: H
}) {
  const { slug: B } = f, [Y, L] = U.useState(!1), [_, m] = U.useState("code"), [E, G] = U.useState(42), [D, X] = U.useState(60), [nt, j] = U.useState(!1), [$, Z] = U.useState("JS"), [J, ct] = U.useState("cases"), [jt, F] = U.useState(!1), q = U.useRef(null), st = U.useRef(0), Q = Cy(r ? "guest" : "account:" + p, B, $), ft = () => Object.hasOwn($l, B) ? Bh(B, $) : "", [ut, Ct] = U.useState(() => Hh(Q, ft())), [lt, P] = U.useState(
    r ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), O = U.useRef(ut), R = U.useRef(null);
  U.useEffect(() => {
    const w = Object.hasOwn($l, B) ? Bh(B, $) : "", ot = Hh(Q, w);
    O.current = ot, Ct(ot), R.current?.(ot);
  }, [Q, B, $]), U.useEffect(() => {
    q.current?.focus({ preventScroll: !0 });
    let w = Date.now();
    const ot = () => {
      w = Date.now();
    }, pt = ["keydown", "pointerdown", "wheel", "input"];
    pt.forEach((dt) => document.addEventListener(dt, ot));
    const et = setInterval(() => {
      !document.hidden && Date.now() - w < 6e4 && st.current++;
    }, 1e3);
    return () => {
      clearInterval(et), pt.forEach((dt) => document.removeEventListener(dt, ot));
    };
  }, []), U.useEffect(() => {
    if (!nt) return;
    const w = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    w.forEach((pt) => pt.inert = !0);
    const ot = (pt) => {
      pt.key === "Escape" && !pt.defaultPrevented && j(!1);
    };
    return document.addEventListener("keydown", ot), () => {
      document.removeEventListener("keydown", ot), w.forEach((pt) => pt.inert = !1);
    };
  }, [nt]);
  const K = (w) => G(Math.max(28, Math.min(60, Math.round(w)))), at = (w) => X(Math.max(35, Math.min(78, Math.round(w)))), gt = $l[B]?.example, ht = v.findIndex((w) => w.slug === B), xt = ht > 0 ? v[ht - 1] : null, d = ht >= 0 && ht < v.length - 1 ? v[ht + 1] : null;
  function C(w) {
    O.current = w, Ct(w), P(
      Dy(Q, w) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function tt() {
    if (!ut.trim() || ut.length > 5e4)
      return ct("results"), m("tests"), P("Enter 1–50,000 characters.");
    if (ct("results"), r) {
      P(
        gt ? "Guest · Sample case: " + gt + " (ungraded, zero API calls)." : "Guest · Sample check is ungraded."
      );
      return;
    }
    F(!0), P("Running sample check…");
    try {
      const w = await H(ut, $, st.current);
      st.current = 0, P(w);
    } catch (w) {
      P(String(w));
    } finally {
      F(!1);
    }
  }
  async function I() {
    if (!ut.trim() || ut.length > 5e4)
      return ct("results"), P("Enter 1–50,000 characters.");
    F(!0), ct("results"), P("Submitting…");
    try {
      const w = await H(ut, $, st.current);
      st.current = 0, L(!1), P(
        w + (O.current !== ut ? " Submitted the previous draft." : "")
      );
    } catch (w) {
      P(String(w));
    } finally {
      F(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
        /* @__PURE__ */ c.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          xt ? /* @__PURE__ */ c.jsx(
            "a",
            {
              className: "action",
              href: "#problem/" + xt.slug,
              title: xt.title,
              children: "← Prev"
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: "action disabled", "aria-disabled": "true", children: "← Prev" }),
          d ? /* @__PURE__ */ c.jsx(
            "a",
            {
              className: "action",
              href: "#problem/" + d.slug,
              title: d.title,
              children: "Next →"
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: "action disabled", "aria-disabled": "true", children: "Next →" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "action",
            id: "run",
            disabled: jt,
            onClick: tt,
            children: "Run"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: jt,
            onClick: I,
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["description", "Description"],
      ["submissions", "Submissions"],
      ["code", "Code"],
      ["tests", "Tests"]
    ].map(([w, ot]) => /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": _ === w,
        onClick: () => {
          m(w), w === "description" && L(!1), w === "submissions" && L(!0);
        },
        children: ot
      },
      w
    )) }),
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": _,
        style: {
          "--left": E + "%",
          "--editor-h": D + "%"
        },
        children: [
          /* @__PURE__ */ c.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ c.jsx("div", { className: "tools desktop-only-tabs", children: ["Description", "Submissions"].map((w, ot) => /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": Y === !!ot,
                onClick: () => L(!!ot),
                children: w
              },
              w
            )) }),
            /* @__PURE__ */ c.jsx("h1", { ref: q, tabIndex: -1, id: "title", children: f.title }),
            Y ? /* @__PURE__ */ c.jsx(Ph, { api: N, slug: B }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("span", { className: f.difficulty, children: f.difficulty }),
              /* @__PURE__ */ c.jsxs("p", { id: "limits", children: [
                f.timeLimitMs,
                " ms · ",
                f.memoryLimitMb,
                " MB"
              ] }),
              /* @__PURE__ */ c.jsx("div", { id: "statement", children: f.statement }),
              gt && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
                "Example · ",
                gt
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
              "aria-valuemin": 28,
              "aria-valuemax": 60,
              "aria-valuenow": E,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (w) => w.currentTarget.setPointerCapture(w.pointerId),
              onPointerMove: (w) => {
                if (!w.currentTarget.hasPointerCapture(w.pointerId)) return;
                const ot = w.currentTarget.parentElement.getBoundingClientRect();
                K(100 * (w.clientX - ot.left) / ot.width);
              },
              onKeyDown: (w) => {
                ["ArrowLeft", "ArrowRight"].includes(w.key) && (w.preventDefault(), K(E + (w.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ c.jsxs("section", { id: "editor", className: "panel" + (nt ? " full" : ""), children: [
              /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Code editor" }),
              /* @__PURE__ */ c.jsx(
                By,
                {
                  lang: $,
                  language: Z,
                  slug: B,
                  full: nt,
                  expand: j,
                  busy: jt,
                  code: ut,
                  edit: C,
                  initial: ft,
                  current: O,
                  sync: R,
                  notify: P
                },
                $
              )
            ] }),
            /* @__PURE__ */ c.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 35,
                "aria-valuemax": 78,
                "aria-valuenow": D,
                id: "h-divider",
                "aria-label": "Resize editor and test cases",
                onPointerDown: (w) => w.currentTarget.setPointerCapture(w.pointerId),
                onPointerMove: (w) => {
                  if (!w.currentTarget.hasPointerCapture(w.pointerId)) return;
                  const ot = w.currentTarget.parentElement.getBoundingClientRect();
                  at(100 * (w.clientY - ot.top) / ot.height);
                },
                onKeyDown: (w) => {
                  ["ArrowUp", "ArrowDown"].includes(w.key) && (w.preventDefault(), at(D + (w.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ c.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": J === "cases",
                    onClick: () => ct("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": J === "results",
                    onClick: () => ct("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ c.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              J === "cases" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ c.jsx("p", { className: "kicker", children: "Sample case" }),
                /* @__PURE__ */ c.jsx("pre", { children: gt || "No sample case available." })
              ] }) : /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: lt })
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
  slug: p,
  full: r,
  expand: N,
  busy: M,
  code: H,
  edit: B,
  initial: Y,
  current: L,
  sync: _,
  notify: m
}) {
  const [E, G] = U.useState(!1), D = U.useRef(null), X = U.useRef(null);
  U.useEffect(() => {
    let j = !0, $;
    const Z = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        Z
      ),
      wy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([J]) => {
      if (!j) return;
      const ct = J.mount(
        D.current,
        L.current,
        f,
        B,
        () => X.current?.click()
      );
      _.current = ct.set, $ = ct.dispose, G(!0);
    }).catch(() => {
      j && m("Basic editor active. Download and submit still work.");
    }), () => {
      j = !1, $?.();
    };
  }, []);
  const nt = ki[f][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: M,
          "aria-label": "Programming language",
          value: f,
          onChange: (j) => v(j.target.value),
          children: Object.entries(ki).map(([j, $]) => /* @__PURE__ */ c.jsx("option", { value: j, children: $[0] }, j))
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: "action",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(H), m("Code copied.");
            } catch {
              m("Clipboard unavailable. Copy manually.");
            }
          },
          children: "Copy"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: "action",
          onClick: () => {
            confirm("Replace this draft with starter code?") && (B(Y()), _.current?.(Y()));
          },
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: "action",
          ref: X,
          onClick: () => {
            const j = document.createElement("a");
            j.download = p + "." + nt, j.href = URL.createObjectURL(
              new Blob([H], { type: "text/plain" })
            ), j.click(), setTimeout(() => URL.revokeObjectURL(j.href), 1e4);
          },
          children: "Download"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: "action",
          "aria-pressed": r,
          onClick: () => N(!r),
          children: r ? "Exit fullscreen" : "Fullscreen"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "file-bar", children: [
      /* @__PURE__ */ c.jsxs("span", { id: "filename", children: [
        "solution.",
        nt
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        H.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: D, id: "monaco", hidden: !E }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: E,
        "aria-label": "Solution",
        spellCheck: !1,
        value: H,
        maxLength: 5e4,
        onChange: (j) => B(j.target.value)
      }
    )
  ] });
}
function Yy({
  name: f,
  self: v,
  winner: p,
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
        p ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Lh({
  room: f,
  request: v,
  update: p,
  compact: r
}) {
  const [N, M] = U.useState(""), [H, B] = U.useState(""), [Y, L] = U.useState(!1), _ = f.rounds.length - 1, m = f.rounds.findLastIndex(
    (Z) => Z.some((J) => J.seat >= 0)
  ), [E, G] = U.useState(null);
  U.useEffect(() => G(null), [_, f.code]);
  const D = E ?? m, X = f.rounds[D]?.find((Z) => Z.seat >= 0), nt = Math.max(0, Math.ceil(((X?.end || 0) - f.now) / 1e3)), j = X && !X.finished && _ === D;
  async function $(Z) {
    if (!Y) {
      L(!0);
      try {
        p(
          await v({
            action: "chat",
            room: f.code,
            round: D,
            help: Z,
            text: Z ? "Could I get a hint?" : N
          })
        ), Z || M((J) => J === N ? "" : J), B("");
      } catch (J) {
        B(String(J));
      } finally {
        L(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
    !r && /* @__PURE__ */ c.jsx(
      hu,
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
      j && /* @__PURE__ */ c.jsxs("b", { children: [
        X.overtime ? "Overtime · " : "",
        String(Math.floor(nt / 60)).padStart(2, "0"),
        ":",
        String(nt % 60).padStart(2, "0")
      ] }),
      !r && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => p(null), children: "Leave view" })
    ] }),
    X ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      f.finished && /* @__PURE__ */ c.jsx("h2", { children: f.champion ? f.champion + " wins!" : "Draw" }),
      f.size > 2 && !r && f.rounds.map((Z, J) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          J + 1,
          " / ",
          Math.log2(f.size),
          " ·",
          " ",
          Z.length === 1 ? "Final" : Z.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        Z.map((ct, jt) => /* @__PURE__ */ c.jsxs("p", { children: [
          ct.players.join(" vs "),
          " ·",
          " ",
          ct.winner ? ct.winner + (Z.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          ct.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => G(J),
              "aria-pressed": D === J,
              children: "View round"
            }
          )
        ] }, jt))
      ] }, J)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: X.players.map((Z, J) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          Yy,
          {
            name: Z,
            sample: !!f.sample,
            self: X.seat === J,
            winner: X.winner === Z
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        X.scores[J],
        " ",
        f.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        X.tries[J],
        " ",
        X.tries[J] === 1 ? "try" : "tries"
      ] }, J)) }),
      j && !r && /* @__PURE__ */ c.jsxs("a", { className: "action primary", href: "#problem/" + X.slug, children: [
        "Open ",
        X.slug.replaceAll("-", " "),
        " →"
      ] }),
      r && /* @__PURE__ */ c.jsx("a", { href: f.size > 2 ? "#tournaments" : "#battles", children: f.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ c.jsx("h3", { children: j ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        f.sample ? "Simulated chat · " : "",
        j ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: X.messages.map((Z, J) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: Z.from }),
        " ",
        Z.help ? " · Hint request · " : " · ",
        Z.text
      ] }, J)) }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: (Z) => {
            Z.preventDefault(), N.trim() && $(!1);
          },
          children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                "aria-label": "Message opponent",
                placeholder: j ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: N,
                onChange: (Z) => M(Z.target.value)
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
              /* @__PURE__ */ c.jsx("button", { className: "action", disabled: Y || !N.trim(), children: "Send" }),
              j && /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: "action",
                  disabled: Y,
                  onClick: (Z) => {
                    Z.detail < 2 && $(!0);
                  },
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
        f.players.length,
        "/",
        f.size
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ c.jsx("p", { children: f.players.join("  /  ") })
    ] })
  ] });
}
function Ly({
  tournament: f,
  request: v,
  catalog: p,
  stats: r,
  join: N,
  recent: M
}) {
  const [H, B] = U.useState(""), [Y, L] = U.useState(!1);
  async function _(E) {
    L(!0), B("");
    try {
      N(await v({ action: "event", series: E }));
    } catch (G) {
      B(String(G));
    } finally {
      L(!1);
    }
  }
  async function m(E) {
    E.preventDefault();
    const G = Object.fromEntries(new FormData(E.currentTarget));
    L(!0), B("");
    try {
      N(
        await v(
          G.room ? { action: "join", room: String(G.room).trim().toUpperCase() } : {
            ...G,
            action: "create",
            size: Number(G.size),
            minutes: Number(G.minutes)
          }
        )
      );
    } catch (D) {
      B(String(D));
    } finally {
      L(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      hu,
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
        disabled: Y,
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
            disabled: Y,
            onClick: () => _("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: Y,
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
          /* @__PURE__ */ c.jsx("select", { name: "slug", children: p.filter((E) => Object.hasOwn($l, E.slug)).map((E) => /* @__PURE__ */ c.jsxs("option", { value: E.slug, children: [
            E.title,
            " · ",
            E.difficulty
          ] }, E.slug)) })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ c.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((E) => /* @__PURE__ */ c.jsxs("option", { value: E, children: [
            E,
            " minutes"
          ] }, E)) })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "action primary", disabled: Y, children: "Create room →" })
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
          /* @__PURE__ */ c.jsx("button", { className: "action", disabled: Y, children: "Join room →" }),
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
    H && /* @__PURE__ */ c.jsx("p", { role: "alert", children: H }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      r.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    M.some((E) => E.size > 2 === f) ? M.filter((E) => E.size > 2 === f).map((E) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: Y,
        onClick: async () => {
          L(!0);
          try {
            N(await v({ action: "state", room: E.code }));
          } catch (G) {
            B(String(G));
          } finally {
            L(!1);
          }
        },
        children: [
          E.title || "Room",
          " · ",
          E.code,
          " ·",
          " ",
          E.finished ? E.champion || "Draw" : "Resume"
        ]
      },
      E.code
    )) : /* @__PURE__ */ c.jsx("p", { children: "No recent matches yet." }),
    /* @__PURE__ */ c.jsx("h2", { children: r.sample ? "Sample standings" : "Standings" }),
    r.ranking.length ? r.ranking.map((E, G) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      G + 1,
      " ",
      E.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        E.wins,
        " wins"
      ] }),
      G === 0 ? "Champion" : ""
    ] }, G)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Qf = (f) => Math.floor(f / 60) + "m " + Math.floor(f % 60) + "s", gn = (f) => new Date(f).toLocaleDateString("sv-SE"), qy = (f, v) => v ? Math.round(100 * f / v) + "%" : "—", Vf = (f) => f.verdict === "ACCEPTED";
function Gy({ stats: f, catalog: v }) {
  const p = f.attempts.filter((j) => j.verdict !== "SAVED"), r = new Set(p.filter(Vf).map((j) => j.slug)), N = new Set(p.map((j) => j.slug)), M = (j) => j.reduce(($, Z) => $ + Z.seconds, 0), H = /* @__PURE__ */ new Date(), B = /* @__PURE__ */ new Map();
  for (const j of p) B.set(gn(j.at), (B.get(gn(j.at)) || 0) + 1);
  let Y = 0;
  for (B.has(gn(H)) || H.setDate(H.getDate() - 1); B.has(gn(H)); )
    Y++, H.setDate(H.getDate() - 1);
  const L = v.reduce((j, $) => {
    const Z = $l[$.slug]?.topic || "Other";
    return (j[Z] ??= []).push($), j;
  }, {}), _ = Object.entries(L).map(([j, $]) => {
    const Z = p.filter((J) => $.some((ct) => ct.slug === J.slug));
    return {
      name: j,
      items: $,
      attempts: Z,
      rate: Z.filter(Vf).length / (Z.length || 1)
    };
  }), m = _.filter((j) => j.attempts.length && j.rate < 1).sort((j, $) => j.rate - $.rate)[0], E = /* @__PURE__ */ new Date(), G = Array.from(
    { length: 14 },
    (j, $) => gn(
      new Date(E.getFullYear(), E.getMonth(), E.getDate() - 13 + $)
    )
  ), D = (j) => qy(j.filter(Vf).length, j.length), X = (j) => D(
    p.filter(($) => G.slice(j, j + 7).includes(gn($.at)))
  ), nt = [
    ["Solved", r.size + " / " + v.length],
    ["Success rate", D(p)],
    [
      "Avg. per problem",
      N.size ? Qf(M(p) / N.size) : "—"
    ],
    ["Active streak", Y + (Y === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(hu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      p.length ? p.length + (p.length === 1 ? " graded submission · " : " graded submissions · ") + Qf(M(p)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      f.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: nt.map(([j, $]) => /* @__PURE__ */ c.jsxs("div", { children: [
      j,
      /* @__PURE__ */ c.jsx("strong", { children: $ })
    ] }, j)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: G.map((j) => /* @__PURE__ */ c.jsxs("div", { title: j + " · " + (B.get(j) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: B.get(j) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (B.get(j) || 0) / Math.max(1, ...B.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: j.slice(-2) })
        ] }, j)) }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          X(0),
          " → latest 7 days",
          " ",
          X(7)
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Topic accuracy" }),
        _.map((j) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: j.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: j.rate }),
          D(j.attempts)
        ] }, j.name)),
        m && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (m.items.find((j) => !r.has(j.slug)) || m.items[0]).slug,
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
      Y >= 3 && "Three-day streak",
      f.wins && "Match winner",
      f.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ c.jsx("h2", { children: "Time by problem" }),
    v.map((j) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + j.slug, children: [
      j.title,
      /* @__PURE__ */ c.jsx("span", { children: r.has(j.slug) ? "Solved" : N.has(j.slug) ? "Attempted" : "Unsolved" }),
      Qf(M(p.filter(($) => $.slug === j.slug)))
    ] }, j.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Xy = (f) => f.verdict === "ACCEPTED";
function Qy({ stats: f, catalog: v }) {
  const p = f.custom || {}, [r, N] = U.useState(f.sample && p.name || f.name), [M, H] = U.useState(f.sample && p.icon || "byte"), B = new Set(f.attempts.filter(Xy).map((L) => L.slug)), Y = [
    ["terminal", "First commit", "Submit a solution", f.attempts.length],
    ["mountain", "Summit", "Solve three problems", B.size >= 3],
    ["byte", "Duelist", "Win a match", f.wins],
    ["disk", "Cup holder", "Win a tournament", f.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      v.length && B.size === v.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: f.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: r.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          B.size,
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
              N(L.target.value), p.name = L.target.value;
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
            H(L), p.icon = L;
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
        Y.filter((L) => L[3]).map((L) => L[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      Y.filter((L) => L[3]).length,
      "/",
      Y.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: Y.map(([L, _, m, E]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + L + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: _ }),
      /* @__PURE__ */ c.jsx("p", { children: m }),
      /* @__PURE__ */ c.jsx("strong", { children: E ? "Unlocked" : "Locked" })
    ] }, _)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function qh(f, { code: v, title: p, size: r, champion: N, finished: M }) {
  return [
    { code: v, title: p, size: r, champion: N, finished: M },
    ...f.filter((H) => H.code !== v)
  ].slice(0, 12);
}
const Vy = [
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
function Zy(f) {
  const v = f.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(v) ? v : Vy.find((p) => p === v) ?? "home";
}
let tc = "";
const Il = [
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
  },
  {
    slug: "peak-profit",
    title: "Peak Profit",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given daily prices in order, return the largest profit from buying on one day and selling on a later day, or 0 if no profit is possible."
  },
  {
    slug: "step-ways",
    title: "Step Ways",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n."
  },
  {
    slug: "bracket-balance",
    title: "Bracket Balance",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if a string of (), [], and {} brackets opens and closes in a valid nested order."
  },
  {
    slug: "first-unique",
    title: "First Unique",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the zero-based index of the first character in a lowercase word that appears only once, or -1 if none exists."
  },
  {
    slug: "missing-badge",
    title: "Missing Badge",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "An array holds distinct integers from 0 to n with one number omitted. Return the missing number."
  },
  {
    slug: "majority-vote",
    title: "Majority Vote",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the value that appears strictly more than half the time in a non-empty integer array."
  },
  {
    slug: "binary-locate",
    title: "Binary Locate",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given a sorted ascending integer array and a target, return the zero-based index of target or -1 if absent."
  },
  {
    slug: "anagram-pair",
    title: "Anagram Pair",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if two lowercase strings contain the exact same characters with the same frequencies."
  },
  {
    slug: "max-streak",
    title: "Max Streak",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the largest possible sum of a non-empty contiguous subarray."
  },
  {
    slug: "robber-line",
    title: "Robber Line",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Pick a subset of non-negative house values with no two adjacent houses chosen, maximizing the total."
  },
  {
    slug: "jump-reach",
    title: "Jump Reach",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Each entry gives the maximum forward jump from that index. Starting at index 0, return whether you can reach the final index."
  },
  {
    slug: "unique-span",
    title: "Unique Span",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the length of the longest contiguous substring that has no repeated characters."
  },
  {
    slug: "top-k-pair",
    title: "Top K Pair",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the [start, end] inclusive indices of the contiguous length-k subarray with the largest sum (earliest on ties)."
  },
  {
    slug: "kth-largest",
    title: "Kth Largest",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the k-th largest element in an integer array (1-indexed, counting duplicates)."
  },
  {
    slug: "reach-count",
    title: "Reach Count",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given n vertices numbered 0..n-1 and undirected edges, return the number of connected components."
  },
  {
    slug: "cycle-check",
    title: "Cycle Check",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given n vertices numbered 0..n-1 and undirected simple edges, return true if the graph contains any cycle."
  },
  {
    slug: "tree-sum",
    title: "Tree Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the sum of all node values in a binary tree. A tree is null or [value, left, right]."
  },
  {
    slug: "edit-steps",
    title: "Edit Steps",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the minimum number of single-character insertions, deletions, or replacements needed to turn source into target."
  },
  {
    slug: "trap-rain",
    title: "Trap Rain",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given non-negative bar heights of width 1, return the total units of water trapped between the bars."
  }
];
let yn = [];
function t0() {
  tc = "Guest", Py(), Jf("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Jf("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Jf(f, v, p, r = !1) {
  yn.unshift({
    id: yn.length + 1,
    problemSlug: f,
    language: v,
    code: p,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const Ky = async () => Il, Jy = (f) => Il.some((v) => v.slug === f);
async function e0(f) {
  const v = Il.find((p) => p.slug === f);
  if (!v) throw Error("This problem is unavailable in guest mode.");
  return v;
}
async function l0(f, v, p, r = "GUEST") {
  await e0(f), Jf(f, v, p), yn[0].verdict = r;
}
const ky = async () => yn.slice(), Fy = async (f) => yn.find((v) => v.id === f), Wy = () => {
}, $y = async () => {
};
function kf() {
  tc = "", yn = [], Wi.clear(), Sl = null;
}
let Sl;
const Wi = /* @__PURE__ */ new Map(), Iy = [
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
function Py() {
  Wi.clear();
  const f = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((v, p) => ({
    slug: Il[v].slug,
    seconds: 180 + p * 34,
    at: Date.now() - (13 - p) * 864e5,
    verdict: v === 3 || p % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Sl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: f,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function a0(f, v, p) {
  f.rounds.push(Array.from({ length: v.length / 2 }, (r, N) => {
    const M = v.slice(N * 2, N * 2 + 2);
    return {
      players: M,
      seat: N ? -1 : 0,
      slug: p,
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
  const p = f.rounds.at(-1), r = p[0];
  if (r.finished = !0, r.winner = r.players[v ? 0 : 1], v && p.length > 1) {
    const N = (Il.findIndex((M) => M.slug === r.slug) + 1) % Il.length;
    a0(f, p.map((M) => M.winner), Il[N].slug);
  } else
    f.finished = !0, f.champion = v ? "Guest" : r.winner, v && (Sl.wins++, f.size > 2 && Sl.cups++, Sl.ranking.find((N) => N.name === "Guest").wins++, Sl.ranking.sort((N, M) => M.wins - N.wins));
}
function t1(f) {
  if (f.action === "stats") return { ...structuredClone(Sl), custom: Sl.custom };
  let v = Wi.get(f.room);
  if (f.action === "join" && !v && f.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(f.action) || f.action === "join" && !v) {
    const p = f.size || (f.series === "monthly" ? 8 : f.series === "weekly" ? 4 : 2), r = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, p), N = f.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    v = {
      sample: !0,
      size: p,
      code: N,
      players: r,
      title: f.title || (p === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (f.minutes || 15) * 6e4
    }, a0(v, r, f.slug || "mirror-check"), Wi.set(N, v);
  }
  if (v && !v.finished && Date.now() >= v.rounds.at(-1)[0].end && Gh(v, !1), f.action === "attempt") {
    const p = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (v) {
      const r = v.rounds.at(-1)[0];
      if (v.finished || f.round !== v.rounds.length - 1 || f.slug !== r.slug) throw Error("Round ended. Open the bracket.");
      r.tries[0]++, r.scores[0] = 4, Gh(v, !0);
    }
    return Sl.attempts.push({ slug: f.slug, at: Date.now(), seconds: f.seconds, verdict: "SAVED" }), p;
  }
  if (!v) throw Error("Guest room expired.");
  if (f.action === "chat") {
    const p = v.rounds[f.round][0];
    p.messages.push({ from: "Guest", text: f.text, help: f.help }, {
      from: p.players[1],
      text: f.help ? Iy[Il.findIndex((r) => r.slug === p.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...v, now: Date.now() });
}
const e1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: t1,
  checkExpiry: Wy,
  clearSession: kf,
  history: ky,
  listProblems: Ky,
  logout: $y,
  problem: e0,
  startGuest: t0,
  submission: Fy,
  submit: l0,
  get username() {
    return tc;
  },
  validSlug: Jy
}, Symbol.toStringTag, { value: "Module" }));
function l1(f) {
  return window.addEventListener("hashchange", f), () => window.removeEventListener("hashchange", f);
}
const Ki = () => Zy(location.hash), a1 = {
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
function n1() {
  const f = U.useSyncExternalStore(l1, Ki), v = f.startsWith("problem/") ? "studio" : f, [p, r] = U.useState(!1), [N, M] = U.useState(0), H = { paused: p, toggle: () => r((Z) => !Z) }, [B, Y] = U.useState("visitor"), [L, _] = U.useState(""), [m, E] = U.useState(!1), G = U.useRef("problems"), D = U.useRef(null), X = v === "signup" || v === "login", nt = !X && v !== "home";
  U.useEffect(() => {
    B === "visitor" && nt && f === Ki() && (t0(), Y("guest")), (v === "guest" || X && B === "account") && location.replace("#problems"), document.title = (a1[v] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), D.current?.focus({ preventScroll: !0 });
  }, [f, v, nt, X, B]), U.useEffect(() => {
    const Z = () => {
      G.current = ["login", "signup", "guest", "home"].includes(Ki()) ? "problems" : Ki(), E(!1), _("Your session expired. Log in again to continue."), Y("visitor"), location.replace("#login");
    }, J = () => E(!0);
    return window.addEventListener("signed-out", Z), window.addEventListener("session-warning", J), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", Z), window.removeEventListener("session-warning", J), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const j = B === "guest";
  function $() {
    j && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (j ? kf() : (Wh().catch(() => {
    }), Ii()), Y("visitor"), _(""), E(!1), G.current = "problems", location.replace(j ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (Z) => {
          Z.preventDefault(), D.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      My,
      {
        page: v,
        session: {
          username: j ? tc : $i,
          guest: j,
          onLogout: $
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("main", { ref: D, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      v === "home" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(Ny, { motion: H }),
        /* @__PURE__ */ c.jsx(hy, { paused: p })
      ] }),
      X && /* @__PURE__ */ c.jsx(
        zy,
        {
          motion: H,
          signup: v === "signup",
          notice: L,
          done: (Z) => {
            if (Z) {
              _("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            kf(), Y("account"), _(""), location.hash = G.current, G.current = "problems";
          }
        },
        v
      ),
      B !== "visitor" && /* @__PURE__ */ c.jsx(
        u1,
        {
          sample: j,
          route: f,
          page: v,
          onCelebrate: () => M((Z) => Z + 1)
        },
        B
      )
    ] }),
    /* @__PURE__ */ c.jsx(Oy, { trigger: N, paused: p })
  ] });
}
function u1({
  sample: f,
  route: v,
  page: p,
  onCelebrate: r
}) {
  const N = f ? e1 : jy, [M, H] = U.useState(null), [B, Y] = U.useState([]), [L, _] = U.useState(""), [m, E] = U.useState(""), [G, D] = U.useState(0), [X, nt] = U.useState(), j = U.useRef(!0), $ = U.useRef(/* @__PURE__ */ new Set()), Z = U.useRef(!0), J = U.useRef(null);
  U.useEffect(
    () => () => {
      Z.current = !1;
    },
    []
  );
  const ct = async (lt) => {
    const P = await N.arena(lt, "");
    if (!Z.current) throw Error("Session ended.");
    return P;
  };
  function jt(lt) {
    const P = lt?.rounds.at(-1)?.find((R) => R.seat >= 0), O = J.current?.rounds.at(-1)?.find((R) => R.seat >= 0);
    lt && P?.finished && P.winner === N.username && (J.current?.code !== lt.code || !O?.finished) && r(), J.current = lt, H(lt), _(""), lt && Y((R) => qh(R, lt));
  }
  U.useEffect(() => {
    if (!M) return;
    let lt = !0, P;
    async function O() {
      try {
        const R = await ct({ action: "state", room: M.code });
        lt && jt(R);
      } catch (R) {
        lt && (_(String(R)), P = window.setTimeout(O, 3e3));
      }
    }
    return P = window.setTimeout(O, M.finished ? 2500 : 1e3), () => {
      lt = !1, clearTimeout(P);
    };
  }, [M]), U.useEffect(() => {
    let lt = !0;
    E(""), nt(void 0);
    async function P() {
      if (p === "studio") {
        const [O, R] = await Promise.all([
          N.problem(v.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        lt && nt({ route: v, item: O, catalog: R });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        p
      )) {
        const [O, R] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((K) => {
            if (p !== "problems") throw K;
          })
        ]);
        lt && (j.current = !!R, nt({ route: v, catalog: O, stats: R }));
      }
    }
    return P().catch((O) => {
      lt && E(String(O));
    }), () => {
      lt = !1;
    };
  }, [p, v, G, N]);
  const F = M?.rounds.at(-1)?.find((lt) => lt.seat >= 0);
  async function q(lt, P, O) {
    const R = v.slice(8), K = M && F && !F.finished && F.slug === R;
    if (Object.hasOwn($l, R) && (j.current || K)) {
      const at = await N.arena(
        {
          action: "attempt",
          slug: R,
          code: lt,
          language: P,
          seconds: O,
          ...K ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!Z.current) throw Error("Session ended.");
      if (f && await l0(R, P, lt, "UNGRADED"), K)
        try {
          const rt = await ct({ action: "state", room: M.code });
          H(
            (gt) => gt?.code === rt.code && gt.now <= rt.now ? rt : gt
          ), Y((gt) => qh(gt, rt));
        } catch {
          _("Waiting for a room update…");
        }
      return f ? K ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (at.verdict === "ACCEPTED" && r(), at.verdict.replaceAll("_", " ") + " · " + at.passed + "/" + at.total + " tests passed.");
    }
    return await N.submit(R, P, lt), $.current.add(R), "Saved without grading.";
  }
  if (p === "history")
    return /* @__PURE__ */ c.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ c.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ c.jsx(hu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ c.jsx("p", { children: f ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ c.jsx(Ph, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(p)) return null;
  if (m)
    return /* @__PURE__ */ c.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => D(G + 1), children: "Retry" })
    ] });
  if (!X || X.route !== v)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: st, stats: Q, item: ft } = X, ut = { request: ct, update: jt };
  if (ft)
    return /* @__PURE__ */ c.jsxs("section", { id: "studio", className: "page", children: [
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
      /* @__PURE__ */ c.jsx(
        Hy,
        {
          item: ft,
          catalog: st,
          api: N,
          guest: f,
          user: N.username,
          submit: q,
          children: M && F?.slug === ft.slug && /* @__PURE__ */ c.jsx(Lh, { room: M, compact: !0, ...ut })
        },
        v
      )
    ] });
  if (p === "problems")
    return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ c.jsx(hu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ c.jsx(
        _y,
        {
          guest: f,
          ready: !!Q,
          rows: st.map((lt) => {
            const P = Q?.attempts.filter((O) => O.slug === lt.slug);
            return {
              ...lt,
              topic: $l[lt.slug]?.topic || "Other",
              status: P ? P.some((O) => O.verdict === "ACCEPTED") ? "Solved" : P.length || $.current.has(lt.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!Q) return null;
  const Ct = p === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: L }),
    p === "dashboard" ? /* @__PURE__ */ c.jsx(Gy, { stats: Q, catalog: st }) : p === "profile" ? /* @__PURE__ */ c.jsx(Qy, { stats: Q, catalog: st }) : M && M.size > 2 === Ct ? /* @__PURE__ */ c.jsx(Lh, { room: M, ...ut }) : /* @__PURE__ */ c.jsx(
      Ly,
      {
        request: ct,
        recent: B,
        tournament: Ct,
        stats: Q,
        catalog: st,
        join: (lt) => {
          jt(lt), location.hash = lt.size > 2 ? "tournaments" : "battles";
        }
      },
      p
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : sy.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx(n1, {}));
