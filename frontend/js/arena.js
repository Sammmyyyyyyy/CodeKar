var Yf = { exports: {} }, mu = {};
var Th;
function ty() {
  if (Th) return mu;
  Th = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.fragment");
  function b(r, N, M) {
    var H = null;
    if (M !== void 0 && (H = "" + M), N.key !== void 0 && (H = "" + N.key), "key" in N) {
      M = {};
      for (var w in N)
        w !== "key" && (M[w] = N[w]);
    } else M = N;
    return N = M.ref, {
      $$typeof: f,
      type: r,
      key: H,
      ref: N !== void 0 ? N : null,
      props: M
    };
  }
  return mu.Fragment = v, mu.jsx = b, mu.jsxs = b, mu;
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
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.portal"), b = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), w = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), q = /* @__PURE__ */ Symbol.for("react.memo"), D = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), G = Symbol.iterator;
  function R(d) {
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
  }, ut = Object.assign, j = {};
  function I(d, C, tt) {
    this.props = d, this.context = C, this.refs = j, this.updater = tt || X;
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
  function Z(d, C, tt) {
    this.props = d, this.context = C, this.refs = j, this.updater = tt || X;
  }
  var at = Z.prototype = new J();
  at.constructor = Z, ut(at, I.prototype), at.isPureReactComponent = !0;
  var St = Array.isArray;
  function P() {
  }
  var L = { H: null, A: null, T: null, S: null }, ot = Object.prototype.hasOwnProperty;
  function k(d, C, tt) {
    var lt = tt.ref;
    return {
      $$typeof: f,
      type: d,
      key: C,
      ref: lt !== void 0 ? lt : null,
      props: tt
    };
  }
  function et(d, C) {
    return k(d.type, C, d.props);
  }
  function it(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function Mt(d) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(tt) {
      return C[tt];
    });
  }
  var F = /\/+/g;
  function rt(d, C) {
    return typeof d == "object" && d !== null && d.key != null ? Mt("" + d.key) : C.toString(36);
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
  function _(d, C, tt, lt, Nt) {
    var zt = typeof d;
    (zt === "undefined" || zt === "boolean") && (d = null);
    var B = !1;
    if (d === null) B = !0;
    else
      switch (zt) {
        case "bigint":
        case "string":
        case "number":
          B = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case f:
            case v:
              B = !0;
              break;
            case D:
              return B = d._init, _(
                B(d._payload),
                C,
                tt,
                lt,
                Nt
              );
          }
      }
    if (B)
      return Nt = Nt(d), B = lt === "" ? "." + rt(d, 0) : lt, St(Nt) ? (tt = "", B != null && (tt = B.replace(F, "$&/") + "/"), _(Nt, C, tt, "", function(Le) {
        return Le;
      })) : Nt != null && (it(Nt) && (Nt = et(
        Nt,
        tt + (Nt.key == null || d && d.key === Nt.key ? "" : ("" + Nt.key).replace(
          F,
          "$&/"
        ) + "/") + B
      )), C.push(Nt)), 1;
    B = 0;
    var Q = lt === "" ? "." : lt + ":";
    if (St(d))
      for (var ft = 0; ft < d.length; ft++)
        lt = d[ft], zt = Q + rt(lt, ft), B += _(
          lt,
          C,
          tt,
          zt,
          Nt
        );
    else if (ft = R(d), typeof ft == "function")
      for (d = ft.call(d), ft = 0; !(lt = d.next()).done; )
        lt = lt.value, zt = Q + rt(lt, ft++), B += _(
          lt,
          C,
          tt,
          zt,
          Nt
        );
    else if (zt === "object") {
      if (typeof d.then == "function")
        return _(
          O(d),
          C,
          tt,
          lt,
          Nt
        );
      throw C = String(d), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return B;
  }
  function K(d, C, tt) {
    if (d == null) return d;
    var lt = [], Nt = 0;
    return _(d, lt, "", "", function(zt) {
      return C.call(tt, zt, Nt++);
    }), lt;
  }
  function nt(d) {
    if (d._status === -1) {
      var C = d._result, tt = C();
      tt.then(
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = lt, tt.status === void 0 && (tt.status = "fulfilled", tt.value = lt));
        },
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = lt, tt.status === void 0 && (tt.status = "rejected", tt.reason = lt));
        }
      ), d._status === -1 && (d._status = 0, d._result = tt);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var st = typeof reportError == "function" ? reportError : function(d) {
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
  function vt(d) {
    var C = L.T, tt = {};
    tt.types = C !== null ? C.types : null, L.T = tt;
    try {
      var lt = d(), Nt = L.S;
      Nt !== null && Nt(tt, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(P, st);
    } catch (zt) {
      st(zt);
    } finally {
      C !== null && tt.types !== null && (C.types = tt.types), L.T = C;
    }
  }
  function mt(d) {
    var C = L.T;
    if (C !== null) {
      var tt = C.types;
      tt === null ? C.types = [d] : tt.indexOf(d) === -1 && tt.push(d);
    } else vt(mt.bind(null, d));
  }
  var pt = {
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
      if (!it(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return ht.Activity = m, ht.Children = pt, ht.Component = I, ht.Fragment = b, ht.Profiler = N, ht.PureComponent = Z, ht.StrictMode = r, ht.Suspense = Y, ht.ViewTransition = E, ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return L.H.useMemoCache(d);
    }
  }, ht.addTransitionType = mt, ht.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, ht.cacheSignal = function() {
    return null;
  }, ht.cloneElement = function(d, C, tt) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var lt = ut({}, d.props), Nt = d.key;
    if (C != null)
      for (zt in C.key !== void 0 && (Nt = "" + C.key), C)
        !ot.call(C, zt) || zt === "key" || zt === "__self" || zt === "__source" || zt === "ref" && C.ref === void 0 || (lt[zt] = C[zt]);
    var zt = arguments.length - 2;
    if (zt === 1) lt.children = tt;
    else if (1 < zt) {
      for (var B = Array(zt), Q = 0; Q < zt; Q++)
        B[Q] = arguments[Q + 2];
      lt.children = B;
    }
    return k(d.type, Nt, lt);
  }, ht.createContext = function(d) {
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
  }, ht.createElement = function(d, C, tt) {
    var lt, Nt = {}, zt = null;
    if (C != null)
      for (lt in C.key !== void 0 && (zt = "" + C.key), C)
        ot.call(C, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (Nt[lt] = C[lt]);
    var B = arguments.length - 2;
    if (B === 1) Nt.children = tt;
    else if (1 < B) {
      for (var Q = Array(B), ft = 0; ft < B; ft++)
        Q[ft] = arguments[ft + 2];
      Nt.children = Q;
    }
    if (d && d.defaultProps)
      for (lt in B = d.defaultProps, B)
        Nt[lt] === void 0 && (Nt[lt] = B[lt]);
    return k(d, zt, Nt);
  }, ht.createRef = function() {
    return { current: null };
  }, ht.forwardRef = function(d) {
    return { $$typeof: w, render: d };
  }, ht.isValidElement = it, ht.lazy = function(d) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: d },
      _init: nt
    };
  }, ht.memo = function(d, C) {
    return {
      $$typeof: q,
      type: d,
      compare: C === void 0 ? null : C
    };
  }, ht.startTransition = vt, ht.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ht.use = function(d) {
    return L.H.use(d);
  }, ht.useActionState = function(d, C, tt) {
    return L.H.useActionState(d, C, tt);
  }, ht.useCallback = function(d, C) {
    return L.H.useCallback(d, C);
  }, ht.useContext = function(d) {
    return L.H.useContext(d);
  }, ht.useDebugValue = function() {
  }, ht.useDeferredValue = function(d, C) {
    return L.H.useDeferredValue(d, C);
  }, ht.useEffect = function(d, C) {
    return L.H.useEffect(d, C);
  }, ht.useEffectEvent = function(d) {
    return L.H.useEffectEvent(d);
  }, ht.useId = function() {
    return L.H.useId();
  }, ht.useImperativeHandle = function(d, C, tt) {
    return L.H.useImperativeHandle(d, C, tt);
  }, ht.useInsertionEffect = function(d, C) {
    return L.H.useInsertionEffect(d, C);
  }, ht.useLayoutEffect = function(d, C) {
    return L.H.useLayoutEffect(d, C);
  }, ht.useMemo = function(d, C) {
    return L.H.useMemo(d, C);
  }, ht.useOptimistic = function(d, C) {
    return L.H.useOptimistic(d, C);
  }, ht.useReducer = function(d, C, tt) {
    return L.H.useReducer(d, C, tt);
  }, ht.useRef = function(d) {
    return L.H.useRef(d);
  }, ht.useState = function(d) {
    return L.H.useState(d);
  }, ht.useSyncExternalStore = function(d, C, tt) {
    return L.H.useSyncExternalStore(
      d,
      C,
      tt
    );
  }, ht.useTransition = function() {
    return L.H.useTransition();
  }, ht.version = "19.3.1", ht;
}
var zh;
function Ff() {
  return zh || (zh = 1, Bf.exports = ly()), Bf.exports;
}
var U = Ff(), Lf = { exports: {} }, hu = {}, qf = { exports: {} }, Gf = {};
var Ah;
function ay() {
  return Ah || (Ah = 1, (function(f) {
    function v(O, _) {
      var K = O.length;
      O.push(_);
      t: for (; 0 < K; ) {
        var nt = K - 1 >>> 1, st = O[nt];
        if (0 < N(st, _))
          O[nt] = _, O[K] = st, K = nt;
        else break t;
      }
    }
    function b(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var _ = O[0], K = O.pop();
      if (K !== _) {
        O[0] = K;
        t: for (var nt = 0, st = O.length, vt = st >>> 1; nt < vt; ) {
          var mt = 2 * (nt + 1) - 1, pt = O[mt], d = mt + 1, C = O[d];
          if (0 > N(pt, K))
            d < st && 0 > N(C, pt) ? (O[nt] = C, O[d] = K, nt = d) : (O[nt] = pt, O[mt] = K, nt = mt);
          else if (d < st && 0 > N(C, K))
            O[nt] = C, O[d] = K, nt = d;
          else break t;
        }
      }
      return _;
    }
    function N(O, _) {
      var K = O.sortIndex - _.sortIndex;
      return K !== 0 ? K : O.id - _.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      f.unstable_now = function() {
        return M.now();
      };
    } else {
      var H = Date, w = H.now();
      f.unstable_now = function() {
        return H.now() - w;
      };
    }
    var Y = [], q = [], D = 1, m = null, E = 3, G = !1, R = !1, X = !1, ut = !1, j = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    function Z(O) {
      for (var _ = b(q); _ !== null; ) {
        if (_.callback === null) r(q);
        else if (_.startTime <= O)
          r(q), _.sortIndex = _.expirationTime, v(Y, _);
        else break;
        _ = b(q);
      }
    }
    function at(O) {
      if (X = !1, Z(O), !R)
        if (b(Y) !== null)
          R = !0, St || (St = !0, it());
        else {
          var _ = b(q);
          _ !== null && rt(at, _.startTime - O);
        }
    }
    var St = !1, P = -1, L = 5, ot = -1;
    function k() {
      return ut ? !0 : !(f.unstable_now() - ot < L);
    }
    function et() {
      if (ut = !1, St) {
        var O = f.unstable_now();
        ot = O;
        var _ = !0;
        try {
          t: {
            R = !1, X && (X = !1, I(P), P = -1), G = !0;
            var K = E;
            try {
              e: {
                for (Z(O), m = b(Y); m !== null && !(m.expirationTime > O && k()); ) {
                  var nt = m.callback;
                  if (typeof nt == "function") {
                    m.callback = null, E = m.priorityLevel;
                    var st = nt(
                      m.expirationTime <= O
                    );
                    if (O = f.unstable_now(), typeof st == "function") {
                      m.callback = st, Z(O), _ = !0;
                      break e;
                    }
                    m === b(Y) && r(Y), Z(O);
                  } else r(Y);
                  m = b(Y);
                }
                if (m !== null) _ = !0;
                else {
                  var vt = b(q);
                  vt !== null && rt(
                    at,
                    vt.startTime - O
                  ), _ = !1;
                }
              }
              break t;
            } finally {
              m = null, E = K, G = !1;
            }
            _ = void 0;
          }
        } finally {
          _ ? it() : St = !1;
        }
      }
    }
    var it;
    if (typeof J == "function")
      it = function() {
        J(et);
      };
    else if (typeof MessageChannel < "u") {
      var Mt = new MessageChannel(), F = Mt.port2;
      Mt.port1.onmessage = et, it = function() {
        F.postMessage(null);
      };
    } else
      it = function() {
        j(et, 0);
      };
    function rt(O, _) {
      P = j(function() {
        O(f.unstable_now());
      }, _);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, f.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < O ? Math.floor(1e3 / O) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, f.unstable_next = function(O) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var _ = 3;
          break;
        default:
          _ = E;
      }
      var K = E;
      E = _;
      try {
        return O();
      } finally {
        E = K;
      }
    }, f.unstable_requestPaint = function() {
      ut = !0;
    }, f.unstable_runWithPriority = function(O, _) {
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
        return _();
      } finally {
        E = K;
      }
    }, f.unstable_scheduleCallback = function(O, _, K) {
      var nt = f.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? nt + K : nt) : K = nt, O) {
        case 1:
          var st = -1;
          break;
        case 2:
          st = 250;
          break;
        case 5:
          st = 1073741823;
          break;
        case 4:
          st = 1e4;
          break;
        default:
          st = 5e3;
      }
      return st = K + st, O = {
        id: D++,
        callback: _,
        priorityLevel: O,
        startTime: K,
        expirationTime: st,
        sortIndex: -1
      }, K > nt ? (O.sortIndex = K, v(q, O), b(Y) === null && O === b(q) && (X ? (I(P), P = -1) : X = !0, rt(at, K - nt))) : (O.sortIndex = st, v(Y, O), R || G || (R = !0, St || (St = !0, it()))), O;
    }, f.unstable_shouldYield = k, f.unstable_wrapCallback = function(O) {
      var _ = E;
      return function() {
        var K = E;
        E = _;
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
  function v(D) {
    var m = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        m += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return "Minified React error #" + D + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), H = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function w(D, m, E) {
    var G = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: G == null ? null : G === H ? H : "" + G,
      children: D,
      containerInfo: m,
      implementation: E
    };
  }
  var Y = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(D, m) {
    if (D === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ce.browser = function(D) {
    return { $$typeof: M, _reason: D };
  }, ce.createPortal = function(D, m) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(v(299));
    return w(D, m, null, E);
  }, ce.flushSync = function(D) {
    var m = Y.T, E = r.p;
    try {
      if (Y.T = null, r.p = 2, D) return D();
    } finally {
      Y.T = m, r.p = E, r.d.f();
    }
  }, ce.preconnect = function(D, m) {
    typeof D == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, r.d.C(D, m));
  }, ce.prefetchDNS = function(D) {
    typeof D == "string" && r.d.D(D);
  }, ce.preinit = function(D, m) {
    if (typeof D == "string" && m && typeof m.as == "string") {
      var E = m.as, G = q(E, m.crossOrigin), R = typeof m.integrity == "string" ? m.integrity : void 0, X = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      E === "style" ? r.d.S(
        D,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: G,
          integrity: R,
          fetchPriority: X
        }
      ) : E === "script" && r.d.X(D, {
        crossOrigin: G,
        integrity: R,
        fetchPriority: X,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, ce.preinitModule = function(D, m) {
    if (typeof D == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var E = q(
            m.as,
            m.crossOrigin
          );
          r.d.M(D, {
            crossOrigin: E,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && r.d.M(D);
  }, ce.preload = function(D, m) {
    if (typeof D == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var E = m.as, G = q(E, m.crossOrigin);
      r.d.L(D, E, {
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
  }, ce.preloadModule = function(D, m) {
    if (typeof D == "string")
      if (m) {
        var E = q(m.as, m.crossOrigin);
        r.d.m(D, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: E,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else r.d.m(D);
  }, ce.requestFormReset = function(D) {
    r.d.r(D);
  }, ce.unstable_batchedUpdates = function(D, m) {
    return D(m);
  }, ce.useFormState = function(D, m, E) {
    return Y.H.useFormState(D, m, E);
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
  if (Ch) return hu;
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
  function H(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function w(t) {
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
  function q(t) {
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
  function D(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = D(t), e !== null) return e;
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
  function R(t) {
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
  var j = null, I = null;
  function J(t, e, l) {
    return t === l ? !0 : t === e ? (j = t, !0) : !1;
  }
  function Z(t, e, l) {
    return t === l ? (I = t, !1) : t === e ? (I !== null && (j = t), !0) : !1;
  }
  function at(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function St(t, e, l) {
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
  var P = Object.assign, L = /* @__PURE__ */ Symbol.for("react.element"), ot = /* @__PURE__ */ Symbol.for("react.transitional.element"), k = /* @__PURE__ */ Symbol.for("react.portal"), et = /* @__PURE__ */ Symbol.for("react.fragment"), it = /* @__PURE__ */ Symbol.for("react.strict_mode"), Mt = /* @__PURE__ */ Symbol.for("react.profiler"), F = /* @__PURE__ */ Symbol.for("react.consumer"), rt = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), nt = /* @__PURE__ */ Symbol.for("react.memo"), st = /* @__PURE__ */ Symbol.for("react.lazy"), vt = /* @__PURE__ */ Symbol.for("react.activity"), mt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), pt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), C = /* @__PURE__ */ Symbol.for("react.recoverable"), tt = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Nt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function zt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Nt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case et:
        return "Fragment";
      case Mt:
        return "Profiler";
      case it:
        return "StrictMode";
      case _:
        return "Suspense";
      case K:
        return "SuspenseList";
      case vt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case k:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case F:
          return (t._context.displayName || "Context") + ".Consumer";
        case O:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case nt:
          return e = t.displayName || null, e !== null ? e : zt(t.type) || "Memo";
        case st:
          e = t._payload, t = t._init;
          try {
            return zt(t(e));
          } catch {
          }
      }
    return null;
  }
  var B = Array.isArray, Q = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ft = b.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Le = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pl = [], Na = -1;
  function Ke(t) {
    return { current: t };
  }
  function te(t) {
    0 > Na || (t.current = Pl[Na], Pl[Na] = null, Na--);
  }
  function Yt(t, e) {
    Na++, Pl[Na] = t.current, t.current = e;
  }
  var Je = Ke(null), bn = Ke(null), El = Ke(null), yu = Ke(null);
  function pu(t, e) {
    switch (Yt(El, e), Yt(bn, t), Yt(Je, null), e.nodeType) {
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
    te(Je), Yt(Je, t);
  }
  function za() {
    te(Je), te(bn), te(El);
  }
  function lc(t) {
    var e = t.memoizedState;
    e !== null && (hn._currentValue = e.memoizedState, Yt(yu, t)), e = Je.current;
    var l = Rm(e, t.type);
    e !== l && (Yt(bn, t), Yt(Je, l));
  }
  function bu(t) {
    bn.current === t && (te(Je), te(bn)), yu.current === t && (te(yu), hn._currentValue = Le);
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
  var ic = Object.prototype.hasOwnProperty, cc = f.unstable_scheduleCallback, sc = f.unstable_cancelCallback, u0 = f.unstable_shouldYield, i0 = f.unstable_requestPaint, be = f.unstable_now, c0 = f.unstable_getCurrentPriorityLevel, tr = f.unstable_ImmediatePriority, er = f.unstable_UserBlockingPriority, Su = f.unstable_NormalPriority, s0 = f.unstable_LowPriority, lr = f.unstable_IdlePriority, f0 = f.log, r0 = f.unstable_setDisableYieldValue, Sn = null, Se = null;
  function jl(t) {
    if (typeof f0 == "function" && r0(t), Se && typeof Se.setStrictMode == "function")
      try {
        Se.setStrictMode(Sn, t);
      } catch {
      }
  }
  var xe = Math.clz32 ? Math.clz32 : m0, o0 = Math.log, d0 = Math.LN2;
  function m0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (o0(t) / d0 | 0) | 0;
  }
  var xu = 256, Eu = 262144, Tu = 4194304;
  function ta(t) {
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
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = ta(a) : (i &= s, i !== 0 ? n = ta(i) : l || (l = s & ~t, l !== 0 && (n = ta(l))))) : (s = a & ~u, s !== 0 ? n = ta(s) : i !== 0 ? n = ta(i) : l || (l = a & ~t, l !== 0 && (n = ta(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function xn(t, e) {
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
    var t = Tu;
    return Tu <<= 1, (Tu & 62914560) === 0 && (Tu = 4194304), t;
  }
  function fc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function En(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function v0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var T = 31 - xe(l), A = 1 << T;
      s[T] = 0, o[T] = -1;
      var g = p[T];
      if (g !== null)
        for (p[T] = null, T = 0; T < g.length; T++) {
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
    var t = ft.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gh(t.type));
  }
  function fr(t, e) {
    var l = ft.p;
    try {
      return ft.p = t, e();
    } finally {
      ft.p = l;
    }
  }
  var ul = Math.random().toString(36).slice(2), ee = "__reactFiber$" + ul, me = "__reactProps$" + ul, Aa = "__reactContainer$" + ul, rr = "__reactEvents$" + ul, g0 = "__reactListeners$" + ul, y0 = "__reactHandles$" + ul, or = "__reactResources$" + ul, Tn = "__reactMarker$" + ul, Nu = "__reactLoad$" + ul;
  function zu(t) {
    delete t[ee], delete t[me], delete t[g0], delete t[y0];
  }
  function ea(t) {
    var e;
    if (e = t[ee]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Aa] || l[ee]) {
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
  function Ma(t) {
    if (t = t[ee] || t[Aa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function jn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Oa(t) {
    var e = t[or];
    return e || (e = t[or] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Wt(t) {
    t[Tn] = !0;
  }
  function dr(t) {
    t[Nu] = void 0;
  }
  var mr = /* @__PURE__ */ new Set(), hr = {};
  function la(t, e) {
    _a(t, e), _a(t + "Capture", e);
  }
  function _a(t, e) {
    for (hr[t] = e, t = 0; t < e.length; t++)
      mr.add(e[t]);
  }
  var p0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vr = {}, gr = {};
  function b0(t) {
    return ic.call(gr, t) ? !0 : ic.call(vr, t) ? !1 : p0.test(t) ? gr[t] = !0 : (vr[t] = !0, !1);
  }
  var Ot = !1;
  function yr() {
    var t = Ot;
    return Ot = !1, t;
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
  function Ca(t, e, l, a) {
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
        if (B(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Ee(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), dc(t);
  }
  function Da(t, e) {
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
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Ot = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Tr(t, n, a), Ot = !0);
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
  function ke() {
  }
  var gc = null;
  function yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ra = null, Ua = null;
  function Nr(t) {
    var e = Ma(t);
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
              a = l[e], a.form === t.form && br(a);
          }
          break t;
        case "textarea":
          xr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ca(t, !!l.multiple, e, !1);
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
      if (pc = !1, (Ra !== null || Ua !== null) && (Oi(), Ra && (e = Ra, t = Ua, Ua = Ra = null, Nr(e), t)))
        for (e = 0; e < t.length; e++) Nr(t[e]);
    }
  }
  function Nn(t, e) {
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
  var cl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bc = !1;
  if (cl)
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
  var Nl = null, Sc = null, _u = null;
  function Ar() {
    if (_u) return _u;
    var t, e = Sc, l = e.length, a, n = "value" in Nl ? Nl.value : Nl.textContent, u = n.length;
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
  function fe(t) {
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
  var zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ru = fe(zl), An = P({}, zl, { view: 0, detail: 0 }), N0 = fe(An), xc, Ec, Mn, Uu = P({}, An, {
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
      return "movementX" in t ? t.movementX : (t !== Mn && (Mn && t.type === "mousemove" ? (xc = t.screenX - Mn.screenX, Ec = t.screenY - Mn.screenY) : Ec = xc = 0, Mn = t), xc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ec;
    }
  }), Or = fe(Uu), z0 = P({}, Uu, { dataTransfer: 0 }), A0 = fe(z0), M0 = P({}, An, { relatedTarget: 0 }), Tc = fe(M0), O0 = P({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _0 = fe(O0), C0 = P({}, zl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), D0 = fe(C0), R0 = P({}, zl, { data: 0 }), _r = fe(R0), U0 = {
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
  function Y0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = H0[t]) ? !!e[t] : !1;
  }
  function jc() {
    return Y0;
  }
  var B0 = P({}, An, {
    key: function(t) {
      if (t.key) {
        var e = U0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Cu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? w0[t.keyCode] || "Unidentified" : "";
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
  }), L0 = fe(B0), q0 = P({}, Uu, {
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
  }), Cr = fe(q0), G0 = P({}, zl, { submitter: 0 }), X0 = fe(G0), Q0 = P({}, An, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), V0 = fe(Q0), Z0 = P({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), K0 = fe(Z0), J0 = P({}, Uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), k0 = fe(J0), F0 = P({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), W0 = fe(F0), $0 = [9, 13, 27, 32], Nc = cl && "CompositionEvent" in window, On = null;
  cl && "documentMode" in document && (On = document.documentMode);
  var I0 = cl && "TextEvent" in window && !On, Dr = cl && (!Nc || On && 8 < On && 11 >= On), Rr = " ", Ur = !1;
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
  var wa = !1;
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
    if (wa)
      return t === "compositionend" || !Nc && wr(t, e) ? (t = Ar(), _u = Sc = Nl = null, wa = !1, t) : null;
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
    Ra ? Ua ? Ua.push(a) : Ua = [a] : Ra = a, e = wi(e, "onChange"), 0 < e.length && (l = new Ru(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var _n = null, Cn = null;
  function lv(t) {
    zm(t, 0);
  }
  function wu(t) {
    var e = jn(t);
    if (br(e)) return t;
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
    _n && (_n.detachEvent("onpropertychange", Qr), Cn = _n = null);
  }
  function Qr(t) {
    if (t.propertyName === "value" && wu(Cn)) {
      var e = [];
      Br(
        e,
        Cn,
        t,
        yc(t)
      ), zr(lv, e);
    }
  }
  function av(t, e, l) {
    t === "focusin" ? (Xr(), _n = e, Cn = l, _n.attachEvent("onpropertychange", Qr)) : t === "focusout" && Xr();
  }
  function nv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return wu(Cn);
  }
  function uv(t, e) {
    if (t === "click") return wu(e);
  }
  function iv(t, e) {
    if (t === "input" || t === "change")
      return wu(e);
  }
  function cv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : cv;
  function Dn(t, e) {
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
  var sv = cl && "documentMode" in document && 11 >= document.documentMode, Ha = null, _c = null, Rn = null, Cc = !1;
  function kr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Cc || Ha == null || Ha !== Mc(a) || (a = Ha, "selectionStart" in a && Oc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Rn && Dn(Rn, a) || (Rn = a, a = wi(_c, "onSelect"), 0 < a.length && (e = new Ru(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ha)));
  }
  function aa(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ya = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, Dc = {}, Fr = {};
  cl && (Fr = document.createElement("div").style, "AnimationEvent" in window || (delete Ya.animationend.animation, delete Ya.animationiteration.animation, delete Ya.animationstart.animation), "TransitionEvent" in window || delete Ya.transitionend.transition);
  function na(t) {
    if (Dc[t]) return Dc[t];
    if (!Ya[t]) return t;
    var e = Ya[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Fr)
        return Dc[t] = e[l];
    return t;
  }
  var Wr = na("animationend"), $r = na("animationiteration"), Ir = na("animationstart"), fv = na("transitionrun"), rv = na("transitionstart"), ov = na("transitioncancel"), Pr = na("transitionend"), to = /* @__PURE__ */ new Map(), Rc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rc.push("scrollEnd");
  function qe(t, e) {
    to.set(t, e), la(e, [t]);
  }
  var dv = 0;
  function sl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ve.identifierPrefix;
    var l = dv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function eo(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = an;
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
  }, Ce = [], Ba = 0, Uc = 0;
  function Yu() {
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
    return Bu(t, e, l, a), Lu(t);
  }
  function ua(t, e) {
    return Bu(t, null, null, e), Lu(t);
  }
  function lo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - xe(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Lu(t) {
    if (50 < eu)
      throw eu = 0, Mi = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var La = {};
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
  function qu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Hc(a) && (i = 1);
    else if (typeof a == "string")
      i = Gg(
        t,
        l,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case vt:
          return t = he(31, l, e, n), t.elementType = vt, t.lanes = u, t;
        case et:
          return ia(l.children, n, u, e);
        case it:
          i = 8, n |= 24;
          break;
        case Mt:
          return t = he(12, l, e, n | 2), t.elementType = Mt, t.lanes = u, t;
        case _:
          return t = he(13, l, e, n), t.elementType = _, t.lanes = u, t;
        case K:
          return t = he(19, l, e, n), t.elementType = K, t.lanes = u, t;
        case mt:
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
              case rt:
                i = 10;
                break t;
              case F:
                i = 9;
                break t;
              case O:
                i = 11;
                break t;
              case nt:
                i = 14;
                break t;
              case st:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = he(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function ia(t, e, l, a) {
    return t = he(7, t, a, e), t.lanes = l, t;
  }
  function Yc(t, e, l) {
    return t = he(6, t, null, e), t.lanes = l, t;
  }
  function no(t) {
    var e = he(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Bc(t, e, l) {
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
  var qa = [], Ga = 0, Gu = null, Un = 0, Re = [], Ue = 0, Al = null, Fe = 1, We = "";
  function ol(t, e) {
    qa[Ga++] = Un, qa[Ga++] = Gu, Gu = t, Un = e;
  }
  function io(t, e, l) {
    Re[Ue++] = Fe, Re[Ue++] = We, Re[Ue++] = Al, Al = t;
    var a = Fe;
    t = We;
    var n = 32 - xe(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - xe(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Fe = 1 << 32 - xe(e) + n | l << n | a, We = u + t;
    } else
      Fe = 1 << u | l << n | a, We = t;
  }
  function Xu(t) {
    t.return !== null && (ol(t, 1), io(t, 1, 0));
  }
  function Lc(t) {
    for (; t === Gu; )
      Gu = qa[--Ga], qa[Ga] = null, Un = qa[--Ga], qa[Ga] = null;
    for (; t === Al; )
      Al = Re[--Ue], Re[Ue] = null, We = Re[--Ue], Re[Ue] = null, Fe = Re[--Ue], Re[Ue] = null;
  }
  function co(t, e) {
    Re[Ue++] = Fe, Re[Ue++] = We, Re[Ue++] = Al, Fe = e.id, We = e.overflow, Al = t;
  }
  var $t = null, Bt = null, bt = !1, Ml = null, we = !1, qc = Error(r(519));
  function Ol(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw wn(De(e, t)), qc;
  }
  function so(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ee] = t, e[me] = a, l) {
      case "dialog":
        Et("cancel", e), Et("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Et("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < au.length; l++)
          Et(au[l], e);
        break;
      case "source":
        Et("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Et("error", e), Et("load", e);
        break;
      case "details":
        Et("toggle", e);
        break;
      case "input":
        Et("invalid", e), Sr(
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
        Et("invalid", e);
        break;
      case "textarea":
        Et("invalid", e), Er(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || _m(e.textContent, l) ? (a.popover != null && (Et("beforetoggle", e), Et("toggle", e)), a.onScroll != null && Et("scroll", e), a.onScrollEnd != null && Et("scrollend", e), a.onClick != null && (e.onclick = ke), e = !0) : e = !1, e || Ol(t, !0);
  }
  function Qu(t) {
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
  function Xa(t) {
    if (t !== $t) return !1;
    if (!bt) return Qu(t), bt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || yf(t.type, t.memoizedProps)), l = !l), l && Bt && Ol(t), Qu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Bt = Fm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Bt = Fm(t);
    } else
      e === 27 ? (e = Bt, Zl(t.type) ? (t = zf, zf = null, Bt = t) : Bt = e) : Bt = $t ? Ye(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    Bt = $t = null, bt = !1;
  }
  function Gc() {
    var t = Ml;
    return t !== null && (ye === null ? ye = t : ye.push.apply(
      ye,
      t
    ), Ml = null), t;
  }
  function wn(t) {
    Ml === null ? Ml = [t] : Ml.push(t);
  }
  var Xc = Ke(null), sa = null, dl = null;
  function _l(t, e, l) {
    Yt(Xc, e._currentValue), e._currentValue = l;
  }
  function ml(t) {
    t._currentValue = Xc.current, te(Xc);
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
  function fa(t, e, l, a) {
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
      } else if (n === yu.current) {
        if (i = n.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(hn) : t = [hn]);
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
  function ra(t) {
    sa = t, dl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function le(t) {
    return fo(sa, t);
  }
  function Ku(t, e) {
    return sa === null && ra(t), fo(t, e);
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
    $$typeof: rt,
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
  function Hn(t) {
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
  var Yn = null;
  function yv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Bn = null, Zc = 0, oa = 0, Qa = null;
  function pv(t, e) {
    if (Bn === null) {
      var l = Bn = [];
      Zc = 0, oa = sf(), Qa = {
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
    if (--Zc === 0 && (Yn = null, Bn !== null)) {
      Qa !== null && (Qa.status = "fulfilled");
      var t = Bn;
      Bn = null, oa = 0, Qa = null;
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
  var mo = Q.S;
  Q.S = function(t, e) {
    if (um = be(), typeof e == "object" && e !== null && typeof e.then == "function" && pv(t, e), Yn !== null)
      for (var l = sn; l !== null; )
        ro(l, Yn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = sn; a !== null; )
        ro(a, l), a = a.next;
      if (oa !== 0) {
        a = Yn, a === null && (a = Yn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    mo !== null && mo(t, e);
  };
  var da = Ke(null);
  function Kc() {
    var t = da.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function Ju(t, e) {
    e === null ? Yt(da, da.current) : Yt(da, e.pool);
  }
  function ho() {
    var t = Kc();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Va = Error(r(460)), Jc = Error(r(474)), ku = Error(r(542)), Fu = { then: function() {
  } };
  function vo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function go(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(ke, ke), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, po(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ke, ke);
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
            throw t = e.reason, po(t), t;
        }
        throw ha = e, Va;
    }
  }
  function ma(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ha = l, Va) : l;
    }
  }
  var ha = null;
  function yo() {
    if (ha === null) throw Error(r(459));
    var t = ha;
    return ha = null, t;
  }
  function po(t) {
    if (t === Va || t === ku)
      throw Error(r(483));
  }
  var Za = null, Ln = 0;
  function Wu(t) {
    var e = Ln;
    return Ln += 1, Za === null && (Za = []), go(Za, t, e);
  }
  function Cl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function $u(t, e) {
    throw e.$$typeof === L ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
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
      return y = rl(y, h), y.index = 0, y.sibling = null, y;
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
      var W = S.type;
      return W === et ? (y = T(
        y,
        h,
        S.props.children,
        z,
        S.key
      ), Cl(y, S), y) : h !== null && (h.elementType === W || typeof W == "object" && W !== null && W.$$typeof === st && ma(W) === h.type) ? (h = n(h, S.props), Cl(h, S), h.return = y, h) : (h = qu(
        S.type,
        S.key,
        S.props,
        null,
        y.mode,
        z
      ), Cl(h, S), h.return = y, h);
    }
    function p(y, h, S, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== S.containerInfo || h.stateNode.implementation !== S.implementation ? (h = Bc(S, y.mode, z), h.return = y, h) : (h = n(h, S.children || []), h.return = y, h);
    }
    function T(y, h, S, z, W) {
      return h === null || h.tag !== 7 ? (h = ia(
        S,
        y.mode,
        z,
        W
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
            ), Cl(S, h), S.return = y, S;
          case k:
            return h = Bc(
              h,
              y.mode,
              S
            ), h.return = y, h;
          case st:
            return h = ma(h), A(y, h, S);
        }
        if (B(h) || lt(h))
          return h = ia(
            h,
            y.mode,
            S,
            null
          ), h.return = y, h;
        if (typeof h.then == "function")
          return A(y, Wu(h), S);
        if (h.$$typeof === rt)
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
      var W = h !== null ? h.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return W !== null ? null : s(y, h, "" + S, z);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ot:
            return S.key === W ? o(y, h, S, z) : null;
          case k:
            return S.key === W ? p(y, h, S, z) : null;
          case st:
            return S = ma(S), g(y, h, S, z);
        }
        if (B(S) || lt(S))
          return W !== null ? null : T(y, h, S, z, null);
        if (typeof S.then == "function")
          return g(
            y,
            h,
            Wu(S),
            z
          );
        if (S.$$typeof === rt)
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
    function x(y, h, S, z, W) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return y = y.get(S) || null, s(h, y, "" + z, W);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case ot:
            return y = y.get(
              z.key === null ? S : z.key
            ) || null, o(h, y, z, W);
          case k:
            return y = y.get(
              z.key === null ? S : z.key
            ) || null, p(h, y, z, W);
          case st:
            return z = ma(z), x(
              y,
              h,
              S,
              z,
              W
            );
        }
        if (B(z) || lt(z))
          return y = y.get(S) || null, T(h, y, z, W, null);
        if (typeof z.then == "function")
          return x(
            y,
            h,
            S,
            Wu(z),
            W
          );
        if (z.$$typeof === rt)
          return x(
            y,
            h,
            S,
            Ku(h, z),
            W
          );
        $u(h, z);
      }
      return null;
    }
    function V(y, h, S, z) {
      for (var W = null, jt = null, ct = h, dt = h = 0, kt = null; ct !== null && dt < S.length; dt++) {
        ct.index > dt ? (kt = ct, ct = null) : kt = ct.sibling;
        var At = g(
          y,
          ct,
          S[dt],
          z
        );
        if (At === null) {
          ct === null && (ct = kt);
          break;
        }
        t && ct && At.alternate === null && e(y, ct), h = u(At, h, dt), jt === null ? W = At : jt.sibling = At, jt = At, ct = kt;
      }
      if (dt === S.length)
        return l(y, ct), bt && ol(y, dt), W;
      if (ct === null) {
        for (; dt < S.length; dt++)
          ct = A(y, S[dt], z), ct !== null && (h = u(
            ct,
            h,
            dt
          ), jt === null ? W = ct : jt.sibling = ct, jt = ct);
        return bt && ol(y, dt), W;
      }
      for (ct = a(ct); dt < S.length; dt++)
        kt = x(
          ct,
          y,
          dt,
          S[dt],
          z
        ), kt !== null && (t && (At = kt.alternate, At !== null && ct.delete(At.key === null ? dt : At.key)), h = u(
          kt,
          h,
          dt
        ), jt === null ? W = kt : jt.sibling = kt, jt = kt);
      return t && ct.forEach(function(Wl) {
        return e(y, Wl);
      }), bt && ol(y, dt), W;
    }
    function $(y, h, S, z) {
      if (S == null) throw Error(r(151));
      for (var W = null, jt = null, ct = h, dt = h = 0, kt = null, At = S.next(); ct !== null && !At.done; dt++, At = S.next()) {
        ct.index > dt ? (kt = ct, ct = null) : kt = ct.sibling;
        var Wl = g(y, ct, At.value, z);
        if (Wl === null) {
          ct === null && (ct = kt);
          break;
        }
        t && ct && Wl.alternate === null && e(y, ct), h = u(Wl, h, dt), jt === null ? W = Wl : jt.sibling = Wl, jt = Wl, ct = kt;
      }
      if (At.done)
        return l(y, ct), bt && ol(y, dt), W;
      if (ct === null) {
        for (; !At.done; dt++, At = S.next())
          At = A(y, At.value, z), At !== null && (h = u(At, h, dt), jt === null ? W = At : jt.sibling = At, jt = At);
        return bt && ol(y, dt), W;
      }
      for (ct = a(ct); !At.done; dt++, At = S.next())
        At = x(ct, y, dt, At.value, z), At !== null && (t && (kt = At.alternate, kt !== null && ct.delete(
          kt.key === null ? dt : kt.key
        )), h = u(At, h, dt), jt === null ? W = At : jt.sibling = At, jt = At);
      return t && ct.forEach(function(Pg) {
        return e(y, Pg);
      }), bt && ol(y, dt), W;
    }
    function yt(y, h, S, z) {
      if (typeof S == "object" && S !== null && S.type === et && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ot:
            t: {
              for (var W = S.key; h !== null; ) {
                if (h.key === W) {
                  if (W = S.type, W === et) {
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
                  } else if (h.elementType === W || typeof W == "object" && W !== null && W.$$typeof === st && ma(W) === h.type) {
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
              S.type === et ? (z = ia(
                S.props.children,
                y.mode,
                z,
                S.key
              ), Cl(z, S), z.return = y, y = z) : (z = qu(
                S.type,
                S.key,
                S.props,
                null,
                y.mode,
                z
              ), Cl(z, S), z.return = y, y = z);
            }
            return i(y);
          case k:
            t: {
              for (W = S.key; h !== null; ) {
                if (h.key === W)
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
          case st:
            return S = ma(S), yt(
              y,
              h,
              S,
              z
            );
        }
        if (B(S))
          return V(
            y,
            h,
            S,
            z
          );
        if (lt(S)) {
          if (W = lt(S), typeof W != "function") throw Error(r(150));
          return S = W.call(S), $(
            y,
            h,
            S,
            z
          );
        }
        if (typeof S.then == "function")
          return yt(
            y,
            h,
            Wu(S),
            z
          );
        if (S.$$typeof === rt)
          return yt(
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
        Ln = 0;
        var W = yt(
          y,
          h,
          S,
          z
        );
        return Za = null, W;
      } catch (ct) {
        if (ct === Va || ct === ku) throw ct;
        var jt = he(29, ct, null, y.mode);
        return jt.lanes = z, jt.return = y, jt;
      }
    };
  }
  var va = bo(!0), So = bo(!1), Dl = !1;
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
    if (a = a.shared, (_t & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Lu(t), lo(t, null, l), e;
    }
    return Bu(t, a, e, l), Lu(t);
  }
  function qn(t, e, l) {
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
  function Gn() {
    if ($c) {
      var t = Qa;
      if (t !== null) throw t;
    }
  }
  function Xn(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Dl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, p = o.next;
      o.next = null, i === null ? u = p : i.next = p, i = o;
      var T = t.alternate;
      T !== null && (T = T.updateQueue, s = T.lastBaseUpdate, s !== i && (s === null ? T.firstBaseUpdate = p : s.next = p, T.lastBaseUpdate = o));
    }
    if (u !== null) {
      var A = n.baseState;
      i = 0, T = p = o = null, s = u;
      do {
        var g = s.lane & -536870913, x = g !== s.lane;
        if (x ? (Tt & g) === g : (a & g) === g) {
          g !== 0 && g === oa && ($c = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, $ = s;
            g = e;
            var yt = l;
            switch ($.tag) {
              case 1:
                if (V = $.payload, typeof V == "function") {
                  A = V.call(yt, A, g);
                  break t;
                }
                A = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = $.payload, g = typeof V == "function" ? V.call(yt, A, g) : V, g == null) break t;
                A = P({}, A, g);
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
          }, T === null ? (p = T = x, o = A) : T = T.next = x, i |= g;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          x = s, s = x.next, x.next = null, n.lastBaseUpdate = x, n.shared.pending = null;
        }
      } while (!0);
      T === null && (o = A), n.baseState = o, n.firstBaseUpdate = p, n.lastBaseUpdate = T, u === null && (n.shared.lanes = 0), Gl |= i, t.lanes = i, t.memoizedState = A;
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
  var wl = Ke(null), Iu = Ke(0);
  function To(t, e) {
    t = pl, Yt(Iu, t), Yt(wl, e), pl = t | e.baseLanes;
  }
  function Ic() {
    Yt(Iu, pl), Yt(wl, wl.current);
  }
  function Pc() {
    pl = Iu.current, te(wl), te(Iu);
  }
  var ae = Ke(null), se = null;
  function Hl(t) {
    var e = t.alternate;
    Yt(ne, ne.current & 1), Yt(ae, t), se === null && (e === null || wl.current !== null || e.memoizedState !== null) && (se = t);
  }
  function ts(t) {
    Yt(ne, ne.current), Yt(ae, t), se === null && (se = t);
  }
  function jo(t) {
    t.tag === 22 ? (Yt(ne, ne.current), Yt(ae, t), se === null && (se = t)) : Yl();
  }
  function Yl() {
    Yt(ne, ne.current), Yt(ae, ae.current);
  }
  function je(t) {
    te(ae), se === t && (se = null), te(ne);
  }
  var ne = Ke(0);
  function Qn(t, e) {
    Yt(ae, ae.current), Yt(ne, e);
  }
  function es(t) {
    te(ne), te(ae), se === t && (se = null);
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
  var hl = 0, gt = null, wt = null, Kt = null, ti = !1, Ka = !1, ga = !1, ei = 0, Vn = 0, Ja = null, Sv = 0;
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
    return hl = u, gt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Q.H = t === null || t.memoizedState === null ? cd : sd, ga = !1, u = l(a, n), ga = !1, Ka && (u = zo(
      e,
      l,
      a,
      n
    )), No(t), u;
  }
  function No(t) {
    Q.H = si;
    var e = wt !== null && wt.next !== null;
    if (hl = 0, Kt = wt = gt = null, ti = !1, Vn = 0, Ja = null, e) throw Error(r(300));
    t === null || Jt || (t = t.dependencies, t !== null && Zu(t) && (Jt = !0));
  }
  function zo(t, e, l, a) {
    gt = t;
    var n = 0;
    do {
      if (Ka && (Ja = null), Vn = 0, Ka = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Kt = wt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      Q.H = Mv, u = e(l, a);
    } while (Ka);
    return u;
  }
  function xv() {
    var t = Q.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Zn(e) : e, t = t.useState()[0], (wt !== null ? wt.memoizedState : null) !== t && (gt.flags |= 1024), e;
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
    hl = 0, Kt = wt = gt = null, Ka = !1, Vn = ei = 0, Ja = null;
  }
  function re() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Kt === null ? gt.memoizedState = Kt = t : Kt = Kt.next = t, Kt;
  }
  function Vt() {
    if (wt === null) {
      var t = gt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = wt.next;
    var e = Kt === null ? gt.memoizedState : Kt.next;
    if (e !== null)
      Kt = e, wt = t;
    else {
      if (t === null)
        throw gt.alternate === null ? Error(r(467)) : Error(r(310));
      wt = t, t = {
        memoizedState: wt.memoizedState,
        baseState: wt.baseState,
        baseQueue: wt.baseQueue,
        queue: wt.queue,
        next: null
      }, Kt === null ? gt.memoizedState = Kt = t : Kt = Kt.next = t;
    }
    return Kt;
  }
  function li() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Zn(t) {
    var e = Vn;
    return Vn += 1, Ja === null && (Ja = []), t = go(Ja, t, e), e = gt, (Kt === null ? e.memoizedState : Kt.next) === null && (e = e.alternate, Q.H = e === null || e.memoizedState === null ? cd : sd), t;
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Zn(t);
      if (t.$$typeof === C) return;
      if (t.$$typeof === rt) return le(t);
    }
    throw Error(r(438, String(t)));
  }
  function cs(t) {
    var e = null, l = gt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = gt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = li(), gt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = pt;
    return e.index++, l;
  }
  function vl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ni(t) {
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
      var s = i = null, o = null, p = e, T = !1;
      do {
        var A = p.lane & -536870913;
        if (A !== p.lane ? (Tt & A) === A : (hl & A) === A) {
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
            }), A === oa && (T = !0);
          else if ((hl & g) === g) {
            p = p.next, g === oa && (T = !0);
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
            }, o === null ? (s = o = A, i = u) : o = o.next = A, gt.lanes |= g, Gl |= g;
          A = p.action, ga && l(u, A), u = p.hasEagerState ? p.eagerState : l(u, A);
        } else
          g = {
            lane: A,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, o === null ? (s = o = g, i = u) : o = o.next = g, gt.lanes |= A, Gl |= A;
        p = p.next;
      } while (p !== null && p !== e);
      if (o === null ? i = u : o.next = s, !Te(u, t.memoizedState) && (Jt = !0, T && (l = Qa, l !== null)))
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
    var a = gt, n = Vt(), u = bt;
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
    ]), t = n.getSnapshot !== e || i || Kt !== null && (Kt.memoizedState.tag & 1) !== 0, ka(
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
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = gt.updateQueue, e === null ? (e = li(), gt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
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
    var e = ua(t, 2);
    e !== null && pe(e, t, 2);
  }
  function rs(t) {
    var e = re();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ga) {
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
      Q.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Uo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Uo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = Q.T, i = {};
      i.types = u !== null ? u.types : null, Q.T = i;
      try {
        var s = l(n, a), o = Q.S;
        o !== null && o(i, s), wo(t, e, s);
      } catch (p) {
        os(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), Q.T = u;
      }
    } else
      try {
        u = l(n, a), wo(t, e, u);
      } catch (p) {
        os(t, e, p);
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
    e.status = "fulfilled", e.value = l, Yo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Uo(t, l)));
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
    if (bt) {
      var l = Ht.formState;
      if (l !== null) {
        t: {
          var a = gt;
          if (bt) {
            if (Bt) {
              e: {
                for (var n = Bt, u = we; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Ye(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Bt = Ye(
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
      lastRenderedReducer: Bo,
      lastRenderedState: e
    }, l.queue = a, l = nd.bind(
      null,
      gt,
      a
    ), a.dispatch = l, a = rs(!1), u = ys.bind(
      null,
      gt,
      !1,
      a.queue
    ), a = re(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Ev.bind(
      null,
      gt,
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
      Bo
    )[0], t = ni(vl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Zn(e);
      } catch (i) {
        throw i === Va ? ku : i;
      }
    else a = e;
    e = Vt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (gt.flags |= 2048, ka(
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
  function ka(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = gt.updateQueue, e === null && (e = li(), gt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Qo() {
    return Vt().memoizedState;
  }
  function ui(t, e, l, a) {
    var n = re();
    gt.flags |= t, n.memoizedState = ka(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ii(t, e, l, a) {
    var n = Vt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    wt !== null && a !== null && ls(a, wt.memoizedState.deps) ? n.memoizedState = ka(e, u, l, a) : (gt.flags |= t, n.memoizedState = ka(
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
    gt.flags |= 4;
    var e = gt.updateQueue;
    if (e === null)
      e = li(), gt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Zo(t) {
    var e = Vt().memoizedState;
    return jv({ ref: e, nextImpl: t }), function() {
      if ((_t & 2) !== 0) throw Error(r(440));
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
    if (a = t(), ga) {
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
    return l === void 0 || (hl & 1073741824) !== 0 && (Tt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = cm(), gt.lanes |= t, Gl |= t, l);
  }
  function Io(t, e, l, a) {
    return Te(l, e) ? l : wl.current !== null ? (t = hs(t, l, a), Te(t, e) || (Jt = !0), t) : (hl & 106) === 0 || (hl & 1073741824) !== 0 && (Tt & 261930) === 0 ? (Jt = !0, t.memoizedState = l) : (t = cm(), gt.lanes |= t, Gl |= t, e);
  }
  function Po(t, e, l, a, n) {
    var u = ft.p;
    ft.p = u !== 0 && 8 > u ? u : 8;
    var i = Q.T, s = {};
    s.types = i !== null ? i.types : null, Q.T = s, ys(t, !1, e, l);
    try {
      var o = n(), p = Q.S;
      if (p !== null && p(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var T = bv(
          o,
          a
        );
        Kn(
          t,
          e,
          T,
          Me(t)
        );
      } else
        Kn(
          t,
          e,
          a,
          Me(t)
        );
    } catch (A) {
      Kn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: A },
        Me()
      );
    } finally {
      ft.p = u, i !== null && s.types !== null && (i.types = s.types), Q.T = i;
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
      Le,
      l === null ? Nv : function() {
        return ed(t), l(a);
      }
    );
  }
  function td(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Le,
      baseState: Le,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vl,
        lastRenderedState: Le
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
    e.next === null && (e = t.alternate.memoizedState), Kn(
      t,
      e.next.queue,
      {},
      Me()
    );
  }
  function gs() {
    return le(hn);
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
          a !== null && (pe(a, e, l), qn(a, e, l)), e = { cache: Vc() }, t.payload = e;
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
    }, ci(t) ? ud(e, l) : (l = wc(t, e, l, a), l !== null && (pe(l, t, a), id(l, e, a)));
  }
  function nd(t, e, l) {
    var a = Me();
    Kn(t, e, l, a);
  }
  function Kn(t, e, l, a) {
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
          if (n.hasEagerState = !0, n.eagerState = s, Te(s, i))
            return Bu(t, e, n, 0), Ht === null && Yu(), !1;
        } catch {
        }
      if (l = wc(t, e, n, a), l !== null)
        return pe(l, t, a), id(l, e, a), !0;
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
      e = wc(
        t,
        l,
        a,
        2
      ), e !== null && pe(e, t, 2);
  }
  function ci(t) {
    var e = t.alternate;
    return t === gt || e !== null && e === gt;
  }
  function ud(t, e) {
    Ka = ti = !0;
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
    readContext: le,
    use: ai,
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
    use: ai,
    useCallback: function(t, e) {
      return re().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: le,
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
      var l = re();
      e = e === void 0 ? null : e;
      var a = t();
      if (ga) {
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
        if (ga) {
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
        gt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = re();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rs(t);
      var e = t.queue, l = nd.bind(null, gt, e);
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
        gt,
        t.queue,
        !0,
        !1
      ), re().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = gt, n = re();
      if (bt) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Ht === null)
          throw Error(r(349));
        (Tt & 127) !== 0 || Mo(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Vo(_o.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, ka(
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
      if (bt) {
        var l = We, a = Fe;
        l = (a & ~(1 << 32 - xe(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ei++, 0 < l && (e += "H" + l.toString(32)), e += "_";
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
        gt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: cs,
    useCacheRefresh: function() {
      return re().memoizedState = zv.bind(
        null,
        gt
      );
    },
    useEffectEvent: function(t) {
      var e = re(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((_t & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: le,
    use: ai,
    useCallback: Wo,
    useContext: le,
    useEffect: ds,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: ni,
    useRef: Qo,
    useState: function() {
      return ni(vl);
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
      var t = ni(vl)[0], e = Vt().memoizedState;
      return [
        typeof t == "boolean" ? t : Zn(t),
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
    use: ai,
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
        typeof t == "boolean" ? t : Zn(t),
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
  function ps(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : P({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var bs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Me(), n = Rl(a);
      n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (pe(e, t, a), qn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Me(), n = Rl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (pe(e, t, a), qn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Me(), a = Rl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ul(t, a, l), e !== null && (pe(e, t, l), qn(e, t, l));
    }
  };
  function fd(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Dn(l, a) || !Dn(n, u) : !0;
  }
  function rd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && bs.enqueueReplaceState(e, e.state, null);
  }
  function ya(t, e) {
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
    return l = Rl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      fi(t, e);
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
      if (e = l.alternate, e !== null && fa(
        e,
        l,
        n,
        !0
      ), l = ae.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return se === null ? _i() : l.alternate === null && Qt === 0 && (Qt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), nf(t, a, n)), !1;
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
    if (bt)
      return e = ae.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(r(422), { cause: a }), wn(De(t, l)))) : (a !== qc && (e = Error(r(423), {
        cause: a
      }), wn(
        De(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = De(a, l), n = Ss(
        t.stateNode,
        a,
        n
      ), Wc(t, n), Qt !== 4 && (Qt = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = De(u, l), tu === null ? tu = [u] : tu.push(u), Qt !== 4 && (Qt = 2), e === null) return !0;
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
    e.child = t === null ? So(e, null, l, a) : va(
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
    return ra(e), a = as(
      t,
      e,
      l,
      i,
      u,
      n
    ), s = ns(), t !== null && !Jt ? (us(t, e, n), gl(t, e, n)) : (bt && s && Xu(e), e.flags |= 1, Ft(t, e, a, n), e.child);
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
      if (l = l.compare, l = l !== null ? l : Dn, l(i, a) && t.ref === e.ref)
        return gl(t, e, n);
    }
    return e.flags |= 1, t = rl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Dn(u, a) && t.ref === e.ref)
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
      u !== null ? (Ju(e, u.cachePool), To(e, u), Yl(), e.memoizedState = null) : (t !== null && Ju(e, null), Ic(), Yl());
    return Ft(t, e, n, l), e.child;
  }
  function Jn(t, e) {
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
    }, t !== null && Ju(e, null), Ic(), jo(e), t !== null && fa(t, e, a, !0), e.childLanes = n, null;
  }
  function ri(t, e) {
    return e = oi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ed(t, e, l) {
    return va(e, t.child, null, l), t = ri(e, e.pendingProps), t.flags |= 2, je(e), e.memoizedState = null, t;
  }
  function _v(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (bt) {
        if (a.mode === "hidden")
          return t = ri(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Jn(null, t);
        if (ts(e), (t = Bt) ? (t = km(
          t,
          we
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, $t = e, Bt = null)) : t = null, t === null) throw Ol(e);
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
      else if (Jt || fa(t, e, l, !1), n = (l & t.childLanes) !== 0, Jt || n) {
        if (wl.current === null) {
          if (a = Ht, a !== null && (i = cr(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, ua(t, i), pe(a, t, i), xs;
          _i();
        }
        e = Ed(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Bt = Ye(i.nextSibling), $t = e, bt = !0, Ml = null, we = !1, t !== null && co(e, t), e = ri(e, a), e.flags |= 134221824;
      return e;
    }
    return t = rl(t.child, {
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
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Es(t, e, l, a, n) {
    return ra(e), l = as(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ns(), t !== null && !Jt ? (us(t, e, n), gl(t, e, n)) : (bt && a && Xu(e), e.flags |= 1, Ft(t, e, l, n), e.child);
  }
  function Td(t, e, l, a, n, u) {
    return ra(e), e.updateQueue = null, l = zo(
      e,
      a,
      l,
      n
    ), No(t), a = ns(), t !== null && !Jt ? (us(t, e, u), gl(t, e, u)) : (bt && a && Xu(e), e.flags |= 1, Ft(t, e, l, u), e.child);
  }
  function jd(t, e, l, a, n) {
    if (ra(e), e.stateNode === null) {
      var u = La, i = l.contextType;
      typeof i == "object" && i !== null && (u = le(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = bs, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, kc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? le(i) : La, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (ps(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && bs.enqueueReplaceState(u, u.state, null), Xn(e, a, u, n), Gn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, o = ya(l, s);
      u.props = o;
      var p = u.context, T = l.contextType;
      i = La, typeof T == "object" && T !== null && (i = le(T));
      var A = l.getDerivedStateFromProps;
      T = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, T || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || p !== i) && rd(
        e,
        u,
        a,
        i
      ), Dl = !1;
      var g = e.memoizedState;
      u.state = g, Xn(e, a, u, n), Gn(), p = e.memoizedState, s || g !== p || Dl ? (typeof A == "function" && (ps(
        e,
        l,
        A,
        a
      ), p = e.memoizedState), (o = Dl || fd(
        e,
        l,
        o,
        a,
        g,
        p,
        i
      )) ? (T || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Fc(t, e), i = e.memoizedProps, T = ya(l, i), u.props = T, A = e.pendingProps, g = u.context, p = l.contextType, o = La, typeof p == "object" && p !== null && (o = le(p)), s = l.getDerivedStateFromProps, (p = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== A || g !== o) && rd(
        e,
        u,
        a,
        o
      ), Dl = !1, g = e.memoizedState, u.state = g, Xn(e, a, u, n), Gn();
      var x = e.memoizedState;
      i !== A || g !== x || Dl || t !== null && t.dependencies !== null && Zu(t.dependencies) ? (typeof s == "function" && (ps(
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
      ) || t !== null && t.dependencies !== null && Zu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, x, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        x,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = o, a = T) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Fa(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = va(
      e,
      t.child,
      null,
      n
    ), e.child = va(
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
    return ca(), e.flags |= 256, Ft(t, e, l, a), e.child;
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
      if (bt) {
        if (n ? Hl(e) : Yl(), (t = Bt) ? (t = km(
          t,
          we
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, $t = e, Bt = null)) : t = null, t === null) throw Ol(e);
        return Nf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Yl(), n = e.mode, u = oi(
        { mode: "hidden", children: u },
        n
      ), a = ia(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = js(l), a.childLanes = Ns(
        t,
        i,
        l
      ), e.memoizedState = Ts, Jn(null, a)) : (Hl(e), zs(e, u));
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
    return n ? (Yl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = rl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, o !== null ? n = rl(o, n) : (n = ia(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Jn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = js(l) : (u = n.cachePool, u !== null ? (s = Zt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = ho(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Ns(
      t,
      i,
      l
    ), e.memoizedState = Ts, Jn(t.child, a)) : (Hl(e), l = t.child, t = l.sibling, l = rl(l, {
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
    return t = he(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return va(e, t.child, null, l), t = zs(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Cv(t, e, l, a, n, u, i, s) {
    if (l)
      return e.flags & 256 ? (Hl(e), e.flags &= -257, di(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Yl(), e.child = t.child, e.flags |= 128, null) : (Yl(), u = n.fallback, i = e.mode, n = oi(
        { mode: "visible", children: n.children },
        i
      ), u = ia(
        u,
        i,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, va(e, t.child, null, s), n = e.child, n.memoizedState = js(s), n.childLanes = Ns(
        t,
        a,
        s
      ), e.memoizedState = Ts, Jn(null, n));
    if (Hl(e), Nf(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, wn({ value: n, source: null, stack: null })), di(
        t,
        e,
        s
      );
    }
    if (Jt || fa(t, e, s, !1), a = (s & t.childLanes) !== 0, Jt || a) {
      if (wl.current !== null)
        return di(
          t,
          e,
          s
        );
      if (a = Ht, a !== null && (n = cr(
        a,
        s
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, ua(t, n), pe(a, t, n), xs;
      return jf(u) || _i(), di(
        t,
        e,
        s
      );
    }
    return jf(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Bt = Ye(u.nextSibling), $t = e, bt = !0, Ml = null, we = !1, t !== null && co(e, t), e = zs(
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
    var i = ne.current;
    if (e.flags & 128)
      return Qn(e, i), null;
    var s = (i & 2) !== 0;
    if (s ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Qn(e, i), n === "backwards" && t !== null ? (As(t), Ft(t, e, a, l), As(t)) : Ft(t, e, a, l), a = bt ? Un : 0, !s && t !== null && (t.flags & 128) !== 0)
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
    return _l(e, e.type, a.value), Ft(t, e, a.children, l), e.child;
  }
  function gl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Gl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (fa(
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
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Zu(t)));
  }
  function Dv(t, e, l) {
    switch (e.tag) {
      case 3:
        pu(e, e.stateNode.containerInfo), _l(e, Zt, t.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        lc(e);
        break;
      case 4:
        pu(e, e.stateNode.containerInfo);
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
          a = fa(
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
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (fa(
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
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Qn(e, ne.current), a) break;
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
      Jt = !1, bt && (e.flags & 1048576) !== 0 && io(e, Un, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ma(e.elementType), e.type = t, typeof t == "function")
            Hc(t) ? (a = ya(t, a), e.tag = 1, e = jd(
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
              } else if (n === nt) {
                e.tag = 14, e = pd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === rt) {
                e.tag = 10, e.type = t, e = Od(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = zt(t) || t, Error(r(306, e, ""));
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
        return a = e.type, n = ya(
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
          n = u.element, Fc(t, e), Xn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, _l(e, Zt, a), a !== u.cache && Qc(
            e,
            [Zt],
            l,
            !0
          ), Gn(), a = i.element, u.isDehydrated)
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
              ), wn(n), e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Bt = Ye(t.firstChild), $t = e, bt = !0, Ml = null, we = !0, l = So(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ca(), a === n) {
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
        return Fa(t, e), t === null ? (l = eh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : bt || (e.stateNode = Um(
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
        return lc(e), t === null && bt && (a = e.stateNode = $m(
          e.type,
          e.pendingProps,
          El.current
        ), $t = e, we = !0, n = Bt, Zl(e.type) ? (zf = n, Bt = Ye(a.firstChild)) : Bt = n), Ft(
          t,
          e,
          e.pendingProps.children,
          l
        ), Fa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && bt && ((n = a = Bt) && (a = zg(
          a,
          e.type,
          e.pendingProps,
          we
        ), a !== null ? (e.stateNode = a, $t = e, Bt = Ye(a.firstChild), we = !1, n = !0) : n = !1), n || Ol(e)), lc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, yf(n, u) ? a = null : i !== null && yf(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = as(
          t,
          e,
          xv,
          null,
          null,
          l
        ), hn._currentValue = n), Fa(t, e), Ft(t, e, a, l), e.child;
      case 6:
        return t === null && bt && ((t = l = Bt) && (l = Ag(
          l,
          e.pendingProps,
          we
        ), l !== null ? (e.stateNode = l, $t = e, Bt = null, t = !0) : t = !1), t || Ol(e)), null;
      case 13:
        return zd(t, e, l);
      case 4:
        return pu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = va(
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
        return a = e.pendingProps, Fa(t, e), Ft(t, e, a, l), e.child;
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
        return n = e.type._context, a = e.pendingProps.children, ra(e), n = le(n), a = a(n), e.flags |= 1, Ft(t, e, a, l), e.child;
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
        return ra(e), a = le(Zt), t === null ? (n = Kc(), n === null && (n = Ht, u = Vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, kc(e), _l(e, Zt, n)) : ((t.lanes & l) !== 0 && (Fc(t, e), Xn(e, null, null, l), Gn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), _l(e, Zt, a)) : (a = u.cache, _l(e, Zt, a), a !== n.cache && Qc(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : bt && Xu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Fa(t, e), Ft(t, e, a.children, l), e.child;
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
          throw ha = Fu, Jc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ih(e))
      if (om()) t.flags |= 8192;
      else
        throw ha = Fu, Jc;
  }
  function hi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? nr() : 536870912, t.lanes |= e, tn |= e);
  }
  function kn(t, e) {
    if (!bt)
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ml(Zt), za(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Xa(e) ? yl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), Lt(e), null;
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
          t = Je.current, Xa(e) ? so(e) : (t = $m(n, a, l), e.stateNode = t, yl(e));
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
          if (u = Je.current, Xa(e))
            so(e);
          else {
            var i = uu(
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
          if (t = El.current, Xa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = $t, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ee] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || _m(t.nodeValue, l)), t || Ol(e, !0);
          } else
            t = uu(t).createTextNode(
              a
            ), t[ee] = e, e.stateNode = t;
        }
        return Lt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Xa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ee] = e;
            } else
              ca(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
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
          if (n = Xa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ee] = e;
            } else
              ca(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), n = !1;
          } else
            n = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
        }
        return je(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), hi(e, e.updateQueue), Lt(e), null);
      case 4:
        return za(), t === null && df(e.stateNode.containerInfo), e.flags |= 67108864, Lt(e), null;
      case 10:
        return ml(e.type), Lt(e), null;
      case 19:
        if (es(e), a = e.memoizedState, a === null) return Lt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) kn(a, !1);
          else {
            if (Qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Pu(t), u !== null) {
                  for (e.flags |= 128, kn(a, !1), t = u.updateQueue, e.updateQueue = t, hi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    ao(l, t), l = l.sibling;
                  return Qn(
                    e,
                    ne.current & 1 | 2
                  ), bt && ol(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && be() > zi && (e.flags |= 128, n = !0, kn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, hi(e, t), kn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !bt)
                return Lt(e), null;
            } else
              2 * be() - a.renderingStartTime > zi && l !== 536870912 && (e.flags |= 128, n = !0, kn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = be(), t.sibling = null, u = ne.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || bt ? Qn(e, u) : (l = u, Yt(ae, e), Yt(ne, l), se === null && (se = e)), bt && ol(e, a.treeForkCount), t;
        }
        return Lt(e), null;
      case 22:
      case 23:
        return je(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Lt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Lt(e), l = e.updateQueue, l !== null && hi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && te(da), null;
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
        return ml(Zt), za(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (je(e), e.alternate === null)
            throw Error(r(340));
          ca();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (je(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          ca();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return es(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return za(), null;
      case 10:
        return ml(e.type), null;
      case 22:
      case 23:
        return je(e), Pc(), t !== null && te(da), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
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
        ml(Zt), za();
        break;
      case 26:
      case 27:
      case 5:
        bu(e);
        break;
      case 4:
        za();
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
        je(e), Pc(), t !== null && te(da);
        break;
      case 24:
        ml(Zt);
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
    } catch (s) {
      Rt(e, e.return, s);
    }
  }
  function Bl(t, e, l) {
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
    l.props = ya(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Rt(t, e, a);
    }
  }
  function $e(t, e) {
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
  function vi(t, e) {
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
  function Wn(t) {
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
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = ke)), vi(t, a), Ot = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Zl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), vi(t, a), Ot = !0;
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
  function Yd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ie(e, a, l), e[ee] = t, e[me] = l;
    } catch (u) {
      Rt(t, t.return, u);
    }
  }
  var yi = !1, Ne = null;
  function Bd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yi = !0);
  }
  var Ie = null;
  function Ld() {
    var t = Ie;
    return Ie = null, t;
  }
  var ve = 0;
  function Wa(t, e, l, a, n) {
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
        yi = !0, Lm(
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
  function Pe(t, e) {
    for (; t !== null; )
      t.tag === 5 ? qm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Pe(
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
          e = fl(e.default, e.share), e !== "none" && (Wa(
            t,
            l,
            e,
            null,
            !1
          ) || Pe(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ys(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = sl(a, l), u = fl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Wa(t, n, u, null, !1) ? (pi(t), l.paired || e || nn(t, a.onEnter)) : Pe(t.child, !1) : pi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ys(t, e), t = t.sibling;
    else pi(t);
  }
  function Bs(t) {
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
                  if (u !== "none" && (Wa(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, nn(t, l.onShare)) : Pe(t.child, !1)), e.delete(a), e.size === 0) break;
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
      var e = t.memoizedProps, l = sl(e, t.stateNode), a = Ne !== null ? Ne.get(l) : void 0, n = fl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Wa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Ne.delete(l), nn(t, e.onShare)) : nn(t, e.onExit) : Pe(t.child, !1)), Ne !== null && Bs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ls(t), t = t.sibling;
    else
      Ne !== null && Bs(t);
  }
  function Gd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = sl(e, t.stateNode);
        e = fl(e.default, e.update), t.flags &= -5, e !== "none" && Wa(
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
            e.paired !== null && (e.paired = null, Pe(t.child, !1));
          }
          qs(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Pe(t.child, !1), qs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else qs(t);
  }
  function Xd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Pe(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Xd(t), t = t.sibling;
  }
  function Gs(t, e, l, a, n, u, i) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && ve < u.length) {
          var p = u[ve], T = Sf(o);
          (p.view || T.view) && (s = !0);
          var A;
          if (A = (t.flags & 4) === 0)
            if (T.clip) A = !0;
            else {
              A = p.rect;
              var g = T.rect;
              A = A.y !== g.y || A.x !== g.x || A.height !== g.height || A.width !== g.width;
            }
          A && (t.flags |= 4), T.abs ? T = !p.abs : (p = p.rect, T = T.rect, T = p.height !== T.height || p.width !== T.width), T && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Lm(
          o,
          ve === 0 ? l : l + "_" + ve,
          n
        ), s && (t.flags & 4) !== 0 || (Ie === null && (Ie = []), Ie.push(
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
        ), (t.flags & 4) !== 0 && n && nn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Qd(t);
      t = t.sibling;
    }
  }
  var It = !1, Ct = !1, tl = !1, Xs = !1, Vd = typeof WeakSet == "function" ? WeakSet : Set, Pt = null, el = !1, $n = !1, Si = !1, Qs = !1;
  function wv(t, e, l) {
    if (t = t.containerInfo, vf = vn, t = Jr(t), Oc(t)) {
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
            var s = 0, o = -1, p = -1, T = 0, A = 0, g = t, x = null;
            e: for (; ; ) {
              for (var V; g !== a || u !== 0 && g.nodeType !== 3 || (o = s + u), g !== i || n !== 0 && g.nodeType !== 3 || (p = s + n), g.nodeType === 3 && (s += g.nodeValue.length), (V = g.firstChild) !== null; )
                x = g, g = V;
              for (; ; ) {
                if (g === t) break e;
                if (x === a && ++T === u && (o = s), x === i && ++A === n && (p = s), (V = g.nextSibling) !== null) break;
                g = x, x = g.parentNode;
              }
              g = V;
            }
            a = o === -1 || p === -1 ? null : { start: o, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gf = { focusedElem: t, selectionRange: a }, vn = !1, l = (l & 335544064) === l, Pt = e, e = l ? 9270 : 1024; Pt !== null; ) {
      if (t = Pt, l && (a = t.deletions, a !== null))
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
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Pt = a) : (l && Gd(t), xi(l));
      }
    }
    Ne = null;
  }
  function xi(t) {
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
              var i = ya(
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
          ), n = e.memoizedProps, n = fl(n.default, n.update), n !== "none" && Wa(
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
        ll(t, l), a & 4 && Fn(5, l);
        break;
      case 1:
        if (ll(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Rt(l, l.return, i);
            }
          else {
            var n = ya(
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
        a & 64 && Rd(l), a & 512 && $e(l, l.return);
        break;
      case 3:
        if (ll(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
        e === null && a & 4 && Yd(l);
      case 26:
      case 5:
        ll(t, l), e === null && a & 4 && Rs(l), a & 512 && $e(l, l.return);
        break;
      case 12:
        ll(t, l);
        break;
      case 31:
        ll(t, l), a & 4 && Fd(t, l);
        break;
      case 13:
        ll(t, l), a & 4 && Wd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Jv.bind(
          null,
          l
        ), Mg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || It, !a) {
          var u = e !== null && e.memoizedState !== null || Ct;
          e = It, n = Ct, It = a, (Ct = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Qe(
            t,
            l,
            a
          )) : ll(t, l), It = e, Ct = n;
        }
        break;
      case 30:
        ll(t, l), a & 512 && $e(l, l.return);
        break;
      case 7:
        a & 512 && $e(l, l.return);
      default:
        ll(t, l);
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
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ot = !0;
        } catch (o) {
          Rt(t, t.return, o);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Bm(s, !0) : Bm(t.stateNode, !1);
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
    e !== null && (t.alternate = null, Jd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && zu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var qt = null, ge = !1;
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(Sn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ct || ue(l, e), Ge(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ct && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ct || ue(l, e), Wn(l);
        var a = qt, n = ge;
        Zl(l.type) && (qt = l.stateNode, ge = !1), Ge(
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
        Ct || ue(l, e), Wn(l);
      case 6:
        if (l.tag === 6 && Wn(l), a = qt, n = ge, qt = null, Ge(
          t,
          e,
          l
        ), qt = a, ge = n, qt !== null)
          if (ge)
            try {
              (qt.nodeType === 9 ? qt.body : qt.nodeName === "HTML" ? qt.ownerDocument.body : qt).removeChild(l.stateNode), Ot = !0;
            } catch (u) {
              Rt(
                l,
                e,
                u
              );
            }
          else
            try {
              qt.removeChild(l.stateNode), Ot = !0;
            } catch (u) {
              Rt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        qt !== null && (ge ? (t = qt, Ym(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), gn(t)) : Ym(qt, l.stateNode));
        break;
      case 4:
        a = qt, n = ge, qt = l.stateNode.containerInfo, ge = !0, Ge(
          t,
          e,
          l
        ), qt = a, ge = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Bl(2, l, e), Ct || Bl(4, l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 1:
        Ct || (ue(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Ud(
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
        Ct = (a = Ct) || l.memoizedState !== null, Ge(
          t,
          e,
          l
        ), Ct = a;
        break;
      case 30:
        ue(l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 7:
        Ct || ue(l, e), Ge(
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
  function Fd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        gn(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
    }
  }
  function Wd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        gn(t);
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
  var Xe = null;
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
        oe(e, t, l), de(t), n & 4 && (Bl(3, t, t.return), Fn(3, t), Bl(5, t, t.return));
        break;
      case 1:
        oe(e, t, l), de(t), n & 512 && (Ct || a === null || ue(a, a.return)), n & 64 && It && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Xe, oe(e, t, l), de(t), n & 512 && (Ct || a === null || ue(a, a.return)), n & 4)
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Tn] || a[ee] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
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
            n !== l ? (n === null ? (e = a.stateNode, e === null || Ct || e.parentNode.removeChild(e)) : n.count--, l === null ? It || _f(u, t.type, t.stateNode) : ah(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Us(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        oe(e, t, l), de(t), n & 512 && (Ct || a === null || ue(a, a.return)), a !== null && n & 4 && Us(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = tl, tl = !1, oe(e, t, l), tl = u, de(t), n & 512 && (Ct || a === null || ue(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Da(e, ""), Ot = !0;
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
            l.nodeValue = e, Ot = !0;
          } catch (T) {
            Rt(t, t.return, T);
          }
        }
        break;
      case 3:
        if (Ot = !1, Yi = null, u = Xe, Xe = iu(e.containerInfo), oe(e, t, l), Xe = u, de(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            gn(e.containerInfo);
          } catch (T) {
            Rt(t, t.return, T);
          }
        Xs && (Xs = !1, Id(t)), Ot = !1;
        break;
      case 4:
        n = tl, tl = It, a = yr(), u = Xe, Xe = iu(
          t.stateNode.containerInfo
        ), oe(e, t, l), de(t), Xe = u, Ot && $n && (Si = !0), Ot = a, tl = n;
        break;
      case 12:
        oe(e, t, l), de(t);
        break;
      case 31:
        oe(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 13:
        oe(e, t, l), de(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ni = be()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var s = It, o = Ct, p = tl;
        It = s || u, tl = p || u, Ct = o || i, oe(e, t, l), Ct = o, tl = p, It = s, de(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || It || Ct || (e = i || Ct, l = It, a = Ct, It = u || It, Ct = e, Ll(t, 2), It = l, Ct = a), !u && tl || Vs(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ei(t, l))));
        break;
      case 19:
        oe(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 30:
        n & 512 && (Ct || a === null || ue(a, a.return)), n = yr(), u = $n, i = (l & 335544064) === l, s = t.memoizedProps, $n = i && fl(
          s.default,
          s.update
        ) !== "none", oe(e, t, l), de(t), i && a !== null && Ot && (t.flags |= 4), $n = u, Ot = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ct || a === null || ue(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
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
            gi(
              t,
              o,
              s,
              i
            );
            break;
          case 5:
            var p = l.stateNode;
            l.flags & 32 && (Da(p, ""), l.flags &= -33);
            var T = ws(t);
            gi(
              t,
              T,
              p,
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
        Id(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, vn = !0, e.reset(), vn = !1), t = t.sibling;
      }
  }
  function $a(t, e) {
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
          if (Qs = el = !1, Ld(), $a(e, t), !el && !Si) {
            if (t = Ie, t !== null)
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
          Ie = null;
          break;
        case 5:
          $a(e, t);
          break;
        case 4:
          a = el, el = !1, $a(e, t), el && (Si = !0), el = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ys(t, !1) : $a(e, t));
          break;
        case 30:
          a = el, n = Ld(), el = !1, $a(e, t), el && (t.flags |= 4);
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
          ), ve !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (nn(
            t,
            t.memoizedProps.onUpdate
          ), Ie = n) : n !== null && (n.push.apply(n, Ie), Ie = n), el = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          $a(e, t);
      }
  }
  function ll(t, e) {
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
          Bl(4, l, l.return), Ll(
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
          ue(l, l.return), l.tag !== 5 && l.tag !== 27 || Wn(l), Ll(
            l,
            a
          );
          break;
        case 6:
          Wn(l);
          break;
        case 26:
          ue(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ct || n.parentNode.removeChild(n), Ll(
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
  function Qe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Qe(
            n,
            u,
            l
          ), Fn(4, u);
          break;
        case 1:
          if (Qe(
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
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  xo(p[n], o);
            } catch (T) {
              Rt(a, a.return, T);
            }
          }
          s && i & 64 && Rd(u), $e(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Yd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || wd(u), Qe(
            n,
            u,
            l
          ), s && a === null && i & 4 && Rs(u), $e(u, u.return);
          break;
        case 6:
          wd(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || It || _f(
            iu(o.ownerDocument),
            u.type,
            o
          ), Qe(
            n,
            u,
            l
          ), s && a === null && i & 4 && Rs(u), $e(u, u.return);
          break;
        case 12:
          Qe(
            n,
            u,
            l
          );
          break;
        case 31:
          Qe(
            n,
            u,
            l
          ), s && i & 4 && Fd(n, u);
          break;
        case 13:
          Qe(
            n,
            u,
            l
          ), s && i & 4 && Wd(n, u);
          break;
        case 22:
          u.memoizedState === null && Qe(
            n,
            u,
            l
          ), $e(u, u.return);
          break;
        case 30:
          Qe(
            n,
            u,
            l
          ), $e(u, u.return);
          break;
        case 7:
          $e(u, u.return);
        default:
          Qe(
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
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Hn(l));
  }
  function Js(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Hn(t));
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
        ), u & 2048 && Fn(9, e);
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
        ), n && Qs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Hn(u)));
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
          } catch (p) {
            Rt(e, e.return, p);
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
        ) : In(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && bi(e), i._visibility & 2 ? He(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, Ia(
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
        n && (u = e.alternate, u !== null && (Pe(u.child, !0), Pe(e.child, !0))), He(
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
  function Ia(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, s = l, o = a, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ia(
            u,
            i,
            s,
            o,
            n
          ), Fn(8, i);
          break;
        case 23:
          break;
        case 22:
          var T = i.stateNode;
          i.memoizedState !== null ? T._visibility & 2 ? Ia(
            u,
            i,
            s,
            o,
            n
          ) : In(
            u,
            i
          ) : (T._visibility |= 2, Ia(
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
          Ia(
            u,
            i,
            s,
            o,
            n
          ), n && p & 2048 && Js(i.alternate, i);
          break;
        default:
          Ia(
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
  function In(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            In(l, a), n & 2048 && Ks(
              a.alternate,
              a
            );
            break;
          case 24:
            In(l, a), n & 2048 && Js(a.alternate, a);
            break;
          default:
            In(l, a);
        }
        e = e.sibling;
      }
  }
  var pa = 8192;
  function ba(t, e, l) {
    if (t.subtreeFlags & pa)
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
        ), t.flags & pa && (t.memoizedState !== null ? Xg(
          l,
          Xe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && sh(l, t)));
        break;
      case 5:
        ba(
          t,
          e,
          l
        ), t.flags & pa && (t = t.stateNode, (e & 335544128) === e && sh(l, t));
        break;
      case 3:
      case 4:
        var a = Xe;
        Xe = iu(t.stateNode.containerInfo), ba(
          t,
          e,
          l
        ), Xe = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = pa, pa = 16777216, ba(
          t,
          e,
          l
        ), pa = a) : ba(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & pa) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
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
  function Pn(t) {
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
        Pn(t), t.flags & 2048 && Bl(9, t, t.return);
        break;
      case 3:
        Pn(t);
        break;
      case 12:
        Pn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ti(t)) : Pn(t);
        break;
      default:
        Pn(t);
    }
  }
  function Ti(t) {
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
          Bl(8, e, e.return), Ti(e);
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
    for (; Pt !== null; ) {
      var l = Pt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Bl(8, l, e);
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
  var Yv = {
    getCacheForType: function(t) {
      var e = le(Zt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return le(Zt).controller.signal;
    }
  }, Bv = typeof WeakMap == "function" ? WeakMap : Map, _t = 0, Ht = null, xt = null, Tt = 0, Dt = 0, ze = null, ql = !1, Pa = !1, ks = !1, pl = 0, Qt = 0, Gl = 0, Sa = 0, ji = 0, Ae = 0, tn = 0, tu = null, ye = null, Fs = !1, Ni = 0, um = 0, zi = 1 / 0, Ai = null, Xl = null, Gt = 0, Ve = null, xa = null, al = 0, Ws = 0, $s = null, im = null, en = null, ln = null, an = null, eu = 0, Mi = null;
  function Me() {
    return (_t & 2) !== 0 && Tt !== 0 ? Tt & -Tt : Q.T !== null ? sf() : sr();
  }
  function cm() {
    if (Ae === 0)
      if ((Tt & 536870912) === 0 || bt) {
        var t = Eu;
        Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), Ae = t;
      } else Ae = 536870912;
    return t = ae.current, t !== null && (t.flags |= 32), Ae;
  }
  function nn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Gm(
        sl(t.memoizedProps, l)
      )), ln === null && (ln = []), ln.push(e.bind(null, a));
    }
  }
  function pe(t, e, l) {
    (t === Ht && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (un(t, 0), Ql(
      t,
      Tt,
      Ae,
      !1
    )), En(t, l), ((_t & 2) === 0 || t !== Ht) && (t === Ht && ((_t & 2) === 0 && (Sa |= l), Qt === 4 && Ql(
      t,
      Tt,
      Ae,
      !1
    )), nl(t));
  }
  function sm(t, e, l) {
    if ((_t & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || xn(t, e), n = a ? Gv(t, e) : Ps(t, e, !0), u = a;
    do {
      if (n === 0) {
        Pa && !a && Ql(t, e, 0, !1);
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
              n = tu;
              var o = s.current.memoizedState.isDehydrated;
              if (o && (un(s, i).flags |= 256), i = Ps(
                s,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (ks && !o) {
                  s.errorRecoveryDisabledLanes |= u, Sa |= u, n = 4;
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
          un(t, 0), Ql(t, e, 0, !0);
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
          if ((e & 62914560) === e && (n = Ni + 300 - be(), 10 < n)) {
            if (Ql(
              a,
              e,
              Ae,
              !ql
            ), ju(a, 0, !0) !== 0) break t;
            al = e, a.timeoutHandle = bf(
              fm.bind(
                null,
                a,
                l,
                ye,
                Ai,
                Fs,
                e,
                Ae,
                Sa,
                tn,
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
            Ai,
            Fs,
            e,
            Ae,
            Sa,
            tn,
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
    nl(t);
  }
  function fm(t, e, l, a, n, u, i, s, o, p, T, A, g, x) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, $ = (u & 335544064) === u;
    if (A = null, ($ || V & 8192 || (V & 16785408) === 16785408) && (A = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ke
    }, Ne = null, em(
      e,
      u,
      A
    ), $ && (V = A, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (V.count++, V.waitingForViewTransition = !0, V = fu.bind(V), $.finished.then(V, V))), V = (u & 62914560) === u ? Ni - be() : (u & 4194048) === u ? um - be() : 0, V = Qg(
      A,
      V
    ), V !== null)) {
      al = u, t.cancelPendingCommit = V(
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
          T,
          A,
          null,
          g,
          x
        )
      ), Ql(t, u, i, !p);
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
    e = ar(t, e), e &= ~ji, e &= ~Sa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - xe(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && ur(t, l, e);
  }
  function Oi() {
    return (_t & 6) === 0 ? (lu(0), !1) : !0;
  }
  function Is() {
    if (xt !== null) {
      if (Dt === 0)
        var t = xt.return;
      else
        t = xt, dl = sa = null, is(t), Za = null, Ln = 0, t = xt;
      for (; t !== null; )
        Dd(t.alternate, t), t = t.return;
      xt = null;
    }
  }
  function un(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, fg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), al = 0, Is(), Ht = t, xt = l = rl(t.current, null), Tt = e, Dt = 0, ze = null, ql = !1, Pa = xn(t, e), ks = !1, tn = Ae = ji = Sa = Gl = Qt = 0, ye = tu = null, Fs = !1, pl = ar(t, e), Yu(), l;
  }
  function rm(t, e) {
    gt = null, Q.H = si, e === Va || e === ku ? (e = yo(), Dt = 3) : e === Jc ? (e = yo(), Dt = 4) : Dt = e === xs ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ze = e, xt === null && (Qt = 1, fi(
      t,
      De(e, t.current)
    ));
  }
  function om() {
    var t = ae.current;
    return t === null ? !0 : (Tt & 4194048) === Tt ? se === null : (Tt & 62914560) === Tt || (Tt & 536870912) !== 0 ? t === se : !1;
  }
  function dm() {
    var t = Q.H;
    return Q.H = si, t === null ? si : t;
  }
  function mm() {
    var t = Q.A;
    return Q.A = Yv, t;
  }
  function _i() {
    Qt = 4, ql || (Tt & 4194048) !== Tt && ae.current !== null || (Pa = !0), (Gl & 134217727) === 0 && (Sa & 134217727) === 0 || Ht === null || Ql(
      Ht,
      Tt,
      Ae,
      !1
    );
  }
  function Ps(t, e, l) {
    var a = _t;
    _t |= 2;
    var n = dm(), u = mm();
    (Ht !== t || Tt !== e) && (Ai = null, un(t, e)), e = !1;
    var i = Qt;
    t: do
      try {
        if (Dt !== 0 && xt !== null) {
          var s = xt, o = ze;
          switch (Dt) {
            case 8:
              Is(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var p = Dt;
              if (Dt = 0, ze = null, cn(t, s, o, p), l && Pa) {
                i = 0;
                break t;
              }
              break;
            default:
              p = Dt, Dt = 0, ze = null, cn(t, s, o, p);
          }
        }
        qv(), i = Qt;
        break;
      } catch (T) {
        rm(t, T);
      }
    while (!0);
    return e && t.shellSuspendCounter++, dl = sa = null, _t = a, Q.H = n, Q.A = u, xt === null && (Ht = null, Tt = 0, Yu()), i;
  }
  function qv() {
    for (; xt !== null; ) hm(xt);
  }
  function Gv(t, e) {
    var l = _t;
    _t |= 2;
    var a = dm(), n = mm();
    Ht !== t || Tt !== e ? (Ai = null, zi = be() + 500, un(t, e)) : Pa = xn(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && xt !== null) {
          e = xt;
          var u = ze;
          e: switch (Dt) {
            case 1:
              Dt = 0, ze = null, cn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (vo(u)) {
                Dt = 0, ze = null, vm(e);
                break;
              }
              e = function() {
                Dt !== 2 && Dt !== 9 || Ht !== t || (Dt = 7), nl(t);
              }, u.then(e, e);
              break t;
            case 3:
              Dt = 7;
              break t;
            case 4:
              Dt = 5;
              break t;
            case 7:
              vo(u) ? (Dt = 0, ze = null, vm(e)) : (Dt = 0, ze = null, cn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (xt.tag) {
                case 26:
                  i = xt.memoizedState;
                case 5:
                case 27:
                  var s = xt;
                  if (i ? ih(i) : s.stateNode.complete) {
                    Dt = 0, ze = null;
                    var o = s.sibling;
                    if (o !== null) xt = o;
                    else {
                      var p = s.return;
                      p !== null ? (xt = p, Ci(p)) : xt = null;
                    }
                    break e;
                  }
              }
              Dt = 0, ze = null, cn(t, e, u, 5);
              break;
            case 6:
              Dt = 0, ze = null, cn(t, e, u, 6);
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
    return dl = sa = null, Q.H = a, Q.A = n, _t = l, xt !== null ? 0 : (Ht = null, Tt = 0, Yu(), Qt);
  }
  function Xv() {
    for (; xt !== null && !u0(); )
      hm(xt);
  }
  function hm(t) {
    var e = _d(t.alternate, t, pl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : xt = e;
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
          Tt
        );
        break;
      case 11:
        e = Td(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Tt
        );
        break;
      case 5:
        is(e);
        var a = e;
        a === $t && (bt ? (Qu(a), a.tag === 5 && a.stateNode != null && (Bt = a.stateNode)) : (Qu(a), bt = !0));
      default:
        Dd(l, e), e = xt = ao(e, pl), e = _d(l, e, pl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : xt = e;
  }
  function cn(t, e, l, a) {
    dl = sa = null, is(e), Za = null, Ln = 0;
    var n = e.return;
    try {
      if (Ov(
        t,
        n,
        e,
        l,
        Tt
      )) {
        Qt = 1, fi(
          t,
          De(l, t.current)
        ), xt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw xt = n, u;
      Qt = 1, fi(
        t,
        De(l, t.current)
      ), xt = null;
      return;
    }
    e.flags & 32768 ? (bt || a === 1 ? t = !0 : Pa || (Tt & 536870912) !== 0 ? t = !1 : (ql = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ae.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gm(e, t)) : Ci(e);
  }
  function Ci(t) {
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
        pl
      );
      if (l !== null) {
        xt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        xt = e;
        return;
      }
      xt = e = t;
    } while (e !== null);
    Qt === 0 && (Qt = 5);
  }
  function gm(t, e) {
    do {
      var l = Uv(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, xt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        xt = t;
        return;
      }
      xt = t = l;
    } while (t !== null);
    Qt = 6, xt = null;
  }
  function ym(t, e, l, a, n, u, i, s, o, p, T, A) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Gt !== 0);
    if ((_t & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Ht && (xt = Ht = null, Tt = 0), xa = e, Ve = t, al = l, $s = n, im = a, Qv(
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
    ), ln = null, (l & 335544064) === l ? (an = yv(t), a = 10262) : (an = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Fv(Su, function() {
      return af(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = Q.T, Q.T = null, n = ft.p, ft.p = 2, u = _t, _t |= 4;
      try {
        wv(t, e, l);
      } finally {
        _t = u, ft.p = n, Q.T = a;
      }
    }
    Gt = 1, yi ? en = vg(
      i,
      t.containerInfo,
      an,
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
      var e = Ve.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Zv() {
    Gt === 3 && (Gt = 0, Pd(xa, Ve), Gt = 4);
  }
  function tf() {
    if (Gt === 1) {
      Gt = 0;
      var t = Ve, e = xa, l = al, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = Q.T, Q.T = null;
        var n = ft.p;
        ft.p = 2;
        var u = _t;
        _t |= 4;
        try {
          $n = Si = !1, $d(e, t, l), l = gf;
          var i = Jr(t.containerInfo), s = l.focusedElem, o = l.selectionRange;
          if (i !== s && s && s.ownerDocument && Kr(
            s.ownerDocument.documentElement,
            s
          )) {
            if (o !== null && Oc(s)) {
              var p = o.start, T = o.end;
              if (T === void 0 && (T = p), "selectionStart" in s)
                s.selectionStart = p, s.selectionEnd = Math.min(
                  T,
                  s.value.length
                );
              else {
                var A = s.ownerDocument || document, g = A && A.defaultView || window;
                if (g.getSelection) {
                  var x = g.getSelection(), V = s.textContent.length, $ = Math.min(o.start, V), yt = o.end === void 0 ? $ : Math.min(o.end, V);
                  !x.extend && $ > yt && (i = yt, yt = $, $ = i);
                  var y = Zr(
                    s,
                    $
                  ), h = Zr(
                    s,
                    yt
                  );
                  if (y && h && (x.rangeCount !== 1 || x.anchorNode !== y.node || x.anchorOffset !== y.offset || x.focusNode !== h.node || x.focusOffset !== h.offset)) {
                    var S = A.createRange();
                    S.setStart(y.node, y.offset), x.removeAllRanges(), $ > yt ? (x.addRange(S), x.extend(h.node, h.offset)) : (S.setEnd(h.node, h.offset), x.addRange(S));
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
          vn = !!vf, gf = vf = null;
        } finally {
          _t = u, ft.p = n, Q.T = a;
        }
      }
      t.current = e, Gt = 2;
    }
  }
  function ef() {
    if (Gt === 2) {
      Gt = 0;
      var t = Ve, e = xa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = Q.T, Q.T = null;
        var a = ft.p;
        ft.p = 2;
        var n = _t;
        _t |= 4;
        try {
          Zd(t, e.alternate, e);
        } finally {
          _t = n, ft.p = a, Q.T = l;
        }
      }
      Gt = 3;
    }
  }
  function lf() {
    if (Gt === 4 || Gt === 3) {
      Gt = 0;
      var t = en;
      en = null, i0();
      var e = Ve, l = xa, a = al, n = im, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Gt = 5 : (Gt = 0, xa = Ve = null, pm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Xl = null), oc(a), l = l.stateNode, Se && typeof Se.onCommitFiberRoot == "function")
        try {
          Se.onCommitFiberRoot(
            Sn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = Q.T, u = ft.p, ft.p = 2, Q.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          Q.T = l, ft.p = u;
        }
      }
      if (n = ln, i = an, an = null, n !== null && (ln = null, i === null && (i = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (al & 3) !== 0 && Di(), nl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Mi ? eu++ : (eu = 0, Mi = e) : (eu = 0, Mi = null), lu(0);
    }
  }
  function pm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Hn(e)));
  }
  function Di() {
    return en !== null && (en.skipTransition(), en = null), tf(), ef(), lf(), af();
  }
  function af() {
    if (Gt !== 5) return !1;
    var t = Ve, e = Ws;
    Ws = 0;
    var l = oc(al), a = Q.T, n = ft.p;
    try {
      ft.p = 32 > l ? 32 : l, Q.T = null, l = $s, $s = null;
      var u = Ve, i = al;
      if (Gt = 0, xa = Ve = null, al = 0, (_t & 6) !== 0) throw Error(r(331));
      var s = _t;
      if (_t |= 4, am(u.current), tm(
        u,
        u.current,
        i,
        l
      ), _t = s, lu(0, !1), Se && typeof Se.onPostCommitFiberRoot == "function")
        try {
          Se.onPostCommitFiberRoot(Sn, u);
        } catch {
        }
      return !0;
    } finally {
      ft.p = n, Q.T = a, pm(t, e);
    }
  }
  function bm(t, e, l) {
    e = De(l, e), e = Ss(t.stateNode, e, 2), t = Ul(t, e, 2), t !== null && (En(t, 2), nl(t));
  }
  function Rt(t, e, l) {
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
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xl === null || !Xl.has(a))) {
            t = De(l, t), l = vd(2), a = Ul(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), En(a, 2), nl(a));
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
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ht === t && (Tt & l) === l && ((Qt === 4 || Qt === 3 && (Tt & 62914560) === Tt && 300 > be() - Ni) && (_t & 2) === 0 ? un(t, 0) : ji |= l, tn === Tt && (tn = 0)), nl(t);
  }
  function Sm(t, e) {
    e === 0 && (e = nr()), t = ua(t, e), t !== null && (En(t, e), nl(t));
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
  var sn = null, fn = null, uf = !1, Ri = !1, cf = !1, Vl = 0;
  function nl(t) {
    t !== fn && t.next === null && (fn === null ? sn = fn = t : fn = fn.next = t), Ri = !0, uf || (uf = !0, $v());
  }
  function lu(t, e) {
    if (!cf && Ri) {
      cf = !0;
      do
        for (var l = !1, a = sn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - xe(42 | t) + 1) - 1, u &= n & ~(i & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, jm(a, u));
          } else
            u = Tt, u = ju(
              a,
              a === Ht ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || xn(a, u) || (l = !0, jm(a, u));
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
    Vl !== 0 && sg() && (t = Vl);
    for (var e = be(), l = null, a = sn; a !== null; ) {
      var n = a.next, u = Em(a, e);
      u === 0 ? (a.next = null, l === null ? sn = n : l.next = n, n === null && (fn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ri = !0)), a = n;
    }
    Gt !== 0 && Gt !== 5 || lu(t), Vl !== 0 && (Vl = 0);
  }
  function Em(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - xe(u), s = 1 << i, o = n[i];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[i] = h0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Ht, l = Tt, l = ju(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && sc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || xn(t, l)) {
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
    if (Gt !== 0 && Gt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Di() && t.callbackNode !== l)
      return null;
    var a = Tt;
    return a = ju(
      t,
      t === Ht ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (sm(t, a, e), Em(t, be()), t.callbackNode != null && t.callbackNode === l ? Tm.bind(null, t) : null);
  }
  function jm(t, e) {
    if (Di()) return null;
    sm(t, e, !0);
  }
  function $v() {
    rg(function() {
      (_t & 6) !== 0 ? cc(
        tr,
        Wv
      ) : xm();
    });
  }
  function sf() {
    if (Vl === 0) {
      var t = oa;
      t === 0 && (t = xu, xu <<= 1, (xu & 261888) === 0 && (xu = 256)), Vl = t;
    }
    return Vl;
  }
  function Nm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ou(t);
  }
  function Iv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Nm(
        (n[me] || null).action
      ), i = a.submitter;
      i && (e = (e = i[me] || null) ? Nm(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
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
    qe(
      Pv,
      "on" + tg
    );
  }
  qe(Wr, "onAnimationEnd"), qe($r, "onAnimationIteration"), qe(Ir, "onAnimationStart"), qe("dblclick", "onDoubleClick"), qe("focusin", "onFocus"), qe("focusout", "onBlur"), qe(fv, "onTransitionRun"), qe(rv, "onTransitionStart"), qe(ov, "onTransitionCancel"), qe(Pr, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), la(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), la(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), la("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), la(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var au = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), eg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(au)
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
            } catch (T) {
              Hu(T);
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
            } catch (T) {
              Hu(T);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function Et(t, e) {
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
  var Ui = "_reactListening" + Math.random().toString(36).slice(2);
  function df(t) {
    if (!t[Ui]) {
      t[Ui] = !0, mr.forEach(function(l) {
        l !== "selectionchange" && (eg.has(l) || of(l, !1, t), of(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ui] || (e[Ui] = !0, of("selectionchange", !1, e));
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
            if (i = ea(s), i === null) return;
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
      var p = u, T = yc(l), A = [];
      t: {
        var g = to.get(t);
        if (g !== void 0) {
          var x = Ru, V = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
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
          var $ = (e & 4) !== 0, yt = !$ && (t === "scroll" || t === "scrollend"), y = $ ? g !== null ? g + "Capture" : null : g;
          $ = [];
          for (var h = p, S; h !== null; ) {
            var z = h;
            if (S = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || S === null || y === null || (z = Nn(h, y), z != null && $.push(
              nu(h, z, S)
            )), yt) break;
            h = h.return;
          }
          0 < $.length && (g = new x(
            g,
            V,
            null,
            l,
            T
          ), A.push({ event: g, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (x = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", x && l !== gc && (V = l.relatedTarget || l.fromElement) && (ea(V) || V[Aa]))
            break t;
          (g || x) && (V = T.window === T ? T : (x = T.ownerDocument) ? x.defaultView || x.parentWindow : window, g ? (x = l.relatedTarget || l.toElement, g = p, x = x ? ea(x) : null, x !== null && (yt = M(x), $ = x.tag, x !== yt || $ !== 5 && $ !== 27 && $ !== 6) && (x = null)) : (g = null, x = p), g !== x && ($ = Or, z = "onMouseLeave", y = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && ($ = Cr, z = "onPointerLeave", y = "onPointerEnter", h = "pointer"), yt = g == null ? V : jn(g), S = x == null ? V : jn(x), V = new $(
            z,
            h + "leave",
            g,
            l,
            T
          ), V.target = yt, V.relatedTarget = S, z = null, ea(T) === p && ($ = new $(
            y,
            h + "enter",
            x,
            l,
            T
          ), $.target = S, $.relatedTarget = yt, z = $), yt = z, $ = g && x ? St(
            g,
            x,
            lg
          ) : null, g !== null && Mm(
            A,
            V,
            g,
            $,
            !1
          ), x !== null && yt !== null && Mm(
            A,
            yt,
            x,
            $,
            !0
          )));
        }
        t: {
          if (g = p ? jn(p) : window, x = g.nodeName && g.nodeName.toLowerCase(), x === "select" || x === "input" && g.type === "file")
            var W = Lr;
          else if (Yr(g))
            if (qr)
              W = iv;
            else {
              W = nv;
              var jt = av;
            }
          else
            x = g.nodeName, !x || x.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? p && vc(p.elementType) && (W = Lr) : W = uv;
          if (W && (W = W(t, p))) {
            Br(
              A,
              W,
              l,
              T
            );
            break t;
          }
          jt && jt(t, g, p);
        }
        switch (jt = p ? jn(p) : window, t) {
          case "focusin":
            (Yr(jt) || jt.contentEditable === "true") && (Ha = jt, _c = p, Rn = null);
            break;
          case "focusout":
            Rn = _c = Ha = null;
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
        var ct;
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
          wa ? wr(t, l) && (dt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (dt = "onCompositionStart");
        dt && (Dr && l.locale !== "ko" && (wa || dt !== "onCompositionStart" ? dt === "onCompositionEnd" && wa && (ct = Ar()) : (Nl = T, Sc = "value" in Nl ? Nl.value : Nl.textContent, wa = !0)), jt = wi(p, dt), 0 < jt.length && (dt = new _r(
          dt,
          t,
          null,
          l,
          T
        ), A.push({ event: dt, listeners: jt }), ct ? dt.data = ct : (ct = Hr(l), ct !== null && (dt.data = ct)))), (ct = I0 ? P0(t, l) : tv(t, l)) && (dt = wi(p, "onBeforeInput"), 0 < dt.length && (jt = new _r(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), A.push({
          event: jt,
          listeners: dt
        }), jt.data = ct)), Iv(
          A,
          t,
          p,
          l,
          T
        );
      }
      zm(A, e);
    });
  }
  function nu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function wi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Nn(t, l), n != null && a.unshift(
        nu(t, n, u)
      ), n = Nn(t, e), n != null && a.push(
        nu(t, n, u)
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
      s !== 5 && s !== 26 && s !== 27 || p === null || (o = p, n ? (p = Nn(l, u), p != null && i.unshift(
        nu(l, p, o)
      )) : n || (p = Nn(l, u), p != null && i.push(
        nu(l, p, o)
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
          e === "body" || e === "textarea" && a === "" || Da(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Da(t, "" + a);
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
        a = Ou(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = ke);
        return;
      case "onScroll":
        a != null && Et("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Et("scrollend", t);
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
        Et("beforetoggle", t), Et("toggle", t), Au(t, "popover", a);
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
          l = T0.get(l) || l, Au(t, l, a);
        else return;
    }
    Ot = !0;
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
        if (typeof a == "string") Da(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Da(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Et("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Et("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ke);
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
            Ot = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Au(t, l, a);
          }
        return;
    }
    Ot = !0;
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
        Et("error", t), Et("load", t);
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
        Et("invalid", t);
        var s = u = i = n = null, o = null, p = null;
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
                  p = T;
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
          p,
          i,
          n,
          !1
        );
        return;
      case "select":
        Et("invalid", t), a = i = u = null;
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
        e = u, l = i, t.multiple = !!a, e != null ? Ca(t, !!a, e, !1) : l != null && Ca(t, !!a, l, !0);
        return;
      case "textarea":
        Et("invalid", t), u = n = a = null;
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
        Et("beforetoggle", t), Et("toggle", t), Et("cancel", t), Et("close", t);
        break;
      case "iframe":
      case "object":
        Et("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < au.length; a++)
          Et(au[a], t);
        break;
      case "image":
        Et("error", t), Et("load", t);
        break;
      case "details":
        Et("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Et("error", t), Et("load", t);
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
                Ut(t, e, p, a, l, null);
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
        var n = null, u = null, i = null, s = null, o = null, p = null, T = null;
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
                x !== A && (Ot = !0), u = x;
                break;
              case "name":
                x !== A && (Ot = !0), n = x;
                break;
              case "checked":
                x !== A && (Ot = !0), p = x;
                break;
              case "defaultChecked":
                x !== A && (Ot = !0), T = x;
                break;
              case "value":
                x !== A && (Ot = !0), i = x;
                break;
              case "defaultValue":
                x !== A && (Ot = !0), s = x;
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
          p,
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
                u !== o && (Ot = !0), g = u;
                break;
              case "defaultValue":
                u !== o && (Ot = !0), s = u;
                break;
              case "multiple":
                u !== o && (Ot = !0), i = u;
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
        e = s, l = i, a = x, g != null ? Ca(t, !!l, g, !1) : !!a != !!l && (e != null ? Ca(t, !!l, e, !0) : Ca(t, !!l, l ? [] : "", !1));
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
                n !== u && (Ot = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (Ot = !0), x = n;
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
          g = a[o], x = l[o], a.hasOwnProperty(o) && g !== x && (g != null || x != null) && (o === "selected" ? (g !== x && (Ot = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ut(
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
          g = l[$], l.hasOwnProperty($) && g != null && !a.hasOwnProperty($) && Ut(t, e, $, null, a, g);
        for (p in a)
          if (g = a[p], x = l[p], a.hasOwnProperty(p) && g !== x && (g != null || x != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, e));
                break;
              default:
                Ut(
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
          for (var yt in l)
            g = l[yt], l.hasOwnProperty(yt) && g !== void 0 && !a.hasOwnProperty(yt) && hf(
              t,
              e,
              yt,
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
            var o = l[a], p = o.startTime;
            if (p > s) break;
            var T = o.transferSize, A = o.initiatorType;
            T && Cm(A) && (o = o.responseEnd, i += T * (o < s ? 1 : (s - p) / (o - p)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var vf = null, gf = null;
  function uu(t) {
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
    return l = uu(
      l
    ).createElement(t), l[ee] = a, l[me] = e, ie(l, t, e), Wt(l), l;
  }
  function yf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var pf = null;
  function sg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === pf ? !1 : (pf = t, !0) : (pf = null, !1);
  }
  var bf = typeof setTimeout == "function" ? setTimeout : void 0, fg = typeof clearTimeout == "function" ? clearTimeout : void 0, wm = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bf, rg = typeof queueMicrotask == "function" ? queueMicrotask : typeof wm < "u" ? function(t) {
    return wm.resolve(null).then(t).catch(og);
  } : bf;
  function og(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Zl(t) {
    return t === "head";
  }
  function Ym(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), gn(e);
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
            u[Tn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Af(t.ownerDocument.body);
      l = n;
    } while (l);
    gn(e);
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
      var T = p.startViewTransition({
        update: function() {
          var g = p.defaultView, x = g.navigation && g.navigation.transition, V = p.fonts.status;
          a();
          var $ = [];
          if (V === "loaded" && (mg(p), p.fonts.status === "loading" && $.push(p.fonts.ready)), V = $.length, t !== null)
            for (var yt = t.suspenseyImages, y = 0, h = 0; h < yt.length; h++) {
              var S = yt[h];
              if (!S.complete) {
                var z = S.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < g.innerHeight && z.left < g.innerWidth) {
                  if (y += ch(S), y > Bi) {
                    $.length = V;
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
              new Promise(function(W) {
                return setTimeout(W, 500);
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
      p.__reactViewTransition = T;
      var A = [];
      return T.ready.then(
        function() {
          for (var g = p.documentElement.getAnimations({
            subtree: !0
          }), x = 0; x < g.length; x++) {
            var V = g[x], $ = V.effect, yt = $.pseudoElement;
            if (yt != null && yt.startsWith("::view-transition")) {
              A.push(V), V = $.getKeyframes();
              for (var y = yt = void 0, h = !0, S = 0; S < V.length; S++) {
                var z = V[S], W = z.width;
                if (yt === void 0) yt = W;
                else if (yt !== W) {
                  h = !1;
                  break;
                }
                if (W = z.height, y === void 0) y = W;
                else if (y !== W) {
                  h = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              h && yt !== void 0 && y !== void 0 && ($.setKeyframes(V), h = getComputedStyle(
                $.target,
                $.pseudoElement
              ), h.width !== yt || h.height !== y) && (h = V[0], h.width = yt, h.height = y, h = V[V.length - 1], h.width = yt, h.height = y, $.setKeyframes(V));
            }
          }
          i();
        },
        function(g) {
          p.__reactViewTransition === T && (p.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && o(g);
          } finally {
            a(), n(), i();
          }
        }
      ), T.finished.finally(function() {
        for (var g = 0; g < A.length; g++)
          A[g].cancel();
        p.__reactViewTransition === T && (p.__reactViewTransition = null), s();
      }), T;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Ea(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Ea.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : P({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Ea.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Ea.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Gm(t) {
    return {
      name: t,
      group: new Ea("group", t),
      imagePair: new Ea("image-pair", t),
      old: new Ea("old", t),
      new: new Ea("new", t)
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
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = rn(l), u.push({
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
    return ut(t).addEventListener(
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
      n = rn(n.optionsOrUseCapture), m(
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
    return ut(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function rn(t) {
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
            rn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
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
    return t.tag === 6 ? !1 : (t = ut(t), Og(t, e));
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
    t !== null && (t = ut(t), t = uu(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      pg,
      t,
      void 0,
      void 0
    ));
  };
  function pg(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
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
    return t.tag === 6 || (t = ut(t), e.observe(t)), !1;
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
      for (var l = e = 0; l < Ze.length; l++) {
        var a = Ze[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ze[e++] = a;
      }
      Ze.length = e;
    }
  };
  function Sg(t, e) {
    return t.tag === 6 || (t = ut(t), e.unobserve(t)), !1;
  }
  var Ze = [], Ef = !1;
  function xg(t, e, l) {
    Ze.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ef || (Ef = !0, _g(function() {
      Ef = !1;
      var a = Ze;
      Ze = [];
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
      t = ut(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Oe.prototype.getRootNode = function(t) {
    var e = E(
      this._fragmentFiber
    );
    return e === null ? this : ut(e).getRootNode(t);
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
    var a = ut(e);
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = R(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = ut(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = ut(l[0]), n = ut(l[l.length - 1]);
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
    var u = ea(n);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = St(
      l,
      u,
      at
    ), e === null ? e = !1 : (m(
      e,
      !0,
      J,
      u,
      l
    ), u = j, j = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = St(
      a,
      u,
      at
    ), e === null ? e = !1 : (m(
      e,
      !0,
      Z,
      u,
      a
    ), u = j, I = j = null, e = u !== null)), e) : !1;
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
      var a = R(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || E(this._fragmentFiber) : a[0] || a[1], a === null) return;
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
  function jg(t, e) {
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
          rn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, s = 0; s < Ze.length; s++) {
        var o = Ze[s];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (Ze[i++] = o);
      }
      Ze.length = i, u.observe(t);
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
          rn(n.optionsOrUseCapture)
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
      if (t = Ye(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Ag(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ye(t.nextSibling), t === null)) return null;
    return t;
  }
  function km(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ye(t.nextSibling), t === null)) return null;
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
  function Ye(t) {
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
            return Ye(t.nextSibling);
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
    switch (e = uu(l), t) {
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
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ke && (t.onclick = null), zu(t);
  }
  function Af(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    zu(t);
  }
  var Be = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Set();
  function iu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var bl = ft.d;
  ft.d = {
    f: Cg,
    r: Dg,
    D: Rg,
    C: Ug,
    L: wg,
    m: Hg,
    X: Bg,
    S: Yg,
    M: Lg
  };
  function Cg() {
    var t = bl.f(), e = Oi();
    return t || e;
  }
  function Dg(t) {
    var e = Ma(t);
    e !== null && e.tag === 5 && e.type === "form" ? ed(e) : bl.r(t);
  }
  var on = typeof document > "u" ? null : document;
  function th(t, e, l) {
    var a = on;
    if (a && typeof e == "string" && e) {
      var n = _e(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Pm.has(n) || (Pm.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ie(e, "link", t), Wt(e), a.head.appendChild(e)));
    }
  }
  function Rg(t) {
    bl.D(t), th("dns-prefetch", t, null);
  }
  function Ug(t, e) {
    bl.C(t, e), th("preconnect", t, e);
  }
  function wg(t, e, l) {
    bl.L(t, e, l);
    var a = on;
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
          u = dn(t);
          break;
        case "script":
          u = mn(t);
      }
      if (!(Be.has(u) || (t = P(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Be.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(cu(u)) || e === "script" && a.querySelector(su(u))))) {
        var i = a.createElement("link");
        ie(i, "link", t), e === "style" && (i[Nu] = !0, i.onload = i.onerror = function() {
          dr(i);
        }), Wt(i), a.head.appendChild(i);
      }
    }
  }
  function Hg(t, e) {
    bl.m(t, e);
    var l = on;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + _e(a) + '"][href="' + _e(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = mn(t);
      }
      if (!Be.has(u) && (t = P({ rel: "modulepreload", href: t }, e), Be.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(su(u)))
              return;
        }
        a = l.createElement("link"), ie(a, "link", t), Wt(a), l.head.appendChild(a);
      }
    }
  }
  function Yg(t, e, l) {
    bl.S(t, e, l);
    var a = on;
    if (a && t) {
      var n = Oa(a).hoistableStyles, u = dn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var s = { loading: 0, preload: null };
        if (i = a.querySelector(
          cu(u)
        ))
          s.loading = 5;
        else {
          t = P(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Be.get(u)) && Mf(t, l);
          var o = i = a.createElement("link");
          Wt(o), ie(o, "link", t), o._p = new Promise(function(p, T) {
            o.onload = p, o.onerror = T;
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
    bl.X(t, e);
    var l = on;
    if (l && t) {
      var a = Oa(l).hoistableScripts, n = mn(t), u = a.get(n);
      u || (u = l.querySelector(su(n)), u || (t = P({ src: t, async: !0 }, e), (e = Be.get(n)) && Of(t, e), u = l.createElement("script"), Wt(u), ie(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Lg(t, e) {
    bl.M(t, e);
    var l = on;
    if (l && t) {
      var a = Oa(l).hoistableScripts, n = mn(t), u = a.get(n);
      u || (u = l.querySelector(su(n)), u || (t = P({ src: t, async: !0, type: "module" }, e), (e = Be.get(n)) && Of(t, e), u = l.createElement("script"), Wt(u), ie(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function eh(t, e, l, a) {
    var n = (n = El.current) ? iu(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = dn(l.href), e = Oa(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = dn(l.href);
          var u = Oa(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            cu(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Be.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Be.set(t, u)), qg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = mn(l), e = Oa(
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
  function dn(t) {
    return 'href="' + _e(t) + '"';
  }
  function cu(t) {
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
      e = t.createElement("link"), e[Nu] = !0, e.onload = e.onerror = dr.bind(null, e), ie(e, "link", l), Wt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function mn(t) {
    return '[src="' + _e(t) + '"]';
  }
  function su(t) {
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
          var n = P({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Wt(a), ie(a, "style", n), Hi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = dn(l.href);
          var u = t.querySelector(
            cu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Wt(u), u;
          a = lh(l), (n = Be.get(n)) && Mf(a, n), u = (t.ownerDocument || t).createElement("link"), Wt(u);
          var i = u;
          return i._p = new Promise(function(s, o) {
            i.onload = s, i.onerror = o;
          }), ie(u, "link", a), e.state.loading |= 4, Hi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = mn(l.src), (n = t.querySelector(
            su(u)
          )) ? (e.instance = n, Wt(n), n) : (a = l, (n = Be.get(u)) && (a = P({}, l), Of(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Wt(n), ie(n, "link", a), t.head.appendChild(n), e.instance = n);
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
      if (!(u[Tn] || u[ee] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
        var n = dn(a.href), u = e.querySelector(
          cu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = fu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Wt(u);
          return;
        }
        u = e.ownerDocument || e, a = lh(a), (n = Be.get(n)) && Mf(a, n), u = u.createElement("link"), Wt(u);
        var i = u;
        i._p = new Promise(function(s, o) {
          i.onload = s, i.onerror = o;
        }), ie(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = fu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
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
  function fu() {
    this.count--, fh(this);
  }
  function Vg() {
    this.imgCount--, fh(this);
  }
  var Li = null;
  function qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Li = /* @__PURE__ */ new Map(), e.forEach(Zg, t), Li = null, fu.call(t));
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
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = fu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var hn = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: Le,
    _currentValue2: Le,
    _threadCount: 0
  };
  function Kg(t, e, l, a, n, u, i, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fc(0), this.hiddenUpdates = fc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rh(t, e, l, a, n, u, i, s, o, p, T, A) {
    return t = new Kg(
      t,
      e,
      l,
      i,
      o,
      p,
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
    return t ? (t = La, t) : La;
  }
  function dh(t, e, l, a, n, u) {
    n = oh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Rl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ul(t, a, e), l !== null && (pe(l, t, e), qn(l, t, e));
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
      var e = ua(t, 67108864);
      e !== null && pe(e, t, 67108864), Cf(t, 67108864);
    }
  }
  function vh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Me();
      e = rc(e);
      var l = ua(t, e);
      l !== null && pe(l, t, e), Cf(t, e);
    }
  }
  var vn = !0;
  function Jg(t, e, l, a) {
    var n = Q.T;
    Q.T = null;
    var u = ft.p;
    try {
      ft.p = 2, Df(t, e, l, a);
    } finally {
      ft.p = u, Q.T = n;
    }
  }
  function kg(t, e, l, a) {
    var n = Q.T;
    Q.T = null;
    var u = ft.p;
    try {
      ft.p = 8, Df(t, e, l, a);
    } finally {
      ft.p = u, Q.T = n;
    }
  }
  function Df(t, e, l, a) {
    if (vn) {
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
          var u = Ma(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = ta(u.pendingLanes);
                  if (i !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - xe(i);
                      s.entanglements[1] |= o, i &= ~o;
                    }
                    nl(u), (_t & 6) === 0 && (zi = be() + 500, lu(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = ua(u, 2), s !== null && pe(s, u, 2), Oi(), Cf(u, 2);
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
    return t = yc(t), Uf(t);
  }
  var Gi = null;
  function Uf(t) {
    if (Gi = null, t = ea(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = H(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = w(e), t !== null) return t;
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
  var wf = !1, Kl = null, Jl = null, kl = null, ru = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Map(), Fl = [], Fg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
        ru.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ou.delete(e.pointerId);
    }
  }
  function du(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Ma(e), e !== null && hh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Wg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Kl = du(
          Kl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Jl = du(
          Jl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return kl = du(
          kl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return ru.set(
          u,
          du(
            ru.get(u) || null,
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
          du(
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
  function ph(t) {
    var e = ea(t.target);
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
          if (e = w(l), e !== null) {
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
        return e = Ma(l), e !== null && hh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function bh(t, e, l) {
    Xi(t) && l.delete(e);
  }
  function $g() {
    wf = !1, Kl !== null && Xi(Kl) && (Kl = null), Jl !== null && Xi(Jl) && (Jl = null), kl !== null && Xi(kl) && (kl = null), ru.forEach(bh), ou.forEach(bh);
  }
  function Qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, wf || (wf = !0, f.unstable_scheduleCallback(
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
            if (Uf(a || l) === null)
              continue;
            break;
          }
          var u = Ma(l);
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
  function gn(t) {
    function e(o) {
      return Qi(o, t);
    }
    Kl !== null && Qi(Kl, t), Jl !== null && Qi(Jl, t), kl !== null && Qi(kl, t), ru.forEach(e), ou.forEach(e);
    for (var l = 0; l < Fl.length; l++) {
      var a = Fl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Fl.length && (l = Fl[0], l.blockedOn === null); )
      ph(l), l.blockedOn === null && Fl.shift();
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
  Zi.prototype.render = Hf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = Me();
    dh(l, a, t, e, null, null);
  }, Zi.prototype.unmount = Hf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      dh(t.current, 2, null, t, null, null), Oi(), e[Aa] = null;
    }
  };
  function Zi(t) {
    this._internalRoot = t;
  }
  Zi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = sr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Fl.length && e !== 0 && e < Fl[l].priority; l++) ;
      Fl.splice(l, 0, t), l === 0 && ph(t);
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
  ft.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = q(e), t = t !== null ? D(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Ig = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ki = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ki.isDisabled && Ki.supportsFiber)
      try {
        Sn = Ki.inject(
          Ig
        ), Se = Ki;
      } catch {
      }
  }
  return hu.createRoot = function(t, e) {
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
    ), t[Aa] = e.current, df(t), new Hf(e);
  }, hu.hydrateRoot = function(t, e, l) {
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
    ), e.context = oh(null), l = e.current, a = Me(), a = rc(a), n = Rl(a), n.callback = null, Ul(l, n, a), l = a, e.current.lanes = l, En(e, l), nl(e), t[Aa] = e.current, df(t), new Zi(e);
  }, hu.version = "19.3.1", hu;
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
  const f = Wf(), [v, b] = U.useState(() => Qh("dissolve") !== "false"), r = U.useRef(!1);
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
      Zf = Zf === "light" ? "dark" : "light", Kf.forEach((q) => q());
    };
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H();
      return;
    }
    r.current = !0;
    const w = dy(M.getBoundingClientRect()), Y = document.startViewTransition(() => fy.flushSync(H));
    try {
      await Y.ready, document.documentElement.animate(w, {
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
  return [f, N, v, b];
}
function dy(f) {
  const v = innerWidth, b = innerHeight, r = Math.max(18, Math.ceil(Math.max(v, b) / 52)), N = f.left + f.width / 2, M = f.top + f.height / 2, H = Math.hypot(Math.max(N, v - N), Math.max(M, b - M)), w = 26, Y = Array.from(
    { length: Math.ceil(b / r) },
    (q, D) => Array.from({ length: Math.ceil(v / r) }, (m, E) => {
      const G = Math.hypot(
        (E + 0.5) * r - N,
        (D + 0.5) * r - M
      );
      return Math.min(1, 0.74 * G / H + 0.26 * Math.random());
    })
  );
  return Array.from({ length: w + 1 }, (q, D) => {
    let m = "M0 0Z";
    return Y.forEach((E, G) => {
      let R = -1;
      for (let X = 0; X <= E.length; X++)
        X < E.length && E[X] <= D / w ? R < 0 && (R = X) : R >= 0 && (m += "M" + R * r + " " + G * r + "H" + X * r + "v" + r + "H" + R * r + "Z", R = -1);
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
  const v = Wf(), b = U.useRef(null);
  return U.useEffect(() => {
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
function vy(f, v, b) {
  const r = f.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, H = !1, w, Y, q = 0;
  const D = [0, 1].map((L) => Array.from({ length: L ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function m(L, ot) {
    const k = ot === 1;
    r.strokeStyle = k ? "#aadfff55" : "#86bfff33", r.lineWidth = k ? 1.7 : 1, r.beginPath();
    for (const [et, it, Mt] of D[ot]) {
      const F = (it + L * ((k ? 750 : 330) + Mt * 130)) % 1e3, rt = et - F * 0.21, O = (k ? 25 : 10) + Mt * 9;
      r.moveTo(rt, F), r.lineTo(rt - O * 0.21, F + O);
    }
    if (r.stroke(), r.lineWidth = 1, !!k)
      for (let et = 0; et < 16; et++) {
        const it = (L * 2.8 + et * 0.731) % 1;
        if (it > 0.56) continue;
        const Mt = 154 + et * 67 % 352, F = 854 - (Mt - 154) * 0.035;
        for (const rt of [-1, 1]) R(Mt + rt * it * 12, F - 65 * it * (0.56 - it), 3, 2, "#c1eaff99");
      }
  }
  function E(L) {
    for (let ot = 0; ot < 26; ot++) {
      const k = 26 + ot % 5 * 7, et = L * 1.6 + ot * 3, it = (ot * 173 + L * k) % 980, Mt = (ot * 719 + L * k * 1.5) % 1760 + Math.sin(et) * 13 - 44, F = 2 + Math.abs(Math.cos(et)) * 6;
      R(Mt, it, F, 4, "#ea7586bb"), R(Mt + 2, it - 2, F * 0.6, 3, "#ffced3");
    }
  }
  let G = -1;
  function R(L, ot, k, et, it) {
    r.fillStyle = it, r.fillRect(Math.round(L), Math.round(ot), Math.round(k), Math.round(et));
  }
  function X(L, ot, k, et) {
    const it = r.createRadialGradient(L, ot, 0, L, ot, k);
    it.addColorStop(0, et), it.addColorStop(1, "transparent"), r.fillStyle = it, r.fillRect(L - k, ot - k, k * 2, k * 2);
  }
  function ut(L, ot, k, et, it) {
    const Mt = Math.floor(L * 12) % 6, F = Math.max(0, 1 - Math.abs(it - Math.round(it)) * 6), rt = F * (2 - F) * 6, O = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Mt], _ = "#080e21", K = "#8296b9", nt = "#253755";
    r.save(), r.translate(ot, k), r.scale(et / 34, et / 34), R(-6, -1, 12, 1, "#0008"), r.translate(0, -rt - (Mt % 3 === 0 ? 1 : 0));
    function st(vt, mt, pt, d, C) {
      const tt = Math.max(Math.abs(pt - vt), Math.abs(d - mt));
      for (let lt = 0; lt <= tt; lt++) R(vt + (pt - vt) * lt / tt, mt + (d - mt) * lt / tt, 3, 3, C);
    }
    for (const vt of [0, 2]) {
      const mt = O[vt], pt = Math.round(mt / 2) + 1, d = vt ? _ : nt;
      st(-2, -8, pt, -6, d), st(pt, -6, mt, O[vt + 1] - 3, d), R(mt, O[vt + 1] - 1, 4, 1, K);
    }
    st(-2, -9, 1, -13, _), st(1, -12, -6, -10, nt), R(-3, -9, 6, 2, "#c23322"), R(0, -18, 7, 6, _), R(1, -19, 5, 1, K), R(1, -16, 6, 2, "#f4a55c"), R(4, -16, 2, 1, "white"), R(-1, -13, 6, 2, "#ff492a");
    for (let vt = 0; vt < 13; vt++) {
      const mt = -13 - vt * 0.21 + Math.sin(L * 10 - vt * 0.6) * vt * 0.11;
      R(-vt, mt, 1, 2, vt < 7 ? "#ff5531" : "#dc2814");
    }
    st(2, -11, 5, -9, nt), R(6, -11, 2, 3, _), r.restore();
  }
  function j(L, ot) {
    const k = (L + 8) % 24, et = Math.floor((L + 8) / 24);
    v && k >= 6 && G !== et && (G = et, b(et));
    const it = 3.04 - k * 0.19;
    if (it < -1.65) return;
    const Mt = (_) => 590 + 940 / Math.max(0.77, _), F = (_) => 710 + (_ - 590) * 0.051, rt = (_) => (_ - 590) * 0.205;
    function O(_, K, nt, st, vt) {
      r.fillStyle = vt, r.beginPath(), r.moveTo(_, F(_) - rt(_) * nt), r.lineTo(K, F(K) - rt(K) * nt), r.lineTo(K, F(K) - rt(K) * st), r.lineTo(_, F(_) - rt(_) * st), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, k / 2);
    for (let _ = 8; _ >= 0; _--) {
      const K = it + _ * 0.31, nt = Mt(K), st = Mt(K + 0.305);
      if (st >= 1493) continue;
      const vt = (mt) => st + (nt - st) * mt;
      O(st, nt, 1, 0, ot ? "#acb9be" : "#475568"), O(st, nt, 1, 0.97, "#bec7ce"), O(st, nt, 0.94, 0.88, "#253040"), O(st, nt, 0.25, 0.18, "#ec4931"), O(st, nt, 0.1, 0, "#142331");
      for (let mt = 0; mt < 9; mt++) {
        const pt = vt((mt + 0.14) / 9), d = vt((mt + 0.92) / 9);
        mt % 3 === 0 && O(pt, d, 0.86, 0.12, "#273648"), O(pt, d, 0.78, 0.41, "#0c1625"), O(pt + 1, d - 1, 0.75, 0.44, ot ? "#485c74" : mt % 2 ? "#ffda98" : "#ffba77"), O(pt, d, 0.56, 0.53, "#533c4477"), O((pt + d) / 2, (pt + d) / 2 + 1, 0.77, 0.42, "#242733"), !ot && mt % 3 === 1 && O(pt + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (_ === 0) {
        const mt = rt(nt), pt = mt * 0.72, d = F(nt) - mt;
        R(nt, d, pt, mt, "#253340"), R(nt + 2, d + 3, pt - 4, mt * 0.69, "#080f1c"), R(nt + pt * 0.21, d + mt * 0.065, pt * 0.58, mt * 0.067, "#fa603f"), R(nt, d + mt * 0.73, pt, mt * 0.09, "#fa4425");
        for (const C of [0.07, 0.57])
          R(nt + C * pt, d + mt * 0.2, pt * 0.36, mt * 0.37, "#18283b"), R(nt + C * pt, d + mt * 0.7, pt * 0.24, mt * 0.09, "#fff1cf"), X(nt + (C + 0.12) * pt, d + mt * 0.75, pt * 0.38, "#ff9556cc");
      }
    }
    if (v) {
      const _ = 4.25 - k * 0.31, K = Mt(it + _ * 0.31);
      _ > 0 && K < 1470 && ut(L, K, F(K) - rt(K), rt(K), _);
    }
    r.restore();
  }
  function I(L, ot) {
    if (ot) return;
    const k = 520 + (L + 6) % 27 * 34, et = 205 - (k - 520) * 0.157;
    if (!(k >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (k - 520) / 130, (1220 - k) / 80));
      for (let it = 0; it < 12; it++) R(k - 9 - it * 5, et + 2 + it * 0.8, 5, 1, "#d2e5ff" + (85 - it * 6).toString(16).padStart(2, "0"));
      R(k - 10, et, 21, 3, "#111e32"), R(k - 9, et - 4, 3, 5, "#111e32"), R(k - 3, et - 3, 5, 9, "#111e32"), R(k + 9, et, 3, 2, "#ffeed5"), L % 1.8 < 0.24 && (R(k - 10, et - 5, 3, 3, "#ff5037"), X(k - 9, et - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function J(L) {
    const ot = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), v && I(L, ot), ot || m(L, 0), j(L, ot);
    for (let k = 0; k < 17; k++) {
      const et = 739 + Math.sin(k * 0.27 - L * 3) * k * 0.42;
      R(208 - k * 2, et, 2, 12 - k * 0.6, ot ? "#cc2716" : "#b92114"), R(208 - k * 2, et, 2, 2, "#ff4627");
    }
    if (ot) {
      E(L);
      for (let k = 0; k < 5; k++) {
        const et = (L * 38 + 710 + k * 25) % 1800, it = 145 + Math.abs(k - 2) * 12, Mt = Math.sin(L * 6 + k) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo(et - 8, it + Mt), r.lineTo(et, it), r.lineTo(et + 8, it + Mt), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(L * 2.4) + 0.08 * Math.sin(L * 13), X(1474, 350, 124, "#ff301642");
      for (let k = 0; k < 10; k++) {
        const et = 745 + k * 76, it = 741 + (et - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(L * 3 + k * 1.7), R(et, it, 7, 5, "#ffc496"), R(et - 2, it + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(L * 2.3), X(307, 627, 32, "#ff472f"), X(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, m(L, 1);
    }
  }
  function Z(L) {
    L - Y >= 30 && (q += Math.min(L - Y, 90) / 1e3 * (v ? 1 : 0.5), Y = L, J(q)), w = requestAnimationFrame(Z);
  }
  function at() {
    cancelAnimationFrame(w);
    const L = M || N.matches || !H || document.hidden;
    J(q), Y = performance.now(), L || (w = requestAnimationFrame(Z));
  }
  const St = new IntersectionObserver(([L]) => {
    H = L.isIntersecting, at();
  });
  St.observe(f);
  const P = new MutationObserver(at);
  return P.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", at), N.addEventListener("change", at), at(), { pause(L) {
    M = L, at();
  }, dispose() {
    cancelAnimationFrame(w), St.disconnect(), P.disconnect(), document.removeEventListener("visibilitychange", at), N.removeEventListener("change", at);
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
  const r = Wf(), N = U.useRef(null), M = U.useRef(null), [H, w] = U.useState(0), [Y, q, D] = Rh[H % Rh.length];
  U.useEffect(() => {
    const E = vy(N.current, f, w);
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
      q,
      " · ",
      D
    ] }, H) }),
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
const Uh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function gy({ paused: f }) {
  const [v, b] = U.useState(0), [r, N] = U.useState(!1);
  return U.useEffect(() => {
    if (f) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let H;
    const w = window.setInterval(() => {
      document.hidden || M.matches || (N(!0), H = window.setTimeout(() => {
        M.matches || b((Y) => (Y + 1) % Uh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(w), clearTimeout(H), N(!1);
    };
  }, [f]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: Uh[v] });
}
let ja = "", Ii = "", $f = 0, Zh, Kh;
function Jh() {
  ja && (Pi(), window.dispatchEvent(new Event("signed-out")));
}
function Ta() {
  ja && Date.now() >= $f && Jh();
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
  clearTimeout(Zh), clearTimeout(Kh), $f = 0, ja = "", Ii = "";
}
async function xl(f, v, b = !0, r = "") {
  b && Ta();
  const N = ja, M = { Accept: "application/json, text/plain" };
  if (b) {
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
    throw Error(f === "arena" ? "Local arena unavailable." : v && b ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (b && N !== ja) throw Error("Session changed.");
  if (!H.ok)
    throw b && H.status === 401 && Jh(), Error({
      400: "Check the fields and try again.",
      401: b ? "Please sign in again." : "Incorrect username or password.",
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
  let w;
  try {
    w = await H.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (b && N !== ja) throw Error("Session changed.");
  return w;
}
async function py(f, v) {
  const b = await xl("arena", f, !v, v);
  if (b.error) throw Error(b.error);
  return b;
}
async function kh(f, v, b = () => !0) {
  const r = await xl("auth/login", { username: f, password: v }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!b()) return;
  const N = yy(r.token);
  Pi(), $f = N;
  const M = N - Date.now();
  Zh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), Kh = setTimeout(Ta, M + 10), ja = r.token, Ii = r.username;
}
const Fh = (f) => xl("auth/register", f, !1), Wh = () => xl("auth/logout", {});
function tc(f) {
  if (!f) throw Error("Unexpected data from CodeKar. Try again.");
}
const $h = (f) => Number.isSafeInteger(f) && f > 0, Ih = (f) => gu(f?.slug) && typeof f.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(f.difficulty);
async function by() {
  const f = await xl("problems");
  return tc(Array.isArray(f) && f.every(Ih)), f;
}
async function Sy() {
  const f = await xl("users/me/submissions");
  return tc(Array.isArray(f) && f.every((v) => $h(v?.id) && typeof v.language == "string" && typeof v.verdict == "string")), f;
}
async function xy(f) {
  if (!$h(f)) throw Error("Invalid submission.");
  const v = await xl("submissions/" + f);
  return tc(v?.id === f && gu(v.problemSlug) && typeof v.code == "string"), v;
}
function gu(f) {
  return typeof f == "string" && /^[a-z0-9-]{1,220}$/i.test(f);
}
async function Ey(f) {
  if (!gu(f)) throw Error("Invalid problem link.");
  const v = await xl("problems/" + f);
  return tc(Ih(v) && v.slug === f && typeof v.statement == "string"), v;
}
async function Ty(f, v, b) {
  if (!gu(f)) throw Error("Invalid problem.");
  await xl("problems/" + f + "/submissions", { language: v, code: b });
}
const jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: py,
  checkExpiry: Ta,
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
  validSlug: gu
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
  const [N, M] = U.useState(!1), [H, w] = U.useState(!1), [Y, q] = U.useState(b), D = U.useRef(!0);
  U.useEffect(
    () => () => {
      D.current = !1;
    },
    []
  );
  async function m(E) {
    if (E.preventDefault(), N || ki) return;
    const G = Object.fromEntries(new FormData(E.currentTarget)), R = String(G.password);
    if (!R.trim() || R.length < 8 || R.length > 24 || new TextEncoder().encode(R).length > 72) {
      q(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), E.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), q("");
    try {
      f ? await Fh(G) : await kh(G.username, R, () => D.current), D.current && r(f);
    } catch (X) {
      D.current && q(String(X));
    } finally {
      D.current && M(!1);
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
                onClick: () => w(!H),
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
  const [b, r] = U.useState(
    null
  ), [N, M, H, w] = oy(), Y = U.useRef(null), q = U.useRef(null), D = U.useRef(null), m = U.useRef(null), [E, G] = U.useState({
    x: 0,
    visible: !1
  }), { username: R, guest: X, onLogout: ut } = v, j = b === "profile" || b === "settings", I = f === "studio" ? "problems" : f, J = () => r(null);
  return U.useEffect(J, [f, R]), U.useLayoutEffect(() => {
    const Z = q.current;
    if (!Z) return;
    const at = () => {
      const P = Z.querySelector(
        'a[aria-current="page"]'
      );
      if (!P || Z.offsetParent === null) {
        G((ot) => ot.visible ? { x: 0, visible: !1 } : ot);
        return;
      }
      const L = Math.round(P.offsetLeft + P.offsetWidth / 2);
      G({ x: L, visible: !0 });
    };
    at();
    const St = new ResizeObserver(at);
    return St.observe(Z), () => St.disconnect();
  }, [I]), U.useEffect(() => {
    if (!b) return;
    function Z(P) {
      Y.current?.contains(P.target) || J();
    }
    function at(P) {
      P.key === "Escape" && (J(), (b === "mobile" ? D : m).current?.focus());
    }
    const St = matchMedia("(max-width: 1020px)");
    return St.addEventListener("change", J), document.addEventListener("pointerdown", Z), document.addEventListener("focusin", Z), document.addEventListener("keydown", at), () => {
      St.removeEventListener("change", J), document.removeEventListener("pointerdown", Z), document.removeEventListener("focusin", Z), document.removeEventListener("keydown", at);
    };
  }, [b]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: Y,
      "aria-label": "Main",
      onClick: (Z) => {
        Z.target instanceof Element && Z.target.closest("a") && J();
      },
      children: [
        /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ c.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            ref: D,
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
            ref: q,
            className: "links",
            "data-open": b === "mobile",
            children: [
              Ay.map(([Z, at]) => /* @__PURE__ */ c.jsx(
                "a",
                {
                  href: "#" + Z,
                  "aria-current": I === Z ? "page" : void 0,
                  children: at
                },
                Z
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
              onClick: (Z) => {
                J(), M(Z.currentTarget);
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
              "aria-label": "Profile menu, " + (R || "signed out"),
              "aria-expanded": j,
              "aria-controls": "profile-panel",
              onClick: () => r(j ? null : "profile"),
              children: [
                /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ c.jsx("span", { children: X ? "Guest" : R || "Account" }),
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
            !R && /* @__PURE__ */ c.jsx("a", { href: "#guest", children: "Continue as guest" }),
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
                    checked: H,
                    onChange: (Z) => w(Z.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ c.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!R || X) && /* @__PURE__ */ c.jsx("a", { href: "#login", children: "Log in" }),
            !R && /* @__PURE__ */ c.jsx("a", { href: "#signup", children: "Create account" }),
            R && /* @__PURE__ */ c.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  J(), ut();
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
  const b = U.useRef(null);
  return U.useEffect(() => {
    if (!f || v) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const N = b.current;
    if (!N) return;
    const M = N.getContext("2d");
    if (!M) return;
    const H = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    H(), window.addEventListener("resize", H);
    const w = [], Y = 5;
    for (let E = 0; E < Y; E++) {
      const G = N.width * (0.2 + 0.6 * Math.random()), R = N.height * (0.18 + 0.35 * Math.random()), X = wh[E % wh.length];
      for (let ut = 0; ut < 24; ut++) {
        const j = Math.PI * 2 * ut / 24 + (Math.random() - 0.5) * 0.2, I = 2.2 + Math.random() * 4.2;
        w.push({
          x: G,
          y: R,
          vx: Math.cos(j) * I,
          vy: Math.sin(j) * I - 1,
          color: X,
          life: 1 + E * 0.14
        });
      }
    }
    let q = 0, D = performance.now();
    function m(E) {
      if (v || r.matches) {
        M.clearRect(0, 0, N.width, N.height);
        return;
      }
      const G = Math.min(0.05, (E - D) / 1e3);
      D = E, M.clearRect(0, 0, N.width, N.height);
      let R = !1;
      for (const X of w) {
        if (X.life > 1) {
          X.life -= G, R = !0;
          continue;
        }
        X.life <= 0 || (R = !0, X.x += X.vx * 60 * G, X.y += X.vy * 60 * G, X.vy += 4.5 * G, X.life -= G * 0.72, M.globalAlpha = Math.max(0, Math.min(1, X.life)), M.fillStyle = X.color, M.fillRect(Math.round(X.x / 3) * 3, Math.round(X.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, R ? q = requestAnimationFrame(m) : M.clearRect(0, 0, N.width, N.height);
    }
    return q = requestAnimationFrame(m), () => {
      cancelAnimationFrame(q), window.removeEventListener("resize", H), M.clearRect(0, 0, N.width, N.height);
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
function vu({ label: f, title: v }) {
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
  const [r, N] = U.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [M, H] = U.useState("Number"), w = U.useRef(null), Y = f.map((m, E) => ({ ...m, n: E + 1 })).filter(
    (m) => m.title.toLowerCase().includes(r.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (E) => !r[E] || m[E] === r[E]
    )
  ), q = ["EASY", "MEDIUM", "HARD"];
  M === "Title" && Y.sort((m, E) => m.title.localeCompare(E.title)), M === "Difficulty" && Y.sort(
    (m, E) => q.indexOf(m.difficulty) - q.indexOf(E.difficulty)
  );
  const D = (m) => /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((E) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: E === "status" && !b, children: [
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
      /* @__PURE__ */ c.jsx("aside", { className: "panel hidden lg:block self-start", children: D("desktop") }),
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
              onClick: () => w.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: w, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => w.current?.close(), children: [
            "Show ",
            Y.length,
            " results"
          ] }),
          D("drawer")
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
  const [b, r] = U.useState(""), [N, M] = U.useState(""), [H, w] = U.useState(""), [Y, q] = U.useState(), [D, m] = U.useState(), [E, G] = U.useState(""), [R, X] = U.useState(0);
  if (U.useEffect(() => {
    let j = !0;
    async function I() {
      const J = (await f.history()).slice().sort((at, St) => St.id - at.id), Z = [];
      for (let at = 0; at < J.length; at += 4) {
        if (!j) return;
        const St = await Promise.all(
          J.slice(at, at + 4).map(async (P) => P.problemSlug && P.code !== void 0 ? P : { ...P, ...await f.submission(P.id) })
        );
        Z.push(...St.filter((P) => !v || P.problemSlug === v)), j && Z.length && m([...Z]);
      }
      j && m(Z);
    }
    return I().catch((J) => {
      j && G(J.message);
    }), () => {
      j = !1;
    };
  }, [f, v, R]), E)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      E,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            G(""), X(R + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!D) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const ut = D.filter(
    (j) => (!b || j.language === b) && (!N || j.verdict === N) && j.problemSlug?.replaceAll("-", " ").toLowerCase().includes(H.trim().toLowerCase())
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
          onChange: (j) => w(j.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: b,
          onChange: (j) => r(j.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(D.map((j) => j.language))].map((j) => /* @__PURE__ */ c.jsx("option", { value: j, children: Fi[j]?.[0] || j }, j))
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
            [...new Set(D.map((j) => j.verdict))].map((j) => /* @__PURE__ */ c.jsx("option", { children: j }, j))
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
      /* @__PURE__ */ c.jsx("tbody", { children: ut.map((j) => /* @__PURE__ */ c.jsxs(U.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": j.id === Y,
              onClick: () => q(Y === j.id ? void 0 : j.id),
              children: [
                "#",
                j.id,
                " ",
                j.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: Fi[j.language]?.[0] || j.language }),
          /* @__PURE__ */ c.jsx("td", { children: j.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: j.createdAt ? new Date(j.createdAt).toLocaleString() : "—" })
        ] }),
        j.id === Y && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + j.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: j.code })
        ] }) })
      ] }, j.id)) })
    ] }) }) : /* @__PURE__ */ c.jsxs("p", { children: [
      D.length ? "No matching submissions." : "No submissions yet.",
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
}, Uy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Yh(f, v) {
  const { args: b } = $l[f];
  if (v === "JS") return "function solve(" + b + `) {
    
}`;
  if (v === "PYTHON") return "def solve(" + b + `):
    pass`;
  const [r, ...N] = Ry[f], M = v === "JAVA", H = v === "C", w = Uy[v], Y = b.split(", ").map((E, G) => {
    const R = N[G];
    return H && R === "array" ? "int *" + E + ", int length" : (w[R] || R) + " " + E;
  }).join(", "), q = M ? `import java.util.*;
class Solution {
` : H ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, D = N.includes("tree") ? `// Provided Node fields: int val, left and right child nodes.
` : N.includes("list") ? `// Provided ListNode fields: int val, next node pointer.
` : H && r === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", m = M ? "    " : "";
  return q + D + m + (M ? "public static " : "") + (w[r] || r) + " solve(" + Y + `) {
` + m + `    
` + m + "}" + (M ? `
}` : "");
}
let Bh;
function wy() {
  return Bh ??= new Promise((f, v) => {
    const b = document.createElement("link");
    b.rel = "stylesheet", b.href = "assets/monaco.css", b.onload = () => f(), b.onerror = () => {
      Bh = void 0, b.remove(), v(Error("Styles unavailable"));
    }, document.head.append(b);
  });
}
function Hy({
  item: f,
  catalog: v = [],
  user: b,
  guest: r,
  api: N,
  children: M,
  submit: H
}) {
  const { slug: w } = f, [Y, q] = U.useState(!1), [D, m] = U.useState(
    "code"
  ), [E, G] = U.useState(42), [R, X] = U.useState(60), [ut, j] = U.useState(!1), [I, J] = U.useState("JS"), [Z, at] = U.useState(
    "cases"
  ), [St, P] = U.useState(""), [L, ot] = U.useState(!1), k = U.useRef(null), et = U.useRef(0), it = Cy(r ? "guest" : "account:" + b, w, I), Mt = () => Object.hasOwn($l, w) ? Yh(w, I) : "", [F, rt] = U.useState(() => Hh(it, Mt())), [O, _] = U.useState(
    r ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), K = U.useRef(F), nt = U.useRef(null);
  U.useEffect(() => {
    const B = Object.hasOwn($l, w) ? Yh(w, I) : "", Q = Hh(it, B);
    K.current = Q, rt(Q), nt.current?.(Q);
  }, [it, w, I]), U.useEffect(() => {
    k.current?.focus({ preventScroll: !0 });
    let B = Date.now();
    const Q = () => {
      B = Date.now();
    }, ft = ["keydown", "pointerdown", "wheel", "input"];
    ft.forEach((Pl) => document.addEventListener(Pl, Q));
    const Le = setInterval(() => {
      !document.hidden && Date.now() - B < 6e4 && et.current++;
    }, 1e3);
    return () => {
      clearInterval(Le), ft.forEach((Pl) => document.removeEventListener(Pl, Q));
    };
  }, []), U.useEffect(() => {
    if (!ut) return;
    const B = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    B.forEach((ft) => ft.inert = !0);
    const Q = (ft) => {
      ft.key === "Escape" && !ft.defaultPrevented && j(!1);
    };
    return document.addEventListener("keydown", Q), () => {
      document.removeEventListener("keydown", Q), B.forEach((ft) => ft.inert = !1);
    };
  }, [ut]);
  const st = (B) => G(Math.max(28, Math.min(60, Math.round(B)))), vt = (B) => X(Math.max(35, Math.min(78, Math.round(B)))), mt = $l[w], pt = mt?.example, d = v.findIndex((B) => B.slug === w), C = d > 0 ? v[d - 1] : null, tt = d >= 0 && d < v.length - 1 ? v[d + 1] : null;
  function lt(B) {
    K.current = B, rt(B), _(
      Dy(it, B) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function Nt() {
    if (!F.trim() || F.length > 5e4)
      return at("results"), m("result"), _("Enter 1–50,000 characters.");
    if (Z === "custom" && St.trim())
      try {
        JSON.parse(St);
      } catch {
        return at("results"), m("result"), _("Custom input must be valid JSON.");
      }
    if (at("results"), m("result"), r) {
      _(
        Z === "custom" && St.trim() ? "Guest · Custom input parsed (" + St.trim() + "). Judging is disabled in guest mode." : pt ? "Guest · Sample case: " + pt + " (ungraded, zero API calls)." : "Guest · Sample check is ungraded."
      );
      return;
    }
    ot(!0), _("Running sample check…");
    try {
      const B = await H(F, I, et.current);
      et.current = 0, _(B);
    } catch (B) {
      _(String(B));
    } finally {
      ot(!1);
    }
  }
  async function zt() {
    if (!F.trim() || F.length > 5e4)
      return at("results"), _("Enter 1–50,000 characters.");
    ot(!0), at("results"), _("Submitting…");
    try {
      const B = await H(F, I, et.current);
      et.current = 0, q(!1), _(
        B + (K.current !== F ? " Submitted the previous draft." : "")
      );
    } catch (B) {
      _(String(B));
    } finally {
      ot(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
        /* @__PURE__ */ c.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          C ? /* @__PURE__ */ c.jsx(
            "a",
            {
              className: "action",
              href: "#problem/" + C.slug,
              title: C.title,
              children: "← Prev"
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: "action disabled", "aria-disabled": "true", children: "← Prev" }),
          tt ? /* @__PURE__ */ c.jsx(
            "a",
            {
              className: "action",
              href: "#problem/" + tt.slug,
              title: tt.title,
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
            disabled: L,
            onClick: Nt,
            children: "Run"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: L,
            onClick: zt,
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([B, Q]) => /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": D === B,
        onClick: () => m(B),
        children: Q
      },
      B
    )) }),
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": D,
        style: {
          "--left": E + "%",
          "--editor-h": R + "%"
        },
        children: [
          /* @__PURE__ */ c.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ c.jsx("div", { className: "tools desktop-only-tabs", children: ["Description", "Submissions"].map((B, Q) => /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": Y === !!Q,
                onClick: () => q(!!Q),
                children: B
              },
              B
            )) }),
            /* @__PURE__ */ c.jsx("h1", { ref: k, tabIndex: -1, id: "title", children: f.title }),
            Y ? /* @__PURE__ */ c.jsx(Ph, { api: N, slug: w }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("span", { className: f.difficulty, children: f.difficulty }),
              /* @__PURE__ */ c.jsxs("p", { id: "limits", children: [
                f.timeLimitMs,
                " ms · ",
                f.memoryLimitMb,
                " MB"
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
              pt && !f.examples && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
                "Example · ",
                pt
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
              onPointerDown: (B) => B.currentTarget.setPointerCapture(B.pointerId),
              onPointerMove: (B) => {
                if (!B.currentTarget.hasPointerCapture(B.pointerId)) return;
                const Q = B.currentTarget.parentElement.getBoundingClientRect();
                st(100 * (B.clientX - Q.left) / Q.width);
              },
              onKeyDown: (B) => {
                ["ArrowLeft", "ArrowRight"].includes(B.key) && (B.preventDefault(), st(E + (B.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ c.jsxs("section", { id: "editor", className: "panel" + (ut ? " full" : ""), children: [
              /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Code editor" }),
              /* @__PURE__ */ c.jsx(
                Yy,
                {
                  lang: I,
                  language: J,
                  slug: w,
                  full: ut,
                  expand: j,
                  busy: L,
                  code: F,
                  edit: lt,
                  initial: Mt,
                  current: K,
                  sync: nt,
                  notify: _
                },
                I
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
                "aria-valuenow": R,
                id: "h-divider",
                "aria-label": "Resize editor and test cases",
                onPointerDown: (B) => B.currentTarget.setPointerCapture(B.pointerId),
                onPointerMove: (B) => {
                  if (!B.currentTarget.hasPointerCapture(B.pointerId)) return;
                  const Q = B.currentTarget.parentElement.getBoundingClientRect();
                  vt(100 * (B.clientY - Q.top) / Q.height);
                },
                onKeyDown: (B) => {
                  ["ArrowUp", "ArrowDown"].includes(B.key) && (B.preventDefault(), vt(R + (B.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": Z === "cases",
                    onClick: () => at("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Z === "custom",
                    onClick: () => at("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Z === "results",
                    onClick: () => at("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ c.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              Z === "cases" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ c.jsx("p", { className: "kicker", children: "Sample case" }),
                /* @__PURE__ */ c.jsx("pre", { children: pt || "No sample case available." })
              ] }) : Z === "custom" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ c.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom JSON input (",
                  mt?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ c.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: St,
                    onChange: (B) => P(B.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: O })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function Yy({
  lang: f,
  language: v,
  slug: b,
  full: r,
  expand: N,
  busy: M,
  code: H,
  edit: w,
  initial: Y,
  current: q,
  sync: D,
  notify: m
}) {
  const [E, G] = U.useState(!1), R = U.useRef(null), X = U.useRef(null);
  U.useEffect(() => {
    let j = !0, I;
    const J = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        J
      ),
      wy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([Z]) => {
      if (!j) return;
      const at = Z.mount(
        R.current,
        q.current,
        f,
        w,
        () => X.current?.click()
      );
      D.current = at.set, I = at.dispose, G(!0);
    }).catch(() => {
      j && m("Basic editor active. Download and submit still work.");
    }), () => {
      j = !1, I?.();
    };
  }, []);
  const ut = Fi[f][1];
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
          children: Object.entries(Fi).map(([j, I]) => /* @__PURE__ */ c.jsx("option", { value: j, children: I[0] }, j))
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
            confirm("Replace this draft with starter code?") && (w(Y()), D.current?.(Y()));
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
            j.download = b + "." + ut, j.href = URL.createObjectURL(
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
        ut
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        H.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: R, id: "monaco", hidden: !E }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: E,
        "aria-label": "Solution",
        spellCheck: !1,
        value: H,
        maxLength: 5e4,
        onChange: (j) => w(j.target.value)
      }
    )
  ] });
}
function By({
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
  const [N, M] = U.useState(""), [H, w] = U.useState(""), [Y, q] = U.useState(!1), D = f.rounds.length - 1, m = f.rounds.findLastIndex(
    (J) => J.some((Z) => Z.seat >= 0)
  ), [E, G] = U.useState(null);
  U.useEffect(() => G(null), [D, f.code]);
  const R = E ?? m, X = f.rounds[R]?.find((J) => J.seat >= 0), ut = Math.max(0, Math.ceil(((X?.end || 0) - f.now) / 1e3)), j = X && !X.finished && D === R;
  async function I(J) {
    if (!Y) {
      q(!0);
      try {
        b(
          await v({
            action: "chat",
            room: f.code,
            round: R,
            help: J,
            text: J ? "Could I get a hint?" : N
          })
        ), J || M((Z) => Z === N ? "" : Z), w("");
      } catch (Z) {
        w(String(Z));
      } finally {
        q(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
    !r && /* @__PURE__ */ c.jsx(
      vu,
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
        String(Math.floor(ut / 60)).padStart(2, "0"),
        ":",
        String(ut % 60).padStart(2, "0")
      ] }),
      !r && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => b(null), children: "Leave view" })
    ] }),
    X ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      f.finished && /* @__PURE__ */ c.jsx("h2", { children: f.champion ? f.champion + " wins!" : "Draw" }),
      f.size > 2 && !r && f.rounds.map((J, Z) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          Z + 1,
          " / ",
          Math.log2(f.size),
          " ·",
          " ",
          J.length === 1 ? "Final" : J.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        J.map((at, St) => /* @__PURE__ */ c.jsxs("p", { children: [
          at.players.join(" vs "),
          " ·",
          " ",
          at.winner ? at.winner + (J.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          at.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => G(Z),
              "aria-pressed": R === Z,
              children: "View round"
            }
          )
        ] }, St))
      ] }, Z)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: X.players.map((J, Z) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          By,
          {
            name: J,
            sample: !!f.sample,
            self: X.seat === Z,
            winner: X.winner === J
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        X.scores[Z],
        " ",
        f.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        X.tries[Z],
        " ",
        X.tries[Z] === 1 ? "try" : "tries"
      ] }, Z)) }),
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
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: X.messages.map((J, Z) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: J.from }),
        " ",
        J.help ? " · Hint request · " : " · ",
        J.text
      ] }, Z)) }),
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
                placeholder: j ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: N,
                onChange: (J) => M(J.target.value)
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
  catalog: b,
  stats: r,
  join: N,
  recent: M
}) {
  const [H, w] = U.useState(""), [Y, q] = U.useState(!1);
  async function D(E) {
    q(!0), w("");
    try {
      N(await v({ action: "event", series: E }));
    } catch (G) {
      w(String(G));
    } finally {
      q(!1);
    }
  }
  async function m(E) {
    E.preventDefault();
    const G = Object.fromEntries(new FormData(E.currentTarget));
    q(!0), w("");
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
    } catch (R) {
      w(String(R));
    } finally {
      q(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      vu,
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
        onClick: () => D("quick"),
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
            onClick: () => D("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: Y,
            onClick: () => D("monthly"),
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
          /* @__PURE__ */ c.jsx("select", { name: "slug", children: b.filter((E) => Object.hasOwn($l, E.slug)).map((E) => /* @__PURE__ */ c.jsxs("option", { value: E.slug, children: [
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
          q(!0);
          try {
            N(await v({ action: "state", room: E.code }));
          } catch (G) {
            w(String(G));
          } finally {
            q(!1);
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
const Qf = (f) => Math.floor(f / 60) + "m " + Math.floor(f % 60) + "s", yn = (f) => new Date(f).toLocaleDateString("sv-SE"), qy = (f, v) => v ? Math.round(100 * f / v) + "%" : "—", Vf = (f) => f.verdict === "ACCEPTED";
function Gy({ stats: f, catalog: v }) {
  const b = f.attempts.filter((j) => j.verdict !== "SAVED"), r = new Set(b.filter(Vf).map((j) => j.slug)), N = new Set(b.map((j) => j.slug)), M = (j) => j.reduce((I, J) => I + J.seconds, 0), H = /* @__PURE__ */ new Date(), w = /* @__PURE__ */ new Map();
  for (const j of b) w.set(yn(j.at), (w.get(yn(j.at)) || 0) + 1);
  let Y = 0;
  for (w.has(yn(H)) || H.setDate(H.getDate() - 1); w.has(yn(H)); )
    Y++, H.setDate(H.getDate() - 1);
  const q = v.reduce((j, I) => {
    const J = $l[I.slug]?.topic || "Other";
    return (j[J] ??= []).push(I), j;
  }, {}), D = Object.entries(q).map(([j, I]) => {
    const J = b.filter((Z) => I.some((at) => at.slug === Z.slug));
    return {
      name: j,
      items: I,
      attempts: J,
      rate: J.filter(Vf).length / (J.length || 1)
    };
  }), m = D.filter((j) => j.attempts.length && j.rate < 1).sort((j, I) => j.rate - I.rate)[0], E = /* @__PURE__ */ new Date(), G = Array.from(
    { length: 14 },
    (j, I) => yn(
      new Date(E.getFullYear(), E.getMonth(), E.getDate() - 13 + I)
    )
  ), R = (j) => qy(j.filter(Vf).length, j.length), X = (j) => R(
    b.filter((I) => G.slice(j, j + 7).includes(yn(I.at)))
  ), ut = [
    ["Solved", r.size + " / " + v.length],
    ["Success rate", R(b)],
    [
      "Avg. per problem",
      N.size ? Qf(M(b) / N.size) : "—"
    ],
    ["Active streak", Y + (Y === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(vu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      b.length ? b.length + (b.length === 1 ? " graded submission · " : " graded submissions · ") + Qf(M(b)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      f.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ut.map(([j, I]) => /* @__PURE__ */ c.jsxs("div", { children: [
      j,
      /* @__PURE__ */ c.jsx("strong", { children: I })
    ] }, j)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: G.map((j) => /* @__PURE__ */ c.jsxs("div", { title: j + " · " + (w.get(j) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: w.get(j) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (w.get(j) || 0) / Math.max(1, ...w.values())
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
        D.map((j) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: j.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: j.rate }),
          R(j.attempts)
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
      Qf(M(b.filter((I) => I.slug === j.slug)))
    ] }, j.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Xy = (f) => f.verdict === "ACCEPTED";
function Qy({ stats: f, catalog: v }) {
  const b = f.custom || {}, [r, N] = U.useState(f.sample && b.name || f.name), [M, H] = U.useState(f.sample && b.icon || "byte"), w = new Set(f.attempts.filter(Xy).map((q) => q.slug)), Y = [
    ["terminal", "First commit", "Submit a solution", f.attempts.length],
    ["mountain", "Summit", "Solve three problems", w.size >= 3],
    ["byte", "Duelist", "Win a match", f.wins],
    ["disk", "Cup holder", "Win a tournament", f.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      v.length && w.size === v.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: f.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: r.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          w.size,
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
            onChange: (q) => {
              N(q.target.value), b.name = q.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((q) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + q,
          "aria-pressed": q === M,
          onClick: () => {
            H(q), b.icon = q;
          },
          children: /* @__PURE__ */ c.jsx("img", { alt: "", width: "26", src: "assets/" + q + ".svg" })
        },
        q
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
        Y.filter((q) => q[3]).map((q) => q[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      Y.filter((q) => q[3]).length,
      "/",
      Y.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: Y.map(([q, D, m, E]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + q + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: D }),
      /* @__PURE__ */ c.jsx("p", { children: m }),
      /* @__PURE__ */ c.jsx("strong", { children: E ? "Unlocked" : "Locked" })
    ] }, D)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function qh(f, { code: v, title: b, size: r, champion: N, finished: M }) {
  return [
    { code: v, title: b, size: r, champion: N, finished: M },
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
  return /^problem\/[a-z0-9-]+$/i.test(v) ? v : Vy.find((b) => b === v) ?? "home";
}
let ec = "";
const Il = [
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
let pn = [];
function t0() {
  ec = "Guest", Py(), Jf("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Jf("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Jf(f, v, b, r = !1) {
  pn.unshift({
    id: pn.length + 1,
    problemSlug: f,
    language: v,
    code: b,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const Ky = async () => Il, Jy = (f) => Il.some((v) => v.slug === f);
async function e0(f) {
  const v = Il.find((b) => b.slug === f);
  if (!v) throw Error("This problem is unavailable in guest mode.");
  return v;
}
async function l0(f, v, b, r = "GUEST") {
  await e0(f), Jf(f, v, b), pn[0].verdict = r;
}
const ky = async () => pn.slice(), Fy = async (f) => pn.find((v) => v.id === f), Wy = () => {
}, $y = async () => {
};
function kf() {
  ec = "", pn = [], $i.clear(), Sl = null;
}
let Sl;
const $i = /* @__PURE__ */ new Map(), Iy = [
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
  $i.clear();
  const f = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((v, b) => ({
    slug: Il[v].slug,
    seconds: 180 + b * 34,
    at: Date.now() - (13 - b) * 864e5,
    verdict: v === 3 || b % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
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
    const N = (Il.findIndex((M) => M.slug === r.slug) + 1) % Il.length;
    a0(f, b.map((M) => M.winner), Il[N].slug);
  } else
    f.finished = !0, f.champion = v ? "Guest" : r.winner, v && (Sl.wins++, f.size > 2 && Sl.cups++, Sl.ranking.find((N) => N.name === "Guest").wins++, Sl.ranking.sort((N, M) => M.wins - N.wins));
}
function t1(f) {
  if (f.action === "stats") return { ...structuredClone(Sl), custom: Sl.custom };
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
    return Sl.attempts.push({ slug: f.slug, at: Date.now(), seconds: f.seconds, verdict: "SAVED" }), b;
  }
  if (!v) throw Error("Guest room expired.");
  if (f.action === "chat") {
    const b = v.rounds[f.round][0];
    b.messages.push({ from: "Guest", text: f.text, help: f.help }, {
      from: b.players[1],
      text: f.help ? Iy[Il.findIndex((r) => r.slug === b.slug)] : "Try walking through the example with that approach."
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
    return ec;
  },
  validSlug: Jy
}, Symbol.toStringTag, { value: "Module" }));
function l1(f) {
  return window.addEventListener("hashchange", f), () => window.removeEventListener("hashchange", f);
}
const Ji = () => Zy(location.hash), a1 = {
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
  const f = U.useSyncExternalStore(l1, Ji), v = f.startsWith("problem/") ? "studio" : f, [b, r] = U.useState(!1), [N, M] = U.useState(0), H = { paused: b, toggle: () => r((J) => !J) }, [w, Y] = U.useState("visitor"), [q, D] = U.useState(""), [m, E] = U.useState(!1), G = U.useRef("problems"), R = U.useRef(null), X = v === "signup" || v === "login", ut = !X && v !== "home";
  U.useEffect(() => {
    w === "visitor" && ut && f === Ji() && (t0(), Y("guest")), (v === "guest" || X && w === "account") && location.replace("#problems"), document.title = (a1[v] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), R.current?.focus({ preventScroll: !0 });
  }, [f, v, ut, X, w]), U.useEffect(() => {
    const J = () => {
      G.current = ["login", "signup", "guest", "home"].includes(Ji()) ? "problems" : Ji(), E(!1), D("Your session expired. Log in again to continue."), Y("visitor"), location.replace("#login");
    }, Z = () => E(!0);
    return window.addEventListener("signed-out", J), window.addEventListener("session-warning", Z), window.addEventListener("pageshow", Ta), document.addEventListener("visibilitychange", Ta), () => {
      window.removeEventListener("signed-out", J), window.removeEventListener("session-warning", Z), window.removeEventListener("pageshow", Ta), document.removeEventListener("visibilitychange", Ta);
    };
  }, []);
  const j = w === "guest";
  function I() {
    j && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (j ? kf() : (Wh().catch(() => {
    }), Pi()), Y("visitor"), D(""), E(!1), G.current = "problems", location.replace(j ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (J) => {
          J.preventDefault(), R.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      My,
      {
        page: v,
        session: {
          username: j ? ec : Ii,
          guest: j,
          onLogout: I
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("main", { ref: R, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      v === "home" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(Ny, { motion: H }),
        /* @__PURE__ */ c.jsx(hy, { paused: b })
      ] }),
      X && /* @__PURE__ */ c.jsx(
        zy,
        {
          motion: H,
          signup: v === "signup",
          notice: q,
          done: (J) => {
            if (J) {
              D("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            kf(), Y("account"), D(""), location.hash = G.current, G.current = "problems";
          }
        },
        v
      ),
      w !== "visitor" && /* @__PURE__ */ c.jsx(
        u1,
        {
          sample: j,
          route: f,
          page: v,
          onCelebrate: () => M((J) => J + 1)
        },
        w
      )
    ] }),
    /* @__PURE__ */ c.jsx(Oy, { trigger: N, paused: b })
  ] });
}
function u1({
  sample: f,
  route: v,
  page: b,
  onCelebrate: r
}) {
  const N = f ? e1 : jy, [M, H] = U.useState(null), [w, Y] = U.useState([]), [q, D] = U.useState(""), [m, E] = U.useState(""), [G, R] = U.useState(0), [X, ut] = U.useState(), j = U.useRef(!0), I = U.useRef(/* @__PURE__ */ new Set()), J = U.useRef(!0), Z = U.useRef(null);
  U.useEffect(
    () => () => {
      J.current = !1;
    },
    []
  );
  const at = async (F) => {
    const rt = await N.arena(F, "");
    if (!J.current) throw Error("Session ended.");
    return rt;
  };
  function St(F) {
    const rt = F?.rounds.at(-1)?.find((_) => _.seat >= 0), O = Z.current?.rounds.at(-1)?.find((_) => _.seat >= 0);
    F && rt?.finished && rt.winner === N.username && (Z.current?.code !== F.code || !O?.finished) && r(), Z.current = F, H(F), D(""), F && Y((_) => qh(_, F));
  }
  U.useEffect(() => {
    if (!M) return;
    let F = !0, rt;
    async function O() {
      try {
        const _ = await at({ action: "state", room: M.code });
        F && St(_);
      } catch (_) {
        F && (D(String(_)), rt = window.setTimeout(O, 3e3));
      }
    }
    return rt = window.setTimeout(O, M.finished ? 2500 : 1e3), () => {
      F = !1, clearTimeout(rt);
    };
  }, [M]), U.useEffect(() => {
    let F = !0;
    E(""), ut(void 0);
    async function rt() {
      if (b === "studio") {
        const [O, _] = await Promise.all([
          N.problem(v.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        F && ut({ route: v, item: O, catalog: _ });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        b
      )) {
        const [O, _] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((K) => {
            if (b !== "problems") throw K;
          })
        ]);
        F && (j.current = !!_, ut({ route: v, catalog: O, stats: _ }));
      }
    }
    return rt().catch((O) => {
      F && E(String(O));
    }), () => {
      F = !1;
    };
  }, [b, v, G, N]);
  const P = M?.rounds.at(-1)?.find((F) => F.seat >= 0);
  async function L(F, rt, O) {
    const _ = v.slice(8), K = M && P && !P.finished && P.slug === _;
    if (Object.hasOwn($l, _) && (j.current || K)) {
      const nt = await N.arena(
        {
          action: "attempt",
          slug: _,
          code: F,
          language: rt,
          seconds: O,
          ...K ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!J.current) throw Error("Session ended.");
      if (f && await l0(_, rt, F, "UNGRADED"), K)
        try {
          const st = await at({ action: "state", room: M.code });
          H(
            (vt) => vt?.code === st.code && vt.now <= st.now ? st : vt
          ), Y((vt) => qh(vt, st));
        } catch {
          D("Waiting for a room update…");
        }
      return f ? K ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (nt.verdict === "ACCEPTED" && r(), nt.verdict.replaceAll("_", " ") + " · " + nt.passed + "/" + nt.total + " tests passed.");
    }
    return await N.submit(_, rt, F), I.current.add(_), "Saved without grading.";
  }
  if (b === "history")
    return /* @__PURE__ */ c.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ c.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ c.jsx(vu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ c.jsx("p", { children: f ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ c.jsx(Ph, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(b)) return null;
  if (m)
    return /* @__PURE__ */ c.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => R(G + 1), children: "Retry" })
    ] });
  if (!X || X.route !== v)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ot, stats: k, item: et } = X, it = { request: at, update: St };
  if (et)
    return /* @__PURE__ */ c.jsxs("section", { id: "studio", className: "page", children: [
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
      /* @__PURE__ */ c.jsx(
        Hy,
        {
          item: et,
          catalog: ot,
          api: N,
          guest: f,
          user: N.username,
          submit: L,
          children: M && P?.slug === et.slug && /* @__PURE__ */ c.jsx(Lh, { room: M, compact: !0, ...it })
        },
        v
      )
    ] });
  if (b === "problems")
    return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ c.jsx(vu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ c.jsx(
        _y,
        {
          guest: f,
          ready: !!k,
          rows: ot.map((F) => {
            const rt = k?.attempts.filter((O) => O.slug === F.slug);
            return {
              ...F,
              topic: $l[F.slug]?.topic || "Other",
              status: rt ? rt.some((O) => O.verdict === "ACCEPTED") ? "Solved" : rt.length || I.current.has(F.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!k) return null;
  const Mt = b === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: q }),
    b === "dashboard" ? /* @__PURE__ */ c.jsx(Gy, { stats: k, catalog: ot }) : b === "profile" ? /* @__PURE__ */ c.jsx(Qy, { stats: k, catalog: ot }) : M && M.size > 2 === Mt ? /* @__PURE__ */ c.jsx(Lh, { room: M, ...it }) : /* @__PURE__ */ c.jsx(
      Ly,
      {
        request: at,
        recent: w,
        tournament: Mt,
        stats: k,
        catalog: ot,
        join: (F) => {
          St(F), location.hash = F.size > 2 ? "tournaments" : "battles";
        }
      },
      b
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : sy.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx(n1, {}));
