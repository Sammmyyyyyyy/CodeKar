var Xr = { exports: {} }, bi = {};
var Ch;
function xy() {
  if (Ch) return bi;
  Ch = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function g(o, y, M) {
    var w = null;
    if (M !== void 0 && (w = "" + M), y.key !== void 0 && (w = "" + y.key), "key" in y) {
      M = {};
      for (var Y in y)
        Y !== "key" && (M[Y] = y[Y]);
    } else M = y;
    return y = M.ref, {
      $$typeof: s,
      type: o,
      key: w,
      ref: y !== void 0 ? y : null,
      props: M
    };
  }
  return bi.Fragment = f, bi.jsx = g, bi.jsxs = g, bi;
}
var wh;
function Sy() {
  return wh || (wh = 1, Xr.exports = xy()), Xr.exports;
}
var u = Sy(), Vr = { exports: {} }, ge = {};
var Dh;
function jy() {
  if (Dh) return ge;
  Dh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), g = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), y = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), w = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.memo"), A = /* @__PURE__ */ Symbol.for("react.lazy"), j = /* @__PURE__ */ Symbol.for("react.activity"), O = /* @__PURE__ */ Symbol.for("react.view_transition"), U = Symbol.iterator;
  function G(m) {
    return m === null || typeof m != "object" ? null : (m = U && m[U] || m["@@iterator"], typeof m == "function" ? m : null);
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
  }, ne = Object.assign, p = {};
  function le(m, H, ue) {
    this.props = m, this.context = H, this.refs = p, this.updater = ue || J;
  }
  le.prototype.isReactComponent = {}, le.prototype.setState = function(m, H) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, H, "setState");
  }, le.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function ee() {
  }
  ee.prototype = le.prototype;
  function I(m, H, ue) {
    this.props = m, this.context = H, this.refs = p, this.updater = ue || J;
  }
  var me = I.prototype = new ee();
  me.constructor = I, ne(me, le.prototype), me.isPureReactComponent = !0;
  var ye = Array.isArray;
  function k() {
  }
  var Q = { H: null, A: null, T: null, S: null }, ce = Object.prototype.hasOwnProperty;
  function X(m, H, ue) {
    var $ = ue.ref;
    return {
      $$typeof: s,
      type: m,
      key: H,
      ref: $ !== void 0 ? $ : null,
      props: ue
    };
  }
  function q(m, H) {
    return X(m.type, H, m.props);
  }
  function V(m) {
    return typeof m == "object" && m !== null && m.$$typeof === s;
  }
  function Se(m) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(ue) {
      return H[ue];
    });
  }
  var W = /\/+/g;
  function se(m, H) {
    return typeof m == "object" && m !== null && m.key != null ? Se("" + m.key) : H.toString(36);
  }
  function _(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(k, k) : (m.status = "pending", m.then(
          function(H) {
            m.status === "pending" && (m.status = "fulfilled", m.value = H);
          },
          function(H) {
            m.status === "pending" && (m.status = "rejected", m.reason = H);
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
  function L(m, H, ue, $, Ne) {
    var Ae = typeof m;
    (Ae === "undefined" || Ae === "boolean") && (m = null);
    var ze = !1;
    if (m === null) ze = !0;
    else
      switch (Ae) {
        case "bigint":
        case "string":
        case "number":
          ze = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case s:
            case f:
              ze = !0;
              break;
            case A:
              return ze = m._init, L(
                ze(m._payload),
                H,
                ue,
                $,
                Ne
              );
          }
      }
    if (ze)
      return Ne = Ne(m), ze = $ === "" ? "." + se(m, 0) : $, ye(Ne) ? (ue = "", ze != null && (ue = ze.replace(W, "$&/") + "/"), L(Ne, H, ue, "", function(ht) {
        return ht;
      })) : Ne != null && (V(Ne) && (Ne = q(
        Ne,
        ue + (Ne.key == null || m && m.key === Ne.key ? "" : ("" + Ne.key).replace(
          W,
          "$&/"
        ) + "/") + ze
      )), H.push(Ne)), 1;
    ze = 0;
    var ie = $ === "" ? "." : $ + ":";
    if (ye(m))
      for (var he = 0; he < m.length; he++)
        $ = m[he], Ae = ie + se($, he), ze += L(
          $,
          H,
          ue,
          Ae,
          Ne
        );
    else if (he = G(m), typeof he == "function")
      for (m = he.call(m), he = 0; !($ = m.next()).done; )
        $ = $.value, Ae = ie + se($, he++), ze += L(
          $,
          H,
          ue,
          Ae,
          Ne
        );
    else if (Ae === "object") {
      if (typeof m.then == "function")
        return L(
          _(m),
          H,
          ue,
          $,
          Ne
        );
      throw H = String(m), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ze;
  }
  function h(m, H, ue) {
    if (m == null) return m;
    var $ = [], Ne = 0;
    return L(m, $, "", "", function(Ae) {
      return H.call(ue, Ae, Ne++);
    }), $;
  }
  function B(m) {
    if (m._status === -1) {
      var H = m._result, ue = H();
      ue.then(
        function($) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = $, ue.status === void 0 && (ue.status = "fulfilled", ue.value = $));
        },
        function($) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = $, ue.status === void 0 && (ue.status = "rejected", ue.reason = $));
        }
      ), m._status === -1 && (m._status = 0, m._result = ue);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var F = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function de(m) {
    var H = Q.T, ue = {};
    ue.types = H !== null ? H.types : null, Q.T = ue;
    try {
      var $ = m(), Ne = Q.S;
      Ne !== null && Ne(ue, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(k, F);
    } catch (Ae) {
      F(Ae);
    } finally {
      H !== null && ue.types !== null && (H.types = ue.types), Q.T = H;
    }
  }
  function re(m) {
    var H = Q.T;
    if (H !== null) {
      var ue = H.types;
      ue === null ? H.types = [m] : ue.indexOf(m) === -1 && ue.push(m);
    } else de(re.bind(null, m));
  }
  var fe = {
    map: h,
    forEach: function(m, H, ue) {
      h(
        m,
        function() {
          H.apply(this, arguments);
        },
        ue
      );
    },
    count: function(m) {
      var H = 0;
      return h(m, function() {
        H++;
      }), H;
    },
    toArray: function(m) {
      return h(m, function(H) {
        return H;
      }) || [];
    },
    only: function(m) {
      if (!V(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return ge.Activity = j, ge.Children = fe, ge.Component = le, ge.Fragment = g, ge.Profiler = y, ge.PureComponent = I, ge.StrictMode = o, ge.Suspense = R, ge.ViewTransition = O, ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Q, ge.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return Q.H.useMemoCache(m);
    }
  }, ge.addTransitionType = re, ge.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, ge.cacheSignal = function() {
    return null;
  }, ge.cloneElement = function(m, H, ue) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var $ = ne({}, m.props), Ne = m.key;
    if (H != null)
      for (Ae in H.key !== void 0 && (Ne = "" + H.key), H)
        !ce.call(H, Ae) || Ae === "key" || Ae === "__self" || Ae === "__source" || Ae === "ref" && H.ref === void 0 || ($[Ae] = H[Ae]);
    var Ae = arguments.length - 2;
    if (Ae === 1) $.children = ue;
    else if (1 < Ae) {
      for (var ze = Array(Ae), ie = 0; ie < Ae; ie++)
        ze[ie] = arguments[ie + 2];
      $.children = ze;
    }
    return X(m.type, Ne, $);
  }, ge.createContext = function(m) {
    return m = {
      $$typeof: w,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: M,
      _context: m
    }, m;
  }, ge.createElement = function(m, H, ue) {
    var $, Ne = {}, Ae = null;
    if (H != null)
      for ($ in H.key !== void 0 && (Ae = "" + H.key), H)
        ce.call(H, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (Ne[$] = H[$]);
    var ze = arguments.length - 2;
    if (ze === 1) Ne.children = ue;
    else if (1 < ze) {
      for (var ie = Array(ze), he = 0; he < ze; he++)
        ie[he] = arguments[he + 2];
      Ne.children = ie;
    }
    if (m && m.defaultProps)
      for ($ in ze = m.defaultProps, ze)
        Ne[$] === void 0 && (Ne[$] = ze[$]);
    return X(m, Ae, Ne);
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(m) {
    return { $$typeof: Y, render: m };
  }, ge.isValidElement = V, ge.lazy = function(m) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: m },
      _init: B
    };
  }, ge.memo = function(m, H) {
    return {
      $$typeof: Z,
      type: m,
      compare: H === void 0 ? null : H
    };
  }, ge.startTransition = de, ge.unstable_useCacheRefresh = function() {
    return Q.H.useCacheRefresh();
  }, ge.use = function(m) {
    return Q.H.use(m);
  }, ge.useActionState = function(m, H, ue) {
    return Q.H.useActionState(m, H, ue);
  }, ge.useCallback = function(m, H) {
    return Q.H.useCallback(m, H);
  }, ge.useContext = function(m) {
    return Q.H.useContext(m);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(m, H) {
    return Q.H.useDeferredValue(m, H);
  }, ge.useEffect = function(m, H) {
    return Q.H.useEffect(m, H);
  }, ge.useEffectEvent = function(m) {
    return Q.H.useEffectEvent(m);
  }, ge.useId = function() {
    return Q.H.useId();
  }, ge.useImperativeHandle = function(m, H, ue) {
    return Q.H.useImperativeHandle(m, H, ue);
  }, ge.useInsertionEffect = function(m, H) {
    return Q.H.useInsertionEffect(m, H);
  }, ge.useLayoutEffect = function(m, H) {
    return Q.H.useLayoutEffect(m, H);
  }, ge.useMemo = function(m, H) {
    return Q.H.useMemo(m, H);
  }, ge.useOptimistic = function(m, H) {
    return Q.H.useOptimistic(m, H);
  }, ge.useReducer = function(m, H, ue) {
    return Q.H.useReducer(m, H, ue);
  }, ge.useRef = function(m) {
    return Q.H.useRef(m);
  }, ge.useState = function(m) {
    return Q.H.useState(m);
  }, ge.useSyncExternalStore = function(m, H, ue) {
    return Q.H.useSyncExternalStore(
      m,
      H,
      ue
    );
  }, ge.useTransition = function() {
    return Q.H.useTransition();
  }, ge.version = "19.3.1", ge;
}
var _h;
function to() {
  return _h || (_h = 1, Vr.exports = jy()), Vr.exports;
}
var D = to(), Zr = { exports: {} }, xi = {}, Kr = { exports: {} }, Jr = {};
var Rh;
function Ny() {
  return Rh || (Rh = 1, (function(s) {
    function f(_, L) {
      var h = _.length;
      _.push(L);
      e: for (; 0 < h; ) {
        var B = h - 1 >>> 1, F = _[B];
        if (0 < y(F, L))
          _[B] = L, _[h] = F, h = B;
        else break e;
      }
    }
    function g(_) {
      return _.length === 0 ? null : _[0];
    }
    function o(_) {
      if (_.length === 0) return null;
      var L = _[0], h = _.pop();
      if (h !== L) {
        _[0] = h;
        e: for (var B = 0, F = _.length, de = F >>> 1; B < de; ) {
          var re = 2 * (B + 1) - 1, fe = _[re], m = re + 1, H = _[m];
          if (0 > y(fe, h))
            m < F && 0 > y(H, fe) ? (_[B] = H, _[m] = h, B = m) : (_[B] = fe, _[re] = h, B = re);
          else if (m < F && 0 > y(H, h))
            _[B] = H, _[m] = h, B = m;
          else break e;
        }
      }
      return L;
    }
    function y(_, L) {
      var h = _.sortIndex - L.sortIndex;
      return h !== 0 ? h : _.id - L.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      s.unstable_now = function() {
        return M.now();
      };
    } else {
      var w = Date, Y = w.now();
      s.unstable_now = function() {
        return w.now() - Y;
      };
    }
    var R = [], Z = [], A = 1, j = null, O = 3, U = !1, G = !1, J = !1, ne = !1, p = typeof setTimeout == "function" ? setTimeout : null, le = typeof clearTimeout == "function" ? clearTimeout : null, ee = typeof setImmediate < "u" ? setImmediate : null;
    function I(_) {
      for (var L = g(Z); L !== null; ) {
        if (L.callback === null) o(Z);
        else if (L.startTime <= _)
          o(Z), L.sortIndex = L.expirationTime, f(R, L);
        else break;
        L = g(Z);
      }
    }
    function me(_) {
      if (J = !1, I(_), !G)
        if (g(R) !== null)
          G = !0, ye || (ye = !0, V());
        else {
          var L = g(Z);
          L !== null && se(me, L.startTime - _);
        }
    }
    var ye = !1, k = -1, Q = 5, ce = -1;
    function X() {
      return ne ? !0 : !(s.unstable_now() - ce < Q);
    }
    function q() {
      if (ne = !1, ye) {
        var _ = s.unstable_now();
        ce = _;
        var L = !0;
        try {
          e: {
            G = !1, J && (J = !1, le(k), k = -1), U = !0;
            var h = O;
            try {
              t: {
                for (I(_), j = g(R); j !== null && !(j.expirationTime > _ && X()); ) {
                  var B = j.callback;
                  if (typeof B == "function") {
                    j.callback = null, O = j.priorityLevel;
                    var F = B(
                      j.expirationTime <= _
                    );
                    if (_ = s.unstable_now(), typeof F == "function") {
                      j.callback = F, I(_), L = !0;
                      break t;
                    }
                    j === g(R) && o(R), I(_);
                  } else o(R);
                  j = g(R);
                }
                if (j !== null) L = !0;
                else {
                  var de = g(Z);
                  de !== null && se(
                    me,
                    de.startTime - _
                  ), L = !1;
                }
              }
              break e;
            } finally {
              j = null, O = h, U = !1;
            }
            L = void 0;
          }
        } finally {
          L ? V() : ye = !1;
        }
      }
    }
    var V;
    if (typeof ee == "function")
      V = function() {
        ee(q);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), W = Se.port2;
      Se.port1.onmessage = q, V = function() {
        W.postMessage(null);
      };
    } else
      V = function() {
        p(q, 0);
      };
    function se(_, L) {
      k = p(function() {
        _(s.unstable_now());
      }, L);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, s.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Q = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, s.unstable_next = function(_) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = O;
      }
      var h = O;
      O = L;
      try {
        return _();
      } finally {
        O = h;
      }
    }, s.unstable_requestPaint = function() {
      ne = !0;
    }, s.unstable_runWithPriority = function(_, L) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var h = O;
      O = _;
      try {
        return L();
      } finally {
        O = h;
      }
    }, s.unstable_scheduleCallback = function(_, L, h) {
      var B = s.unstable_now();
      switch (typeof h == "object" && h !== null ? (h = h.delay, h = typeof h == "number" && 0 < h ? B + h : B) : h = B, _) {
        case 1:
          var F = -1;
          break;
        case 2:
          F = 250;
          break;
        case 5:
          F = 1073741823;
          break;
        case 4:
          F = 1e4;
          break;
        default:
          F = 5e3;
      }
      return F = h + F, _ = {
        id: A++,
        callback: L,
        priorityLevel: _,
        startTime: h,
        expirationTime: F,
        sortIndex: -1
      }, h > B ? (_.sortIndex = h, f(Z, _), g(R) === null && _ === g(Z) && (J ? (le(k), k = -1) : J = !0, se(me, h - B))) : (_.sortIndex = F, f(R, _), G || U || (G = !0, ye || (ye = !0, V()))), _;
    }, s.unstable_shouldYield = X, s.unstable_wrapCallback = function(_) {
      var L = O;
      return function() {
        var h = O;
        O = L;
        try {
          return _.apply(this, arguments);
        } finally {
          O = h;
        }
      };
    };
  })(Jr)), Jr;
}
var Uh;
function Ey() {
  return Uh || (Uh = 1, Kr.exports = Ny()), Kr.exports;
}
var kr = { exports: {} }, ft = {};
var Hh;
function Ty() {
  if (Hh) return ft;
  Hh = 1;
  var s = to();
  function f(A) {
    var j = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      j += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        j += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return "Minified React error #" + A + "; visit " + j + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function g() {
  }
  var o = {
    d: {
      f: g,
      r: function() {
        throw Error(f(522));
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
  }, y = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), w = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Y(A, j, O) {
    var U = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: y,
      key: U == null ? null : U === w ? w : "" + U,
      children: A,
      containerInfo: j,
      implementation: O
    };
  }
  var R = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Z(A, j) {
    if (A === "font") return "";
    if (typeof j == "string")
      return j === "use-credentials" ? j : "";
  }
  return ft.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ft.browser = function(A) {
    return { $$typeof: M, _reason: A };
  }, ft.createPortal = function(A, j) {
    var O = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!j || j.nodeType !== 1 && j.nodeType !== 9 && j.nodeType !== 11)
      throw Error(f(299));
    return Y(A, j, null, O);
  }, ft.flushSync = function(A) {
    var j = R.T, O = o.p;
    try {
      if (R.T = null, o.p = 2, A) return A();
    } finally {
      R.T = j, o.p = O, o.d.f();
    }
  }, ft.preconnect = function(A, j) {
    typeof A == "string" && (j ? (j = j.crossOrigin, j = typeof j == "string" ? j === "use-credentials" ? j : "" : void 0) : j = null, o.d.C(A, j));
  }, ft.prefetchDNS = function(A) {
    typeof A == "string" && o.d.D(A);
  }, ft.preinit = function(A, j) {
    if (typeof A == "string" && j && typeof j.as == "string") {
      var O = j.as, U = Z(O, j.crossOrigin), G = typeof j.integrity == "string" ? j.integrity : void 0, J = typeof j.fetchPriority == "string" ? j.fetchPriority : void 0;
      O === "style" ? o.d.S(
        A,
        typeof j.precedence == "string" ? j.precedence : void 0,
        {
          crossOrigin: U,
          integrity: G,
          fetchPriority: J
        }
      ) : O === "script" && o.d.X(A, {
        crossOrigin: U,
        integrity: G,
        fetchPriority: J,
        nonce: typeof j.nonce == "string" ? j.nonce : void 0
      });
    }
  }, ft.preinitModule = function(A, j) {
    if (typeof A == "string")
      if (typeof j == "object" && j !== null) {
        if (j.as == null || j.as === "script") {
          var O = Z(
            j.as,
            j.crossOrigin
          );
          o.d.M(A, {
            crossOrigin: O,
            integrity: typeof j.integrity == "string" ? j.integrity : void 0,
            nonce: typeof j.nonce == "string" ? j.nonce : void 0,
            fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0
          });
        }
      } else j == null && o.d.M(A);
  }, ft.preload = function(A, j) {
    if (typeof A == "string" && typeof j == "object" && j !== null && typeof j.as == "string") {
      var O = j.as, U = Z(O, j.crossOrigin);
      o.d.L(A, O, {
        crossOrigin: U,
        integrity: typeof j.integrity == "string" ? j.integrity : void 0,
        nonce: typeof j.nonce == "string" ? j.nonce : void 0,
        type: typeof j.type == "string" ? j.type : void 0,
        fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0,
        referrerPolicy: typeof j.referrerPolicy == "string" ? j.referrerPolicy : void 0,
        imageSrcSet: typeof j.imageSrcSet == "string" ? j.imageSrcSet : void 0,
        imageSizes: typeof j.imageSizes == "string" ? j.imageSizes : void 0,
        media: typeof j.media == "string" ? j.media : void 0
      });
    }
  }, ft.preloadModule = function(A, j) {
    if (typeof A == "string")
      if (j) {
        var O = Z(j.as, j.crossOrigin);
        o.d.m(A, {
          as: typeof j.as == "string" && j.as !== "script" ? j.as : void 0,
          crossOrigin: O,
          integrity: typeof j.integrity == "string" ? j.integrity : void 0,
          nonce: typeof j.nonce == "string" ? j.nonce : void 0,
          fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0
        });
      } else o.d.m(A);
  }, ft.requestFormReset = function(A) {
    o.d.r(A);
  }, ft.unstable_batchedUpdates = function(A, j) {
    return A(j);
  }, ft.useFormState = function(A, j, O) {
    return R.H.useFormState(A, j, O);
  }, ft.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, ft.version = "19.3.1", ft;
}
var Bh;
function av() {
  if (Bh) return kr.exports;
  Bh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), kr.exports = Ty(), kr.exports;
}
var Yh;
function My() {
  if (Yh) return xi;
  Yh = 1;
  var s = Ey(), f = to(), g = av();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function M(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function w(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function R(e) {
    if (M(e) !== e)
      throw Error(o(188));
  }
  function Z(e) {
    var t = e.alternate;
    if (!t) {
      if (t = M(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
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
          if (i === l) return R(n), e;
          if (i === a) return R(n), t;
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
    return l.stateNode.current === l ? e : t;
  }
  function A(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = A(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function j(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && j(
        e.child,
        t,
        l,
        a,
        n,
        i
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function O(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function U(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function G(e) {
    var t = [null, null], l = O(e);
    return l === null || J(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function J(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && J(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function ne(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var p = null, le = null;
  function ee(e, t, l) {
    return e === l ? !0 : e === t ? (p = e, !0) : !1;
  }
  function I(e, t, l) {
    return e === l ? (le = e, !1) : e === t ? (le !== null && (p = e), !0) : !1;
  }
  function me(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function ye(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var k = Object.assign, Q = /* @__PURE__ */ Symbol.for("react.element"), ce = /* @__PURE__ */ Symbol.for("react.transitional.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), q = /* @__PURE__ */ Symbol.for("react.fragment"), V = /* @__PURE__ */ Symbol.for("react.strict_mode"), Se = /* @__PURE__ */ Symbol.for("react.profiler"), W = /* @__PURE__ */ Symbol.for("react.consumer"), se = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), L = /* @__PURE__ */ Symbol.for("react.suspense"), h = /* @__PURE__ */ Symbol.for("react.suspense_list"), B = /* @__PURE__ */ Symbol.for("react.memo"), F = /* @__PURE__ */ Symbol.for("react.lazy"), de = /* @__PURE__ */ Symbol.for("react.activity"), re = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), fe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), H = /* @__PURE__ */ Symbol.for("react.recoverable"), ue = Symbol.iterator;
  function $(e) {
    return e === null || typeof e != "object" ? null : (e = ue && e[ue] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ne = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ne ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case q:
        return "Fragment";
      case Se:
        return "Profiler";
      case V:
        return "StrictMode";
      case L:
        return "Suspense";
      case h:
        return "SuspenseList";
      case de:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case X:
          return "Portal";
        case se:
          return e.displayName || "Context";
        case W:
          return (e._context.displayName || "Context") + ".Consumer";
        case _:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case B:
          return t = e.displayName || null, t !== null ? t : Ae(e.type) || "Memo";
        case F:
          t = e._payload, e = e._init;
          try {
            return Ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var ze = Array.isArray, ie = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ht = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, wl = [], Tt = -1;
  function dt(e) {
    return { current: e };
  }
  function Ze(e) {
    0 > Tt || (e.current = wl[Tt], wl[Tt] = null, Tt--);
  }
  function De(e, t) {
    Tt++, wl[Tt] = e.current, e.current = t;
  }
  var Bt = dt(null), sa = dt(null), el = dt(null), te = dt(null);
  function pe(e, t) {
    switch (De(el, t), De(sa, e), De(Bt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Lm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Lm(t), e = qm(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Ze(Bt), De(Bt, e);
  }
  function Re() {
    Ze(Bt), Ze(sa), Ze(el);
  }
  function Jt(e) {
    var t = e.memoizedState;
    t !== null && (Sn._currentValue = t.memoizedState, De(te, e)), t = Bt.current;
    var l = qm(t, e.type);
    t !== l && (De(sa, e), De(Bt, l));
  }
  function nt(e) {
    sa.current === e && (Ze(Bt), Ze(sa)), te.current === e && (Ze(te), Sn._currentValue = ht);
  }
  var Dl, no;
  function _l(e) {
    if (Dl === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Dl = t && t[1] || "", no = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Dl + e + no;
  }
  var fc = !1;
  function dc(e, t) {
    if (!e || fc) return "";
    fc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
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
                } catch (K) {
                  var b = K;
                }
                Reflect.construct(e, [], C);
              } else {
                try {
                  C.call();
                } catch (K) {
                  b = K;
                }
                C = !1;
                try {
                  var E = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), C = !0, new e();
                } finally {
                  C && (E !== void 0 ? Object.defineProperty(e.prototype, "props", E) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                b = K;
              }
              (C = e()) && typeof C.catch == "function" && C.catch(function() {
              });
            }
          } catch (K) {
            if (K && b && typeof K.stack == "string")
              return [K.stack, b.stack];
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
        var d = c.split(`
`), S = r.split(`
`);
        for (n = a = 0; a < d.length && !d[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < S.length && !S[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === d.length || n === S.length)
          for (a = d.length - 1, n = S.length - 1; 1 <= a && 0 <= n && d[a] !== S[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (d[a] !== S[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || d[a] !== S[n]) {
                  var T = `
` + d[a].replace(" at new ", " at ");
                  return e.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", e.displayName)), T;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      fc = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? _l(l) : "";
  }
  function Ev(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return _l(e.type);
      case 16:
        return _l("Lazy");
      case 13:
        return e.child !== t && t !== null ? _l("Suspense Fallback") : _l("Suspense");
      case 19:
        return _l("SuspenseList");
      case 0:
      case 15:
        return dc(e.type, !1);
      case 11:
        return dc(e.type.render, !1);
      case 1:
        return dc(e.type, !0);
      case 31:
        return _l("Activity");
      case 30:
        return _l("ViewTransition");
      default:
        return "";
    }
  }
  function io(e) {
    try {
      var t = "", l = null;
      do
        t += Ev(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var mc = Object.prototype.hasOwnProperty, hc = s.unstable_scheduleCallback, vc = s.unstable_cancelCallback, Tv = s.unstable_shouldYield, Mv = s.unstable_requestPaint, Mt = s.unstable_now, Ov = s.unstable_getCurrentPriorityLevel, uo = s.unstable_ImmediatePriority, co = s.unstable_UserBlockingPriority, Oi = s.unstable_NormalPriority, Av = s.unstable_LowPriority, so = s.unstable_IdlePriority, zv = s.log, Cv = s.unstable_setDisableYieldValue, Mn = null, Ot = null;
  function Rl(e) {
    if (typeof zv == "function" && Cv(e), Ot && typeof Ot.setStrictMode == "function")
      try {
        Ot.setStrictMode(Mn, e);
      } catch {
      }
  }
  var At = Math.clz32 ? Math.clz32 : _v, wv = Math.log, Dv = Math.LN2;
  function _v(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (wv(e) / Dv | 0) | 0;
  }
  var Ai = 256, zi = 262144, Ci = 4194304;
  function ra(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function wi(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~i, a !== 0 ? n = ra(a) : (c &= r, c !== 0 ? n = ra(c) : l || (l = r & ~e, l !== 0 && (n = ra(l))))) : (r = a & ~i, r !== 0 ? n = ra(r) : c !== 0 ? n = ra(c) : l || (l = a & ~e, l !== 0 && (n = ra(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function On(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function ro(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - At(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Rv(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function oo() {
    var e = Ci;
    return Ci <<= 1, (Ci & 62914560) === 0 && (Ci = 4194304), e;
  }
  function gc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function An(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Uv(e, t, l, a, n, i) {
    var c = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var r = e.entanglements, d = e.expirationTimes, S = e.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var T = 31 - At(l), C = 1 << T;
      r[T] = 0, d[T] = -1;
      var b = S[T];
      if (b !== null)
        for (S[T] = null, T = 0; T < b.length; T++) {
          var E = b[T];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~C;
    }
    a !== 0 && fo(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(c & ~t));
  }
  function fo(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - At(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function mo(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - At(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function ho(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : yc(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function yc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function pc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function vo() {
    var e = he.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Nh(e.type));
  }
  function go(e, t) {
    var l = he.p;
    try {
      return he.p = e, t();
    } finally {
      he.p = l;
    }
  }
  var ml = Math.random().toString(36).slice(2), it = "__reactFiber$" + ml, bt = "__reactProps$" + ml, Ra = "__reactContainer$" + ml, yo = "__reactEvents$" + ml, Hv = "__reactListeners$" + ml, Bv = "__reactHandles$" + ml, po = "__reactResources$" + ml, zn = "__reactMarker$" + ml, Di = "__reactLoad$" + ml;
  function _i(e) {
    delete e[it], delete e[bt], delete e[Hv], delete e[Bv];
  }
  function oa(e) {
    var t;
    if (t = e[it]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ra] || l[it]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = ah(e); e !== null; ) {
            if (l = e[it]) return l;
            e = ah(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ua(e) {
    if (e = e[it] || e[Ra]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Cn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ha(e) {
    var t = e[po];
    return t || (t = e[po] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function et(e) {
    e[zn] = !0;
  }
  function bo(e) {
    e[Di] = void 0;
  }
  var xo = /* @__PURE__ */ new Set(), So = {};
  function fa(e, t) {
    Ba(e, t), Ba(e + "Capture", t);
  }
  function Ba(e, t) {
    for (So[e] = t, e = 0; e < t.length; e++)
      xo.add(t[e]);
  }
  var Yv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), jo = {}, No = {};
  function Lv(e) {
    return mc.call(No, e) ? !0 : mc.call(jo, e) ? !1 : Yv.test(e) ? No[e] = !0 : (jo[e] = !0, !1);
  }
  var we = !1;
  function Eo() {
    var e = we;
    return we = !1, e;
  }
  function Ri(e, t, l) {
    if (Lv(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Ui(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function hl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function zt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function To(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qv(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, i.call(this, c);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function bc(e) {
    if (!e._valueTracker) {
      var t = To(e) ? "checked" : "value";
      e._valueTracker = qv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Mo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = To(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Gv = /[\n"\\]/g;
  function Yt(e) {
    return e.replace(
      Gv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function xc(e, t, l, a, n, i, c, r) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + zt(t)) : e.value !== "" + zt(t) && (e.value = "" + zt(t)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), t != null ? c === "number" && e.value == t ? Sc(e, zt(e.value)) : Sc(e, zt(t)) : l != null ? Sc(e, zt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + zt(r) : e.removeAttribute("name");
  }
  function Oo(e, t, l, a, n, i, c, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        bc(e);
        return;
      }
      l = l != null ? "" + zt(l) : "", t = t != null ? "" + zt(t) : l, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = r ? e.checked : !!a, e.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), bc(e);
  }
  function Sc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ya(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + zt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ao(e, t, l) {
    if (t != null && (t = "" + zt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + zt(l) : "";
  }
  function zo(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (ze(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = zt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), bc(e);
  }
  function La(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Qv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Co(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Qv.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function wo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", we = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Co(e, n, a), we = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Co(e, i, t[i]);
  }
  function jc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var Xv = /* @__PURE__ */ new Map([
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
  ]), Vv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Hi(e) {
    return Vv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function tl() {
  }
  var Nc = null;
  function Ec(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var qa = null, Ga = null;
  function Do(e) {
    var t = Ua(e);
    if (t && (e = t.stateNode)) {
      var l = e[bt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (xc(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Yt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[bt] || null;
                if (!n) throw Error(o(90));
                xc(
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
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && Mo(a);
          }
          break e;
        case "textarea":
          Ao(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ya(e, !!l.multiple, t, !1);
      }
    }
  }
  var Tc = !1;
  function _o(e, t, l) {
    if (Tc) return e(t, l);
    Tc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Tc = !1, (qa !== null || Ga !== null) && (Hu(), qa && (t = qa, e = Ga, Ga = qa = null, Do(t), e)))
        for (t = 0; t < e.length; t++) Do(e[t]);
    }
  }
  function wn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[bt] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, t, typeof l)
      );
    return l;
  }
  var vl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Mc = !1;
  if (vl)
    try {
      var Dn = {};
      Object.defineProperty(Dn, "passive", {
        get: function() {
          Mc = !0;
        }
      }), window.addEventListener("test", Dn, Dn), window.removeEventListener("test", Dn, Dn);
    } catch {
      Mc = !1;
    }
  var Ul = null, Oc = null, Bi = null;
  function Ro() {
    if (Bi) return Bi;
    var e, t = Oc, l = t.length, a, n = "value" in Ul ? Ul.value : Ul.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var c = l - e;
    for (a = 1; a <= c && t[l - a] === n[i - a]; a++) ;
    return Bi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Yi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Li() {
    return !0;
  }
  function Uo() {
    return !1;
  }
  function vt(e) {
    function t(l, a, n, i, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = c, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (l = e[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Li : Uo, this.isPropagationStopped = Uo, this;
    }
    return k(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Li);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Li);
      },
      persist: function() {
      },
      isPersistent: Li
    }), t;
  }
  var Hl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, qi = vt(Hl), _n = k({}, Hl, { view: 0, detail: 0 }), Zv = vt(_n), Ac, zc, Rn, Gi = k({}, _n, {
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
    getModifierState: wc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Rn && (Rn && e.type === "mousemove" ? (Ac = e.screenX - Rn.screenX, zc = e.screenY - Rn.screenY) : zc = Ac = 0, Rn = e), Ac);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : zc;
    }
  }), Ho = vt(Gi), Kv = k({}, Gi, { dataTransfer: 0 }), Jv = vt(Kv), kv = k({}, _n, { relatedTarget: 0 }), Cc = vt(kv), Fv = k({}, Hl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $v = vt(Fv), Wv = k({}, Hl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Iv = vt(Wv), Pv = k({}, Hl, { data: 0 }), Bo = vt(Pv), e0 = {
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
  }, t0 = {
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
  }, l0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function a0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = l0[e]) ? !!t[e] : !1;
  }
  function wc() {
    return a0;
  }
  var n0 = k({}, _n, {
    key: function(e) {
      if (e.key) {
        var t = e0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Yi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? t0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wc,
    charCode: function(e) {
      return e.type === "keypress" ? Yi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Yi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), i0 = vt(n0), u0 = k({}, Gi, {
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
  }), Yo = vt(u0), c0 = k({}, Hl, { submitter: 0 }), s0 = vt(c0), r0 = k({}, _n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wc
  }), o0 = vt(r0), f0 = k({}, Hl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), d0 = vt(f0), m0 = k({}, Gi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), h0 = vt(m0), v0 = k({}, Hl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), g0 = vt(v0), y0 = [9, 13, 27, 32], Dc = vl && "CompositionEvent" in window, Un = null;
  vl && "documentMode" in document && (Un = document.documentMode);
  var p0 = vl && "TextEvent" in window && !Un, Lo = vl && (!Dc || Un && 8 < Un && 11 >= Un), qo = " ", Go = !1;
  function Qo(e, t) {
    switch (e) {
      case "keyup":
        return y0.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Xo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Qa = !1;
  function b0(e, t) {
    switch (e) {
      case "compositionend":
        return Xo(t);
      case "keypress":
        return t.which !== 32 ? null : (Go = !0, qo);
      case "textInput":
        return e = t.data, e === qo && Go ? null : e;
      default:
        return null;
    }
  }
  function x0(e, t) {
    if (Qa)
      return e === "compositionend" || !Dc && Qo(e, t) ? (e = Ro(), Bi = Oc = Ul = null, Qa = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Lo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var S0 = {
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
  function Vo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!S0[e.type] : t === "textarea";
  }
  function Zo(e, t, l, a) {
    qa ? Ga ? Ga.push(a) : Ga = [a] : qa = a, t = Qu(t, "onChange"), 0 < t.length && (l = new qi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var Hn = null, Bn = null;
  function j0(e) {
    _m(e, 0);
  }
  function Qi(e) {
    var t = Cn(e);
    if (Mo(t)) return e;
  }
  function Ko(e, t) {
    if (e === "change") return t;
  }
  var Jo = !1;
  if (vl) {
    var _c;
    if (vl) {
      var Rc = "oninput" in document;
      if (!Rc) {
        var ko = document.createElement("div");
        ko.setAttribute("oninput", "return;"), Rc = typeof ko.oninput == "function";
      }
      _c = Rc;
    } else _c = !1;
    Jo = _c && (!document.documentMode || 9 < document.documentMode);
  }
  function Fo() {
    Hn && (Hn.detachEvent("onpropertychange", $o), Bn = Hn = null);
  }
  function $o(e) {
    if (e.propertyName === "value" && Qi(Bn)) {
      var t = [];
      Zo(
        t,
        Bn,
        e,
        Ec(e)
      ), _o(j0, t);
    }
  }
  function N0(e, t, l) {
    e === "focusin" ? (Fo(), Hn = t, Bn = l, Hn.attachEvent("onpropertychange", $o)) : e === "focusout" && Fo();
  }
  function E0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Qi(Bn);
  }
  function T0(e, t) {
    if (e === "click") return Qi(t);
  }
  function M0(e, t) {
    if (e === "input" || e === "change")
      return Qi(t);
  }
  function O0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ct = typeof Object.is == "function" ? Object.is : O0;
  function Yn(e, t) {
    if (Ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!mc.call(t, n) || !Ct(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Uc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Wo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Io(e, t) {
    var l = Wo(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Wo(l);
    }
  }
  function Po(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Po(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ef(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Uc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Uc(e.document);
    }
    return t;
  }
  function Hc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var A0 = vl && "documentMode" in document && 11 >= document.documentMode, Xa = null, Bc = null, Ln = null, Yc = !1;
  function tf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Yc || Xa == null || Xa !== Uc(a) || (a = Xa, "selectionStart" in a && Hc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ln && Yn(Ln, a) || (Ln = a, a = Qu(Bc, "onSelect"), 0 < a.length && (t = new qi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Xa)));
  }
  function da(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Va = {
    animationend: da("Animation", "AnimationEnd"),
    animationiteration: da("Animation", "AnimationIteration"),
    animationstart: da("Animation", "AnimationStart"),
    transitionrun: da("Transition", "TransitionRun"),
    transitionstart: da("Transition", "TransitionStart"),
    transitioncancel: da("Transition", "TransitionCancel"),
    transitionend: da("Transition", "TransitionEnd")
  }, Lc = {}, lf = {};
  vl && (lf = document.createElement("div").style, "AnimationEvent" in window || (delete Va.animationend.animation, delete Va.animationiteration.animation, delete Va.animationstart.animation), "TransitionEvent" in window || delete Va.transitionend.transition);
  function ma(e) {
    if (Lc[e]) return Lc[e];
    if (!Va[e]) return e;
    var t = Va[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in lf)
        return Lc[e] = t[l];
    return e;
  }
  var af = ma("animationend"), nf = ma("animationiteration"), uf = ma("animationstart"), z0 = ma("transitionrun"), C0 = ma("transitionstart"), w0 = ma("transitioncancel"), cf = ma("transitionend"), sf = /* @__PURE__ */ new Map(), qc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  qc.push("scrollEnd");
  function kt(e, t) {
    sf.set(e, t), fa(t, [e]);
  }
  var D0 = 0;
  function gl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = It.identifierPrefix;
    var l = D0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function rf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = fn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function yl(e, t) {
    return e = rf(e), t = rf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Xi = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Lt = [], Za = 0, Gc = 0;
  function Vi() {
    for (var e = Za, t = Gc = Za = 0; t < e; ) {
      var l = Lt[t];
      Lt[t++] = null;
      var a = Lt[t];
      Lt[t++] = null;
      var n = Lt[t];
      Lt[t++] = null;
      var i = Lt[t];
      if (Lt[t++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      i !== 0 && of(l, n, i);
    }
  }
  function Zi(e, t, l, a) {
    Lt[Za++] = e, Lt[Za++] = t, Lt[Za++] = l, Lt[Za++] = a, Gc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Qc(e, t, l, a) {
    return Zi(e, t, l, a), Ki(e);
  }
  function ha(e, t) {
    return Zi(e, null, null, t), Ki(e);
  }
  function of(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - At(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Ki(e) {
    if (50 < ci)
      throw ci = 0, Uu = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ka = {};
  function _0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, l, a) {
    return new _0(e, t, l, a);
  }
  function Xc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function pl(e, t) {
    var l = e.alternate;
    return l === null ? (l = xt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function ff(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ji(e, t, l, a, n, i) {
    var c = 0;
    if (a = e, typeof a == "function") Xc(a) && (c = 1);
    else if (typeof a == "string")
      c = cy(
        e,
        l,
        Bt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case de:
          return e = xt(31, l, t, n), e.elementType = de, e.lanes = i, e;
        case q:
          return va(l.children, n, i, t);
        case V:
          c = 8, n |= 24;
          break;
        case Se:
          return e = xt(12, l, t, n | 2), e.elementType = Se, e.lanes = i, e;
        case L:
          return e = xt(13, l, t, n), e.elementType = L, e.lanes = i, e;
        case h:
          return e = xt(19, l, t, n), e.elementType = h, e.lanes = i, e;
        case re:
        case m:
          return e = n | 32, e = xt(30, l, t, e), e.elementType = m, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case se:
                c = 10;
                break e;
              case W:
                c = 9;
                break e;
              case _:
                c = 11;
                break e;
              case B:
                c = 14;
                break e;
              case F:
                c = 16, a = null;
                break e;
            }
          c = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = xt(c, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function va(e, t, l, a) {
    return e = xt(7, e, a, t), e.lanes = l, e;
  }
  function Vc(e, t, l) {
    return e = xt(6, e, null, t), e.lanes = l, e;
  }
  function df(e) {
    var t = xt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Zc(e, t, l) {
    return t = xt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var mf = /* @__PURE__ */ new WeakMap();
  function qt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = mf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: io(t)
      }, mf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: io(t)
    };
  }
  var Ja = [], ka = 0, ki = null, qn = 0, Gt = [], Qt = 0, Bl = null, ll = 1, al = "";
  function bl(e, t) {
    Ja[ka++] = qn, Ja[ka++] = ki, ki = e, qn = t;
  }
  function hf(e, t, l) {
    Gt[Qt++] = ll, Gt[Qt++] = al, Gt[Qt++] = Bl, Bl = e;
    var a = ll;
    e = al;
    var n = 32 - At(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - At(t) + n;
    if (30 < i) {
      var c = n - n % 5;
      i = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, ll = 1 << 32 - At(t) + n | l << n | a, al = i + e;
    } else
      ll = 1 << i | l << n | a, al = e;
  }
  function Fi(e) {
    e.return !== null && (bl(e, 1), hf(e, 1, 0));
  }
  function Kc(e) {
    for (; e === ki; )
      ki = Ja[--ka], Ja[ka] = null, qn = Ja[--ka], Ja[ka] = null;
    for (; e === Bl; )
      Bl = Gt[--Qt], Gt[Qt] = null, al = Gt[--Qt], Gt[Qt] = null, ll = Gt[--Qt], Gt[Qt] = null;
  }
  function vf(e, t) {
    Gt[Qt++] = ll, Gt[Qt++] = al, Gt[Qt++] = Bl, ll = t.id, al = t.overflow, Bl = e;
  }
  var tt = null, Ge = null, je = !1, Yl = null, Xt = !1, Jc = Error(o(519));
  function Ll(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Gn(qt(t, e)), Jc;
  }
  function gf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[it] = e, t[bt] = a, l) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ri.length; l++)
          Te(ri[l], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), Oo(
          t,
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
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), zo(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Bm(t.textContent, l) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = tl), t = !0) : t = !1, t || Ll(e, !0);
  }
  function $i(e) {
    for (tt = e.return; tt; )
      switch (tt.tag) {
        case 5:
        case 31:
        case 13:
          Xt = !1;
          return;
        case 27:
        case 3:
          Xt = !0;
          return;
        default:
          tt = tt.return;
      }
  }
  function Fa(e) {
    if (e !== tt) return !1;
    if (!je) return $i(e), je = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Nr(e.type, e.memoizedProps)), l = !l), l && Ge && Ll(e), $i(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = lh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = lh(e);
    } else
      t === 27 ? (t = Ge, ta(e.type) ? (e = Dr, Dr = null, Ge = e) : Ge = t) : Ge = tt ? Zt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ga() {
    Ge = tt = null, je = !1;
  }
  function kc() {
    var e = Yl;
    return e !== null && (Nt === null ? Nt = e : Nt.push.apply(
      Nt,
      e
    ), Yl = null), e;
  }
  function Gn(e) {
    Yl === null ? Yl = [e] : Yl.push(e);
  }
  var Fc = dt(null), ya = null, xl = null;
  function ql(e, t, l) {
    De(Fc, t._currentValue), t._currentValue = l;
  }
  function Sl(e) {
    e._currentValue = Fc.current, Ze(Fc);
  }
  function Wi(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function $c(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var c = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var d = 0; d < t.length; d++)
            if (r.context === t[d]) {
              i.lanes |= l, r = i.alternate, r !== null && (r.lanes |= l), Wi(
                i.return,
                l,
                e
              ), a || (c = null);
              break e;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(o(341));
        c.lanes |= l, i = c.alternate, i !== null && (i.lanes |= l), Wi(c, l, e), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), Wi(
          n.return,
          l,
          e
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === e) {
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
  function pa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(o(387));
        if (c = c.memoizedProps, c !== null) {
          var r = n.type;
          Ct(n.pendingProps.value, c.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === te.current) {
        if (c = n.alternate, c === null) throw Error(o(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Sn) : e = [Sn]);
      }
      n = n.return;
    }
    return e !== null && $c(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Ii(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ct(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ba(e) {
    ya = e, xl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ut(e) {
    return yf(ya, e);
  }
  function Pi(e, t) {
    return ya === null && ba(e), yf(e, t);
  }
  function yf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, xl === null) {
      if (e === null) throw Error(o(308));
      xl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else xl = xl.next = t;
    return l;
  }
  var R0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, U0 = s.unstable_scheduleCallback, H0 = s.unstable_NormalPriority, Fe = {
    $$typeof: se,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Wc() {
    return {
      controller: new R0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Qn(e) {
    e.refCount--, e.refCount === 0 && U0(H0, function() {
      e.controller.abort();
    });
  }
  function pf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Xn = null;
  function B0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Vn = null, Ic = 0, xa = 0, $a = null;
  function Y0(e, t) {
    if (Vn === null) {
      var l = Vn = [];
      Ic = 0, xa = hr(), $a = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Ic++, t.then(bf, bf), t;
  }
  function bf() {
    if (--Ic === 0 && (Xn = null, Vn !== null)) {
      $a !== null && ($a.status = "fulfilled");
      var e = Vn;
      Vn = null, xa = 0, $a = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function L0(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var xf = ie.S;
  ie.S = function(e, t) {
    if (dm = Mt(), typeof t == "object" && t !== null && typeof t.then == "function" && Y0(e, t), Xn !== null)
      for (var l = vn; l !== null; )
        pf(l, Xn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = vn; a !== null; )
        pf(a, l), a = a.next;
      if (xa !== 0) {
        a = Xn, a === null && (a = Xn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    xf !== null && xf(e, t);
  };
  var Sa = dt(null);
  function Pc() {
    var e = Sa.current;
    return e !== null ? e : qe.pooledCache;
  }
  function eu(e, t) {
    t === null ? De(Sa, Sa.current) : De(Sa, t.pool);
  }
  function Sf() {
    var e = Pc();
    return e === null ? null : { parent: Fe._currentValue, pool: e };
  }
  var Wa = Error(o(460)), es = Error(o(474)), tu = Error(o(542)), lu = { then: function() {
  } };
  function jf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Nf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(tl, tl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Tf(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then(tl, tl);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Tf(e), e;
        }
        throw Na = t, Wa;
    }
  }
  function ja(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Na = l, Wa) : l;
    }
  }
  var Na = null;
  function Ef() {
    if (Na === null) throw Error(o(459));
    var e = Na;
    return Na = null, e;
  }
  function Tf(e) {
    if (e === Wa || e === tu)
      throw Error(o(483));
  }
  var Ia = null, Zn = 0;
  function au(e) {
    var t = Zn;
    return Zn += 1, Ia === null && (Ia = []), Nf(Ia, e, t);
  }
  function Gl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function nu(e, t) {
    throw t.$$typeof === Q ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Mf(e) {
    function t(x, v) {
      if (e) {
        var N = x.deletions;
        N === null ? (x.deletions = [v], x.flags |= 16) : N.push(v);
      }
    }
    function l(x, v) {
      if (!e) return null;
      for (; v !== null; )
        t(x, v), v = v.sibling;
      return null;
    }
    function a(x) {
      for (var v = /* @__PURE__ */ new Map(); x !== null; )
        x.key === null ? v.set(x.index, x) : v.set(x.key, x), x = x.sibling;
      return v;
    }
    function n(x, v) {
      return x = pl(x, v), x.index = 0, x.sibling = null, x;
    }
    function i(x, v, N) {
      return x.index = N, e ? (N = x.alternate, N !== null ? (N = N.index, N < v ? (x.flags |= 2, v) : N) : (x.flags |= 134217730, v)) : (x.flags |= 1048576, v);
    }
    function c(x) {
      return e && x.alternate === null && (x.flags |= 134217730), x;
    }
    function r(x, v, N, z) {
      return v === null || v.tag !== 6 ? (v = Vc(N, x.mode, z), v.return = x, v) : (v = n(v, N), v.return = x, v);
    }
    function d(x, v, N, z) {
      var P = N.type;
      return P === q ? (x = T(
        x,
        v,
        N.props.children,
        z,
        N.key
      ), Gl(x, N), x) : v !== null && (v.elementType === P || typeof P == "object" && P !== null && P.$$typeof === F && ja(P) === v.type) ? (v = n(v, N.props), Gl(v, N), v.return = x, v) : (v = Ji(
        N.type,
        N.key,
        N.props,
        null,
        x.mode,
        z
      ), Gl(v, N), v.return = x, v);
    }
    function S(x, v, N, z) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== N.containerInfo || v.stateNode.implementation !== N.implementation ? (v = Zc(N, x.mode, z), v.return = x, v) : (v = n(v, N.children || []), v.return = x, v);
    }
    function T(x, v, N, z, P) {
      return v === null || v.tag !== 7 ? (v = va(
        N,
        x.mode,
        z,
        P
      ), v.return = x, v) : (v = n(v, N), v.return = x, v);
    }
    function C(x, v, N) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Vc(
          "" + v,
          x.mode,
          N
        ), v.return = x, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ce:
            return N = Ji(
              v.type,
              v.key,
              v.props,
              null,
              x.mode,
              N
            ), Gl(N, v), N.return = x, N;
          case X:
            return v = Zc(
              v,
              x.mode,
              N
            ), v.return = x, v;
          case F:
            return v = ja(v), C(x, v, N);
        }
        if (ze(v) || $(v))
          return v = va(
            v,
            x.mode,
            N,
            null
          ), v.return = x, v;
        if (typeof v.then == "function")
          return C(x, au(v), N);
        if (v.$$typeof === se)
          return C(
            x,
            Pi(x, v),
            N
          );
        nu(x, v);
      }
      return null;
    }
    function b(x, v, N, z) {
      var P = v !== null ? v.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return P !== null ? null : r(x, v, "" + N, z);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ce:
            return N.key === P ? d(x, v, N, z) : null;
          case X:
            return N.key === P ? S(x, v, N, z) : null;
          case F:
            return N = ja(N), b(x, v, N, z);
        }
        if (ze(N) || $(N))
          return P !== null ? null : T(x, v, N, z, null);
        if (typeof N.then == "function")
          return b(
            x,
            v,
            au(N),
            z
          );
        if (N.$$typeof === se)
          return b(
            x,
            v,
            Pi(x, N),
            z
          );
        nu(x, N);
      }
      return null;
    }
    function E(x, v, N, z, P) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return x = x.get(N) || null, r(v, x, "" + z, P);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case ce:
            return x = x.get(
              z.key === null ? N : z.key
            ) || null, d(v, x, z, P);
          case X:
            return x = x.get(
              z.key === null ? N : z.key
            ) || null, S(v, x, z, P);
          case F:
            return z = ja(z), E(
              x,
              v,
              N,
              z,
              P
            );
        }
        if (ze(z) || $(z))
          return x = x.get(N) || null, T(v, x, z, P, null);
        if (typeof z.then == "function")
          return E(
            x,
            v,
            N,
            au(z),
            P
          );
        if (z.$$typeof === se)
          return E(
            x,
            v,
            N,
            Pi(v, z),
            P
          );
        nu(v, z);
      }
      return null;
    }
    function K(x, v, N, z) {
      for (var P = null, Oe = null, oe = v, ve = v = 0, Ie = null; oe !== null && ve < N.length; ve++) {
        oe.index > ve ? (Ie = oe, oe = null) : Ie = oe.sibling;
        var Ce = b(
          x,
          oe,
          N[ve],
          z
        );
        if (Ce === null) {
          oe === null && (oe = Ie);
          break;
        }
        e && oe && Ce.alternate === null && t(x, oe), v = i(Ce, v, ve), Oe === null ? P = Ce : Oe.sibling = Ce, Oe = Ce, oe = Ie;
      }
      if (ve === N.length)
        return l(x, oe), je && bl(x, ve), P;
      if (oe === null) {
        for (; ve < N.length; ve++)
          oe = C(x, N[ve], z), oe !== null && (v = i(
            oe,
            v,
            ve
          ), Oe === null ? P = oe : Oe.sibling = oe, Oe = oe);
        return je && bl(x, ve), P;
      }
      for (oe = a(oe); ve < N.length; ve++)
        Ie = E(
          oe,
          x,
          ve,
          N[ve],
          z
        ), Ie !== null && (e && (Ce = Ie.alternate, Ce !== null && oe.delete(Ce.key === null ? ve : Ce.key)), v = i(
          Ie,
          v,
          ve
        ), Oe === null ? P = Ie : Oe.sibling = Ie, Oe = Ie);
      return e && oe.forEach(function(ua) {
        return t(x, ua);
      }), je && bl(x, ve), P;
    }
    function ae(x, v, N, z) {
      if (N == null) throw Error(o(151));
      for (var P = null, Oe = null, oe = v, ve = v = 0, Ie = null, Ce = N.next(); oe !== null && !Ce.done; ve++, Ce = N.next()) {
        oe.index > ve ? (Ie = oe, oe = null) : Ie = oe.sibling;
        var ua = b(x, oe, Ce.value, z);
        if (ua === null) {
          oe === null && (oe = Ie);
          break;
        }
        e && oe && ua.alternate === null && t(x, oe), v = i(ua, v, ve), Oe === null ? P = ua : Oe.sibling = ua, Oe = ua, oe = Ie;
      }
      if (Ce.done)
        return l(x, oe), je && bl(x, ve), P;
      if (oe === null) {
        for (; !Ce.done; ve++, Ce = N.next())
          Ce = C(x, Ce.value, z), Ce !== null && (v = i(Ce, v, ve), Oe === null ? P = Ce : Oe.sibling = Ce, Oe = Ce);
        return je && bl(x, ve), P;
      }
      for (oe = a(oe); !Ce.done; ve++, Ce = N.next())
        Ce = E(oe, x, ve, Ce.value, z), Ce !== null && (e && (Ie = Ce.alternate, Ie !== null && oe.delete(
          Ie.key === null ? ve : Ie.key
        )), v = i(Ce, v, ve), Oe === null ? P = Ce : Oe.sibling = Ce, Oe = Ce);
      return e && oe.forEach(function(by) {
        return t(x, by);
      }), je && bl(x, ve), P;
    }
    function xe(x, v, N, z) {
      if (typeof N == "object" && N !== null && N.type === q && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ce:
            e: {
              for (var P = N.key; v !== null; ) {
                if (v.key === P) {
                  if (P = N.type, P === q) {
                    if (v.tag === 7) {
                      l(
                        x,
                        v.sibling
                      ), z = n(
                        v,
                        N.props.children
                      ), Gl(z, N), z.return = x, x = z;
                      break e;
                    }
                  } else if (v.elementType === P || typeof P == "object" && P !== null && P.$$typeof === F && ja(P) === v.type) {
                    l(
                      x,
                      v.sibling
                    ), z = n(v, N.props), Gl(z, N), z.return = x, x = z;
                    break e;
                  }
                  l(x, v);
                  break;
                } else t(x, v);
                v = v.sibling;
              }
              N.type === q ? (z = va(
                N.props.children,
                x.mode,
                z,
                N.key
              ), Gl(z, N), z.return = x, x = z) : (z = Ji(
                N.type,
                N.key,
                N.props,
                null,
                x.mode,
                z
              ), Gl(z, N), z.return = x, x = z);
            }
            return c(x);
          case X:
            e: {
              for (P = N.key; v !== null; ) {
                if (v.key === P)
                  if (v.tag === 4 && v.stateNode.containerInfo === N.containerInfo && v.stateNode.implementation === N.implementation) {
                    l(
                      x,
                      v.sibling
                    ), z = n(v, N.children || []), z.return = x, x = z;
                    break e;
                  } else {
                    l(x, v);
                    break;
                  }
                else t(x, v);
                v = v.sibling;
              }
              z = Zc(N, x.mode, z), z.return = x, x = z;
            }
            return c(x);
          case F:
            return N = ja(N), xe(
              x,
              v,
              N,
              z
            );
        }
        if (ze(N))
          return K(
            x,
            v,
            N,
            z
          );
        if ($(N)) {
          if (P = $(N), typeof P != "function") throw Error(o(150));
          return N = P.call(N), ae(
            x,
            v,
            N,
            z
          );
        }
        if (typeof N.then == "function")
          return xe(
            x,
            v,
            au(N),
            z
          );
        if (N.$$typeof === se)
          return xe(
            x,
            v,
            Pi(x, N),
            z
          );
        nu(x, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, v !== null && v.tag === 6 ? (l(x, v.sibling), z = n(v, N), z.return = x, x = z) : (l(x, v), z = Vc(N, x.mode, z), z.return = x, x = z), c(x)) : l(x, v);
    }
    return function(x, v, N, z) {
      try {
        Zn = 0;
        var P = xe(
          x,
          v,
          N,
          z
        );
        return Ia = null, P;
      } catch (oe) {
        if (oe === Wa || oe === tu) throw oe;
        var Oe = xt(29, oe, null, x.mode);
        return Oe.lanes = z, Oe.return = x, Oe;
      }
    };
  }
  var Ea = Mf(!0), Of = Mf(!1), Ql = !1;
  function ts(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ls(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Xl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Vl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (_e & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Ki(e), of(e, null, l), t;
    }
    return Zi(e, a, t, l), Ki(e);
  }
  function Kn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, mo(e, l);
    }
  }
  function as(e, t) {
    var l = e.updateQueue, a = e.alternate;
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
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var ns = !1;
  function Jn() {
    if (ns) {
      var e = $a;
      if (e !== null) throw e;
    }
  }
  function kn(e, t, l, a) {
    ns = !1;
    var n = e.updateQueue;
    Ql = !1;
    var i = n.firstBaseUpdate, c = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var d = r, S = d.next;
      d.next = null, c === null ? i = S : c.next = S, c = d;
      var T = e.alternate;
      T !== null && (T = T.updateQueue, r = T.lastBaseUpdate, r !== c && (r === null ? T.firstBaseUpdate = S : r.next = S, T.lastBaseUpdate = d));
    }
    if (i !== null) {
      var C = n.baseState;
      c = 0, T = S = d = null, r = i;
      do {
        var b = r.lane & -536870913, E = b !== r.lane;
        if (E ? (Me & b) === b : (a & b) === b) {
          b !== 0 && b === xa && (ns = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var K = e, ae = r;
            b = t;
            var xe = l;
            switch (ae.tag) {
              case 1:
                if (K = ae.payload, typeof K == "function") {
                  C = K.call(xe, C, b);
                  break e;
                }
                C = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = ae.payload, b = typeof K == "function" ? K.call(xe, C, b) : K, b == null) break e;
                C = k({}, C, b);
                break e;
              case 2:
                Ql = !0;
            }
          }
          b = r.callback, b !== null && (e.flags |= 64, E && (e.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [b] : E.push(b));
        } else
          E = {
            lane: b,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, T === null ? (S = T = E, d = C) : T = T.next = E, c |= b;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          E = r, r = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      T === null && (d = C), n.baseState = d, n.firstBaseUpdate = S, n.lastBaseUpdate = T, i === null && (n.shared.lanes = 0), Wl |= c, e.lanes = c, e.memoizedState = C;
    }
  }
  function Af(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function zf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Af(l[e], t);
  }
  var Zl = dt(null), iu = dt(0);
  function Cf(e, t) {
    e = Ml, De(iu, e), De(Zl, t), Ml = e | t.baseLanes;
  }
  function is() {
    De(iu, Ml), De(Zl, Zl.current);
  }
  function us() {
    Ml = iu.current, Ze(Zl), Ze(iu);
  }
  var ct = dt(null), mt = null;
  function Kl(e) {
    var t = e.alternate;
    De(st, st.current & 1), De(ct, e), mt === null && (t === null || Zl.current !== null || t.memoizedState !== null) && (mt = e);
  }
  function cs(e) {
    De(st, st.current), De(ct, e), mt === null && (mt = e);
  }
  function wf(e) {
    e.tag === 22 ? (De(st, st.current), De(ct, e), mt === null && (mt = e)) : Jl();
  }
  function Jl() {
    De(st, st.current), De(ct, ct.current);
  }
  function wt(e) {
    Ze(ct), mt === e && (mt = null), Ze(st);
  }
  var st = dt(0);
  function Fn(e, t) {
    De(ct, ct.current), De(st, t);
  }
  function ss(e) {
    Ze(st), Ze(ct), mt === e && (mt = null);
  }
  function uu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Cr(l) || wr(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var jl = 0, be = null, Le = null, $e = null, cu = !1, Pa = !1, Ta = !1, su = 0, $n = 0, en = null, q0 = 0;
  function Ke() {
    throw Error(o(321));
  }
  function rs(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Ct(e[l], t[l])) return !1;
    return !0;
  }
  function os(e, t, l, a, n, i) {
    return jl = i, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ie.H = e === null || e.memoizedState === null ? hd : vd, Ta = !1, i = l(a, n), Ta = !1, Pa && (i = _f(
      t,
      l,
      a,
      n
    )), Df(e), i;
  }
  function Df(e) {
    ie.H = vu;
    var t = Le !== null && Le.next !== null;
    if (jl = 0, $e = Le = be = null, cu = !1, $n = 0, en = null, t) throw Error(o(300));
    e === null || We || (e = e.dependencies, e !== null && Ii(e) && (We = !0));
  }
  function _f(e, t, l, a) {
    be = e;
    var n = 0;
    do {
      if (Pa && (en = null), $n = 0, Pa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, $e = Le = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      ie.H = k0, i = t(l, a);
    } while (Pa);
    return i;
  }
  function G0() {
    var e = ie.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Wn(t) : t, e = e.useState()[0], (Le !== null ? Le.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function fs() {
    var e = su !== 0;
    return su = 0, e;
  }
  function ds(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function ms(e) {
    if (cu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      cu = !1;
    }
    jl = 0, $e = Le = be = null, Pa = !1, $n = su = 0, en = null;
  }
  function gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $e === null ? be.memoizedState = $e = e : $e = $e.next = e, $e;
  }
  function ke() {
    if (Le === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Le.next;
    var t = $e === null ? be.memoizedState : $e.next;
    if (t !== null)
      $e = t, Le = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(o(467)) : Error(o(310));
      Le = e, e = {
        memoizedState: Le.memoizedState,
        baseState: Le.baseState,
        baseQueue: Le.baseQueue,
        queue: Le.queue,
        next: null
      }, $e === null ? be.memoizedState = $e = e : $e = $e.next = e;
    }
    return $e;
  }
  function ru() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wn(e) {
    var t = $n;
    return $n += 1, en === null && (en = []), e = Nf(en, e, t), t = be, ($e === null ? t.memoizedState : $e.next) === null && (t = t.alternate, ie.H = t === null || t.memoizedState === null ? hd : vd), e;
  }
  function ou(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Wn(e);
      if (e.$$typeof === H) return;
      if (e.$$typeof === se) return ut(e);
    }
    throw Error(o(438, String(e)));
  }
  function hs(e) {
    var t = null, l = be.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = be.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = ru(), be.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = fe;
    return t.index++, l;
  }
  function Nl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function fu(e) {
    var t = ke();
    return vs(t, Le, e);
  }
  function vs(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = i.next, i.next = c;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var r = c = null, d = null, S = t, T = !1;
      do {
        var C = S.lane & -536870913;
        if (C !== S.lane ? (Me & C) === C : (jl & C) === C) {
          var b = S.revertLane;
          if (b === 0)
            d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), C === xa && (T = !0);
          else if ((jl & b) === b) {
            S = S.next, b === xa && (T = !0);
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
            }, d === null ? (r = d = C, c = i) : d = d.next = C, be.lanes |= b, Wl |= b;
          C = S.action, Ta && l(i, C), i = S.hasEagerState ? S.eagerState : l(i, C);
        } else
          b = {
            lane: C,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, d === null ? (r = d = b, c = i) : d = d.next = b, be.lanes |= C, Wl |= C;
        S = S.next;
      } while (S !== null && S !== t);
      if (d === null ? c = i : d.next = r, !Ct(i, e.memoizedState) && (We = !0, T && (l = $a, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = c, e.baseQueue = d, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function gs(e) {
    var t = ke(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        i = e(i, c.action), c = c.next;
      while (c !== n);
      Ct(i, t.memoizedState) || (We = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Rf(e, t, l) {
    var a = be, n = ke(), i = je;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var c = !Ct(
      (Le || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, We = !0), n = n.queue, bs(Bf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || c || $e !== null && ($e.memoizedState.tag & 1) !== 0, tn(
      e ? 9 : 8,
      { destroy: void 0 },
      Hf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(o(349));
      i || (jl & 127) !== 0 || Uf(a, t, l);
    }
    return l;
  }
  function Uf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = be.updateQueue, t === null ? (t = ru(), be.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Hf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Yf(t) && Lf(e);
  }
  function Bf(e, t, l) {
    return l(function() {
      Yf(t) && Lf(e);
    });
  }
  function Yf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Ct(e, l);
    } catch {
      return !0;
    }
  }
  function Lf(e) {
    var t = ha(e, 2);
    t !== null && Et(t, e, 2);
  }
  function ys(e) {
    var t = gt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ta) {
        Rl(!0);
        try {
          l();
        } finally {
          Rl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Nl,
      lastRenderedState: e
    }, t;
  }
  function qf(e, t, l, a) {
    return e.baseState = l, vs(
      e,
      Le,
      typeof a == "function" ? a : Nl
    );
  }
  function Q0(e, t, l, a, n) {
    if (hu(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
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
      ie.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Gf(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Gf(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = ie.T, c = {};
      c.types = i !== null ? i.types : null, ie.T = c;
      try {
        var r = l(n, a), d = ie.S;
        d !== null && d(c, r), Qf(e, t, r);
      } catch (S) {
        ps(e, t, S);
      } finally {
        i !== null && c.types !== null && (i.types = c.types), ie.T = i;
      }
    } else
      try {
        i = l(n, a), Qf(e, t, i);
      } catch (S) {
        ps(e, t, S);
      }
  }
  function Qf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Xf(e, t, a);
      },
      function(a) {
        return ps(e, t, a);
      }
    ) : Xf(e, t, l);
  }
  function Xf(e, t, l) {
    t.status = "fulfilled", t.value = l, Vf(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Gf(e, l)));
  }
  function ps(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Vf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Vf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zf(e, t) {
    return t;
  }
  function Kf(e, t) {
    if (je) {
      var l = qe.formState;
      if (l !== null) {
        e: {
          var a = be;
          if (je) {
            if (Ge) {
              t: {
                for (var n = Ge, i = Xt; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = Zt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Ge = Zt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Ll(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = gt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zf,
      lastRenderedState: t
    }, l.queue = a, l = fd.bind(
      null,
      be,
      a
    ), a.dispatch = l, a = ys(!1), i = Es.bind(
      null,
      be,
      !1,
      a.queue
    ), a = gt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = Q0.bind(
      null,
      be,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Jf(e) {
    var t = ke();
    return kf(t, Le, e);
  }
  function kf(e, t, l) {
    if (t = vs(
      e,
      t,
      Zf
    )[0], e = fu(Nl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Wn(t);
      } catch (c) {
        throw c === Wa ? tu : c;
      }
    else a = t;
    t = ke();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (be.flags |= 2048, tn(
      9,
      { destroy: void 0 },
      X0.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function X0(e, t) {
    e.action = t;
  }
  function Ff(e) {
    var t = ke(), l = Le;
    if (l !== null)
      return kf(t, l, e);
    ke(), t = t.memoizedState, l = ke();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function tn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = be.updateQueue, t === null && (t = ru(), be.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function $f() {
    return ke().memoizedState;
  }
  function du(e, t, l, a) {
    var n = gt();
    be.flags |= e, n.memoizedState = tn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function mu(e, t, l, a) {
    var n = ke();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Le !== null && a !== null && rs(a, Le.memoizedState.deps) ? n.memoizedState = tn(t, i, l, a) : (be.flags |= e, n.memoizedState = tn(
      1 | t,
      i,
      l,
      a
    ));
  }
  function Wf(e, t) {
    du(8390656, 8, e, t);
  }
  function bs(e, t) {
    mu(2048, 8, e, t);
  }
  function V0(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = ru(), be.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function If(e) {
    var t = ke().memoizedState;
    return V0({ ref: t, nextImpl: e }), function() {
      if ((_e & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Pf(e, t) {
    return mu(4, 2, e, t);
  }
  function ed(e, t) {
    return mu(4, 4, e, t);
  }
  function td(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function ld(e, t, l) {
    l = l != null ? l.concat([e]) : null, mu(4, 4, td.bind(null, t, e), l);
  }
  function xs() {
  }
  function ad(e, t) {
    var l = ke();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && rs(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function nd(e, t) {
    var l = ke();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && rs(t, a[1]))
      return a[0];
    if (a = e(), Ta) {
      Rl(!0);
      try {
        e();
      } finally {
        Rl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Ss(e, t, l) {
    return l === void 0 || (jl & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = hm(), be.lanes |= e, Wl |= e, l);
  }
  function id(e, t, l, a) {
    return Ct(l, t) ? l : Zl.current !== null ? (e = Ss(e, l, a), Ct(e, t) || (We = !0), e) : (jl & 106) === 0 || (jl & 1073741824) !== 0 && (Me & 261930) === 0 ? (We = !0, e.memoizedState = l) : (e = hm(), be.lanes |= e, Wl |= e, t);
  }
  function ud(e, t, l, a, n) {
    var i = he.p;
    he.p = i !== 0 && 8 > i ? i : 8;
    var c = ie.T, r = {};
    r.types = c !== null ? c.types : null, ie.T = r, Es(e, !1, t, l);
    try {
      var d = n(), S = ie.S;
      if (S !== null && S(r, d), d !== null && typeof d == "object" && typeof d.then == "function") {
        var T = L0(
          d,
          a
        );
        In(
          e,
          t,
          T,
          Ut(e)
        );
      } else
        In(
          e,
          t,
          a,
          Ut(e)
        );
    } catch (C) {
      In(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: C },
        Ut()
      );
    } finally {
      he.p = i, c !== null && r.types !== null && (c.types = r.types), ie.T = c;
    }
  }
  function Z0() {
  }
  function js(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = cd(e).queue;
    ud(
      e,
      n,
      t,
      ht,
      l === null ? Z0 : function() {
        return sd(e), l(a);
      }
    );
  }
  function cd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ht,
      baseState: ht,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Nl,
        lastRenderedState: ht
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Nl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function sd(e) {
    var t = cd(e);
    t.next === null && (t = e.alternate.memoizedState), In(
      e,
      t.next.queue,
      {},
      Ut()
    );
  }
  function Ns() {
    return ut(Sn);
  }
  function rd() {
    return ke().memoizedState;
  }
  function od() {
    return ke().memoizedState;
  }
  function K0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ut();
          e = Xl(l);
          var a = Vl(t, e, l);
          a !== null && (Et(a, t, l), Kn(a, t, l)), t = { cache: Wc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function J0(e, t, l) {
    var a = Ut();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, hu(e) ? dd(t, l) : (l = Qc(e, t, l, a), l !== null && (Et(l, e, a), md(l, t, a)));
  }
  function fd(e, t, l) {
    var a = Ut();
    In(e, t, l, a);
  }
  function In(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (hu(e)) dd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var c = t.lastRenderedState, r = i(c, l);
          if (n.hasEagerState = !0, n.eagerState = r, Ct(r, c))
            return Zi(e, t, n, 0), qe === null && Vi(), !1;
        } catch {
        }
      if (l = Qc(e, t, n, a), l !== null)
        return Et(l, e, a), md(l, t, a), !0;
    }
    return !1;
  }
  function Es(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: hr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, hu(e)) {
      if (t) throw Error(o(479));
    } else
      t = Qc(
        e,
        l,
        a,
        2
      ), t !== null && Et(t, e, 2);
  }
  function hu(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function dd(e, t) {
    Pa = cu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function md(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, mo(e, l);
    }
  }
  var vu = {
    readContext: ut,
    use: ou,
    useCallback: Ke,
    useContext: Ke,
    useEffect: Ke,
    useImperativeHandle: Ke,
    useLayoutEffect: Ke,
    useInsertionEffect: Ke,
    useMemo: Ke,
    useReducer: Ke,
    useRef: Ke,
    useState: Ke,
    useDebugValue: Ke,
    useDeferredValue: Ke,
    useTransition: Ke,
    useSyncExternalStore: Ke,
    useId: Ke,
    useHostTransitionStatus: Ke,
    useFormState: Ke,
    useActionState: Ke,
    useOptimistic: Ke,
    useMemoCache: Ke,
    useCacheRefresh: Ke,
    useEffectEvent: Ke
  }, hd = {
    readContext: ut,
    use: ou,
    useCallback: function(e, t) {
      return gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ut,
    useEffect: Wf,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, du(
        4194308,
        4,
        td.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return du(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      du(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = gt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ta) {
        Rl(!0);
        try {
          e();
        } finally {
          Rl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = gt();
      if (l !== void 0) {
        var n = l(t);
        if (Ta) {
          Rl(!0);
          try {
            l(t);
          } finally {
            Rl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = J0.bind(
        null,
        be,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ys(e);
      var t = e.queue, l = fd.bind(null, be, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: xs,
    useDeferredValue: function(e, t) {
      var l = gt();
      return Ss(l, e, t);
    },
    useTransition: function() {
      var e = ys(!1);
      return e = ud.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = be, n = gt();
      if (je) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), qe === null)
          throw Error(o(349));
        (Me & 127) !== 0 || Uf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, Wf(Bf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, tn(
        9,
        { destroy: void 0 },
        Hf.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = gt(), t = qe.identifierPrefix;
      if (je) {
        var l = al, a = ll;
        l = (a & ~(1 << 32 - At(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = su++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = q0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ns,
    useFormState: Kf,
    useActionState: Kf,
    useOptimistic: function(e) {
      var t = gt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Es.bind(
        null,
        be,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: hs,
    useCacheRefresh: function() {
      return gt().memoizedState = K0.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = gt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((_e & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, vd = {
    readContext: ut,
    use: ou,
    useCallback: ad,
    useContext: ut,
    useEffect: bs,
    useImperativeHandle: ld,
    useInsertionEffect: Pf,
    useLayoutEffect: ed,
    useMemo: nd,
    useReducer: fu,
    useRef: $f,
    useState: function() {
      return fu(Nl);
    },
    useDebugValue: xs,
    useDeferredValue: function(e, t) {
      var l = ke();
      return id(
        l,
        Le.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = fu(Nl)[0], t = ke().memoizedState;
      return [
        typeof e == "boolean" ? e : Wn(e),
        t
      ];
    },
    useSyncExternalStore: Rf,
    useId: rd,
    useHostTransitionStatus: Ns,
    useFormState: Jf,
    useActionState: Jf,
    useOptimistic: function(e, t) {
      var l = ke();
      return qf(l, Le, e, t);
    },
    useMemoCache: hs,
    useCacheRefresh: od,
    useEffectEvent: If
  }, k0 = {
    readContext: ut,
    use: ou,
    useCallback: ad,
    useContext: ut,
    useEffect: bs,
    useImperativeHandle: ld,
    useInsertionEffect: Pf,
    useLayoutEffect: ed,
    useMemo: nd,
    useReducer: gs,
    useRef: $f,
    useState: function() {
      return gs(Nl);
    },
    useDebugValue: xs,
    useDeferredValue: function(e, t) {
      var l = ke();
      return Le === null ? Ss(l, e, t) : id(
        l,
        Le.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = gs(Nl)[0], t = ke().memoizedState;
      return [
        typeof e == "boolean" ? e : Wn(e),
        t
      ];
    },
    useSyncExternalStore: Rf,
    useId: rd,
    useHostTransitionStatus: Ns,
    useFormState: Ff,
    useActionState: Ff,
    useOptimistic: function(e, t) {
      var l = ke();
      return Le !== null ? qf(l, Le, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: hs,
    useCacheRefresh: od,
    useEffectEvent: If
  };
  function Ts(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : k({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Ms = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ut(), n = Xl(a);
      n.payload = t, l != null && (n.callback = l), t = Vl(e, n, a), t !== null && (Et(t, e, a), Kn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ut(), n = Xl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Vl(e, n, a), t !== null && (Et(t, e, a), Kn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ut(), a = Xl(l);
      a.tag = 2, t != null && (a.callback = t), t = Vl(e, a, l), t !== null && (Et(t, e, l), Kn(t, e, l));
    }
  };
  function gd(e, t, l, a, n, i, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, c) : t.prototype && t.prototype.isPureReactComponent ? !Yn(l, a) || !Yn(n, i) : !0;
  }
  function yd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Ms.enqueueReplaceState(t, t.state, null);
  }
  function Ma(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = k({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function pd(e) {
    Xi(e);
  }
  function bd(e) {
    console.error(e);
  }
  function xd(e) {
    Xi(e);
  }
  function gu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Sd(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Os(e, t, l) {
    return l = Xl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      gu(e, t);
    }, l;
  }
  function jd(e) {
    return e = Xl(e), e.tag = 3, e;
  }
  function Nd(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Sd(t, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      Sd(t, l, a), typeof n != "function" && (Il === null ? Il = /* @__PURE__ */ new Set([this]) : Il.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function F0(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && pa(
        t,
        l,
        n,
        !0
      ), l = ct.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return mt === null ? Bu() : l.alternate === null && Je === 0 && (Je = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === lu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), fr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === lu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), fr(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return fr(e, a, n), Bu(), !1;
    }
    if (je)
      return t = ct.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Jc && (e = Error(o(422), { cause: a }), Gn(qt(e, l)))) : (a !== Jc && (t = Error(o(423), {
        cause: a
      }), Gn(
        qt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = qt(a, l), n = Os(
        e.stateNode,
        a,
        n
      ), as(e, n), Je !== 4 && (Je = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = qt(i, l), ui === null ? ui = [i] : ui.push(i), Je !== 4 && (Je = 2), t === null) return !0;
    a = qt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Os(l.stateNode, a, e), as(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Il === null || !Il.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = jd(n), Nd(
              n,
              e,
              l,
              a
            ), as(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var As = Error(o(461)), We = !1;
  function Pe(e, t, l, a) {
    t.child = e === null ? Of(t, null, l, a) : Ea(
      t,
      e.child,
      l,
      a
    );
  }
  function Ed(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var r in a)
        r !== "ref" && (c[r] = a[r]);
    } else c = a;
    return ba(t), a = os(
      e,
      t,
      l,
      c,
      i,
      n
    ), r = fs(), e !== null && !We ? (ds(e, t, n), El(e, t, n)) : (je && r && Fi(t), t.flags |= 1, Pe(e, t, a, n), t.child);
  }
  function Td(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !Xc(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, Md(
        e,
        t,
        i,
        a,
        n
      )) : (e = Ji(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Hs(e, n)) {
      var c = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Yn, l(c, a) && e.ref === t.ref)
        return El(e, t, n);
    }
    return t.flags |= 1, e = pl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Md(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Yn(i, a) && e.ref === t.ref)
        if (We = !1, t.pendingProps = a = i, Hs(e, n))
          (e.flags & 131072) !== 0 && (We = !0);
        else
          return t.lanes = e.lanes, El(e, t, n);
    }
    return zs(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Od(e, t, l, a) {
    var n = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, t.child = null;
        return Ad(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && eu(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Cf(t, i) : is(), wf(t);
      else
        return a = t.lanes = 536870912, Ad(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (eu(t, i.cachePool), Cf(t, i), Jl(), t.memoizedState = null) : (e !== null && eu(t, null), is(), Jl());
    return Pe(e, t, n, l), t.child;
  }
  function Pn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ad(e, t, l, a, n) {
    var i = Pc();
    return i = i === null ? null : { parent: Fe._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && eu(t, null), is(), wf(t), e !== null && pa(e, t, a, !0), t.childLanes = n, null;
  }
  function yu(e, t) {
    return t = pu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function zd(e, t, l) {
    return Ea(t, e.child, null, l), e = yu(t, t.pendingProps), e.flags |= 2, wt(t), t.memoizedState = null, e;
  }
  function $0(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (je) {
        if (a.mode === "hidden")
          return e = yu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Pn(null, e);
        if (cs(t), (e = Ge) ? (e = th(
          e,
          Xt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Bl !== null ? { id: ll, overflow: al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = df(e), l.return = t, t.child = l, tt = t, Ge = null)) : e = null, e === null) throw Ll(t);
        return t.lanes = 536870912, null;
      }
      return yu(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (cs(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = zd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (We || pa(e, t, l, !1), n = (l & e.childLanes) !== 0, We || n) {
        if (Zl.current === null) {
          if (a = qe, a !== null && (c = ho(a, l), c !== 0 && c !== i.retryLane))
            throw i.retryLane = c, ha(e, c), Et(a, e, c), As;
          Bu();
        }
        t = zd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Ge = Zt(c.nextSibling), tt = t, je = !0, Yl = null, Xt = !1, e !== null && vf(t, e), t = yu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = pl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ln(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function zs(e, t, l, a, n) {
    return ba(t), l = os(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = fs(), e !== null && !We ? (ds(e, t, n), El(e, t, n)) : (je && a && Fi(t), t.flags |= 1, Pe(e, t, l, n), t.child);
  }
  function Cd(e, t, l, a, n, i) {
    return ba(t), t.updateQueue = null, l = _f(
      t,
      a,
      l,
      n
    ), Df(e), a = fs(), e !== null && !We ? (ds(e, t, i), El(e, t, i)) : (je && a && Fi(t), t.flags |= 1, Pe(e, t, l, i), t.child);
  }
  function wd(e, t, l, a, n) {
    if (ba(t), t.stateNode === null) {
      var i = Ka, c = l.contextType;
      typeof c == "object" && c !== null && (i = ut(c)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ms, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, ts(t), c = l.contextType, i.context = typeof c == "object" && c !== null ? ut(c) : Ka, i.state = t.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (Ts(
        t,
        l,
        c,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (c = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), c !== i.state && Ms.enqueueReplaceState(i, i.state, null), kn(t, a, i, n), Jn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var r = t.memoizedProps, d = Ma(l, r);
      i.props = d;
      var S = i.context, T = l.contextType;
      c = Ka, typeof T == "object" && T !== null && (c = ut(T));
      var C = l.getDerivedStateFromProps;
      T = typeof C == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, T || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || S !== c) && yd(
        t,
        i,
        a,
        c
      ), Ql = !1;
      var b = t.memoizedState;
      i.state = b, kn(t, a, i, n), Jn(), S = t.memoizedState, r || b !== S || Ql ? (typeof C == "function" && (Ts(
        t,
        l,
        C,
        a
      ), S = t.memoizedState), (d = Ql || gd(
        t,
        l,
        d,
        a,
        b,
        S,
        c
      )) ? (T || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = S), i.props = a, i.state = S, i.context = c, a = d) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, ls(e, t), c = t.memoizedProps, T = Ma(l, c), i.props = T, C = t.pendingProps, b = i.context, S = l.contextType, d = Ka, typeof S == "object" && S !== null && (d = ut(S)), r = l.getDerivedStateFromProps, (S = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== C || b !== d) && yd(
        t,
        i,
        a,
        d
      ), Ql = !1, b = t.memoizedState, i.state = b, kn(t, a, i, n), Jn();
      var E = t.memoizedState;
      c !== C || b !== E || Ql || e !== null && e.dependencies !== null && Ii(e.dependencies) ? (typeof r == "function" && (Ts(
        t,
        l,
        r,
        a
      ), E = t.memoizedState), (T = Ql || gd(
        t,
        l,
        T,
        a,
        b,
        E,
        d
      ) || e !== null && e.dependencies !== null && Ii(e.dependencies)) ? (S || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, E, d), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        E,
        d
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && b === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && b === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = E), i.props = a, i.state = E, i.context = d, a = T) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && b === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && b === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, ln(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = Ea(
      t,
      e.child,
      null,
      n
    ), t.child = Ea(
      t,
      null,
      l,
      n
    )) : Pe(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = El(
      e,
      t,
      n
    ), e;
  }
  function Dd(e, t, l, a) {
    return ga(), t.flags |= 256, Pe(e, t, l, a), t.child;
  }
  var Cs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ws(e) {
    return { baseLanes: e, cachePool: Sf() };
  }
  function Ds(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Rt), e;
  }
  function _d(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, c;
    if ((c = i) || (c = e !== null && e.memoizedState === null ? !1 : (st.current & 2) !== 0), c && (n = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (je) {
        if (n ? Kl(t) : Jl(), (e = Ge) ? (e = th(
          e,
          Xt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Bl !== null ? { id: ll, overflow: al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = df(e), l.return = t, t.child = l, tt = t, Ge = null)) : e = null, e === null) throw Ll(t);
        return wr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Jl(), n = t.mode, i = pu(
        { mode: "hidden", children: i },
        n
      ), a = va(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = ws(l), a.childLanes = Ds(
        e,
        c,
        l
      ), t.memoizedState = Cs, Pn(null, a)) : (Kl(t), _s(t, i));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var d = r.dehydrated;
      if (d !== null)
        return W0(
          e,
          t,
          i,
          c,
          a,
          d,
          r,
          l
        );
    }
    return n ? (Jl(), n = a.fallback, i = t.mode, r = e.child, d = r.sibling, a = pl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, d !== null ? n = pl(d, n) : (n = va(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, Pn(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = ws(l) : (i = n.cachePool, i !== null ? (r = Fe._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = Sf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Ds(
      e,
      c,
      l
    ), t.memoizedState = Cs, Pn(e.child, a)) : (Kl(t), l = e.child, e = l.sibling, l = pl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (c = t.deletions, c === null ? (t.deletions = [e], t.flags |= 16) : c.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function _s(e, t) {
    return t = pu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function pu(e, t) {
    return e = xt(22, e, null, t), e.lanes = 0, e;
  }
  function bu(e, t, l) {
    return Ea(t, e.child, null, l), e = _s(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function W0(e, t, l, a, n, i, c, r) {
    if (l)
      return t.flags & 256 ? (Kl(t), t.flags &= -257, bu(
        e,
        t,
        r
      )) : t.memoizedState !== null ? (Jl(), t.child = e.child, t.flags |= 128, null) : (Jl(), i = n.fallback, c = t.mode, n = pu(
        { mode: "visible", children: n.children },
        c
      ), i = va(
        i,
        c,
        r,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, Ea(t, e.child, null, r), n = t.child, n.memoizedState = ws(r), n.childLanes = Ds(
        e,
        a,
        r
      ), t.memoizedState = Cs, Pn(null, n));
    if (Kl(t), wr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var d = a.dgst;
      return a = d, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Gn({ value: n, source: null, stack: null })), bu(
        e,
        t,
        r
      );
    }
    if (We || pa(e, t, r, !1), a = (r & e.childLanes) !== 0, We || a) {
      if (Zl.current !== null)
        return bu(
          e,
          t,
          r
        );
      if (a = qe, a !== null && (n = ho(
        a,
        r
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, ha(e, n), Et(a, e, n), As;
      return Cr(i) || Bu(), bu(
        e,
        t,
        r
      );
    }
    return Cr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = c.treeContext, Ge = Zt(i.nextSibling), tt = t, je = !0, Yl = null, Xt = !1, e !== null && vf(t, e), t = _s(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Rd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Wi(e.return, t, l);
  }
  function Ud(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && uu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function xu(e, t, l, a, n, i) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = i);
  }
  function Rs(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Us(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var c = st.current;
    if (t.flags & 128)
      return Fn(t, c), null;
    var r = (c & 2) !== 0;
    if (r ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Fn(t, c), n === "backwards" && e !== null ? (Rs(e), Pe(e, t, a, l), Rs(e)) : Pe(e, t, a, l), a = je ? qn : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Rd(e, l, t);
        else if (e.tag === 19)
          Rd(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        l = Ud(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Rs(t)), xu(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && uu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        xu(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        xu(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Ud(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), xu(
          t,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return t.child;
  }
  function Hd(e, t, l) {
    var a = t.pendingProps;
    return ql(t, t.type, a.value), Pe(e, t, a.children, l), t.child;
  }
  function El(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Wl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (pa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, l = pl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = pl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Hs(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ii(e)));
  }
  function I0(e, t, l) {
    switch (t.tag) {
      case 3:
        pe(t, t.stateNode.containerInfo), ql(t, Fe, e.memoizedState.cache), ga();
        break;
      case 27:
      case 5:
        Jt(t);
        break;
      case 4:
        pe(t, t.stateNode.containerInfo);
        break;
      case 10:
        ql(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, cs(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Kl(t), t.flags |= 128, null;
          a = pa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? _d(e, t, l) : (Kl(t), e = El(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Kl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Us(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (pa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Us(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Fn(t, st.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Od(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        ql(t, Fe, e.memoizedState.cache);
    }
    return El(e, t, l);
  }
  function Bd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        We = !0;
      else {
        if (!Hs(e, l) && (t.flags & 128) === 0)
          return We = !1, I0(
            e,
            t,
            l
          );
        We = (e.flags & 131072) !== 0;
      }
    else
      We = !1, je && (t.flags & 1048576) !== 0 && hf(t, qn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ja(t.elementType), t.type = e, typeof e == "function")
            Xc(e) ? (a = Ma(e, a), t.tag = 1, t = wd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = zs(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === _) {
                t.tag = 11, t = Ed(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === B) {
                t.tag = 14, t = Td(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === se) {
                t.tag = 10, t.type = e, t = Hd(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = Ae(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return zs(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Ma(
          a,
          t.pendingProps
        ), wd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (pe(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, ls(e, t), kn(t, a, null, l);
          var c = t.memoizedState;
          if (a = c.cache, ql(t, Fe, a), a !== i.cache && $c(
            t,
            [Fe],
            l,
            !0
          ), Jn(), a = c.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Dd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = qt(
                Error(o(424)),
                t
              ), Gn(n), t = Dd(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ge = Zt(e.firstChild), tt = t, je = !0, Yl = null, Xt = !0, l = Of(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ga(), a === n) {
              t = El(
                e,
                t,
                l
              );
              break e;
            }
            Pe(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ln(e, t), e === null ? (l = sh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : je || (t.stateNode = Gm(
          t.type,
          t.pendingProps,
          el.current,
          t
        )) : t.memoizedState = sh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Jt(t), e === null && je && (a = t.stateNode = nh(
          t.type,
          t.pendingProps,
          el.current
        ), tt = t, Xt = !0, n = Ge, ta(t.type) ? (Dr = n, Ge = Zt(a.firstChild)) : Ge = n), Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), ln(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && je && ((n = a = Ge) && (a = Kg(
          a,
          t.type,
          t.pendingProps,
          Xt
        ), a !== null ? (t.stateNode = a, tt = t, Ge = Zt(a.firstChild), Xt = !1, n = !0) : n = !1), n || Ll(t)), Jt(t), n = t.type, i = t.pendingProps, c = e !== null ? e.memoizedProps : null, a = i.children, Nr(n, i) ? a = null : c !== null && Nr(n, c) && (t.flags |= 32), t.memoizedState !== null && (n = os(
          e,
          t,
          G0,
          null,
          null,
          l
        ), Sn._currentValue = n), ln(e, t), Pe(e, t, a, l), t.child;
      case 6:
        return e === null && je && ((e = l = Ge) && (l = Jg(
          l,
          t.pendingProps,
          Xt
        ), l !== null ? (t.stateNode = l, tt = t, Ge = null, e = !0) : e = !1), e || Ll(t)), null;
      case 13:
        return _d(e, t, l);
      case 4:
        return pe(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ea(
          t,
          null,
          a,
          l
        ) : Pe(e, t, a, l), t.child;
      case 11:
        return Ed(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, ln(e, t), Pe(e, t, a, l), t.child;
      case 8:
        return Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Hd(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ba(t), n = ut(n), a = a(n), t.flags |= 1, Pe(e, t, a, l), t.child;
      case 14:
        return Td(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Md(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Us(e, t, l);
      case 31:
        return $0(e, t, l);
      case 22:
        return Od(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return ba(t), a = ut(Fe), e === null ? (n = Pc(), n === null && (n = qe, i = Wc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, ts(t), ql(t, Fe, n)) : ((e.lanes & l) !== 0 && (ls(e, t), kn(t, null, null, l), Jn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), ql(t, Fe, a)) : (a = i.cache, ql(t, Fe, a), a !== n.cache && $c(
          t,
          [Fe],
          l,
          !0
        ))), Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : je && Fi(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : ln(e, t), Pe(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Tl(e) {
    e.flags |= 4;
  }
  function Bs(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? dh(t, a) : dh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (pm()) e.flags |= 8192;
        else
          throw Na = lu, es;
    } else e.flags &= -16777217;
  }
  function Yd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !mh(t))
      if (pm()) e.flags |= 8192;
      else
        throw Na = lu, es;
  }
  function Su(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? oo() : 536870912, e.lanes |= t, sn |= t);
  }
  function ei(e, t) {
    if (!je)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function P0(e, t, l) {
    var a = t.pendingProps;
    switch (Kc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Sl(Fe), Re(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Fa(t) ? Tl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, kc())), Qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (Tl(t), i !== null ? (Qe(t), Yd(t, i)) : (Qe(t), Bs(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (Tl(t), Qe(t), Yd(t, i)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Tl(t), Qe(t), Bs(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (nt(t), l = el.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Tl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = Bt.current, Fa(t) ? gf(t) : (e = nh(n, a, l), t.stateNode = e, Tl(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (nt(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Tl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = Bt.current, Fa(t))
            gf(t);
          else {
            var c = fi(
              el.current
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
            i[it] = t, i[bt] = a;
            e: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                i.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break e;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break e;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = i;
            e: switch (ot(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Tl(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, Bs(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Tl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = el.current, Fa(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = tt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[it] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Bm(e.nodeValue, l)), e || Ll(t, !0);
          } else
            e = fi(e).createTextNode(
              a
            ), e[it] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Fa(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[it] = t;
            } else
              ga(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            l = kc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (wt(t), t) : (wt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Fa(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[it] = t;
            } else
              ga(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), n = !1;
          } else
            n = kc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (wt(t), t) : (wt(t), null);
        }
        return wt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Su(t, t.updateQueue), Qe(t), null);
      case 4:
        return Re(), e === null && pr(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return Sl(t.type), Qe(t), null;
      case 19:
        if (ss(t), a = t.memoizedState, a === null) return Qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) ei(a, !1);
          else {
            if (Je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = uu(e), i !== null) {
                  for (t.flags |= 128, ei(a, !1), e = i.updateQueue, t.updateQueue = e, Su(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    ff(l, e), l = l.sibling;
                  return Fn(
                    t,
                    st.current & 1 | 2
                  ), je && bl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Mt() > _u && (t.flags |= 128, n = !0, ei(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = uu(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Su(t, e), ei(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !je)
                return Qe(t), null;
            } else
              2 * Mt() - a.renderingStartTime > _u && l !== 536870912 && (t.flags |= 128, n = !0, ei(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Mt(), e.sibling = null, i = st.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || je ? Fn(t, i) : (l = i, De(ct, t), De(st, l), mt === null && (mt = t)), je && bl(t, a.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return wt(t), us(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), l = t.updateQueue, l !== null && Su(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Ze(Sa), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Sl(Fe), Qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Qe(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function eg(e, t) {
    switch (Kc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Sl(Fe), Re(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return nt(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (wt(t), t.alternate === null)
            throw Error(o(340));
          ga();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (wt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ga();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ss(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Re(), null;
      case 10:
        return Sl(t.type), null;
      case 22:
      case 23:
        return wt(t), us(), e !== null && Ze(Sa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Sl(Fe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ld(e, t) {
    switch (Kc(t), t.tag) {
      case 3:
        Sl(Fe), Re();
        break;
      case 26:
      case 27:
      case 5:
        nt(t);
        break;
      case 4:
        Re();
        break;
      case 31:
        t.memoizedState !== null && wt(t);
        break;
      case 13:
        wt(t);
        break;
      case 19:
        ss(t);
        break;
      case 10:
        Sl(t.type);
        break;
      case 22:
      case 23:
        wt(t), us(), e !== null && Ze(Sa);
        break;
      case 24:
        Sl(Fe);
    }
  }
  function ti(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, c = l.inst;
            a = i(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (r) {
      Be(t, t.return, r);
    }
  }
  function kl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var c = a.inst, r = c.destroy;
            if (r !== void 0) {
              c.destroy = void 0, n = t;
              var d = l, S = r;
              try {
                S();
              } catch (T) {
                Be(
                  n,
                  d,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (T) {
      Be(t, t.return, T);
    }
  }
  function qd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        zf(t, l);
      } catch (a) {
        Be(e, e.return, a);
      }
    }
  }
  function Gd(e, t, l) {
    l.props = Ma(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Be(e, t, a);
    }
  }
  function nl(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, i = gl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = km(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new Ht(e);
              j(
                e.child,
                !1,
                Vg,
                c,
                void 0,
                void 0
              ), e.stateNode = c;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (r) {
      Be(e, t, r);
    }
  }
  function rt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Be(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Be(e, t, n);
        }
      else l.current = null;
  }
  function ju(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        eh(
          e.stateNode,
          t[l]
        );
  }
  function Qd(e) {
    for (var t = e.return; t !== null && (Ls(t) && eh(e.stateNode, t.stateNode), !Ys(t)); )
      t = t.return;
  }
  function li(e) {
    for (var t = e.return; t !== null && (Ls(t) && Zg(e.stateNode, t.stateNode), !Ys(t)); )
      t = t.return;
  }
  function Ys(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Ls(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function qs(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Be(e, e.return, n);
    }
  }
  function Gs(e, t, l) {
    try {
      var a = e.stateNode;
      Mg(a, e.type, l, t), a[bt] = t;
    } catch (n) {
      Be(e, e.return, n);
    }
  }
  function Xd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ta(e.type) || e.tag === 4;
  }
  function Qs(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Xd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ta(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Xs(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = tl)), ju(e, a), we = !0;
    else if (n !== 4 && (n === 27 && (ju(e, a), a = null, ta(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Xs(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Xs(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Nu(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), ju(e, a), we = !0;
    else if (n !== 4 && (n === 27 && (ju(e, a), a = null, ta(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Nu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Nu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Vd(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ot(t, a, l), t[it] = e, t[bt] = l;
    } catch (i) {
      Be(e, e.return, i);
    }
  }
  var Eu = !1, Dt = null;
  function Zd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Eu = !0);
  }
  var il = null;
  function Kd() {
    var e = il;
    return il = null, e;
  }
  var St = 0;
  function an(e, t, l, a, n) {
    return St = 0, Jd(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Jd(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (a !== null) {
          var r = Mr(c);
          a.push(r), r.view && (i = !0);
        } else
          i || Mr(c).view && (i = !0);
        Eu = !0, Km(
          c,
          St === 0 ? t : t + "_" + St,
          l
        ), St++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Jd(
        e.child,
        t,
        l,
        a,
        n
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function ul(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Jm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ul(
        e.child,
        t
      )), e = e.sibling;
  }
  function Tu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Tu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var l = t.name;
          t = yl(t.default, t.share), t !== "none" && (an(
            e,
            l,
            t,
            null,
            !1
          ) || ul(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Vs(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = gl(a, l), i = yl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? an(e, n, i, null, !1) ? (Tu(e), l.paired || t || dn(e, a.onEnter)) : ul(e.child, !1) : Tu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Vs(e, t), e = e.sibling;
    else Tu(e);
  }
  function Zs(e) {
    if (Dt !== null && Dt.size !== 0) {
      var t = Dt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = yl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (an(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, dn(e, l.onShare)) : ul(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Zs(e);
          }
          e = e.sibling;
        }
    }
  }
  function Ks(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = gl(t, e.stateNode), a = Dt !== null ? Dt.get(l) : void 0, n = yl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (an(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Dt.delete(l), dn(e, t.onShare)) : dn(e, t.onExit) : ul(e.child, !1)), Dt !== null && Zs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ks(e), e = e.sibling;
    else
      Dt !== null && Zs(e);
  }
  function kd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = gl(t, e.stateNode);
        t = yl(t.default, t.update), e.flags &= -5, t !== "none" && an(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && kd(e);
      e = e.sibling;
    }
  }
  function Js(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ul(e.child, !1));
          }
          Js(e);
        }
        e = e.sibling;
      }
  }
  function Mu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ul(e.child, !1), Js(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mu(e), e = e.sibling;
    else Js(e);
  }
  function Fd(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ul(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Fd(e), e = e.sibling;
  }
  function ks(e, t, l, a, n, i, c) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var d = t.stateNode;
        if (i !== null && St < i.length) {
          var S = i[St], T = Mr(d);
          (S.view || T.view) && (r = !0);
          var C;
          if (C = (e.flags & 4) === 0)
            if (T.clip) C = !0;
            else {
              C = S.rect;
              var b = T.rect;
              C = C.y !== b.y || C.x !== b.x || C.height !== b.height || C.width !== b.width;
            }
          C && (e.flags |= 4), T.abs ? T = !S.abs : (S = S.rect, T = T.rect, T = S.height !== T.height || S.width !== T.width), T && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Km(
          d,
          St === 0 ? l : l + "_" + St,
          n
        ), r && (e.flags & 4) !== 0 || (il === null && (il = []), il.push(
          d,
          St === 0 ? a : a + "_" + St,
          t.memoizedProps
        )), St++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? e.flags |= t.flags & 32 : ks(
        e,
        t.child,
        l,
        a,
        n,
        i,
        c
      ) && (r = !0));
      t = t.sibling;
    }
    return r;
  }
  function $d(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = gl(l, a), i = yl(l.default, l.update), c;
        c = e.memoizedState, e.memoizedState = null, a = e;
        var r = e.child;
        St = 0, n = ks(
          a,
          r,
          n,
          n,
          i,
          c,
          !1
        ), (e.flags & 4) !== 0 && n && dn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && $d(e);
      e = e.sibling;
    }
  }
  var lt = !1, Ue = !1, cl = !1, Fs = !1, Wd = typeof WeakSet == "function" ? WeakSet : Set, at = null, sl = !1, ai = !1, Ou = !1, $s = !1;
  function tg(e, t, l) {
    if (e = e.containerInfo, Sr = jn, e = ef(e), Hc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var r = 0, d = -1, S = -1, T = 0, C = 0, b = e, E = null;
            t: for (; ; ) {
              for (var K; b !== a || i !== 0 && b.nodeType !== 3 || (d = r + i), b !== c || n !== 0 && b.nodeType !== 3 || (S = r + n), b.nodeType === 3 && (r += b.nodeValue.length), (K = b.firstChild) !== null; )
                E = b, b = K;
              for (; ; ) {
                if (b === e) break t;
                if (E === a && ++T === i && (d = r), E === c && ++C === n && (S = r), (K = b.nextSibling) !== null) break;
                b = E, E = b.parentNode;
              }
              b = K;
            }
            a = d === -1 || S === -1 ? null : { start: d, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (jr = { focusedElem: e, selectionRange: a }, jn = !1, l = (l & 335544064) === l, at = t, t = l ? 9270 : 1024; at !== null; ) {
      if (e = at, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Ks(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Zd(e), Au(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Ks(a), Au(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Zd(e), Au(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, at = a) : (l && kd(e), Au(l));
      }
    }
    Dt = null;
  }
  function Au(e) {
    for (; at !== null; ) {
      var t = at, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = t.stateNode;
            try {
              var c = Ma(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                c,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              Be(t, t.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              zr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  zr(a);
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
          l && a !== null && (l = gl(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = yl(n.default, n.update), n !== "none" && an(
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
      if (a = t.sibling, a !== null) {
        a.return = t.return, at = a;
        break;
      }
      at = t.return;
    }
  }
  function Id(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        rl(e, l), a & 4 && ti(5, l);
        break;
      case 1:
        if (rl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (c) {
              Be(l, l.return, c);
            }
          else {
            var n = Ma(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              Be(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && qd(l), a & 512 && nl(l, l.return);
        break;
      case 3:
        if (rl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            zf(e, t);
          } catch (c) {
            Be(l, l.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Vd(l);
      case 26:
      case 5:
        rl(e, l), t === null && a & 4 && qs(l), a & 512 && nl(l, l.return);
        break;
      case 12:
        rl(e, l);
        break;
      case 31:
        rl(e, l), a & 4 && lm(e, l);
        break;
      case 13:
        rl(e, l), a & 4 && am(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = mg.bind(
          null,
          l
        ), kg(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || lt, !a) {
          var i = t !== null && t.memoizedState !== null || Ue;
          t = lt, n = Ue, lt = a, (Ue = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Wt(
            e,
            l,
            a
          )) : rl(e, l), lt = t, Ue = n;
        }
        break;
      case 30:
        rl(e, l), a & 512 && nl(l, l.return);
        break;
      case 7:
        a & 512 && nl(l, l.return);
      default:
        rl(e, l);
    }
  }
  function Ws(e, t) {
    for (e = e.child; e !== null; )
      Pd(e, t), e = e.sibling;
  }
  function Pd(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, c = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (d) {
          Be(e, e.return, d);
        }
        Is(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, we = !0;
        } catch (d) {
          Be(e, e.return, d);
        }
        break;
      case 18:
        try {
          var r = e.stateNode;
          t ? Zm(r, !0) : Zm(e.stateNode, !1);
        } catch (d) {
          Be(e, e.return, d);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ws(e, t);
        break;
      default:
        Ws(e, t);
    }
  }
  function Is(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              Pd(l, a);
              break e;
            case 22:
              l.memoizedState === null && Is(l, a);
              break e;
            default:
              Is(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function em(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, em(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && _i(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, jt = !1;
  function Ft(e, t, l) {
    for (l = l.child; l !== null; )
      tm(e, t, l), l = l.sibling;
  }
  function tm(e, t, l) {
    if (Ot && typeof Ot.onCommitFiberUnmount == "function")
      try {
        Ot.onCommitFiberUnmount(Mn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ue || rt(l, t), Ft(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ue && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ue || rt(l, t), li(l);
        var a = Xe, n = jt;
        ta(l.type) && (Xe = l.stateNode, jt = !1), Ft(
          e,
          t,
          l
        ), ih(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xe = a, jt = n;
        break;
      case 5:
        Ue || rt(l, t), li(l);
      case 6:
        if (l.tag === 6 && li(l), a = Xe, n = jt, Xe = null, Ft(
          e,
          t,
          l
        ), Xe = a, jt = n, Xe !== null)
          if (jt)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(l.stateNode), we = !0;
            } catch (i) {
              Be(
                l,
                t,
                i
              );
            }
          else
            try {
              Xe.removeChild(l.stateNode), we = !0;
            } catch (i) {
              Be(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        Xe !== null && (jt ? (e = Xe, Vm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Nn(e)) : Vm(Xe, l.stateNode));
        break;
      case 4:
        a = Xe, n = jt, Xe = l.stateNode.containerInfo, jt = !0, Ft(
          e,
          t,
          l
        ), Xe = a, jt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        kl(2, l, t), Ue || kl(4, l, t), Ft(
          e,
          t,
          l
        );
        break;
      case 1:
        Ue || (rt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Gd(
          l,
          t,
          a
        )), Ft(
          e,
          t,
          l
        );
        break;
      case 21:
        Ft(
          e,
          t,
          l
        );
        break;
      case 22:
        Ue = (a = Ue) || l.memoizedState !== null, Ft(
          e,
          t,
          l
        ), Ue = a;
        break;
      case 30:
        rt(l, t), Ft(
          e,
          t,
          l
        );
        break;
      case 7:
        Ue || rt(l, t), Ft(
          e,
          t,
          l
        );
        break;
      default:
        Ft(
          e,
          t,
          l
        );
    }
  }
  function lm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Nn(e);
      } catch (l) {
        Be(t, t.return, l);
      }
    }
  }
  function am(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Nn(e);
      } catch (l) {
        Be(t, t.return, l);
      }
  }
  function lg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Wd()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Wd()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function zu(e, t) {
    var l = lg(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = hg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function yt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], c = e, r = t, d = r;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (ta(d.type)) {
                Xe = d.stateNode, jt = !1;
                break e;
              }
              break;
            case 5:
              Xe = d.stateNode, jt = !1;
              break e;
            case 3:
            case 4:
              Xe = d.stateNode.containerInfo, jt = !0;
              break e;
          }
          d = d.return;
        }
        if (Xe === null) throw Error(o(160));
        tm(c, r, i), Xe = null, jt = !1, c = i.alternate, c !== null && (c.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        nm(t, e, l), t = t.sibling;
  }
  var $t = null;
  function nm(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var c = a[i];
            c.ref.impl = c.nextImpl;
          }
        yt(t, e, l), pt(e), n & 4 && (kl(3, e, e.return), ti(3, e), kl(5, e, e.return));
        break;
      case 1:
        yt(t, e, l), pt(e), n & 512 && (Ue || a === null || rt(a, a.return)), n & 64 && lt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = $t, yt(t, e, l), pt(e), n & 512 && (Ue || a === null || rt(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (lt)
                  e.stateNode = Gm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[zn] || a[it] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ot(a, t, l), a[it] = e, et(a), t = a;
                        break e;
                      case "link":
                        if (i = fh(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (c = 0; c < i.length; c++)
                            if (a = i[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(c, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ot(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = fh(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (c = 0; c < i.length; c++)
                            if (a = i[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(c, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ot(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[it] = e, et(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                lt || Hr(i, e.type, e.stateNode);
            else
              e.stateNode = oh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || Ue || t.parentNode.removeChild(t)) : n.count--, l === null ? lt || Hr(i, e.type, e.stateNode) : oh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Gs(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        yt(t, e, l), pt(e), n & 512 && (Ue || a === null || rt(a, a.return)), a !== null && n & 4 && Gs(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = cl, cl = !1, yt(t, e, l), cl = i, pt(e), n & 512 && (Ue || a === null || rt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            La(t, ""), we = !0;
          } catch (T) {
            Be(e, e.return, T);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Gs(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Fs = !0);
        break;
      case 6:
        if (yt(t, e, l), pt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, we = !0;
          } catch (T) {
            Be(e, e.return, T);
          }
        }
        break;
      case 3:
        if (we = !1, Vu = null, i = $t, $t = di(t.containerInfo), yt(t, e, l), $t = i, pt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Nn(t.containerInfo);
          } catch (T) {
            Be(e, e.return, T);
          }
        Fs && (Fs = !1, im(e)), we = !1;
        break;
      case 4:
        n = cl, cl = lt, a = Eo(), i = $t, $t = di(
          e.stateNode.containerInfo
        ), yt(t, e, l), pt(e), $t = i, we && ai && (Ou = !0), we = a, cl = n;
        break;
      case 12:
        yt(t, e, l), pt(e);
        break;
      case 31:
        yt(t, e, l), pt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zu(e, t)));
        break;
      case 13:
        yt(t, e, l), pt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Du = Mt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zu(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var r = lt, d = Ue, S = cl;
        lt = r || i, cl = S || i, Ue = d || c, yt(t, e, l), Ue = d, cl = S, lt = r, pt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || c || lt || Ue || (t = c || Ue, l = lt, a = Ue, lt = i || lt, Ue = t, Fl(e, 2), lt = l, Ue = a), !i && cl || Ws(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, zu(e, l))));
        break;
      case 19:
        yt(t, e, l), pt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zu(e, t)));
        break;
      case 30:
        n & 512 && (Ue || a === null || rt(a, a.return)), n = Eo(), i = ai, c = (l & 335544064) === l, r = e.memoizedProps, ai = c && yl(
          r.default,
          r.update
        ) !== "none", yt(t, e, l), pt(e), c && a !== null && we && (e.flags |= 4), ai = i, we = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ue || a === null || rt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        yt(t, e, l), pt(e);
    }
  }
  function pt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Xd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Ls(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Ys(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode, d = Qs(e);
            Nu(
              e,
              d,
              r,
              c
            );
            break;
          case 5:
            var S = l.stateNode;
            l.flags & 32 && (La(S, ""), l.flags &= -33);
            var T = Qs(e);
            Nu(
              e,
              T,
              S,
              c
            );
            break;
          case 3:
          case 4:
            var C = l.stateNode.containerInfo, b = Qs(e);
            Xs(
              e,
              b,
              C,
              c
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        Be(e, e.return, E);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function im(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        im(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, jn = !0, t.reset(), jn = !1), e = e.sibling;
      }
  }
  function nn(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        um(t, e), t = t.sibling;
    else $d(t);
  }
  function um(e, t) {
    var l = e.alternate;
    if (l === null) Vs(e, !1);
    else
      switch (e.tag) {
        case 3:
          if ($s = sl = !1, Kd(), nn(t, e), !sl && !Ou) {
            if (e = il, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                Jm(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), $s = !0;
          }
          il = null;
          break;
        case 5:
          nn(t, e);
          break;
        case 4:
          a = sl, sl = !1, nn(t, e), sl && (Ou = !0), sl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Vs(e, !1) : nn(t, e));
          break;
        case 30:
          a = sl, n = Kd(), sl = !1, nn(t, e), sl && (e.flags |= 4);
          var i = e.memoizedProps, c = e.stateNode;
          t = gl(i, c), c = gl(l.memoizedProps, c);
          var r = yl(i.default, i.update);
          r === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, St = 0, t = ks(
            e,
            l,
            t,
            c,
            r,
            i,
            !0
          ), St !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (dn(
            e,
            e.memoizedProps.onUpdate
          ), il = n) : n !== null && (n.push.apply(n, il), il = n), sl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          nn(t, e);
      }
  }
  function rl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Id(e, t.alternate, t), t = t.sibling;
  }
  function Fl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          kl(4, l, l.return), Fl(
            l,
            a
          );
          break;
        case 1:
          rt(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Gd(
            l,
            l.return,
            n
          ), Fl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ih(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          rt(l, l.return), l.tag !== 5 && l.tag !== 27 || li(l), Fl(
            l,
            a
          );
          break;
        case 6:
          li(l);
          break;
        case 26:
          rt(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ue || n.parentNode.removeChild(n), Fl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Fl(
            l,
            a
          );
          break;
        case 30:
          rt(l, l.return), Fl(
            l,
            a
          );
          break;
        case 7:
          rt(l, l.return);
        default:
          Fl(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Wt(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, c = i.flags, r = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Wt(
            n,
            i,
            l
          ), ti(4, i);
          break;
        case 1:
          if (Wt(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (T) {
              Be(a, a.return, T);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var d = a.stateNode;
            try {
              var S = n.shared.hiddenCallbacks;
              if (S !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < S.length; n++)
                  Af(S[n], d);
            } catch (T) {
              Be(a, a.return, T);
            }
          }
          r && c & 64 && qd(i), nl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Vd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Qd(i), Wt(
            n,
            i,
            l
          ), r && a === null && c & 4 && qs(i), nl(i, i.return);
          break;
        case 6:
          Qd(i);
          break;
        case 26:
          d = i.stateNode, i.memoizedState !== null || d === null || lt || Hr(
            di(d.ownerDocument),
            i.type,
            d
          ), Wt(
            n,
            i,
            l
          ), r && a === null && c & 4 && qs(i), nl(i, i.return);
          break;
        case 12:
          Wt(
            n,
            i,
            l
          );
          break;
        case 31:
          Wt(
            n,
            i,
            l
          ), r && c & 4 && lm(n, i);
          break;
        case 13:
          Wt(
            n,
            i,
            l
          ), r && c & 4 && am(n, i);
          break;
        case 22:
          i.memoizedState === null && Wt(
            n,
            i,
            l
          ), nl(i, i.return);
          break;
        case 30:
          Wt(
            n,
            i,
            l
          ), nl(i, i.return);
          break;
        case 7:
          nl(i, i.return);
        default:
          Wt(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Ps(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Qn(l));
  }
  function er(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Qn(e));
  }
  function Vt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        cm(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && Fd(t);
  }
  function cm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Mu(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Vt(
          e,
          t,
          l,
          a
        ), i & 2048 && ti(9, t);
        break;
      case 1:
        Vt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Vt(
          e,
          t,
          l,
          a
        ), n && $s && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Qn(i)));
        break;
      case 12:
        if (i & 2048) {
          Vt(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var c = t.memoizedProps, r = c.id, d = c.onPostCommit;
            typeof d == "function" && d(
              r,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (S) {
            Be(t, t.return, S);
          }
        } else
          Vt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Vt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Vt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, r = t.alternate, t.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Mu(r), c._visibility & 2 ? Vt(
          e,
          t,
          l,
          a
        ) : ni(
          e,
          t
        )) : (n && r !== null && r.memoizedState !== null && Mu(t), c._visibility & 2 ? Vt(
          e,
          t,
          l,
          a
        ) : (c._visibility |= 2, un(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Ps(r, t);
        break;
      case 24:
        Vt(
          e,
          t,
          l,
          a
        ), i & 2048 && er(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (ul(i.child, !0), ul(t.child, !0))), Vt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Vt(
          e,
          t,
          l,
          a
        );
    }
  }
  function un(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, c = t, r = l, d = a, S = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          un(
            i,
            c,
            r,
            d,
            n
          ), ti(8, c);
          break;
        case 23:
          break;
        case 22:
          var T = c.stateNode;
          c.memoizedState !== null ? T._visibility & 2 ? un(
            i,
            c,
            r,
            d,
            n
          ) : ni(
            i,
            c
          ) : (T._visibility |= 2, un(
            i,
            c,
            r,
            d,
            n
          )), n && S & 2048 && Ps(
            c.alternate,
            c
          );
          break;
        case 24:
          un(
            i,
            c,
            r,
            d,
            n
          ), n && S & 2048 && er(c.alternate, c);
          break;
        default:
          un(
            i,
            c,
            r,
            d,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ni(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            ni(l, a), n & 2048 && Ps(
              a.alternate,
              a
            );
            break;
          case 24:
            ni(l, a), n & 2048 && er(a.alternate, a);
            break;
          default:
            ni(l, a);
        }
        t = t.sibling;
      }
  }
  var Oa = 8192;
  function Aa(e, t, l) {
    if (e.subtreeFlags & Oa)
      for (e = e.child; e !== null; )
        sm(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function sm(e, t, l) {
    switch (e.tag) {
      case 26:
        Aa(
          e,
          t,
          l
        ), e.flags & Oa && (e.memoizedState !== null ? sy(
          l,
          $t,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && vh(l, e)));
        break;
      case 5:
        Aa(
          e,
          t,
          l
        ), e.flags & Oa && (e = e.stateNode, (t & 335544128) === t && vh(l, e));
        break;
      case 3:
      case 4:
        var a = $t;
        $t = di(e.stateNode.containerInfo), Aa(
          e,
          t,
          l
        ), $t = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Oa, Oa = 16777216, Aa(
          e,
          t,
          l
        ), Oa = a) : Aa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Oa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Dt === null && (Dt = /* @__PURE__ */ new Map()), Dt.set(a, n);
        }
        Aa(
          e,
          t,
          l
        );
        break;
      default:
        Aa(
          e,
          t,
          l
        );
    }
  }
  function rm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ii(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          at = a, fm(
            a,
            e
          );
        }
      rm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        om(e), e = e.sibling;
  }
  function om(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ii(e), e.flags & 2048 && kl(9, e, e.return);
        break;
      case 3:
        ii(e);
        break;
      case 12:
        ii(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Cu(e)) : ii(e);
        break;
      default:
        ii(e);
    }
  }
  function Cu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          at = a, fm(
            a,
            e
          );
        }
      rm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, t, t.return), Cu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Cu(t));
          break;
        default:
          Cu(t);
      }
      e = e.sibling;
    }
  }
  function fm(e, t) {
    for (; at !== null; ) {
      var l = at;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Qn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, at = a;
      else
        e: for (l = e; at !== null; ) {
          a = at;
          var n = a.sibling, i = a.return;
          if (em(a), a === l) {
            at = null;
            break e;
          }
          if (n !== null) {
            n.return = i, at = n;
            break e;
          }
          at = i;
        }
    }
  }
  var ag = {
    getCacheForType: function(e) {
      var t = ut(Fe), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return ut(Fe).controller.signal;
    }
  }, ng = typeof WeakMap == "function" ? WeakMap : Map, _e = 0, qe = null, Ee = null, Me = 0, He = 0, _t = null, $l = !1, cn = !1, tr = !1, Ml = 0, Je = 0, Wl = 0, za = 0, wu = 0, Rt = 0, sn = 0, ui = null, Nt = null, lr = !1, Du = 0, dm = 0, _u = 1 / 0, Ru = null, Il = null, Ve = 0, It = null, Ca = null, ol = 0, ar = 0, nr = null, mm = null, rn = null, on = null, fn = null, ci = 0, Uu = null;
  function Ut() {
    return (_e & 2) !== 0 && Me !== 0 ? Me & -Me : ie.T !== null ? hr() : vo();
  }
  function hm() {
    if (Rt === 0)
      if ((Me & 536870912) === 0 || je) {
        var e = zi;
        zi <<= 1, (zi & 3932160) === 0 && (zi = 262144), Rt = e;
      } else Rt = 536870912;
    return e = ct.current, e !== null && (e.flags |= 32), Rt;
  }
  function dn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = km(
        gl(e.memoizedProps, l)
      )), on === null && (on = []), on.push(t.bind(null, a));
    }
  }
  function Et(e, t, l) {
    (e === qe && (He === 2 || He === 9) || e.cancelPendingCommit !== null) && (mn(e, 0), Pl(
      e,
      Me,
      Rt,
      !1
    )), An(e, l), ((_e & 2) === 0 || e !== qe) && (e === qe && ((_e & 2) === 0 && (za |= l), Je === 4 && Pl(
      e,
      Me,
      Rt,
      !1
    )), fl(e));
  }
  function vm(e, t, l) {
    if ((_e & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || On(e, t), n = a ? cg(e, t) : ur(e, t, !0), i = a;
    do {
      if (n === 0) {
        cn && !a && Pl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !ig(l)) {
          n = ur(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var c = 0;
          else
            c = e.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            e: {
              var r = e;
              n = ui;
              var d = r.current.memoizedState.isDehydrated;
              if (d && (mn(r, c).flags |= 256), c = ur(
                r,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (tr && !d) {
                  r.errorRecoveryDisabledLanes |= i, za |= i, n = 4;
                  break e;
                }
                i = Nt, Nt = n, i !== null && (Nt === null ? Nt = i : Nt.push.apply(
                  Nt,
                  i
                ));
              }
              n = c;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          mn(e, 0), Pl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Pl(
                a,
                t,
                Rt,
                !$l
              );
              break e;
            case 2:
              Nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Du + 300 - Mt(), 10 < n)) {
            if (Pl(
              a,
              t,
              Rt,
              !$l
            ), wi(a, 0, !0) !== 0) break e;
            ol = t, a.timeoutHandle = Tr(
              gm.bind(
                null,
                a,
                l,
                Nt,
                Ru,
                lr,
                t,
                Rt,
                za,
                sn,
                $l,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          gm(
            a,
            l,
            Nt,
            Ru,
            lr,
            t,
            Rt,
            za,
            sn,
            $l,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    fl(e);
  }
  function gm(e, t, l, a, n, i, c, r, d, S, T, C, b, E) {
    e.timeoutHandle = -1;
    var K = t.subtreeFlags, ae = (i & 335544064) === i;
    if (C = null, (ae || K & 8192 || (K & 16785408) === 16785408) && (C = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: tl
    }, Dt = null, sm(
      t,
      i,
      C
    ), ae && (K = C, ae = e.containerInfo, ae = (ae.nodeType === 9 ? ae : ae.ownerDocument).__reactViewTransition, ae != null && (K.count++, K.waitingForViewTransition = !0, K = vi.bind(K), ae.finished.then(K, K))), K = (i & 62914560) === i ? Du - Mt() : (i & 4194048) === i ? dm - Mt() : 0, K = ry(
      C,
      K
    ), K !== null)) {
      ol = i, e.cancelPendingCommit = K(
        Em.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          c,
          r,
          d,
          S,
          T,
          C,
          null,
          b,
          E
        )
      ), Pl(e, i, c, !S);
      return;
    }
    Em(
      e,
      t,
      i,
      l,
      a,
      n,
      c,
      r,
      d,
      S,
      T,
      C
    );
  }
  function ig(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Ct(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Pl(e, t, l, a) {
    t = ro(e, t), t &= ~wu, t &= ~za, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - At(n), c = 1 << i;
      a[i] = -1, n &= ~c;
    }
    l !== 0 && fo(e, l, t);
  }
  function Hu() {
    return (_e & 6) === 0 ? (si(0), !1) : !0;
  }
  function ir() {
    if (Ee !== null) {
      if (He === 0)
        var e = Ee.return;
      else
        e = Ee, xl = ya = null, ms(e), Ia = null, Zn = 0, e = Ee;
      for (; e !== null; )
        Ld(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function mn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, zg(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), ol = 0, ir(), qe = e, Ee = l = pl(e.current, null), Me = t, He = 0, _t = null, $l = !1, cn = On(e, t), tr = !1, sn = Rt = wu = za = Wl = Je = 0, Nt = ui = null, lr = !1, Ml = ro(e, t), Vi(), l;
  }
  function ym(e, t) {
    be = null, ie.H = vu, t === Wa || t === tu ? (t = Ef(), He = 3) : t === es ? (t = Ef(), He = 4) : He = t === As ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, Ee === null && (Je = 1, gu(
      e,
      qt(t, e.current)
    ));
  }
  function pm() {
    var e = ct.current;
    return e === null ? !0 : (Me & 4194048) === Me ? mt === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === mt : !1;
  }
  function bm() {
    var e = ie.H;
    return ie.H = vu, e === null ? vu : e;
  }
  function xm() {
    var e = ie.A;
    return ie.A = ag, e;
  }
  function Bu() {
    Je = 4, $l || (Me & 4194048) !== Me && ct.current !== null || (cn = !0), (Wl & 134217727) === 0 && (za & 134217727) === 0 || qe === null || Pl(
      qe,
      Me,
      Rt,
      !1
    );
  }
  function ur(e, t, l) {
    var a = _e;
    _e |= 2;
    var n = bm(), i = xm();
    (qe !== e || Me !== t) && (Ru = null, mn(e, t)), t = !1;
    var c = Je;
    e: do
      try {
        if (He !== 0 && Ee !== null) {
          var r = Ee, d = _t;
          switch (He) {
            case 8:
              ir(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ct.current === null && (t = !0);
              var S = He;
              if (He = 0, _t = null, hn(e, r, d, S), l && cn) {
                c = 0;
                break e;
              }
              break;
            default:
              S = He, He = 0, _t = null, hn(e, r, d, S);
          }
        }
        ug(), c = Je;
        break;
      } catch (T) {
        ym(e, T);
      }
    while (!0);
    return t && e.shellSuspendCounter++, xl = ya = null, _e = a, ie.H = n, ie.A = i, Ee === null && (qe = null, Me = 0, Vi()), c;
  }
  function ug() {
    for (; Ee !== null; ) Sm(Ee);
  }
  function cg(e, t) {
    var l = _e;
    _e |= 2;
    var a = bm(), n = xm();
    qe !== e || Me !== t ? (Ru = null, _u = Mt() + 500, mn(e, t)) : cn = On(
      e,
      t
    );
    e: do
      try {
        if (He !== 0 && Ee !== null) {
          t = Ee;
          var i = _t;
          t: switch (He) {
            case 1:
              He = 0, _t = null, hn(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (jf(i)) {
                He = 0, _t = null, jm(t);
                break;
              }
              t = function() {
                He !== 2 && He !== 9 || qe !== e || (He = 7), fl(e);
              }, i.then(t, t);
              break e;
            case 3:
              He = 7;
              break e;
            case 4:
              He = 5;
              break e;
            case 7:
              jf(i) ? (He = 0, _t = null, jm(t)) : (He = 0, _t = null, hn(e, t, i, 7));
              break;
            case 5:
              var c = null;
              switch (Ee.tag) {
                case 26:
                  c = Ee.memoizedState;
                case 5:
                case 27:
                  var r = Ee;
                  if (c ? mh(c) : r.stateNode.complete) {
                    He = 0, _t = null;
                    var d = r.sibling;
                    if (d !== null) Ee = d;
                    else {
                      var S = r.return;
                      S !== null ? (Ee = S, Yu(S)) : Ee = null;
                    }
                    break t;
                  }
              }
              He = 0, _t = null, hn(e, t, i, 5);
              break;
            case 6:
              He = 0, _t = null, hn(e, t, i, 6);
              break;
            case 8:
              ir(), Je = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        sg();
        break;
      } catch (T) {
        ym(e, T);
      }
    while (!0);
    return xl = ya = null, ie.H = a, ie.A = n, _e = l, Ee !== null ? 0 : (qe = null, Me = 0, Vi(), Je);
  }
  function sg() {
    for (; Ee !== null && !Tv(); )
      Sm(Ee);
  }
  function Sm(e) {
    var t = Bd(e.alternate, e, Ml);
    e.memoizedProps = e.pendingProps, t === null ? Yu(e) : Ee = t;
  }
  function jm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Cd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = Cd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        ms(t);
        var a = t;
        a === tt && (je ? ($i(a), a.tag === 5 && a.stateNode != null && (Ge = a.stateNode)) : ($i(a), je = !0));
      default:
        Ld(l, t), t = Ee = ff(t, Ml), t = Bd(l, t, Ml);
    }
    e.memoizedProps = e.pendingProps, t === null ? Yu(e) : Ee = t;
  }
  function hn(e, t, l, a) {
    xl = ya = null, ms(t), Ia = null, Zn = 0;
    var n = t.return;
    try {
      if (F0(
        e,
        n,
        t,
        l,
        Me
      )) {
        Je = 1, gu(
          e,
          qt(l, e.current)
        ), Ee = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Ee = n, i;
      Je = 1, gu(
        e,
        qt(l, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (je || a === 1 ? e = !0 : cn || (Me & 536870912) !== 0 ? e = !1 : ($l = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ct.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Nm(t, e)) : Yu(t);
  }
  function Yu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Nm(
          t,
          $l
        );
        return;
      }
      e = t.return;
      var l = P0(
        t.alternate,
        t,
        Ml
      );
      if (l !== null) {
        Ee = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function Nm(e, t) {
    do {
      var l = eg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Ee = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = l;
    } while (e !== null);
    Je = 6, Ee = null;
  }
  function Em(e, t, l, a, n, i, c, r, d, S, T, C) {
    e.cancelPendingCommit = null;
    do
      Lu();
    while (Ve !== 0);
    if ((_e & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === qe && (Ee = qe = null, Me = 0), Ca = t, It = e, ol = l, nr = n, mm = a, rg(
        e,
        t,
        l,
        c,
        r,
        d,
        C
      );
    }
  }
  function rg(e, t, l, a, n, i, c) {
    var r = t.lanes | t.childLanes;
    if (ar = r, r |= Gc, Uv(
      e,
      l,
      r,
      a,
      n,
      i
    ), on = null, (l & 335544064) === l ? (fn = B0(e), a = 10262) : (fn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vg(Oi, function() {
      return or(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Eu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ie.T, ie.T = null, n = he.p, he.p = 2, i = _e, _e |= 4;
      try {
        tg(e, t, l);
      } finally {
        _e = i, he.p = n, ie.T = a;
      }
    }
    Ve = 1, Eu ? rn = Ug(
      c,
      e.containerInfo,
      fn,
      cr,
      sr,
      fg,
      rr,
      or,
      og
    ) : (cr(), sr(), rr());
  }
  function og(e) {
    if (Ve !== 0) {
      var t = It.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function fg() {
    Ve === 3 && (Ve = 0, um(Ca, It), Ve = 4);
  }
  function cr() {
    if (Ve === 1) {
      Ve = 0;
      var e = It, t = Ca, l = ol, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ie.T, ie.T = null;
        var n = he.p;
        he.p = 2;
        var i = _e;
        _e |= 4;
        try {
          ai = Ou = !1, nm(t, e, l), l = jr;
          var c = ef(e.containerInfo), r = l.focusedElem, d = l.selectionRange;
          if (c !== r && r && r.ownerDocument && Po(
            r.ownerDocument.documentElement,
            r
          )) {
            if (d !== null && Hc(r)) {
              var S = d.start, T = d.end;
              if (T === void 0 && (T = S), "selectionStart" in r)
                r.selectionStart = S, r.selectionEnd = Math.min(
                  T,
                  r.value.length
                );
              else {
                var C = r.ownerDocument || document, b = C && C.defaultView || window;
                if (b.getSelection) {
                  var E = b.getSelection(), K = r.textContent.length, ae = Math.min(d.start, K), xe = d.end === void 0 ? ae : Math.min(d.end, K);
                  !E.extend && ae > xe && (c = xe, xe = ae, ae = c);
                  var x = Io(
                    r,
                    ae
                  ), v = Io(
                    r,
                    xe
                  );
                  if (x && v && (E.rangeCount !== 1 || E.anchorNode !== x.node || E.anchorOffset !== x.offset || E.focusNode !== v.node || E.focusOffset !== v.offset)) {
                    var N = C.createRange();
                    N.setStart(x.node, x.offset), E.removeAllRanges(), ae > xe ? (E.addRange(N), E.extend(v.node, v.offset)) : (N.setEnd(v.node, v.offset), E.addRange(N));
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
          jn = !!Sr, jr = Sr = null;
        } finally {
          _e = i, he.p = n, ie.T = a;
        }
      }
      e.current = t, Ve = 2;
    }
  }
  function sr() {
    if (Ve === 2) {
      Ve = 0;
      var e = It, t = Ca, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = ie.T, ie.T = null;
        var a = he.p;
        he.p = 2;
        var n = _e;
        _e |= 4;
        try {
          Id(e, t.alternate, t);
        } finally {
          _e = n, he.p = a, ie.T = l;
        }
      }
      Ve = 3;
    }
  }
  function rr() {
    if (Ve === 4 || Ve === 3) {
      Ve = 0;
      var e = rn;
      rn = null, Mv();
      var t = It, l = Ca, a = ol, n = mm, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ve = 5 : (Ve = 0, Ca = It = null, Tm(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Il = null), pc(a), l = l.stateNode, Ot && typeof Ot.onCommitFiberRoot == "function")
        try {
          Ot.onCommitFiberRoot(
            Mn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = ie.T, i = he.p, he.p = 2, ie.T = null;
        try {
          for (var c = t.onRecoverableError, r = 0; r < n.length; r++) {
            var d = n[r];
            c(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          ie.T = l, he.p = i;
        }
      }
      if (n = on, c = fn, fn = null, n !== null && (on = null, c === null && (c = []), e !== null))
        for (d = 0; d < n.length; d++)
          l = (0, n[d])(
            c
          ), l !== void 0 && e.finished.finally(l);
      (ol & 3) !== 0 && Lu(), fl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Uu ? ci++ : (ci = 0, Uu = t) : (ci = 0, Uu = null), si(0);
    }
  }
  function Tm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Qn(t)));
  }
  function Lu() {
    return rn !== null && (rn.skipTransition(), rn = null), cr(), sr(), rr(), or();
  }
  function or() {
    if (Ve !== 5) return !1;
    var e = It, t = ar;
    ar = 0;
    var l = pc(ol), a = ie.T, n = he.p;
    try {
      he.p = 32 > l ? 32 : l, ie.T = null, l = nr, nr = null;
      var i = It, c = ol;
      if (Ve = 0, Ca = It = null, ol = 0, (_e & 6) !== 0) throw Error(o(331));
      var r = _e;
      if (_e |= 4, om(i.current), cm(
        i,
        i.current,
        c,
        l
      ), _e = r, si(0, !1), Ot && typeof Ot.onPostCommitFiberRoot == "function")
        try {
          Ot.onPostCommitFiberRoot(Mn, i);
        } catch {
        }
      return !0;
    } finally {
      he.p = n, ie.T = a, Tm(e, t);
    }
  }
  function Mm(e, t, l) {
    t = qt(l, t), t = Os(e.stateNode, t, 2), e = Vl(e, t, 2), e !== null && (An(e, 2), fl(e));
  }
  function Be(e, t, l) {
    if (e.tag === 3)
      Mm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Mm(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Il === null || !Il.has(a))) {
            e = qt(l, e), l = jd(2), a = Vl(t, l, 2), a !== null && (Nd(
              l,
              a,
              t,
              e
            ), An(a, 2), fl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function fr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new ng();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (tr = !0, n.add(l), e = dg.bind(null, e, t, l), t.then(e, e));
  }
  function dg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, qe === e && (Me & l) === l && ((Je === 4 || Je === 3 && (Me & 62914560) === Me && 300 > Mt() - Du) && (_e & 2) === 0 ? mn(e, 0) : wu |= l, sn === Me && (sn = 0)), fl(e);
  }
  function Om(e, t) {
    t === 0 && (t = oo()), e = ha(e, t), e !== null && (An(e, t), fl(e));
  }
  function mg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Om(e, l);
  }
  function hg(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), Om(e, l);
  }
  function vg(e, t) {
    return hc(e, t);
  }
  var vn = null, gn = null, dr = !1, qu = !1, mr = !1, ea = 0;
  function fl(e) {
    e !== gn && e.next === null && (gn === null ? vn = gn = e : gn = gn.next = e), qu = !0, dr || (dr = !0, yg());
  }
  function si(e, t) {
    if (!mr && qu) {
      mr = !0;
      do
        for (var l = !1, a = vn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var c = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - At(42 | e) + 1) - 1, i &= n & ~(c & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, wm(a, i));
          } else
            i = Me, i = wi(
              a,
              a === qe ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || On(a, i) || (l = !0, wm(a, i));
          a = a.next;
        }
      while (l);
      mr = !1;
    }
  }
  function gg() {
    Am();
  }
  function Am() {
    qu = dr = !1;
    var e = 0;
    ea !== 0 && Ag() && (e = ea);
    for (var t = Mt(), l = null, a = vn; a !== null; ) {
      var n = a.next, i = zm(a, t);
      i === 0 ? (a.next = null, l === null ? vn = n : l.next = n, n === null && (gn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (qu = !0)), a = n;
    }
    Ve !== 0 && Ve !== 5 || si(e), ea !== 0 && (ea = 0);
  }
  function zm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var c = 31 - At(i), r = 1 << c, d = n[c];
      d === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[c] = Rv(r, t)) : d <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = qe, l = Me, l = wi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (He === 2 || He === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && vc(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || On(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && vc(a), pc(l)) {
        case 2:
        case 8:
          l = co;
          break;
        case 32:
          l = Oi;
          break;
        case 268435456:
          l = so;
          break;
        default:
          l = Oi;
      }
      return a = Cm.bind(null, e), l = hc(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && vc(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Cm(e, t) {
    if (Ve !== 0 && Ve !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Lu() && e.callbackNode !== l)
      return null;
    var a = Me;
    return a = wi(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (vm(e, a, t), zm(e, Mt()), e.callbackNode != null && e.callbackNode === l ? Cm.bind(null, e) : null);
  }
  function wm(e, t) {
    if (Lu()) return null;
    vm(e, t, !0);
  }
  function yg() {
    Cg(function() {
      (_e & 6) !== 0 ? hc(
        uo,
        gg
      ) : Am();
    });
  }
  function hr() {
    if (ea === 0) {
      var e = xa;
      e === 0 && (e = Ai, Ai <<= 1, (Ai & 261888) === 0 && (Ai = 256)), ea = e;
    }
    return ea;
  }
  function Dm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Hi(e);
  }
  function pg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Dm(
        (n[bt] || null).action
      ), c = a.submitter;
      c && (t = (t = c[bt] || null) ? Dm(t.formAction) : c.getAttribute("formAction"), t !== null && (i = t, c = null));
      var r = new qi(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ea !== 0) {
                  var d = new FormData(n, c);
                  js(
                    l,
                    {
                      pending: !0,
                      data: d,
                      method: n.method,
                      action: i
                    },
                    null,
                    d
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), d = new FormData(n, c), js(
                  l,
                  {
                    pending: !0,
                    data: d,
                    method: n.method,
                    action: i
                  },
                  i,
                  d
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var vr = 0; vr < qc.length; vr++) {
    var gr = qc[vr], bg = gr.toLowerCase(), xg = gr[0].toUpperCase() + gr.slice(1);
    kt(
      bg,
      "on" + xg
    );
  }
  kt(af, "onAnimationEnd"), kt(nf, "onAnimationIteration"), kt(uf, "onAnimationStart"), kt("dblclick", "onDoubleClick"), kt("focusin", "onFocus"), kt("focusout", "onBlur"), kt(z0, "onTransitionRun"), kt(C0, "onTransitionStart"), kt(w0, "onTransitionCancel"), kt(cf, "onTransitionEnd"), Ba("onMouseEnter", ["mouseout", "mouseover"]), Ba("onMouseLeave", ["mouseout", "mouseover"]), Ba("onPointerEnter", ["pointerout", "pointerover"]), Ba("onPointerLeave", ["pointerout", "pointerover"]), fa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), fa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), fa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), fa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), fa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), fa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ri = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Sg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ri)
  );
  function _m(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var r = a[c], d = r.instance, S = r.currentTarget;
            if (r = r.listener, d !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = S;
            try {
              i(n);
            } catch (T) {
              Xi(T);
            }
            n.currentTarget = null, i = d;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (r = a[c], d = r.instance, S = r.currentTarget, r = r.listener, d !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = S;
            try {
              i(n);
            } catch (T) {
              Xi(T);
            }
            n.currentTarget = null, i = d;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[yo];
    l === void 0 && (l = t[yo] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Rm(t, e, 2, !1), l.add(a));
  }
  function yr(e, t, l) {
    var a = 0;
    t && (a |= 4), Rm(
      l,
      e,
      a,
      t
    );
  }
  var Gu = "_reactListening" + Math.random().toString(36).slice(2);
  function pr(e) {
    if (!e[Gu]) {
      e[Gu] = !0, xo.forEach(function(l) {
        l !== "selectionchange" && (Sg.has(l) || yr(l, !1, e), yr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Gu] || (t[Gu] = !0, yr("selectionchange", !1, t));
    }
  }
  function Rm(e, t, l, a) {
    switch (Nh(t)) {
      case 2:
        var n = my;
        break;
      case 8:
        n = hy;
        break;
      default:
        n = Yr;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Mc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function br(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var r = a.stateNode.containerInfo;
          if (r === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var d = c.tag;
              if ((d === 3 || d === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; r !== null; ) {
            if (c = oa(r), c === null) return;
            if (d = c.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              a = i = c;
              continue e;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    _o(function() {
      var S = i, T = Ec(l), C = [];
      e: {
        var b = sf.get(e);
        if (b !== void 0) {
          var E = qi, K = e;
          switch (e) {
            case "keypress":
              if (Yi(l) === 0) break e;
            case "keydown":
            case "keyup":
              E = i0;
              break;
            case "focusin":
              K = "focus", E = Cc;
              break;
            case "focusout":
              K = "blur", E = Cc;
              break;
            case "beforeblur":
            case "afterblur":
              E = Cc;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = Ho;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Jv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = o0;
              break;
            case af:
            case nf:
            case uf:
              E = $v;
              break;
            case cf:
              E = d0;
              break;
            case "scroll":
            case "scrollend":
              E = Zv;
              break;
            case "wheel":
              E = h0;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Iv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = Yo;
              break;
            case "submit":
              E = s0;
              break;
            case "toggle":
            case "beforetoggle":
              E = g0;
          }
          var ae = (t & 4) !== 0, xe = !ae && (e === "scroll" || e === "scrollend"), x = ae ? b !== null ? b + "Capture" : null : b;
          ae = [];
          for (var v = S, N; v !== null; ) {
            var z = v;
            if (N = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || N === null || x === null || (z = wn(v, x), z != null && ae.push(
              oi(v, z, N)
            )), xe) break;
            v = v.return;
          }
          0 < ae.length && (b = new E(
            b,
            K,
            null,
            l,
            T
          ), C.push({ event: b, listeners: ae }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (E = e === "mouseover" || e === "pointerover", b = e === "mouseout" || e === "pointerout", E && l !== Nc && (K = l.relatedTarget || l.fromElement) && (oa(K) || K[Ra]))
            break e;
          (b || E) && (K = T.window === T ? T : (E = T.ownerDocument) ? E.defaultView || E.parentWindow : window, b ? (E = l.relatedTarget || l.toElement, b = S, E = E ? oa(E) : null, E !== null && (xe = M(E), ae = E.tag, E !== xe || ae !== 5 && ae !== 27 && ae !== 6) && (E = null)) : (b = null, E = S), b !== E && (ae = Ho, z = "onMouseLeave", x = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (ae = Yo, z = "onPointerLeave", x = "onPointerEnter", v = "pointer"), xe = b == null ? K : Cn(b), N = E == null ? K : Cn(E), K = new ae(
            z,
            v + "leave",
            b,
            l,
            T
          ), K.target = xe, K.relatedTarget = N, z = null, oa(T) === S && (ae = new ae(
            x,
            v + "enter",
            E,
            l,
            T
          ), ae.target = N, ae.relatedTarget = xe, z = ae), xe = z, ae = b && E ? ye(
            b,
            E,
            jg
          ) : null, b !== null && Um(
            C,
            K,
            b,
            ae,
            !1
          ), E !== null && xe !== null && Um(
            C,
            xe,
            E,
            ae,
            !0
          )));
        }
        e: {
          if (b = S ? Cn(S) : window, E = b.nodeName && b.nodeName.toLowerCase(), E === "select" || E === "input" && b.type === "file")
            var P = Ko;
          else if (Vo(b))
            if (Jo)
              P = M0;
            else {
              P = E0;
              var Oe = N0;
            }
          else
            E = b.nodeName, !E || E.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? S && jc(S.elementType) && (P = Ko) : P = T0;
          if (P && (P = P(e, S))) {
            Zo(
              C,
              P,
              l,
              T
            );
            break e;
          }
          Oe && Oe(e, b, S);
        }
        switch (Oe = S ? Cn(S) : window, e) {
          case "focusin":
            (Vo(Oe) || Oe.contentEditable === "true") && (Xa = Oe, Bc = S, Ln = null);
            break;
          case "focusout":
            Ln = Bc = Xa = null;
            break;
          case "mousedown":
            Yc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Yc = !1, tf(C, l, T);
            break;
          case "selectionchange":
            if (A0) break;
          case "keydown":
          case "keyup":
            tf(C, l, T);
        }
        var oe;
        if (Dc)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          Qa ? Qo(e, l) && (ve = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ve = "onCompositionStart");
        ve && (Lo && l.locale !== "ko" && (Qa || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Qa && (oe = Ro()) : (Ul = T, Oc = "value" in Ul ? Ul.value : Ul.textContent, Qa = !0)), Oe = Qu(S, ve), 0 < Oe.length && (ve = new Bo(
          ve,
          e,
          null,
          l,
          T
        ), C.push({ event: ve, listeners: Oe }), oe ? ve.data = oe : (oe = Xo(l), oe !== null && (ve.data = oe)))), (oe = p0 ? b0(e, l) : x0(e, l)) && (ve = Qu(S, "onBeforeInput"), 0 < ve.length && (Oe = new Bo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), C.push({
          event: Oe,
          listeners: ve
        }), Oe.data = oe)), pg(
          C,
          e,
          S,
          l,
          T
        );
      }
      _m(C, t);
    });
  }
  function oi(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Qu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = wn(e, l), n != null && a.unshift(
        oi(e, n, i)
      ), n = wn(e, t), n != null && a.push(
        oi(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function jg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Um(e, t, l, a, n) {
    for (var i = t._reactName, c = []; l !== null && l !== a; ) {
      var r = l, d = r.alternate, S = r.stateNode;
      if (r = r.tag, d !== null && d === a) break;
      r !== 5 && r !== 26 && r !== 27 || S === null || (d = S, n ? (S = wn(l, i), S != null && c.unshift(
        oi(l, S, d)
      )) : n || (S = wn(l, i), S != null && c.push(
        oi(l, S, d)
      ))), l = l.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var Ng = /\r\n?/g, Eg = /\u0000|\uFFFD/g;
  function Hm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ng, `
`).replace(Eg, "");
  }
  function Bm(e, t) {
    return t = Hm(t), Hm(e) === t;
  }
  function Ye(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || La(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && La(e, "" + a);
        else return;
        break;
      case "className":
        Ui(e, "class", a);
        break;
      case "tabIndex":
        Ui(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ui(e, l, a);
        break;
      case "style":
        wo(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Ui(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Hi(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Ye(e, t, "name", n.name, n, null), Ye(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ye(e, t, "encType", n.encType, n, null), Ye(e, t, "method", n.method, n, null), Ye(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Hi(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = tl);
        return;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        l = Hi(a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), Ri(e, "popover", a);
        break;
      case "xlinkActuate":
        hl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        hl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        hl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        hl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        hl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        hl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        hl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        hl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        hl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ri(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Xv.get(l) || l, Ri(e, l, a);
        else return;
    }
    we = !0;
  }
  function xr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        wo(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") La(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          La(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = tl);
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
        if (!So.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[bt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            we = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Ri(e, l, a);
          }
        return;
    }
    we = !0;
  }
  function ot(e, t, l) {
    switch (t) {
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
        Te("error", e), Te("load", e);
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
                  throw Error(o(137, t));
                default:
                  Ye(e, t, i, c, l, null);
              }
          }
        n && Ye(e, t, "srcSet", l.srcSet, l, null), a && Ye(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var r = i = c = n = null, d = null, S = null;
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
                  d = T;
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
                    throw Error(o(137, t));
                  break;
                default:
                  Ye(e, t, a, T, l, null);
              }
          }
        Oo(
          e,
          i,
          r,
          d,
          S,
          c,
          n,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = c = i = null;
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
                Ye(e, t, n, r, l, null);
            }
        t = i, l = c, e.multiple = !!a, t != null ? Ya(e, !!a, t, !1) : l != null && Ya(e, !!a, l, !0);
        return;
      case "textarea":
        Te("invalid", e), i = n = a = null;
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
                Ye(e, t, c, r, l, null);
            }
        zo(e, a, n, i);
        return;
      case "option":
        for (d in l)
          l.hasOwnProperty(d) && (a = l[d], a != null) && (d === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ye(e, t, d, a, l, null));
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ri.length; a++)
          Te(ri[a], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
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
                throw Error(o(137, t));
              default:
                Ye(e, t, S, a, l, null);
            }
        return;
      default:
        if (jc(t)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && xr(
              e,
              t,
              T,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && Ye(e, t, r, a, l, null));
  }
  var Tg = {};
  function Mg(e, t, l, a) {
    switch (t) {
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
        var n = null, i = null, c = null, r = null, d = null, S = null, T = null;
        for (E in l) {
          var C = l[E];
          if (l.hasOwnProperty(E) && C != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = C;
              default:
                a.hasOwnProperty(E) || Ye(e, t, E, null, a, C);
            }
        }
        for (var b in a) {
          var E = a[b];
          if (C = l[b], a.hasOwnProperty(b) && (E != null || C != null))
            switch (b) {
              case "type":
                E !== C && (we = !0), i = E;
                break;
              case "name":
                E !== C && (we = !0), n = E;
                break;
              case "checked":
                E !== C && (we = !0), S = E;
                break;
              case "defaultChecked":
                E !== C && (we = !0), T = E;
                break;
              case "value":
                E !== C && (we = !0), c = E;
                break;
              case "defaultValue":
                E !== C && (we = !0), r = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, t));
                break;
              default:
                E !== C && Ye(
                  e,
                  t,
                  b,
                  E,
                  a,
                  C
                );
            }
        }
        xc(
          e,
          c,
          r,
          d,
          S,
          T,
          i,
          n
        );
        return;
      case "select":
        E = c = r = b = null;
        for (i in l)
          if (d = l[i], l.hasOwnProperty(i) && d != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                E = d;
              default:
                a.hasOwnProperty(i) || Ye(
                  e,
                  t,
                  i,
                  null,
                  a,
                  d
                );
            }
        for (n in a)
          if (i = a[n], d = l[n], a.hasOwnProperty(n) && (i != null || d != null))
            switch (n) {
              case "value":
                i !== d && (we = !0), b = i;
                break;
              case "defaultValue":
                i !== d && (we = !0), r = i;
                break;
              case "multiple":
                i !== d && (we = !0), c = i;
              default:
                i !== d && Ye(
                  e,
                  t,
                  n,
                  i,
                  a,
                  d
                );
            }
        t = r, l = c, a = E, b != null ? Ya(e, !!l, b, !1) : !!a != !!l && (t != null ? Ya(e, !!l, t, !0) : Ya(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = b = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, r, null, a, n);
            }
        for (c in a)
          if (n = a[c], i = l[c], a.hasOwnProperty(c) && (n != null || i != null))
            switch (c) {
              case "value":
                n !== i && (we = !0), b = n;
                break;
              case "defaultValue":
                n !== i && (we = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Ye(e, t, c, n, a, i);
            }
        Ao(e, b, E);
        return;
      case "option":
        for (var K in l)
          b = l[K], l.hasOwnProperty(K) && b != null && !a.hasOwnProperty(K) && (K === "selected" ? e.selected = !1 : Ye(
            e,
            t,
            K,
            null,
            a,
            b
          ));
        for (d in a)
          b = a[d], E = l[d], a.hasOwnProperty(d) && b !== E && (b != null || E != null) && (d === "selected" ? (b !== E && (we = !0), e.selected = b && typeof b != "function" && typeof b != "symbol") : Ye(
            e,
            t,
            d,
            b,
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
        for (var ae in l)
          b = l[ae], l.hasOwnProperty(ae) && b != null && !a.hasOwnProperty(ae) && Ye(e, t, ae, null, a, b);
        for (S in a)
          if (b = a[S], E = l[S], a.hasOwnProperty(S) && b !== E && (b != null || E != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  S,
                  b,
                  a,
                  E
                );
            }
        return;
      default:
        if (jc(t)) {
          for (var xe in l)
            b = l[xe], l.hasOwnProperty(xe) && b !== void 0 && !a.hasOwnProperty(xe) && xr(
              e,
              t,
              xe,
              void 0,
              a,
              b
            );
          for (T in a)
            b = a[T], E = l[T], !a.hasOwnProperty(T) || b === E || b === void 0 && E === void 0 || xr(
              e,
              t,
              T,
              b,
              a,
              E
            );
          return;
        }
    }
    for (var x in l)
      b = l[x], l.hasOwnProperty(x) && b != null && !a.hasOwnProperty(x) && Ye(e, t, x, null, a, b);
    for (C in a)
      b = a[C], E = l[C], !a.hasOwnProperty(C) || b === E || b == null && E == null || Ye(e, t, C, b, a, E);
  }
  function Ym(e) {
    switch (e) {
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
  function Og() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, c = n.initiatorType, r = n.duration;
        if (i && r && Ym(c)) {
          for (c = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var d = l[a], S = d.startTime;
            if (S > r) break;
            var T = d.transferSize, C = d.initiatorType;
            T && Ym(C) && (d = d.responseEnd, c += T * (d < r ? 1 : (r - S) / (d - S)));
          }
          if (--a, t += 8 * (i + c) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Sr = null, jr = null;
  function fi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Lm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function qm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Gm(e, t, l, a) {
    return l = fi(
      l
    ).createElement(e), l[it] = a, l[bt] = t, ot(l, e, t), et(l), l;
  }
  function Nr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Er = null;
  function Ag() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Er ? !1 : (Er = e, !0) : (Er = null, !1);
  }
  var Tr = typeof setTimeout == "function" ? setTimeout : void 0, zg = typeof clearTimeout == "function" ? clearTimeout : void 0, Qm = typeof Promise == "function" ? Promise : void 0, Xm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Tr, Cg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qm < "u" ? function(e) {
    return Qm.resolve(null).then(e).catch(wg);
  } : Tr;
  function wg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ta(e) {
    return e === "head";
  }
  function Vm(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Nn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          _r(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, _r(l);
          for (var i = l.firstChild; i; ) {
            var c = i.nextSibling, r = i.nodeName;
            i[zn] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = c;
          }
        } else
          l === "body" && _r(e.ownerDocument.body);
      l = n;
    } while (l);
    Nn(t);
  }
  function Zm(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function Km(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Jm(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Dg(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Mr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Dg(t, l, e);
  }
  function _g(e) {
    return e.documentElement.clientHeight;
  }
  function Rg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Ug(e, t, l, a, n, i, c, r, d) {
    var S = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = S.startViewTransition({
        update: function() {
          var b = S.defaultView, E = b.navigation && b.navigation.transition, K = S.fonts.status;
          a();
          var ae = [];
          if (K === "loaded" && (_g(S), S.fonts.status === "loading" && ae.push(S.fonts.ready)), K = ae.length, e !== null)
            for (var xe = e.suspenseyImages, x = 0, v = 0; v < xe.length; v++) {
              var N = xe[v];
              if (!N.complete) {
                var z = N.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < b.innerHeight && z.left < b.innerWidth) {
                  if (x += hh(N), x > Zu) {
                    ae.length = K;
                    break;
                  }
                  N = new Promise(
                    Rg.bind(N)
                  ), ae.push(N);
                }
              }
            }
          if (0 < ae.length)
            return b = Promise.race([
              Promise.all(ae),
              new Promise(function(P) {
                return setTimeout(P, 500);
              })
            ]).then(n, n), (E ? Promise.allSettled([E.finished, b]) : b).then(i, i);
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
          for (var b = S.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < b.length; E++) {
            var K = b[E], ae = K.effect, xe = ae.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              C.push(K), K = ae.getKeyframes();
              for (var x = xe = void 0, v = !0, N = 0; N < K.length; N++) {
                var z = K[N], P = z.width;
                if (xe === void 0) xe = P;
                else if (xe !== P) {
                  v = !1;
                  break;
                }
                if (P = z.height, x === void 0) x = P;
                else if (x !== P) {
                  v = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              v && xe !== void 0 && x !== void 0 && (ae.setKeyframes(K), v = getComputedStyle(
                ae.target,
                ae.pseudoElement
              ), v.width !== xe || v.height !== x) && (v = K[0], v.width = xe, v.height = x, v = K[K.length - 1], v.width = xe, v.height = x, ae.setKeyframes(K));
            }
          }
          c();
        },
        function(b) {
          S.__reactViewTransition === T && (S.__reactViewTransition = null);
          try {
            typeof b == "object" && b !== null && b.name === "InvalidStateError" && (b.message === "View transition was skipped because document visibility state is hidden." || b.message === "Skipping view transition because document visibility state has become hidden." || b.message === "Skipping view transition because viewport size changed." || b.message === "Transition was aborted because of invalid state") && (b = null), b !== null && d(b);
          } finally {
            a(), n(), c();
          }
        }
      ), T.finished.finally(function() {
        for (var b = 0; b < C.length; b++)
          C[b].cancel();
        S.__reactViewTransition === T && (S.__reactViewTransition = null), r();
      }), T;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function wa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  wa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : k({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, wa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, wa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function km(e) {
    return {
      name: e,
      group: new wa("group", e),
      imagePair: new wa("image-pair", e),
      old: new wa("old", e),
      new: new wa("new", e)
    };
  }
  function Ht(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Ht.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if ($m(i, e, t, l) === -1) {
        var c = this, r = t;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(d) {
          c.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, d) : t.handleEvent(d);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = yn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), j(
          this._fragmentFiber.child,
          !1,
          Hg,
          e,
          r,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Hg(e, t, l, a) {
    return ne(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Ht.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = $m(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = yn(n.optionsOrUseCapture), j(
        this._fragmentFiber.child,
        !1,
        Bg,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Bg(e, t, l, a) {
    return ne(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function yn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Fm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function $m(e, t, l, a) {
    if (e.length === 0) return -1;
    a = Fm(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && Fm(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ht.prototype.dispatchEvent = function(e) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ne(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            yn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            yn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Ht.prototype.focus = function(e) {
    j(
      this._fragmentFiber.child,
      !0,
      Wm,
      e,
      void 0,
      void 0
    );
  };
  function Wm(e, t) {
    return e.tag === 6 ? !1 : (e = ne(e), Fg(e, t));
  }
  Ht.prototype.focusLast = function(e) {
    var t = [];
    j(
      this._fragmentFiber.child,
      !0,
      Or,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !Wm(t[l], e); l--) ;
  };
  function Or(e, t) {
    return t.push(e), !1;
  }
  Ht.prototype.blur = function() {
    var e = O(
      this._fragmentFiber
    );
    e !== null && (e = ne(e), e = fi(e).activeElement, e !== null && j(
      this._fragmentFiber.child,
      !1,
      Yg,
      e,
      void 0,
      void 0
    ));
  };
  function Yg(e, t) {
    return e.tag === 6 ? !1 : (e = ne(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Ht.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), j(
      this._fragmentFiber.child,
      !1,
      Lg,
      e,
      void 0,
      void 0
    );
  };
  function Lg(e, t) {
    return e.tag === 6 || (e = ne(e), t.observe(e)), !1;
  }
  Ht.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), j(
        this._fragmentFiber.child,
        !1,
        qg,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Pt.length; l++) {
        var a = Pt[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Pt[t++] = a;
      }
      Pt.length = t;
    }
  };
  function qg(e, t) {
    return e.tag === 6 || (e = ne(e), t.unobserve(e)), !1;
  }
  var Pt = [], Ar = !1;
  function Gg(e, t, l) {
    Pt.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Ar || (Ar = !0, $g(function() {
      Ar = !1;
      var a = Pt;
      Pt = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Ht.prototype.getClientRects = function() {
    var e = [];
    return j(
      this._fragmentFiber.child,
      !1,
      Qg,
      e,
      void 0,
      void 0
    ), e;
  };
  function Qg(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = ne(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Ht.prototype.getRootNode = function(e) {
    var t = O(
      this._fragmentFiber
    );
    return t === null ? this : ne(t).getRootNode(e);
  }, Ht.prototype.compareDocumentPosition = function(e) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    j(
      this._fragmentFiber.child,
      !1,
      Or,
      l,
      void 0,
      void 0
    );
    var a = ne(t);
    if (l.length === 0) {
      if (l = a, U(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = G(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = ne(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ne(l[0]), n = ne(l[l.length - 1]);
    var i = U(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(e), r = n.compareDocumentPosition(e), d = c & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && i && c & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || d || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xg(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Xg(e, t, l, a, n) {
    var i = oa(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      e: {
        for (i = t, t = O(t); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== t && i.alternate !== t)) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = ye(
      l,
      i,
      me
    ), t === null ? t = !1 : (j(
      t,
      !0,
      ee,
      i,
      l
    ), i = p, p = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = ye(
      a,
      i,
      me
    ), t === null ? t = !1 : (j(
      t,
      !0,
      I,
      i,
      a
    ), i = p, le = p = null, t = i !== null)), t) : !1;
  }
  function Im(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Ht.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    j(
      this._fragmentFiber.child,
      !1,
      Or,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = G(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || O(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = ne(a), Im(e, l);
        return;
      }
      if (a = ne(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = ne(n), Im(n, l)) : ne(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function Vg(e, t) {
    return e = ne(e), Pm(e, t), !1;
  }
  function Pm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function eh(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          yn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var c = 0, r = 0; r < Pt.length; r++) {
        var d = Pt[r];
        (d.fragmentInstance !== t || d.observer !== i || d.instance !== e) && (Pt[c++] = d);
      }
      Pt.length = c, i.observe(e);
    }), Pm(e, t));
  }
  function Zg(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          yn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Gg(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function zr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          zr(l), _i(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function Kg(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[zn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = Zt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Jg(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Zt(e.nextSibling), e === null)) return null;
    return e;
  }
  function th(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Zt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Cr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function wr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function kg(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Zt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Dr = null;
  function lh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Zt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ah(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Fg(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function $g(e) {
    Xm(function() {
      Xm(function(t) {
        return e(t);
      });
    });
  }
  function nh(e, t, l) {
    switch (t = fi(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function ih(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ye(e, t, a, null, Tg, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === tl && (e.onclick = null), _i(e);
  }
  function _r(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    _i(e);
  }
  var Kt = /* @__PURE__ */ new Map(), uh = /* @__PURE__ */ new Set();
  function di(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ol = he.d;
  he.d = {
    f: Wg,
    r: Ig,
    D: Pg,
    C: ey,
    L: ty,
    m: ly,
    X: ny,
    S: ay,
    M: iy
  };
  function Wg() {
    var e = Ol.f(), t = Hu();
    return e || t;
  }
  function Ig(e) {
    var t = Ua(e);
    t !== null && t.tag === 5 && t.type === "form" ? sd(t) : Ol.r(e);
  }
  var pn = typeof document > "u" ? null : document;
  function ch(e, t, l) {
    var a = pn;
    if (a && typeof t == "string" && t) {
      var n = Yt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), uh.has(n) || (uh.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ot(t, "link", e), et(t), a.head.appendChild(t)));
    }
  }
  function Pg(e) {
    Ol.D(e), ch("dns-prefetch", e, null);
  }
  function ey(e, t) {
    Ol.C(e, t), ch("preconnect", e, t);
  }
  function ty(e, t, l) {
    Ol.L(e, t, l);
    var a = pn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Yt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Yt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Yt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Yt(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = bn(e);
          break;
        case "script":
          i = xn(e);
      }
      if (!(Kt.has(i) || (e = k(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Kt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(mi(i)) || t === "script" && a.querySelector(hi(i))))) {
        var c = a.createElement("link");
        ot(c, "link", e), t === "style" && (c[Di] = !0, c.onload = c.onerror = function() {
          bo(c);
        }), et(c), a.head.appendChild(c);
      }
    }
  }
  function ly(e, t) {
    Ol.m(e, t);
    var l = pn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Yt(a) + '"][href="' + Yt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = xn(e);
      }
      if (!Kt.has(i) && (e = k({ rel: "modulepreload", href: e }, t), Kt.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(hi(i)))
              return;
        }
        a = l.createElement("link"), ot(a, "link", e), et(a), l.head.appendChild(a);
      }
    }
  }
  function ay(e, t, l) {
    Ol.S(e, t, l);
    var a = pn;
    if (a && e) {
      var n = Ha(a).hoistableStyles, i = bn(e);
      t = t || "default";
      var c = n.get(i);
      if (!c) {
        var r = { loading: 0, preload: null };
        if (c = a.querySelector(
          mi(i)
        ))
          r.loading = 5;
        else {
          e = k(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Kt.get(i)) && Rr(e, l);
          var d = c = a.createElement("link");
          et(d), ot(d, "link", e), d._p = new Promise(function(S, T) {
            d.onload = S, d.onerror = T;
          }), d.addEventListener("load", function() {
            r.loading |= 1;
          }), d.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, Xu(c, t, a);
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
  function ny(e, t) {
    Ol.X(e, t);
    var l = pn;
    if (l && e) {
      var a = Ha(l).hoistableScripts, n = xn(e), i = a.get(n);
      i || (i = l.querySelector(hi(n)), i || (e = k({ src: e, async: !0 }, t), (t = Kt.get(n)) && Ur(e, t), i = l.createElement("script"), et(i), ot(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function iy(e, t) {
    Ol.M(e, t);
    var l = pn;
    if (l && e) {
      var a = Ha(l).hoistableScripts, n = xn(e), i = a.get(n);
      i || (i = l.querySelector(hi(n)), i || (e = k({ src: e, async: !0, type: "module" }, t), (t = Kt.get(n)) && Ur(e, t), i = l.createElement("script"), et(i), ot(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function sh(e, t, l, a) {
    var n = (n = el.current) ? di(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = bn(l.href), t = Ha(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = bn(l.href);
          var i = Ha(
            n
          ).hoistableStyles, c = i.get(e);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, c), (i = n.querySelector(
            mi(e)
          )) ? i._p || (c.instance = i, c.state.loading = 5) : (i = Kt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Kt.set(e, i)), uy(
            n,
            e,
            i,
            c.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = xn(l), t = Ha(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function bn(e) {
    return 'href="' + Yt(e) + '"';
  }
  function mi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function rh(e) {
    return k({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function uy(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Di] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Di] = !0, t.onload = t.onerror = bo.bind(null, t), ot(t, "link", l), et(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function xn(e) {
    return '[src="' + Yt(e) + '"]';
  }
  function hi(e) {
    return "script[async]" + e;
  }
  function oh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Yt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, et(a), a;
          var n = k({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), et(a), ot(a, "style", n), Xu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = bn(l.href);
          var i = e.querySelector(
            mi(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, et(i), i;
          a = rh(l), (n = Kt.get(n)) && Rr(a, n), i = (e.ownerDocument || e).createElement("link"), et(i);
          var c = i;
          return c._p = new Promise(function(r, d) {
            c.onload = r, c.onerror = d;
          }), ot(i, "link", a), t.state.loading |= 4, Xu(i, l.precedence, e), t.instance = i;
        case "script":
          return i = xn(l.src), (n = e.querySelector(
            hi(i)
          )) ? (t.instance = n, et(n), n) : (a = l, (n = Kt.get(i)) && (a = k({}, l), Ur(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), et(n), ot(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Xu(a, l.precedence, e));
    return t.instance;
  }
  function Xu(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, c = 0; c < a.length; c++) {
      var r = a[c];
      if (r.dataset.precedence === t) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Rr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Ur(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Vu = null;
  function fh(e, t, l) {
    if (Vu === null) {
      var a = /* @__PURE__ */ new Map(), n = Vu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Vu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[zn] || i[it] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = i.getAttribute(t) || "";
        c = e + c;
        var r = a.get(c);
        r ? r.push(i) : a.set(c, [i]);
      }
    }
    return a;
  }
  function Hr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function cy(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function dh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function mh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function hh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function vh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += hh(t), e.suspenseyImages.push(t)), e = oy.bind(e), t.decode().then(e, e));
  }
  function sy(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = bn(a.href), i = t.querySelector(
          mi(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = vi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, et(i);
          return;
        }
        i = t.ownerDocument || t, a = rh(a), (n = Kt.get(n)) && Rr(a, n), i = i.createElement("link"), et(i);
        var c = i;
        c._p = new Promise(function(r, d) {
          c.onload = r, c.onerror = d;
        }), ot(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = vi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Zu = 0;
  function ry(e, t) {
    return e.stylesheets && e.count === 0 && Ju(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Ju(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Zu === 0 && (Zu = 62500 * Og());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ju(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Zu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function gh(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Ju(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function vi() {
    this.count--, gh(this);
  }
  function oy() {
    this.imgCount--, gh(this);
  }
  var Ku = null;
  function Ju(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ku = /* @__PURE__ */ new Map(), t.forEach(fy, e), Ku = null, vi.call(e));
  }
  function fy(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ku.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ku.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var c = n[i];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = t.instance, c = n.getAttribute("data-precedence"), i = l.get(c) || a, i === a && l.set(null, n), l.set(c, n), this.count++, a = vi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Sn = {
    $$typeof: se,
    Provider: null,
    Consumer: null,
    _currentValue: ht,
    _currentValue2: ht,
    _threadCount: 0
  };
  function dy(e, t, l, a, n, i, c, r, d) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = gc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = gc(0), this.hiddenUpdates = gc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function yh(e, t, l, a, n, i, c, r, d, S, T, C) {
    return e = new dy(
      e,
      t,
      l,
      c,
      d,
      S,
      T,
      C,
      r
    ), t = 1, i === !0 && (t |= 24), i = xt(3, null, null, t), e.current = i, i.stateNode = e, t = Wc(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ts(i), e;
  }
  function ph(e) {
    return e ? (e = Ka, e) : Ka;
  }
  function bh(e, t, l, a, n, i) {
    n = ph(n), a.context === null ? a.context = n : a.pendingContext = n, a = Xl(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Vl(e, a, t), l !== null && (Et(l, e, t), Kn(l, e, t));
  }
  function xh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Br(e, t) {
    xh(e, t), (e = e.alternate) && xh(e, t);
  }
  function Sh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ha(e, 67108864);
      t !== null && Et(t, e, 67108864), Br(e, 67108864);
    }
  }
  function jh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ut();
      t = yc(t);
      var l = ha(e, t);
      l !== null && Et(l, e, t), Br(e, t);
    }
  }
  var jn = !0;
  function my(e, t, l, a) {
    var n = ie.T;
    ie.T = null;
    var i = he.p;
    try {
      he.p = 2, Yr(e, t, l, a);
    } finally {
      he.p = i, ie.T = n;
    }
  }
  function hy(e, t, l, a) {
    var n = ie.T;
    ie.T = null;
    var i = he.p;
    try {
      he.p = 8, Yr(e, t, l, a);
    } finally {
      he.p = i, ie.T = n;
    }
  }
  function Yr(e, t, l, a) {
    if (jn) {
      var n = Lr(a);
      if (n === null)
        br(
          e,
          t,
          a,
          ku,
          l
        ), Eh(e, a);
      else if (gy(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Eh(e, a), t & 4 && -1 < vy.indexOf(e)) {
        for (; n !== null; ) {
          var i = Ua(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var c = ra(i.pendingLanes);
                  if (c !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; c; ) {
                      var d = 1 << 31 - At(c);
                      r.entanglements[1] |= d, c &= ~d;
                    }
                    fl(i), (_e & 6) === 0 && (_u = Mt() + 500, si(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = ha(i, 2), r !== null && Et(r, i, 2), Hu(), Br(i, 2);
            }
          if (i = Lr(a), i === null && br(
            e,
            t,
            a,
            ku,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        br(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Lr(e) {
    return e = Ec(e), qr(e);
  }
  var ku = null;
  function qr(e) {
    if (ku = null, e = oa(e), e !== null) {
      var t = M(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = w(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = Y(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ku = e, null;
  }
  function Nh(e) {
    switch (e) {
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
        switch (Ov()) {
          case uo:
            return 2;
          case co:
            return 8;
          case Oi:
          case Av:
            return 32;
          case so:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Gr = !1, la = null, aa = null, na = null, gi = /* @__PURE__ */ new Map(), yi = /* @__PURE__ */ new Map(), ia = [], vy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Eh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        la = null;
        break;
      case "dragenter":
      case "dragleave":
        aa = null;
        break;
      case "mouseover":
      case "mouseout":
        na = null;
        break;
      case "pointerover":
      case "pointerout":
        gi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        yi.delete(t.pointerId);
    }
  }
  function pi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = Ua(t), t !== null && Sh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function gy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return la = pi(
          la,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return aa = pi(
          aa,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return na = pi(
          na,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return gi.set(
          i,
          pi(
            gi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, yi.set(
          i,
          pi(
            yi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Th(e) {
    var t = oa(e.target);
    if (t !== null) {
      var l = M(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = w(l), t !== null) {
            e.blockedOn = t, go(e.priority, function() {
              jh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Y(l), t !== null) {
            e.blockedOn = t, go(e.priority, function() {
              jh(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Fu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Lr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Nc = a, l.target.dispatchEvent(a), Nc = null;
      } else
        return t = Ua(l), t !== null && Sh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Mh(e, t, l) {
    Fu(e) && l.delete(t);
  }
  function yy() {
    Gr = !1, la !== null && Fu(la) && (la = null), aa !== null && Fu(aa) && (aa = null), na !== null && Fu(na) && (na = null), gi.forEach(Mh), yi.forEach(Mh);
  }
  function $u(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Gr || (Gr = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      yy
    )));
  }
  var Wu = null;
  function Oh(e) {
    Wu !== e && (Wu = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Wu === e && (Wu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (qr(a || l) === null)
              continue;
            break;
          }
          var i = Ua(l);
          i !== null && (e.splice(t, 3), t -= 3, js(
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
  function Nn(e) {
    function t(d) {
      return $u(d, e);
    }
    la !== null && $u(la, e), aa !== null && $u(aa, e), na !== null && $u(na, e), gi.forEach(t), yi.forEach(t);
    for (var l = 0; l < ia.length; l++) {
      var a = ia[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ia.length && (l = ia[0], l.blockedOn === null); )
      Th(l), l.blockedOn === null && ia.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], c = n[bt] || null;
        if (typeof i == "function")
          c || Oh(l);
        else if (c) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, c = i[bt] || null)
              r = c.formAction;
            else if (qr(n) !== null) continue;
          } else r = c.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), Oh(l);
        }
      }
  }
  function Ah() {
    function e(i) {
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
    function t() {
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
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Qr(e) {
    this._internalRoot = e;
  }
  Iu.prototype.render = Qr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = Ut();
    bh(l, a, e, t, null, null);
  }, Iu.prototype.unmount = Qr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      bh(e.current, 2, null, e, null, null), Hu(), t[Ra] = null;
    }
  };
  function Iu(e) {
    this._internalRoot = e;
  }
  Iu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = vo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ia.length && t !== 0 && t < ia[l].priority; l++) ;
      ia.splice(l, 0, e), l === 0 && Th(e);
    }
  };
  var zh = f.version;
  if (zh !== "19.3.1")
    throw Error(
      o(
        527,
        zh,
        "19.3.1"
      )
    );
  he.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Z(t), e = e !== null ? A(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var py = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ie,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pu.isDisabled && Pu.supportsFiber)
      try {
        Mn = Pu.inject(
          py
        ), Ot = Pu;
      } catch {
      }
  }
  return xi.createRoot = function(e, t) {
    if (!y(e)) throw Error(o(299));
    var l = !1, a = "", n = pd, i = bd, c = xd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = yh(
      e,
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
      Ah
    ), e[Ra] = t.current, pr(e), new Qr(t);
  }, xi.hydrateRoot = function(e, t, l) {
    if (!y(e)) throw Error(o(299));
    var a = !1, n = "", i = pd, c = bd, r = xd, d = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (d = l.formState)), t = yh(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      d,
      i,
      c,
      r,
      Ah
    ), t.context = ph(null), l = t.current, a = Ut(), a = yc(a), n = Xl(a), n.callback = null, Vl(l, n, a), l = a, t.current.lanes = l, An(t, l), fl(t), e[Ra] = t.current, pr(e), new Iu(t);
  }, xi.version = "19.3.1", xi;
}
var Lh;
function Oy() {
  if (Lh) return Zr.exports;
  Lh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), Zr.exports = My(), Zr.exports;
}
var Ay = Oy();
const Si = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, qh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function zy({ paused: s }) {
  const f = D.useRef(null), g = D.useRef(null), [o, y] = D.useState(!1), [M, w] = D.useState(0);
  D.useEffect(() => {
    const R = new IntersectionObserver(
      (Z) => {
        for (const A of Z)
          A.isIntersecting && (A.target.classList.add("seen"), A.target === g.current && y(!0), R.unobserve(A.target));
      },
      { threshold: 0.15 }
    );
    return f.current?.querySelectorAll("section").forEach((Z) => R.observe(Z)), () => R.disconnect();
  }, []), D.useEffect(() => {
    const R = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (s || R) {
      w(Si.length);
      return;
    }
    if (!o) return;
    let Z = 0;
    const A = window.setInterval(() => {
      Z = Math.min(Si.length, Z + 4), w(Z), Z >= Si.length && clearInterval(A);
    }, 32);
    return () => clearInterval(A);
  }, [o, s]);
  const Y = M >= Si.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: f, "data-paused": s, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((R) => /* @__PURE__ */ u.jsx("li", { children: R }, R)) }),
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
                Si.slice(0, M),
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
            qh.map((R) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: R.x,
                  cy: R.y,
                  r: "10",
                  className: "station-dot " + R.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: R.x,
                  y: R.y + (R.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: R.name
                }
              )
            ] }, R.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: qh.map((R) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#problems", children: R.name }) }, R.name)) })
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
      ].map(([R, Z]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: R }),
        /* @__PURE__ */ u.jsx("p", { children: Z })
      ] }, R))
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
function Cy(s, f, g) {
  const o = s.getContext("2d"), y = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, w = !1, Y, R, Z = 0;
  const A = [0, 1].map((Q) => Array.from({ length: Q ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function j(Q, ce) {
    const X = ce === 1;
    o.strokeStyle = X ? "#aadfff55" : "#86bfff33", o.lineWidth = X ? 1.7 : 1, o.beginPath();
    for (const [q, V, Se] of A[ce]) {
      const W = (V + Q * ((X ? 750 : 330) + Se * 130)) % 1e3, se = q - W * 0.21, _ = (X ? 25 : 10) + Se * 9;
      o.moveTo(se, W), o.lineTo(se - _ * 0.21, W + _);
    }
    if (o.stroke(), o.lineWidth = 1, !!X)
      for (let q = 0; q < 16; q++) {
        const V = (Q * 2.8 + q * 0.731) % 1;
        if (V > 0.56) continue;
        const Se = 154 + q * 67 % 352, W = 854 - (Se - 154) * 0.035;
        for (const se of [-1, 1]) G(Se + se * V * 12, W - 65 * V * (0.56 - V), 3, 2, "#c1eaff99");
      }
  }
  function O(Q) {
    for (let ce = 0; ce < 26; ce++) {
      const X = 26 + ce % 5 * 7, q = Q * 1.6 + ce * 3, V = (ce * 173 + Q * X) % 980, Se = (ce * 719 + Q * X * 1.5) % 1760 + Math.sin(q) * 13 - 44, W = 2 + Math.abs(Math.cos(q)) * 6;
      G(Se, V, W, 4, "#ea7586bb"), G(Se + 2, V - 2, W * 0.6, 3, "#ffced3");
    }
  }
  let U = -1;
  function G(Q, ce, X, q, V) {
    o.fillStyle = V, o.fillRect(Math.round(Q), Math.round(ce), Math.round(X), Math.round(q));
  }
  function J(Q, ce, X, q) {
    const V = o.createRadialGradient(Q, ce, 0, Q, ce, X);
    V.addColorStop(0, q), V.addColorStop(1, "transparent"), o.fillStyle = V, o.fillRect(Q - X, ce - X, X * 2, X * 2);
  }
  function ne(Q, ce, X, q, V) {
    const Se = Math.floor(Q * 12) % 6, W = Math.max(0, 1 - Math.abs(V - Math.round(V)) * 6), se = W * (2 - W) * 6, _ = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Se], L = "#080e21", h = "#8296b9", B = "#253755";
    o.save(), o.translate(ce, X), o.scale(q / 34, q / 34), G(-6, -1, 12, 1, "#0008"), o.translate(0, -se - (Se % 3 === 0 ? 1 : 0));
    function F(de, re, fe, m, H) {
      const ue = Math.max(Math.abs(fe - de), Math.abs(m - re));
      for (let $ = 0; $ <= ue; $++) G(de + (fe - de) * $ / ue, re + (m - re) * $ / ue, 3, 3, H);
    }
    for (const de of [0, 2]) {
      const re = _[de], fe = Math.round(re / 2) + 1, m = de ? L : B;
      F(-2, -8, fe, -6, m), F(fe, -6, re, _[de + 1] - 3, m), G(re, _[de + 1] - 1, 4, 1, h);
    }
    F(-2, -9, 1, -13, L), F(1, -12, -6, -10, B), G(-3, -9, 6, 2, "#c23322"), G(0, -18, 7, 6, L), G(1, -19, 5, 1, h), G(1, -16, 6, 2, "#f4a55c"), G(4, -16, 2, 1, "white"), G(-1, -13, 6, 2, "#ff492a");
    for (let de = 0; de < 13; de++) {
      const re = -13 - de * 0.21 + Math.sin(Q * 10 - de * 0.6) * de * 0.11;
      G(-de, re, 1, 2, de < 7 ? "#ff5531" : "#dc2814");
    }
    F(2, -11, 5, -9, B), G(6, -11, 2, 3, L), o.restore();
  }
  function p(Q, ce) {
    const X = (Q + 8) % 24, q = Math.floor((Q + 8) / 24);
    f && X >= 6 && U !== q && (U = q, g(q));
    const V = 3.04 - X * 0.19;
    if (V < -1.65) return;
    const Se = (L) => 590 + 940 / Math.max(0.77, L), W = (L) => 710 + (L - 590) * 0.051, se = (L) => (L - 590) * 0.205;
    function _(L, h, B, F, de) {
      o.fillStyle = de, o.beginPath(), o.moveTo(L, W(L) - se(L) * B), o.lineTo(h, W(h) - se(h) * B), o.lineTo(h, W(h) - se(h) * F), o.lineTo(L, W(L) - se(L) * F), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, X / 2);
    for (let L = 8; L >= 0; L--) {
      const h = V + L * 0.31, B = Se(h), F = Se(h + 0.305);
      if (F >= 1493) continue;
      const de = (re) => F + (B - F) * re;
      _(F, B, 1, 0, ce ? "#acb9be" : "#475568"), _(F, B, 1, 0.97, "#bec7ce"), _(F, B, 0.94, 0.88, "#253040"), _(F, B, 0.25, 0.18, "#ec4931"), _(F, B, 0.1, 0, "#142331");
      for (let re = 0; re < 9; re++) {
        const fe = de((re + 0.14) / 9), m = de((re + 0.92) / 9);
        re % 3 === 0 && _(fe, m, 0.86, 0.12, "#273648"), _(fe, m, 0.78, 0.41, "#0c1625"), _(fe + 1, m - 1, 0.75, 0.44, ce ? "#485c74" : re % 2 ? "#ffda98" : "#ffba77"), _(fe, m, 0.56, 0.53, "#533c4477"), _((fe + m) / 2, (fe + m) / 2 + 1, 0.77, 0.42, "#242733"), !ce && re % 3 === 1 && _(fe + 2, m - 2, 0.53, 0.44, "#6c4540");
      }
      if (L === 0) {
        const re = se(B), fe = re * 0.72, m = W(B) - re;
        G(B, m, fe, re, "#253340"), G(B + 2, m + 3, fe - 4, re * 0.69, "#080f1c"), G(B + fe * 0.21, m + re * 0.065, fe * 0.58, re * 0.067, "#fa603f"), G(B, m + re * 0.73, fe, re * 0.09, "#fa4425");
        for (const H of [0.07, 0.57])
          G(B + H * fe, m + re * 0.2, fe * 0.36, re * 0.37, "#18283b"), G(B + H * fe, m + re * 0.7, fe * 0.24, re * 0.09, "#fff1cf"), J(B + (H + 0.12) * fe, m + re * 0.75, fe * 0.38, "#ff9556cc");
      }
    }
    if (f) {
      const L = 4.25 - X * 0.31, h = Se(V + L * 0.31);
      L > 0 && h < 1470 && ne(Q, h, W(h) - se(h), se(h), L);
    }
    o.restore();
  }
  function le(Q, ce) {
    if (ce) return;
    const X = 520 + (Q + 6) % 27 * 34, q = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let V = 0; V < 12; V++) G(X - 9 - V * 5, q + 2 + V * 0.8, 5, 1, "#d2e5ff" + (85 - V * 6).toString(16).padStart(2, "0"));
      G(X - 10, q, 21, 3, "#111e32"), G(X - 9, q - 4, 3, 5, "#111e32"), G(X - 3, q - 3, 5, 9, "#111e32"), G(X + 9, q, 3, 2, "#ffeed5"), Q % 1.8 < 0.24 && (G(X - 10, q - 5, 3, 3, "#ff5037"), J(X - 9, q - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function ee(Q) {
    const ce = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), f && le(Q, ce), ce || j(Q, 0), p(Q, ce);
    for (let X = 0; X < 17; X++) {
      const q = 739 + Math.sin(X * 0.27 - Q * 3) * X * 0.42;
      G(208 - X * 2, q, 2, 12 - X * 0.6, ce ? "#cc2716" : "#b92114"), G(208 - X * 2, q, 2, 2, "#ff4627");
    }
    if (ce) {
      O(Q);
      for (let X = 0; X < 5; X++) {
        const q = (Q * 38 + 710 + X * 25) % 1800, V = 145 + Math.abs(X - 2) * 12, Se = Math.sin(Q * 6 + X) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(q - 8, V + Se), o.lineTo(q, V), o.lineTo(q + 8, V + Se), o.stroke(), o.lineWidth = 1;
      }
    } else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(Q * 2.4) + 0.08 * Math.sin(Q * 13), J(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const q = 745 + X * 76, V = 741 + (q - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(Q * 3 + X * 1.7), G(q, V, 7, 5, "#ffc496"), G(q - 2, V + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(Q * 2.3), J(307, 627, 32, "#ff472f"), J(1233, 29, 18, "#ff4828"), o.globalAlpha = 1, j(Q, 1);
    }
  }
  function I(Q) {
    Q - R >= 30 && (Z += Math.min(Q - R, 90) / 1e3 * (f ? 1 : 0.5), R = Q, ee(Z)), Y = requestAnimationFrame(I);
  }
  function me() {
    cancelAnimationFrame(Y);
    const Q = M || y.matches || !w || document.hidden;
    ee(Z), R = performance.now(), Q || (Y = requestAnimationFrame(I));
  }
  const ye = new IntersectionObserver(([Q]) => {
    w = Q.isIntersecting, me();
  });
  ye.observe(s);
  const k = new MutationObserver(me);
  return k.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", me), y.addEventListener("change", me), me(), { pause(Q) {
    M = Q, me();
  }, dispose() {
    cancelAnimationFrame(Y), ye.disconnect(), k.disconnect(), document.removeEventListener("visibilitychange", me), y.removeEventListener("change", me);
  } };
}
var wy = av();
function Wr(s) {
  const f = (s % 24 + 24) % 24;
  return f >= 5 && f < 8 ? "sunrise" : f >= 8 && f < 17 ? "day" : f >= 17 && f < 19 ? "sunset" : "night";
}
function nv(s) {
  try {
    return localStorage.getItem("codekar:" + s);
  } catch {
    return null;
  }
}
const tc = Wr((/* @__PURE__ */ new Date()).getHours()), ac = nv("theme");
let Ei = ac === "light" ? "light" : ac === "dark" || tc === "night" ? "dark" : "light", iv = ac === "light" ? tc === "night" ? "day" : tc : ac === "dark" ? "night" : tc;
const Ir = /* @__PURE__ */ new Set();
function uv(s) {
  return Ir.add(s), () => Ir.delete(s);
}
function cv() {
  return D.useSyncExternalStore(uv, () => Ei);
}
function Dy() {
  return D.useSyncExternalStore(uv, () => iv);
}
function _y() {
  const s = cv(), f = Dy(), [g, o] = D.useState(() => nv("dissolve") !== "false"), y = D.useRef(!1);
  D.useLayoutEffect(() => {
    document.documentElement.dataset.theme = s, document.documentElement.dataset.phase = f;
    try {
      localStorage.setItem("codekar:dissolve", String(g));
    } catch {
    }
  }, [s, f, g]);
  async function M(w) {
    if (y.current) return;
    const Y = () => {
      Ei = Ei === "light" ? "dark" : "light", iv = Ei === "dark" ? "night" : Wr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : Wr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", Ei);
      } catch {
      }
      Ir.forEach((A) => A());
    };
    if (!g || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Y();
      return;
    }
    y.current = !0;
    const R = Ry(w.getBoundingClientRect()), Z = document.startViewTransition(() => wy.flushSync(Y));
    try {
      await Z.ready, document.documentElement.animate(R, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await Z.finished;
      } finally {
        y.current = !1;
      }
    }
  }
  return [s, M, g, o];
}
function Ry(s) {
  const f = innerWidth, g = innerHeight, o = Math.max(18, Math.ceil(Math.max(f, g) / 52)), y = s.left + s.width / 2, M = s.top + s.height / 2, w = Math.hypot(Math.max(y, f - y), Math.max(M, g - M)), Y = 26, R = Array.from(
    { length: Math.ceil(g / o) },
    (Z, A) => Array.from({ length: Math.ceil(f / o) }, (j, O) => {
      const U = Math.hypot(
        (O + 0.5) * o - y,
        (A + 0.5) * o - M
      );
      return Math.min(1, 0.74 * U / w + 0.26 * Math.random());
    })
  );
  return Array.from({ length: Y + 1 }, (Z, A) => {
    let j = "M0 0Z";
    return R.forEach((O, U) => {
      let G = -1;
      for (let J = 0; J <= O.length; J++)
        J < O.length && O[J] <= A / Y ? G < 0 && (G = J) : G >= 0 && (j += "M" + G * o + " " + U * o + "H" + J * o + "v" + o + "H" + G * o + "Z", G = -1);
    }), { clipPath: 'path("' + j + '")', easing: "steps(1, end)" };
  });
}
const Gh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function sv({
  home: s,
  paused: f,
  toggle: g
}) {
  const o = cv(), y = D.useRef(null), M = D.useRef(null), [w, Y] = D.useState(0), [R, Z, A] = Gh[w % Gh.length];
  D.useEffect(() => {
    const O = Cy(y.current, s, Y);
    return M.current = O, () => {
      O.dispose(), M.current = null;
    };
  }, [s]), D.useEffect(() => M.current?.pause(f), [f]);
  const j = f ? "Play animation" : "Pause animation";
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
      /* @__PURE__ */ u.jsx("canvas", { ref: y, id: "world", width: "1672", height: "941" })
    ] }),
    s && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + R, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      Z,
      " · ",
      A
    ] }, w) }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": j,
        title: j,
        onClick: g,
        children: f ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Qh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Uy({ paused: s }) {
  const [f, g] = D.useState(0), [o, y] = D.useState(!1);
  return D.useEffect(() => {
    if (s) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let w;
    const Y = window.setInterval(() => {
      document.hidden || M.matches || (y(!0), w = window.setTimeout(() => {
        M.matches || g((R) => (R + 1) % Qh.length), y(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(Y), clearTimeout(w), y(!1);
    };
  }, [s]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: Qh[f] });
}
let _a = "", cc = "", lo = 0, rv, ov;
function fv() {
  _a && (sc(), window.dispatchEvent(new Event("signed-out")));
}
function Da() {
  _a && Date.now() >= lo && fv();
}
function Hy(s) {
  try {
    const f = s.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: g } = JSON.parse(atob(f));
    if (Number.isSafeInteger(g) && g * 1e3 > Date.now()) return g * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function sc() {
  clearTimeout(rv), clearTimeout(ov), lo = 0, _a = "", cc = "";
}
async function Cl(s, f, g = !0, o = "") {
  g && Da();
  const y = _a, M = { Accept: "application/json, text/plain" };
  if (g) {
    if (!y) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + y;
  }
  o && (M["X-Demo"] = o), f && (M["Content-Type"] = "application/json");
  let w;
  try {
    w = await fetch("/api/" + s, {
      method: f ? "POST" : "GET",
      body: JSON.stringify(f),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(s === "arena" && f?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(s === "arena" ? "Local arena unavailable." : f && g ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (g && y !== _a) throw Error("Session changed.");
  if (!w.ok)
    throw g && w.status === 401 && fv(), Error({
      400: "Check the fields and try again.",
      401: g ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[w.status] || "The server could not complete this request.");
  if (s === "auth/logout") return;
  if (f && s !== "auth/login" && s !== "arena") {
    if (w.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!w.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let Y;
  try {
    Y = await w.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (g && y !== _a) throw Error("Session changed.");
  return Y;
}
async function By(s, f) {
  const g = await Cl("arena", s, !f, f);
  if (g.error) throw Error(g.error);
  return g;
}
async function dv(s, f, g = () => !0) {
  const o = await Cl("auth/login", { username: s, password: f }, !1);
  if (typeof o?.token != "string" || typeof o.username != "string" || !o.username)
    throw Error("Incomplete login response.");
  if (!g()) return;
  const y = Hy(o.token);
  sc(), lo = y;
  const M = y - Date.now();
  rv = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), ov = setTimeout(Da, M + 10), _a = o.token, cc = o.username;
}
const mv = (s) => Cl("auth/register", s, !1), hv = () => Cl("auth/logout", {});
function rc(s) {
  if (!s) throw Error("Unexpected data from CodeKar. Try again.");
}
const vv = (s) => Number.isSafeInteger(s) && s > 0, gv = (s) => Mi(s?.slug) && typeof s.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(s.difficulty);
async function Yy() {
  const s = await Cl("problems");
  return rc(Array.isArray(s) && s.every(gv)), s;
}
async function Ly() {
  const s = await Cl("users/me/submissions");
  return rc(Array.isArray(s) && s.every((f) => vv(f?.id) && typeof f.language == "string" && typeof f.verdict == "string")), s;
}
async function qy(s) {
  if (!vv(s)) throw Error("Invalid submission.");
  const f = await Cl("submissions/" + s);
  return rc(f?.id === s && Mi(f.problemSlug) && typeof f.code == "string"), f;
}
function Mi(s) {
  return typeof s == "string" && /^[a-z0-9-]{1,220}$/i.test(s);
}
async function Gy(s) {
  if (!Mi(s)) throw Error("Invalid problem link.");
  const f = await Cl("problems/" + s);
  return rc(gv(f) && f.slug === s && typeof f.statement == "string"), f;
}
async function Qy(s, f, g) {
  if (!Mi(s)) throw Error("Invalid problem.");
  await Cl("problems/" + s + "/submissions", { language: f, code: g });
}
const Xy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: By,
  checkExpiry: Da,
  clearSession: sc,
  history: Ly,
  listProblems: Yy,
  login: dv,
  logout: hv,
  problem: Gy,
  register: mv,
  submission: qy,
  submit: Qy,
  get username() {
    return cc;
  },
  validSlug: Mi
}, Symbol.toStringTag, { value: "Module" })), lc = document.documentElement.dataset.preview === "true";
function Vy({ motion: s }) {
  return /* @__PURE__ */ u.jsxs("section", { className: s.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(sv, { home: !0, ...s }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Uy, { paused: s.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: lc ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function Zy({
  signup: s,
  motion: f,
  notice: g,
  done: o
}) {
  const [y, M] = D.useState(!1), [w, Y] = D.useState(!1), [R, Z] = D.useState(g), A = D.useRef(!0);
  D.useEffect(
    () => () => {
      A.current = !1;
    },
    []
  );
  async function j(O) {
    if (O.preventDefault(), y || lc) return;
    const U = Object.fromEntries(new FormData(O.currentTarget)), G = String(U.password);
    if (!G.trim() || G.length < 8 || G.length > 24 || new TextEncoder().encode(G).length > 72) {
      Z(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), O.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), Z("");
    try {
      s ? await mv(U) : await dv(U.username, G, () => A.current), A.current && o(s);
    } catch (J) {
      A.current && Z(String(J));
    } finally {
      A.current && M(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(sv, { home: !1, ...f }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: s ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: lc ? "Sign-in is unavailable on this preview. Continue as a guest." : s ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: j, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: lc || y, children: [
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
                type: w ? "text" : "password",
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
                onClick: () => Y(!w),
                "aria-label": w ? "Hide password" : "Show password",
                children: w ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: y ? "Please wait…" : s ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: R })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: s ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: s ? "#login" : "#signup", children: s ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Ky = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Jy({
  page: s,
  session: f
}) {
  const [g, o] = D.useState(
    null
  ), [y, M, w, Y] = _y(), R = D.useRef(null), Z = D.useRef(null), A = D.useRef(null), j = D.useRef(null), [O, U] = D.useState({
    x: 0,
    visible: !1
  }), { username: G, guest: J, onLogout: ne } = f, p = g === "profile" || g === "settings", le = s === "studio" ? "problems" : s, ee = () => o(null);
  return D.useEffect(ee, [s, G]), D.useLayoutEffect(() => {
    const I = Z.current;
    if (!I) return;
    const me = () => {
      const k = I.querySelector(
        'a[aria-current="page"]'
      );
      if (!k || I.offsetParent === null) {
        U((ce) => ce.visible ? { x: 0, visible: !1 } : ce);
        return;
      }
      const Q = Math.round(k.offsetLeft + k.offsetWidth / 2);
      U({ x: Q, visible: !0 });
    };
    me();
    const ye = new ResizeObserver(me);
    return ye.observe(I), () => ye.disconnect();
  }, [le]), D.useEffect(() => {
    if (!g) return;
    function I(k) {
      R.current?.contains(k.target) || ee();
    }
    function me(k) {
      k.key === "Escape" && (ee(), (g === "mobile" ? A : j).current?.focus());
    }
    const ye = matchMedia("(max-width: 1020px)");
    return ye.addEventListener("change", ee), document.addEventListener("pointerdown", I), document.addEventListener("focusin", I), document.addEventListener("keydown", me), () => {
      ye.removeEventListener("change", ee), document.removeEventListener("pointerdown", I), document.removeEventListener("focusin", I), document.removeEventListener("keydown", me);
    };
  }, [g]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: R,
      "aria-label": "Main",
      onClick: (I) => {
        I.target instanceof Element && I.target.closest("a") && ee();
      },
      children: [
        /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            ref: A,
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
            ref: Z,
            className: "links",
            "data-open": g === "mobile",
            children: [
              Ky.map(([I, me]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + I,
                  "aria-current": le === I ? "page" : void 0,
                  children: me
                },
                I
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
              "aria-label": "Switch to " + (y === "dark" ? "light" : "dark") + " mode",
              onClick: (I) => {
                ee(), M(I.currentTarget);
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
              ref: j,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (G || "signed out"),
              "aria-expanded": p,
              "aria-controls": "profile-panel",
              onClick: () => o(p ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: J ? "Guest" : G || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !p, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": s === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !G && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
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
                    checked: w,
                    onChange: (I) => Y(I.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!G || J) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !G && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            G && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  ee(), ne();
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
const Xh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function ky({
  trigger: s,
  paused: f
}) {
  const g = D.useRef(null);
  return D.useEffect(() => {
    if (!s || f) return;
    const o = matchMedia("(prefers-reduced-motion: reduce)");
    if (o.matches) return;
    const y = g.current;
    if (!y) return;
    const M = y.getContext("2d");
    if (!M) return;
    const w = () => {
      y.width = window.innerWidth, y.height = window.innerHeight;
    };
    w(), window.addEventListener("resize", w);
    const Y = [], R = 5;
    for (let O = 0; O < R; O++) {
      const U = y.width * (0.2 + 0.6 * Math.random()), G = y.height * (0.18 + 0.35 * Math.random()), J = Xh[O % Xh.length];
      for (let ne = 0; ne < 24; ne++) {
        const p = Math.PI * 2 * ne / 24 + (Math.random() - 0.5) * 0.2, le = 2.2 + Math.random() * 4.2;
        Y.push({
          x: U,
          y: G,
          vx: Math.cos(p) * le,
          vy: Math.sin(p) * le - 1,
          color: J,
          life: 1 + O * 0.14
        });
      }
    }
    let Z = 0, A = performance.now();
    function j(O) {
      if (f || o.matches) {
        M.clearRect(0, 0, y.width, y.height);
        return;
      }
      const U = Math.min(0.05, (O - A) / 1e3);
      A = O, M.clearRect(0, 0, y.width, y.height);
      let G = !1;
      for (const J of Y) {
        if (J.life > 1) {
          J.life -= U, G = !0;
          continue;
        }
        J.life <= 0 || (G = !0, J.x += J.vx * 60 * U, J.y += J.vy * 60 * U, J.vy += 4.5 * U, J.life -= U * 0.72, M.globalAlpha = Math.max(0, Math.min(1, J.life)), M.fillStyle = J.color, M.fillRect(Math.round(J.x / 3) * 3, Math.round(J.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, G ? Z = requestAnimationFrame(j) : M.clearRect(0, 0, y.width, y.height);
    }
    return Z = requestAnimationFrame(j), () => {
      cancelAnimationFrame(Z), window.removeEventListener("resize", w), M.clearRect(0, 0, y.width, y.height);
    };
  }, [s, f]), !s || f ? null : /* @__PURE__ */ u.jsx(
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
function Fy({ route: s, label: f }) {
  const g = D.useRef(s), [o, y] = D.useState(!1);
  return D.useEffect(() => {
    if (g.current === s || (g.current = s, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    y(!0);
    const M = window.setTimeout(() => y(!1), 420);
    return () => clearTimeout(M);
  }, [s]), o ? /* @__PURE__ */ u.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("div", { className: "door left" }),
    /* @__PURE__ */ u.jsx("div", { className: "door right" }),
    /* @__PURE__ */ u.jsx("span", { className: "door-sign", children: f })
  ] }) : null;
}
function Ti({ label: s, title: f }) {
  return /* @__PURE__ */ u.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: s }),
    /* @__PURE__ */ u.jsx("h1", { children: f })
  ] });
}
const Vh = /* @__PURE__ */ new Set([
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
]), $y = {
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
}, ji = [3, 7, 30];
function ao(s = /* @__PURE__ */ new Date()) {
  const f = s.getFullYear(), g = String(s.getMonth() + 1).padStart(2, "0"), o = String(s.getDate()).padStart(2, "0");
  return `${f}-${g}-${o}`;
}
function dl(s, f) {
  const [g, o, y] = s.split("-").map(Number), M = new Date(Date.UTC(g, o - 1, y + f)), w = M.getUTCFullYear(), Y = String(M.getUTCMonth() + 1).padStart(2, "0"), R = String(M.getUTCDate()).padStart(2, "0");
  return `${w}-${Y}-${R}`;
}
function yv(s) {
  return "codekar:revision:" + s;
}
function pv(s) {
  try {
    const f = localStorage.getItem(yv(s));
    if (!f) return {};
    const g = JSON.parse(f);
    if (!g || typeof g != "object" || Array.isArray(g))
      return {};
    const o = {};
    for (const [y, M] of Object.entries(g)) {
      if (!M || typeof M != "object") continue;
      const w = M;
      (w.stage === 0 || w.stage === 1 || w.stage === 2 || w.stage === 3) && typeof w.dueDate == "string" && /^\d{4}-\d{2}-\d{2}$/.test(w.dueDate) && typeof w.lastReviewed == "string" && (o[y] = {
        slug: y,
        stage: w.stage,
        dueDate: w.dueDate,
        lastReviewed: w.lastReviewed
      });
    }
    return o;
  } catch {
    return {};
  }
}
function Wy(s, f) {
  try {
    return localStorage.setItem(yv(s), JSON.stringify(f)), !0;
  } catch {
    return !1;
  }
}
function Iy(s, f, g, o = ao()) {
  const y = s[f];
  return y ? y.stage === 3 ? g ? s : {
    ...s,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: dl(o, ji[0]),
      lastReviewed: o
    }
  } : g && o < y.dueDate ? s : g ? y.stage === 0 ? {
    ...s,
    [f]: {
      slug: f,
      stage: 1,
      dueDate: dl(o, ji[1]),
      lastReviewed: o
    }
  } : y.stage === 1 ? {
    ...s,
    [f]: {
      slug: f,
      stage: 2,
      dueDate: dl(o, ji[2]),
      lastReviewed: o
    }
  } : {
    ...s,
    [f]: {
      slug: f,
      stage: 3,
      dueDate: o,
      lastReviewed: o
    }
  } : {
    ...s,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: dl(o, ji[0]),
      lastReviewed: o
    }
  } : g ? {
    ...s,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: dl(o, ji[0]),
      lastReviewed: o
    }
  } : s;
}
function Py(s = ao()) {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: s,
      lastReviewed: dl(s, -3)
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: dl(s, 2),
      lastReviewed: dl(s, -5)
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: dl(s, 12),
      lastReviewed: dl(s, -18)
    }
  };
}
const Ni = (s) => s && s[0].toUpperCase() + s.slice(1).toLowerCase();
function ep(s) {
  try {
    const f = localStorage.getItem(s);
    return new Set(f ? JSON.parse(f) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function Zh(s) {
  try {
    localStorage.setItem("codekar:last-problem", s);
  } catch {
  }
}
function tp() {
  try {
    return localStorage.getItem("codekar:last-problem");
  } catch {
    return null;
  }
}
function lp({
  rows: s,
  guest: f,
  ready: g,
  user: o = ""
}) {
  const [y, M] = D.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [w, Y] = D.useState(""), [R, Z] = D.useState("Number"), [A, j] = D.useState(
    () => ep("codekar:bookmarks")
  ), [O, U] = D.useState(null), [G, J] = D.useState({}), ne = (h) => {
    j((B) => {
      const F = new Set(B);
      F.has(h) ? F.delete(h) : F.add(h);
      try {
        localStorage.setItem("codekar:bookmarks", JSON.stringify([...F]));
      } catch {
      }
      return F;
    });
  }, p = (h, B = !1) => {
    Zh(h);
    try {
      B ? sessionStorage.setItem("codekar:review-slug", h) : sessionStorage.removeItem("codekar:review-slug");
    } catch {
    }
    location.hash = "problem/" + h;
  }, le = ao(), ee = D.useMemo(
    () => f ? Py(le) : pv("account:" + o),
    [f, o, le]
  ), I = Object.values(ee).filter((h) => h.stage < 3 && h.dueDate <= le).map((h) => ({
    ...h,
    title: s.find((B) => B.slug === h.slug)?.title || h.slug
  })), me = Object.values(ee).filter((h) => h.stage < 3 && h.dueDate > le).sort((h, B) => h.dueDate.localeCompare(B.dueDate)).slice(0, 4).map((h) => ({
    ...h,
    title: s.find((B) => B.slug === h.slug)?.title || h.slug
  })), ye = Object.values(ee).filter(
    (h) => h.stage === 3
  ).length, k = D.useMemo(() => [...new Set(s.map((h) => h.topic))], [s]), Q = D.useMemo(
    () => [...new Set(s.map((h) => h.status))],
    [s]
  ), ce = ["EASY", "MEDIUM", "HARD"], X = s.map((h, B) => ({ ...h, n: B + 1 })).filter((h) => w === "start" && !Vh.has(h.slug) ? !1 : h.title.toLowerCase().includes(y.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (B) => !y[B] || h[B] === y[B]
  ));
  R === "Title" && X.sort((h, B) => h.title.localeCompare(B.title)), R === "Difficulty" && X.sort(
    (h, B) => ce.indexOf(h.difficulty) - ce.indexOf(B.difficulty)
  ), R === "Bookmarked" && X.sort(
    (h, B) => Number(A.has(B.slug)) - Number(A.has(h.slug))
  );
  const q = (h) => h.filter((B) => B.status === "Solved").length, V = s.filter((h) => Vh.has(h.slug)), Se = s.length ? Math.floor(Date.now() / 864e5) % s.length : 0, W = s[Se], se = tp(), _ = s.find((h) => h.slug === se) || s[0], L = Object.entries(y).filter(([, h]) => !!h);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: f ? "Guest mode · Sample progress (not graded)" : g ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "quick-card revision-card", children: [
          /* @__PURE__ */ u.jsxs("small", { children: [
            f ? "Revision queue · Sample" : "Revision queue",
            ye > 0 ? ` · ${ye} mastered` : ""
          ] }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            "Due today (",
            I.length,
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "revision-links", children: [
            I.length > 0 ? I.slice(0, 2).map((h) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: "revision-btn",
                onClick: () => p(h.slug, !0),
                children: [
                  "Review ",
                  h.title,
                  " →"
                ]
              },
              h.slug
            )) : /* @__PURE__ */ u.jsx("span", { className: "quick-muted", children: "Nothing due today" }),
            me.length > 0 && /* @__PURE__ */ u.jsxs("span", { className: "quick-muted", children: [
              "Next:",
              " ",
              me.slice(0, 2).map((h) => `${h.title} (${h.dueDate.slice(5)})`).join(", ")
            ] })
          ] })
        ] }),
        W && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => p(W.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: W.title }),
              /* @__PURE__ */ u.jsx("span", { className: W.difficulty, children: Ni(W.difficulty) })
            ]
          }
        ),
        _ && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => p(_.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Continue where you left off" }),
              /* @__PURE__ */ u.jsx("strong", { children: _.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: "Resume →" })
            ]
          }
        ),
        s.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => p(s[Math.floor(Math.random() * s.length)].slug),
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
              className: w === "start" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": w === "start",
              onClick: () => Y(w === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    V.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    q(V),
                    "/",
                    V.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, V.length),
                    value: q(V)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: w === "all" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": w === "all",
              onClick: () => Y(w === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    s.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    q(s),
                    "/",
                    s.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, s.length),
                    value: q(s)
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
              className: y.topic === "" ? "topic-btn active" : "topic-btn",
              onClick: () => M({ ...y, topic: "" }),
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "All topics" }),
                /* @__PURE__ */ u.jsx("small", { children: s.length })
              ]
            }
          ) }),
          k.map((h) => {
            const B = s.filter((F) => F.topic === h).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: y.topic === h ? "topic-btn active" : "topic-btn",
                onClick: () => M({ ...y, topic: y.topic === h ? "" : h }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: h }),
                  /* @__PURE__ */ u.jsx("small", { children: B })
                ]
              }
            ) }, h);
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
              value: y.query,
              onChange: (h) => M({ ...y, query: h.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: y.topic,
              onChange: (h) => M({ ...y, topic: h.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                k.map((h) => /* @__PURE__ */ u.jsx("option", { value: h, children: h }, h))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: y.difficulty,
              onChange: (h) => M({ ...y, difficulty: h.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                ce.map((h) => /* @__PURE__ */ u.jsx("option", { value: h, children: Ni(h) }, h))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !g,
              value: y.status,
              onChange: (h) => M({ ...y, status: h.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                Q.map((h) => /* @__PURE__ */ u.jsx("option", { value: h, children: h }, h))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: R,
              onChange: (h) => Z(h.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((h) => /* @__PURE__ */ u.jsx("option", { children: h }, h))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            X.length,
            " of ",
            s.length,
            " problems"
          ] }),
          w && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => Y(""),
              children: [
                w === "start" ? "Start here (10)" : "Interview basics (25)",
                " ",
                "×"
              ]
            }
          ),
          L.map(([h, B]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => M({ ...y, [h]: "" }),
              children: [
                h === "difficulty" ? Ni(B) : B,
                " ×"
              ]
            },
            h
          )),
          (L.length > 0 || w) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                M({ query: "", topic: "", difficulty: "", status: "" }), Y("");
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
          /* @__PURE__ */ u.jsx("tbody", { children: X.map((h) => {
            const B = O === h.slug, F = $y[h.slug], de = G[h.slug] ?? 0, re = A.has(h.slug);
            return /* @__PURE__ */ u.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: B ? "practice-row selected" : "practice-row",
                  onClick: () => p(h.slug),
                  children: [
                    /* @__PURE__ */ u.jsx(
                      "td",
                      {
                        className: "col-status",
                        "aria-label": h.status,
                        title: h.status,
                        children: /* @__PURE__ */ u.jsx(
                          "span",
                          {
                            className: h.status === "Solved" ? "status-dot solved" : h.status === "Attempted" ? "status-dot tried" : "status-dot",
                            children: h.status === "Solved" ? "✓" : h.status === "Attempted" ? "◐" : "○"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ u.jsx("td", { className: "col-title", children: /* @__PURE__ */ u.jsxs("div", { className: "row-title-cell", children: [
                      /* @__PURE__ */ u.jsxs("span", { className: "row-num", children: [
                        h.n,
                        "."
                      ] }),
                      /* @__PURE__ */ u.jsx(
                        "a",
                        {
                          href: "#problem/" + h.slug,
                          onClick: (fe) => {
                            fe.stopPropagation(), Zh(h.slug);
                          },
                          children: h.title
                        }
                      ),
                      F && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": B,
                          onClick: (fe) => {
                            fe.stopPropagation(), U(B ? null : h.slug);
                          },
                          children: B ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: h.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: h.difficulty, children: Ni(h.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: re ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": re ? `Remove bookmark for ${h.title}` : `Bookmark ${h.title}`,
                        "aria-pressed": re,
                        onClick: (fe) => {
                          fe.stopPropagation(), ne(h.slug);
                        },
                        children: re ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              B && F && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => J((fe) => ({
                        ...fe,
                        [h.slug]: Math.max(1, de)
                      })),
                      children: de >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => J((fe) => ({
                        ...fe,
                        [h.slug]: Math.max(2, de)
                      })),
                      children: de >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => J((fe) => ({
                        ...fe,
                        [h.slug]: 3
                      })),
                      children: de >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                de >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  F.hint1
                ] }),
                de >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  F.hint2
                ] }),
                de >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Approach:" }),
                  " ",
                  F.approach,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "complexity-pill", children: [
                    "Time ",
                    F.time,
                    " · Space ",
                    F.space
                  ] })
                ] })
              ] }) }) })
            ] }, h.slug);
          }) })
        ] }) }),
        !X.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: s.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: f ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            q(s),
            " / ",
            s.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          ce.map((h) => {
            const B = s.filter((de) => de.difficulty === h), F = q(B);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: h, children: Ni(h) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, B.length), value: F }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                F,
                "/",
                B.length
              ] })
            ] }, h);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          k.map((h) => {
            const B = s.filter((de) => de.topic === h), F = q(B);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: h }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, B.length), value: F }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                F,
                "/",
                B.length
              ] })
            ] }, h);
          })
        ] })
      ] })
    ] })
  ] });
}
const ap = (s, f, g) => "codekar:draft:" + JSON.stringify([s, f, g]), nc = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, ic = /* @__PURE__ */ new Map();
function Kh(s, f) {
  if (ic.has(s)) return ic.get(s);
  try {
    return localStorage.getItem(s) ?? f;
  } catch {
    return f;
  }
}
function np(s, f) {
  ic.set(s, f);
  try {
    return localStorage.setItem(s, f), ic.delete(s), !0;
  } catch {
    return !1;
  }
}
function bv({ api: s, slug: f }) {
  const [g, o] = D.useState(""), [y, M] = D.useState(""), [w, Y] = D.useState(""), [R, Z] = D.useState(), [A, j] = D.useState(), [O, U] = D.useState(""), [G, J] = D.useState(0);
  if (D.useEffect(() => {
    let p = !0;
    async function le() {
      const ee = (await s.history()).slice().sort((me, ye) => ye.id - me.id), I = [];
      for (let me = 0; me < ee.length; me += 4) {
        if (!p) return;
        const ye = await Promise.all(
          ee.slice(me, me + 4).map(async (k) => k.problemSlug && k.code !== void 0 ? k : { ...k, ...await s.submission(k.id) })
        );
        I.push(...ye.filter((k) => !f || k.problemSlug === f)), p && I.length && j([...I]);
      }
      p && j(I);
    }
    return le().catch((ee) => {
      p && U(ee.message);
    }), () => {
      p = !1;
    };
  }, [s, f, G]), O)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      O,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            U(""), J(G + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!A) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const ne = A.filter(
    (p) => (!g || p.language === g) && (!y || p.verdict === y) && p.problemSlug?.replaceAll("-", " ").toLowerCase().includes(w.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !f && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: w,
          onChange: (p) => Y(p.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: g,
          onChange: (p) => o(p.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(A.map((p) => p.language))].map((p) => /* @__PURE__ */ u.jsx("option", { value: p, children: nc[p]?.[0] || p }, p))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: y,
          onChange: (p) => M(p.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(A.map((p) => p.verdict))].map((p) => /* @__PURE__ */ u.jsx("option", { children: p }, p))
          ]
        }
      )
    ] }),
    ne.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: ne.map((p) => /* @__PURE__ */ u.jsxs(D.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": p.id === R,
              onClick: () => Z(R === p.id ? void 0 : p.id),
              children: [
                "#",
                p.id,
                " ",
                p.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: nc[p.language]?.[0] || p.language }),
          /* @__PURE__ */ u.jsx("td", { children: p.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: p.createdAt ? new Date(p.createdAt).toLocaleString() : "—" })
        ] }),
        p.id === R && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + p.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: p.code })
        ] }) })
      ] }, p.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      A.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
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
}, ip = {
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
}, up = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Jh(s, f) {
  const { args: g } = zl[s];
  if (f === "JS") return "function solve(" + g + `) {
    
}`;
  if (f === "PYTHON") return "def solve(" + g + `):
    pass`;
  const [o, ...y] = ip[s], M = f === "JAVA", w = f === "C", Y = up[f], R = g.split(", ").map((Z, A) => {
    const j = y[A];
    return w && j === "array" ? "int *" + Z + ", int length" : (Y[j] || j) + " " + Z;
  }).join(", ");
  return (M ? "public static " : "") + (Y[o] || o) + " solve(" + R + `) {
    
}`;
}
let kh;
function cp() {
  return kh ??= new Promise((s, f) => {
    const g = document.createElement("link");
    g.rel = "stylesheet", g.href = "assets/monaco.css", g.onload = () => s(), g.onerror = () => {
      kh = void 0, g.remove(), f(Error("Styles unavailable"));
    }, document.head.append(g);
  });
}
function sp(s) {
  const f = Math.floor(s / 60), g = s % 60;
  return String(f).padStart(2, "0") + ":" + String(g).padStart(2, "0");
}
function rp({
  item: s,
  catalog: f = [],
  user: g,
  guest: o,
  api: y,
  children: M,
  submit: w
}) {
  const { slug: Y } = s, [R, Z] = D.useState(!1), [A, j] = D.useState(() => {
    try {
      return sessionStorage.getItem("codekar:review-slug") === Y;
    } catch {
      return !1;
    }
  }), [O, U] = D.useState(
    "code"
  ), [G, J] = D.useState(44), [ne, p] = D.useState(62), [le, ee] = D.useState(!1), [I, me] = D.useState("JS"), [ye, k] = D.useState(
    "cases"
  ), [Q, ce] = D.useState(0), [X, q] = D.useState(null), [V, Se] = D.useState(""), [W, se] = D.useState(!1), [_, L] = D.useState(0), [h, B] = D.useState(null), F = D.useRef(null), de = D.useRef(0), re = ap(o ? "guest" : "account:" + g, Y, I), fe = () => Object.hasOwn(zl, Y) ? Jh(Y, I) : "", [m, H] = D.useState(
    () => A ? fe() : Kh(re, fe())
  ), [ue, $] = D.useState(
    o ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), Ne = D.useRef(m), Ae = D.useRef(null);
  D.useEffect(() => {
    const te = Object.hasOwn(zl, Y) ? Jh(Y, I) : "", pe = A ? te : Kh(re, te);
    Ne.current = pe, H(pe), Ae.current?.(pe);
  }, [re, Y, I, A]), D.useEffect(() => {
    F.current?.focus({ preventScroll: !0 });
    let te = Date.now();
    const pe = () => {
      te = Date.now();
    }, Re = ["keydown", "pointerdown", "wheel", "input"];
    Re.forEach((nt) => document.addEventListener(nt, pe));
    const Jt = setInterval(() => {
      !document.hidden && Date.now() - te < 6e4 && (de.current++, L((nt) => nt + 1));
    }, 1e3);
    return () => {
      clearInterval(Jt), Re.forEach((nt) => document.removeEventListener(nt, pe));
    };
  }, []), D.useEffect(() => {
    if (!le) return;
    const te = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    te.forEach((Re) => Re.inert = !0);
    const pe = (Re) => {
      Re.key === "Escape" && !Re.defaultPrevented && ee(!1);
    };
    return document.addEventListener("keydown", pe), () => {
      document.removeEventListener("keydown", pe), te.forEach((Re) => Re.inert = !1);
    };
  }, [le]);
  const ze = (te) => J(Math.max(26, Math.min(62, Math.round(te)))), ie = (te) => p(Math.max(32, Math.min(78, Math.round(te)))), he = zl[Y], ht = he?.example || "", [wl, Tt] = ht.includes(" → ") ? ht.split(" → ") : [ht, ""], dt = f.findIndex((te) => te.slug === Y), Ze = dt > 0 ? f[dt - 1] : null, De = dt >= 0 && dt < f.length - 1 ? f[dt + 1] : null;
  function Bt(te) {
    if (Ne.current = te, H(te), A) {
      $("Review mode · Old draft kept safely.");
      return;
    }
    $(
      np(re, te) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function sa() {
    if (!m.trim() || m.length > 5e4)
      return k("results"), U("result"), $("Enter 1–50,000 characters.");
    const te = ye === "custom" && V.trim() ? V.trim() : wl;
    if (ye === "custom" && V.trim())
      try {
        JSON.parse(V);
      } catch {
        return k("results"), U("result"), $("Custom input must be valid JSON.");
      }
    if (k("results"), U("result"), o) {
      B({
        status: "preview",
        input: te || "—",
        output: "Preview: code isn't graded here",
        expected: Tt || "—"
      }), $("Preview: code isn't graded here.");
      return;
    }
    se(!0), $("Running…");
    const pe = performance.now();
    try {
      const Re = await w(m, I, de.current), Jt = Math.max(1, Math.round(performance.now() - pe));
      de.current = 0;
      const nt = Re.toUpperCase().includes("ACCEPTED"), Dl = Re.match(/(\d+)\s*\/\s*(\d+)/);
      B({
        status: nt ? "pass" : "fail",
        input: te || "—",
        output: Re,
        expected: Tt || "All tests pass",
        runtimeMs: Jt,
        passedCount: Dl ? Number(Dl[1]) : void 0,
        totalCount: Dl ? Number(Dl[2]) : void 0
      }), $(Re);
    } catch (Re) {
      B({
        status: "fail",
        input: te || "—",
        output: String(Re),
        expected: Tt || "—"
      }), $(String(Re));
    } finally {
      se(!1);
    }
  }
  async function el() {
    if (!m.trim() || m.length > 5e4)
      return k("results"), U("result"), $("Enter 1–50,000 characters.");
    se(!0), k("results"), U("result"), $("Submitting…");
    const te = performance.now();
    try {
      const pe = await w(m, I, de.current), Re = Math.max(1, Math.round(performance.now() - te));
      if (de.current = 0, A) {
        j(!1);
        try {
          sessionStorage.removeItem("codekar:review-slug");
        } catch {
        }
      }
      if (Z(!1), o)
        B({
          status: "preview",
          input: wl || "—",
          output: "Preview: code isn't graded here",
          expected: Tt || "—"
        });
      else {
        const Jt = pe.toUpperCase().includes("ACCEPTED"), nt = pe.match(/(\d+)\s*\/\s*(\d+)/);
        B({
          status: Jt ? "pass" : "fail",
          input: wl || "—",
          output: pe,
          expected: Tt || "All tests pass",
          runtimeMs: Re,
          passedCount: nt ? Number(nt[1]) : void 0,
          totalCount: nt ? Number(nt[2]) : void 0
        });
      }
      $(
        pe + (Ne.current !== m ? " Submitted the previous draft." : "")
      );
    } catch (pe) {
      $(String(pe));
    } finally {
      se(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ u.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          Ze ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Ze.slug,
              "aria-label": "Previous problem: " + Ze.title,
              title: "Prev: " + Ze.title,
              children: "←"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          De ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + De.slug,
              "aria-label": "Next problem: " + De.title,
              title: "Next: " + De.title,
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
            disabled: W,
            onClick: sa,
            children: "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: W,
            onClick: el,
            children: o ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: sp(_) }) })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([te, pe]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": O === te,
        onClick: () => U(te),
        children: pe
      },
      te
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": O,
        style: {
          "--left": G + "%",
          "--editor-h": ne + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
              ["Description", ...A ? [] : ["Submissions"]].map(
                (te, pe) => /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": R === !!pe,
                    onClick: () => Z(!!pe),
                    children: te
                  },
                  te
                )
              ),
              A && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Review mode · Submissions & hints hidden until submit" })
            ] }),
            /* @__PURE__ */ u.jsx("h1", { ref: F, tabIndex: -1, id: "title", children: s.title }),
            R ? /* @__PURE__ */ u.jsx(bv, { api: y, slug: Y }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: s.difficulty, children: s.difficulty }),
                he?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: he.topic }),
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
              ht && !s.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                ht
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
              "aria-valuenow": G,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (te) => te.currentTarget.setPointerCapture(te.pointerId),
              onPointerMove: (te) => {
                if (!te.currentTarget.hasPointerCapture(te.pointerId)) return;
                const pe = te.currentTarget.parentElement.getBoundingClientRect();
                ze(100 * (te.clientX - pe.left) / pe.width);
              },
              onKeyDown: (te) => {
                ["ArrowLeft", "ArrowRight"].includes(te.key) && (te.preventDefault(), ze(G + (te.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsx("section", { id: "editor", className: "panel" + (le ? " full" : ""), children: /* @__PURE__ */ u.jsx(
              op,
              {
                lang: I,
                language: me,
                slug: Y,
                full: le,
                expand: ee,
                busy: W,
                code: m,
                edit: Bt,
                initial: fe,
                current: Ne,
                sync: Ae,
                notify: $
              },
              I
            ) }),
            /* @__PURE__ */ u.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": ne,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (te) => te.currentTarget.setPointerCapture(te.pointerId),
                onPointerMove: (te) => {
                  if (!te.currentTarget.hasPointerCapture(te.pointerId)) return;
                  const pe = te.currentTarget.parentElement.getBoundingClientRect();
                  ie(100 * (te.clientY - pe.top) / pe.height);
                },
                onKeyDown: (te) => {
                  ["ArrowUp", "ArrowDown"].includes(te.key) && (te.preventDefault(), ie(ne + (te.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": ye === "cases",
                    onClick: () => k("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": ye === "custom",
                    onClick: () => k("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": ye === "results",
                    onClick: () => k("results"),
                    children: "Results"
                  }
                ),
                o && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              ye === "cases" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Q === 0,
                    onClick: () => ce(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: wl || "—" })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: Tt || "—" })
                  ] })
                ] })
              ] }) : ye === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  he?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: V,
                    onChange: (te) => Se(te.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                h && /* @__PURE__ */ u.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ u.jsx("span", { className: "verdict-pill " + h.status, children: h.status === "pass" ? "Passed" : h.status === "fail" ? "Needs fix" : "Preview" }),
                  h.runtimeMs !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    h.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx("p", { id: "result", role: "status", children: ue }),
                o && /* @__PURE__ */ u.jsxs(
                  "div",
                  {
                    className: "signal-track guest",
                    "aria-label": "Preview signals: code is not graded in Guest Mode",
                    children: [
                      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((te) => /* @__PURE__ */ u.jsx(
                        "span",
                        {
                          className: "signal-lamp grey",
                          title: `Case ${te + 1}: ungraded preview`
                        },
                        te
                      )) }),
                      /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" })
                    ]
                  }
                ),
                !o && h?.totalCount !== void 0 && h.totalCount > 0 && /* @__PURE__ */ u.jsxs(
                  "div",
                  {
                    className: "signal-track",
                    "aria-label": `Test signals: ${h.passedCount ?? 0} of ${h.totalCount} passed`,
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
                        { length: h.totalCount },
                        (te, pe) => {
                          const Re = pe < (h.passedCount ?? 0);
                          return /* @__PURE__ */ u.jsx(
                            "button",
                            {
                              type: "button",
                              className: Re ? "signal-lamp pass" : "signal-lamp fail",
                              "aria-pressed": X === pe,
                              "aria-label": Re ? `Test ${pe + 1}: passed` : `Test ${pe + 1}: failed. Click for details`,
                              title: Re ? `Test ${pe + 1}: passed` : `Test ${pe + 1}: failed`,
                              onClick: () => q(
                                (Jt) => Jt === pe ? null : pe
                              )
                            },
                            pe
                          );
                        }
                      ) })
                    ]
                  }
                ),
                !o && X !== null && h && /* @__PURE__ */ u.jsxs("div", { className: "case-grid signal-detail", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsxs("span", { className: "kicker", children: [
                      "Test ",
                      X + 1,
                      " · Input"
                    ] }),
                    /* @__PURE__ */ u.jsx("pre", { children: h.input })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ u.jsx("pre", { children: h.output })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: h.expected })
                  ] })
                ] }),
                h && /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: h.input })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ u.jsx("pre", { children: h.output })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: h.expected })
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
function op({
  lang: s,
  language: f,
  slug: g,
  full: o,
  expand: y,
  busy: M,
  code: w,
  edit: Y,
  initial: R,
  current: Z,
  sync: A,
  notify: j
}) {
  const [O, U] = D.useState(!1), G = D.useRef(null), J = D.useRef(null);
  D.useEffect(() => {
    let p = !0, le;
    const ee = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        ee
      ),
      cp(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([I]) => {
      if (!p) return;
      const me = I.mount(
        G.current,
        Z.current,
        s,
        Y,
        () => J.current?.click()
      );
      A.current = me.set, le = me.dispose, U(!0);
    }).catch(() => {
      p && j("Basic editor active. Download and submit still work.");
    }), () => {
      p = !1, le?.();
    };
  }, []);
  const ne = nc[s][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: M,
          "aria-label": "Programming language",
          value: s,
          onChange: (p) => f(p.target.value),
          children: Object.entries(nc).map(([p, le]) => /* @__PURE__ */ u.jsx("option", { value: p, children: le[0] }, p))
        }
      ),
      /* @__PURE__ */ u.jsxs("span", { id: "filename", children: [
        "solution.",
        ne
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
                await navigator.clipboard.writeText(w), j("Code copied.");
              } catch {
                j("Clipboard unavailable. Copy manually.");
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
              confirm("Replace this draft with starter code?") && (Y(R()), A.current?.(R()));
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
              const p = document.createElement("a");
              p.download = g + "." + ne, p.href = URL.createObjectURL(
                new Blob([w], { type: "text/plain" })
              ), p.click(), setTimeout(() => URL.revokeObjectURL(p.href), 1e4);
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
            onClick: () => y(!o),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: o ? /* @__PURE__ */ u.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ u.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { ref: G, id: "monaco", hidden: !O }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: O,
        "aria-label": "Solution",
        spellCheck: !1,
        value: w,
        maxLength: 5e4,
        onChange: (p) => Y(p.target.value)
      }
    )
  ] });
}
function Fh({
  name: s,
  self: f,
  winner: g,
  sample: o
}) {
  return /* @__PURE__ */ u.jsxs("details", { children: [
    /* @__PURE__ */ u.jsxs("summary", { children: [
      s,
      f ? " (you)" : ""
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
function $h({ count: s }) {
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${s} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((f) => /* @__PURE__ */ u.jsx(
          "span",
          {
            className: f < s ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: f < s ? "●" : "×"
          },
          f
        )),
        /* @__PURE__ */ u.jsxs("small", { children: [
          s,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function Wh({
  seconds: s,
  overtime: f
}) {
  const g = String(Math.floor(s / 60)).padStart(2, "0"), o = String(s % 60).padStart(2, "0");
  return /* @__PURE__ */ u.jsxs("div", { className: "flip-board", "aria-label": `Time left ${g}:${o}`, children: [
    f && /* @__PURE__ */ u.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ u.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: g[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: g[1] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[1] })
    ] })
  ] });
}
function Ih({ accent: s }) {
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
function Ph({
  room: s,
  request: f,
  update: g,
  compact: o
}) {
  const [y, M] = D.useState(""), [w, Y] = D.useState(""), [R, Z] = D.useState(!1), [A, j] = D.useState(!1), O = s.rounds.length - 1, U = s.rounds.findLastIndex(
    (q) => q.some((V) => V.seat >= 0)
  ), [G, J] = D.useState(null);
  D.useEffect(() => J(null), [O, s.code]);
  const ne = G ?? U, p = s.rounds[ne]?.find((q) => q.seat >= 0), le = Math.max(0, Math.ceil(((p?.end || 0) - s.now) / 1e3)), ee = p && !p.finished && O === ne, I = p?.tickets ?? [3, 3], me = p && p.seat >= 0 ? p.seat : 0, ye = I[me] ?? 3;
  async function k(q) {
    if (!R) {
      Z(!0);
      try {
        g(
          await f({
            action: "chat",
            room: s.code,
            round: ne,
            help: q,
            text: q ? "Could I get a hint?" : y
          })
        ), q || M((V) => V === y ? "" : V), Y("");
      } catch (V) {
        Y(String(V));
      } finally {
        Z(!1);
      }
    }
  }
  const Q = p ? Math.max(4, ...p.scores) : 4, ce = (q) => p ? p.winner === p.players[q] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(p.scores[q] / Q * 84) + 8)
  ) : 8, X = p && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: ee ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => j(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ u.jsxs("p", { className: "chat-subtitle", children: [
      s.sample ? "Simulated chat · " : "",
      ee ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      p.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      p.messages.map((q, V) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: q.from }),
        " ",
        q.help ? " · Hint request · " : " · ",
        q.text
      ] }, V))
    ] }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (q) => {
          q.preventDefault(), y.trim() && k(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: ee ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: y,
              onChange: (q) => M(q.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ u.jsx("button", { className: "action", disabled: R || !y.trim(), children: "Send" }),
            ee && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: R || ye <= 0,
                onClick: (q) => {
                  q.detail < 2 && k(!0);
                },
                children: ye <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    w && /* @__PURE__ */ u.jsx("p", { role: "alert", children: w })
  ] });
  return o && p ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: p.players.map((q, V) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        q,
        p.seat === V ? " (you)" : "",
        " · ",
        p.scores[V],
        " ·",
        " ",
        I[V] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ce(V) + "%" },
          children: /* @__PURE__ */ u.jsx(Ih, { accent: p.seat === V })
        }
      ) })
    ] }, q)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      ee && /* @__PURE__ */ u.jsx(Wh, { seconds: le, overtime: p.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": A,
          onClick: () => j((q) => !q),
          children: [
            "Hint chat (",
            p.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: s.size > 2 ? "#tournaments" : "#battles", children: s.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    A && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "match", children: [
    !o && /* @__PURE__ */ u.jsx(
      Ti,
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
        p && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": A,
            onClick: () => j((q) => !q),
            children: [
              ee ? "Hint chat" : "Discussion",
              " (",
              p.messages.length,
              ")"
            ]
          }
        ),
        !o && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => g(null), children: "Leave view" })
      ] })
    ] }),
    p ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      s.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: s.champion ? s.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            Fh,
            {
              name: p.players[0],
              sample: !!s.sample,
              self: p.seat === 0,
              winner: p.winner === p.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx($h, { count: I[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            p.scores[0],
            " ",
            s.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            p.tries[0],
            " ",
            p.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            Wh,
            {
              seconds: ee ? le : 0,
              overtime: p.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: ee ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            Fh,
            {
              name: p.players[1],
              sample: !!s.sample,
              self: p.seat === 1,
              winner: p.winner === p.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx($h, { count: I[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            p.scores[1],
            " ",
            s.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            p.tries[1],
            " ",
            p.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: p.players.map((q, V) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          q,
          p.seat === V ? " (you)" : "",
          " · ",
          p.scores[V],
          " ",
          s.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ce(V) + "%" },
            children: /* @__PURE__ */ u.jsx(Ih, { accent: p.seat === V })
          }
        ) })
      ] }, q)) }),
      s.size > 2 && !o && s.rounds.map((q, V) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          V + 1,
          " / ",
          Math.log2(s.size),
          " ·",
          " ",
          q.length === 1 ? "Final" : q.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        q.map((Se, W) => /* @__PURE__ */ u.jsxs("p", { children: [
          Se.players.join(" vs "),
          " ·",
          " ",
          Se.winner ? Se.winner + (q.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          Se.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => J(V),
              "aria-pressed": ne === V,
              children: "View round"
            }
          )
        ] }, W))
      ] }, V)),
      ee && !o && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + p.slug, children: "Solve problem →" }),
      A ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: X })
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
function fp({
  tournament: s,
  request: f,
  catalog: g,
  stats: o,
  join: y,
  recent: M
}) {
  const [w, Y] = D.useState(""), [R, Z] = D.useState(!1);
  async function A(O) {
    Z(!0), Y("");
    try {
      y(await f({ action: "event", series: O }));
    } catch (U) {
      Y(String(U));
    } finally {
      Z(!1);
    }
  }
  async function j(O) {
    O.preventDefault();
    const U = Object.fromEntries(new FormData(O.currentTarget));
    Z(!0), Y("");
    try {
      y(
        await f(
          U.room ? { action: "join", room: String(U.room).trim().toUpperCase() } : {
            ...U,
            action: "create",
            size: Number(U.size),
            minutes: Number(U.minutes)
          }
        )
      );
    } catch (G) {
      Y(String(G));
    } finally {
      Z(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      Ti,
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
        disabled: R,
        onClick: () => A("quick"),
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
            disabled: R,
            onClick: () => A("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: R,
            onClick: () => A("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: j, children: [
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
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: g.filter((O) => Object.hasOwn(zl, O.slug)).map((O) => /* @__PURE__ */ u.jsxs("option", { value: O.slug, children: [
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
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: R, children: "Create room →" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: j, children: [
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: R, children: "Join room →" }),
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
    w && /* @__PURE__ */ u.jsx("p", { role: "alert", children: w }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    M.some((O) => O.size > 2 === s) ? M.filter((O) => O.size > 2 === s).map((O) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: R,
        onClick: async () => {
          Z(!0);
          try {
            y(await f({ action: "state", room: O.code }));
          } catch (U) {
            Y(String(U));
          } finally {
            Z(!1);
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
    o.ranking.length ? o.ranking.map((O, U) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      U + 1,
      " ",
      O.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        O.wins,
        " wins"
      ] }),
      U === 0 ? "Champion" : ""
    ] }, U)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Fr = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s", En = (s) => new Date(s).toLocaleDateString("sv-SE"), dp = (s, f) => f ? Math.round(100 * s / f) + "%" : "—", $r = (s) => s.verdict === "ACCEPTED";
function mp({ stats: s, catalog: f }) {
  const g = s.attempts.filter((p) => p.verdict !== "SAVED"), o = new Set(g.filter($r).map((p) => p.slug)), y = new Set(g.map((p) => p.slug)), M = (p) => p.reduce((le, ee) => le + ee.seconds, 0), w = /* @__PURE__ */ new Date(), Y = /* @__PURE__ */ new Map();
  for (const p of g) Y.set(En(p.at), (Y.get(En(p.at)) || 0) + 1);
  let R = 0;
  for (Y.has(En(w)) || w.setDate(w.getDate() - 1); Y.has(En(w)); )
    R++, w.setDate(w.getDate() - 1);
  const Z = f.reduce((p, le) => {
    const ee = zl[le.slug]?.topic || "Other";
    return (p[ee] ??= []).push(le), p;
  }, {}), A = Object.entries(Z).map(([p, le]) => {
    const ee = g.filter((I) => le.some((me) => me.slug === I.slug));
    return {
      name: p,
      items: le,
      attempts: ee,
      rate: ee.filter($r).length / (ee.length || 1)
    };
  }), j = A.filter((p) => p.attempts.length && p.rate < 1).sort((p, le) => p.rate - le.rate)[0], O = /* @__PURE__ */ new Date(), U = Array.from(
    { length: 14 },
    (p, le) => En(
      new Date(O.getFullYear(), O.getMonth(), O.getDate() - 13 + le)
    )
  ), G = (p) => dp(p.filter($r).length, p.length), J = (p) => G(
    g.filter((le) => U.slice(p, p + 7).includes(En(le.at)))
  ), ne = [
    ["Solved", o.size + " / " + f.length],
    ["Success rate", G(g)],
    [
      "Avg. per problem",
      y.size ? Fr(M(g) / y.size) : "—"
    ],
    ["Active streak", R + (R === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(Ti, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      g.length ? g.length + (g.length === 1 ? " graded submission · " : " graded submissions · ") + Fr(M(g)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      s.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ne.map(([p, le]) => /* @__PURE__ */ u.jsxs("div", { children: [
      p,
      /* @__PURE__ */ u.jsx("strong", { children: le })
    ] }, p)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: U.map((p) => /* @__PURE__ */ u.jsxs("div", { title: p + " · " + (Y.get(p) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: Y.get(p) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (Y.get(p) || 0) / Math.max(1, ...Y.values())
                )
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: p.slice(-2) })
        ] }, p)) }),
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
        A.map((p) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: p.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: p.rate }),
          G(p.attempts)
        ] }, p.name)),
        j && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (j.items.find((p) => !o.has(p.slug)) || j.items[0]).slug,
            children: [
              "Review ",
              j.name,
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
      R >= 3 && "Three-day streak",
      s.wins && "Match winner",
      s.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    f.map((p) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + p.slug, children: [
      p.title,
      /* @__PURE__ */ u.jsx("span", { children: o.has(p.slug) ? "Solved" : y.has(p.slug) ? "Attempted" : "Unsolved" }),
      Fr(M(g.filter((le) => le.slug === p.slug)))
    ] }, p.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const hp = (s) => s.verdict === "ACCEPTED";
function vp(s, f, g = zl) {
  const o = /* @__PURE__ */ new Map();
  for (const y of s) {
    const M = g[y.slug]?.topic || "Other", w = o.get(M) ?? [];
    w.push(y.slug), o.set(M, w);
  }
  return Array.from(o.entries()).map(([y, M]) => ({
    topic: y,
    total: M.length,
    done: M.filter((w) => f.has(w)).length,
    earned: M.length > 0 && M.every((w) => f.has(w))
  }));
}
function gp(s, f, g) {
  const o = document.createElement("canvas");
  o.width = 640, o.height = 360;
  const y = o.getContext("2d");
  if (!y) return;
  y.fillStyle = "#090f18", y.fillRect(0, 0, 640, 360), y.strokeStyle = "#ff452d", y.lineWidth = 4, y.strokeRect(14, 14, 612, 332), y.fillStyle = "#ff715c", y.font = "bold 16px monospace", y.fillText("CODEKAR · TRAIN PASS", 38, 56), y.fillStyle = "#fff5e5", y.font = "bold 36px sans-serif", y.fillText(s, 38, 112), y.fillStyle = "#ffae77", y.font = "18px monospace", y.fillText(f, 38, 148), y.fillStyle = "#b3becc", y.font = "14px monospace", y.fillText("TOPIC STAMPS", 38, 198), g.forEach((w, Y) => {
    const R = Y % 4, Z = Math.floor(Y / 4), A = 38 + R * 144, j = 216 + Z * 56;
    y.strokeStyle = w.earned ? "#ff452d" : "#304054", y.lineWidth = 2, y.strokeRect(A, j, 134, 42), y.fillStyle = w.earned ? "#ffae77" : "#6c7a8d", y.font = "bold 12px monospace", y.fillText(w.topic.slice(0, 14), A + 10, j + 25);
  });
  const M = document.createElement("a");
  M.download = "codekar-train-pass.png", M.href = o.toDataURL("image/png"), M.click();
}
function yp({ stats: s, catalog: f }) {
  const g = s.custom || {}, [o, y] = D.useState(s.sample && g.name || s.name), [M, w] = D.useState(s.sample && g.icon || "byte"), Y = new Set(s.attempts.filter(hp).map((U) => U.slug)), R = vp(f, Y), Z = s.ranking.findIndex((U) => U.name === s.name), A = s.sample ? `Sample rank: #${Z >= 0 ? Z + 1 : "—"}` : Z >= 0 ? `Rank #${Z + 1}` : "Sample rank: Unranked", j = o.trim() || "Guest", O = [
    ["terminal", "First commit", "Submit a solution", s.attempts.length],
    ["mountain", "Summit", "Solve three problems", Y.size >= 3],
    ["byte", "Duelist", "Win a match", s.wins],
    ["disk", "Cup holder", "Win a tournament", s.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      f.length && Y.size === f.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: s.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: j }),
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
          /* @__PURE__ */ u.jsx("h2", { children: j }),
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: A })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => gp(j, A, R),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: R.map((U) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: U.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ u.jsx("strong", { children: U.topic }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              U.done,
              "/",
              U.total,
              " ",
              U.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        U.topic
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
            onChange: (U) => {
              y(U.target.value), g.name = U.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((U) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + U,
          "aria-pressed": U === M,
          onClick: () => {
            w(U), g.icon = U;
          },
          children: /* @__PURE__ */ u.jsx("img", { alt: "", width: "26", src: "assets/" + U + ".svg" })
        },
        U
      ))
    ] }),
    /* @__PURE__ */ u.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ u.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ u.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ u.jsx("strong", { children: j })
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        s.sample ? "Sample badges · " : "",
        O.filter((U) => U[3]).map((U) => U[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      O.filter((U) => U[3]).length,
      "/",
      O.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: O.map(([U, G, J, ne]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + U + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: G }),
      /* @__PURE__ */ u.jsx("p", { children: J }),
      /* @__PURE__ */ u.jsx("strong", { children: ne ? "Unlocked" : "Locked" })
    ] }, G)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function ev(s, { code: f, title: g, size: o, champion: y, finished: M }) {
  return [
    { code: f, title: g, size: o, champion: y, finished: M },
    ...s.filter((w) => w.code !== f)
  ].slice(0, 12);
}
const pp = [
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
function bp(s) {
  const f = s.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(f) ? f : pp.find((g) => g === f) ?? "home";
}
let oc = "";
const ca = [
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
let Tn = [];
function xv() {
  oc = "Guest", Op(), Pr("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Pr("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Pr(s, f, g, o = !1) {
  Tn.unshift({
    id: Tn.length + 1,
    problemSlug: s,
    language: f,
    code: g,
    verdict: o ? "SAMPLE" : "GUEST",
    createdAt: o ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const xp = async () => ca, Sp = (s) => ca.some((f) => f.slug === s);
async function Sv(s) {
  const f = ca.find((g) => g.slug === s);
  if (!f) throw Error("This problem is unavailable in guest mode.");
  return f;
}
async function jv(s, f, g, o = "GUEST") {
  await Sv(s), Pr(s, f, g), Tn[0].verdict = o;
}
const jp = async () => Tn.slice(), Np = async (s) => Tn.find((f) => f.id === s), Ep = () => {
}, Tp = async () => {
};
function eo() {
  oc = "", Tn = [], uc.clear(), Al = null;
}
let Al;
const uc = /* @__PURE__ */ new Map(), Mp = [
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
function Op() {
  uc.clear();
  const s = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((f, g) => ({
    slug: ca[f].slug,
    seconds: 180 + g * 34,
    at: Date.now() - (13 - g) * 864e5,
    verdict: f === 3 || g % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Al = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: s,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function Nv(s, f, g) {
  s.rounds.push(Array.from({ length: f.length / 2 }, (o, y) => {
    const M = f.slice(y * 2, y * 2 + 2);
    return {
      players: M,
      seat: y ? -1 : 0,
      slug: g,
      end: Date.now() + s.duration,
      scores: y ? [4, 2] : [0, 2],
      tries: y ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: y ? M[0] : null,
      finished: !!y,
      messages: y ? [] : [{ from: M[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function tv(s, f) {
  const g = s.rounds.at(-1), o = g[0];
  if (o.finished = !0, o.winner = o.players[f ? 0 : 1], f && g.length > 1) {
    const y = (ca.findIndex((M) => M.slug === o.slug) + 1) % ca.length;
    Nv(s, g.map((M) => M.winner), ca[y].slug);
  } else
    s.finished = !0, s.champion = f ? "Guest" : o.winner, f && (Al.wins++, s.size > 2 && Al.cups++, Al.ranking.find((y) => y.name === "Guest").wins++, Al.ranking.sort((y, M) => M.wins - y.wins));
}
function Ap(s) {
  if (s.action === "stats") return { ...structuredClone(Al), custom: Al.custom };
  let f = uc.get(s.room);
  if (s.action === "join" && !f && s.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(s.action) || s.action === "join" && !f) {
    const g = s.size || (s.series === "monthly" ? 8 : s.series === "weekly" ? 4 : 2), o = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, g), y = s.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    f = {
      sample: !0,
      size: g,
      code: y,
      players: o,
      title: s.title || (g === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (s.minutes || 15) * 6e4
    }, Nv(f, o, s.slug || "mirror-check"), uc.set(y, f);
  }
  if (f && !f.finished && Date.now() >= f.rounds.at(-1)[0].end && tv(f, !1), s.action === "attempt") {
    const g = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (f) {
      const o = f.rounds.at(-1)[0];
      if (f.finished || s.round !== f.rounds.length - 1 || s.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, tv(f, !0);
    }
    return Al.attempts.push({ slug: s.slug, at: Date.now(), seconds: s.seconds, verdict: "SAVED" }), g;
  }
  if (!f) throw Error("Guest room expired.");
  if (s.action === "chat") {
    const g = f.rounds[s.round][0];
    if (g.tickets ??= [3, 3], s.help) {
      if (g.tickets[0] <= 0) throw Error("No hint tickets left.");
      g.tickets[0] = Math.max(0, g.tickets[0] - 1);
    }
    g.messages.push({ from: "Guest", text: s.text, help: s.help }, {
      from: g.players[1],
      text: s.help ? Mp[ca.findIndex((o) => o.slug === g.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...f, now: Date.now() });
}
const zp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Ap,
  checkExpiry: Ep,
  clearSession: eo,
  history: jp,
  listProblems: xp,
  logout: Tp,
  problem: Sv,
  startGuest: xv,
  submission: Np,
  submit: jv,
  get username() {
    return oc;
  },
  validSlug: Sp
}, Symbol.toStringTag, { value: "Module" }));
function Cp(s) {
  return window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
}
const ec = () => bp(location.hash), lv = {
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
function wp() {
  const s = D.useSyncExternalStore(Cp, ec), f = s.startsWith("problem/") ? "studio" : s, [g, o] = D.useState(!1), [y, M] = D.useState(0), w = { paused: g, toggle: () => o((ee) => !ee) }, [Y, R] = D.useState("visitor"), [Z, A] = D.useState(""), [j, O] = D.useState(!1), U = D.useRef("problems"), G = D.useRef(null), J = f === "signup" || f === "login", ne = !J && f !== "home";
  D.useEffect(() => {
    Y === "visitor" && ne && s === ec() && (xv(), R("guest")), (f === "guest" || J && Y === "account") && location.replace("#problems"), document.title = (lv[f] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), G.current?.focus({ preventScroll: !0 });
  }, [s, f, ne, J, Y]), D.useEffect(() => {
    const ee = () => {
      U.current = ["login", "signup", "guest", "home"].includes(ec()) ? "problems" : ec(), O(!1), A("Your session expired. Log in again to continue."), R("visitor"), location.replace("#login");
    }, I = () => O(!0);
    return window.addEventListener("signed-out", ee), window.addEventListener("session-warning", I), window.addEventListener("pageshow", Da), document.addEventListener("visibilitychange", Da), () => {
      window.removeEventListener("signed-out", ee), window.removeEventListener("session-warning", I), window.removeEventListener("pageshow", Da), document.removeEventListener("visibilitychange", Da);
    };
  }, []);
  const p = Y === "guest";
  function le() {
    p && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (p ? eo() : (hv().catch(() => {
    }), sc()), R("visitor"), A(""), O(!1), U.current = "problems", location.replace(p ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (ee) => {
          ee.preventDefault(), G.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      Jy,
      {
        page: f,
        session: {
          username: p ? oc : cc,
          guest: p,
          onLogout: le
        }
      }
    ),
    /* @__PURE__ */ u.jsxs("main", { ref: G, id: "main", tabIndex: -1, children: [
      j && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      f === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(Vy, { motion: w }),
        /* @__PURE__ */ u.jsx(zy, { paused: g })
      ] }),
      J && /* @__PURE__ */ u.jsx(
        Zy,
        {
          motion: w,
          signup: f === "signup",
          notice: Z,
          done: (ee) => {
            if (ee) {
              A("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            eo(), R("account"), A(""), location.hash = U.current, U.current = "problems";
          }
        },
        f
      ),
      Y !== "visitor" && /* @__PURE__ */ u.jsx(
        Dp,
        {
          sample: p,
          route: s,
          page: f,
          onCelebrate: () => M((ee) => ee + 1)
        },
        Y
      )
    ] }),
    /* @__PURE__ */ u.jsx(ky, { trigger: y, paused: g }),
    /* @__PURE__ */ u.jsx(Fy, { route: s, label: lv[f] ?? "Practice" })
  ] });
}
function Dp({
  sample: s,
  route: f,
  page: g,
  onCelebrate: o
}) {
  const y = s ? zp : Xy, [M, w] = D.useState(null), [Y, R] = D.useState([]), [Z, A] = D.useState(""), [j, O] = D.useState(""), [U, G] = D.useState(0), [J, ne] = D.useState(), p = D.useRef(!0), le = D.useRef(/* @__PURE__ */ new Set()), ee = D.useRef(!0), I = D.useRef(null);
  D.useEffect(
    () => () => {
      ee.current = !1;
    },
    []
  );
  const me = async (W) => {
    const se = await y.arena(W, "");
    if (!ee.current) throw Error("Session ended.");
    return se;
  };
  function ye(W) {
    const se = W?.rounds.at(-1)?.find((L) => L.seat >= 0), _ = I.current?.rounds.at(-1)?.find((L) => L.seat >= 0);
    W && se?.finished && se.winner === y.username && (I.current?.code !== W.code || !_?.finished) && o(), I.current = W, w(W), A(""), W && R((L) => ev(L, W));
  }
  D.useEffect(() => {
    if (!M) return;
    let W = !0, se;
    async function _() {
      try {
        const L = await me({ action: "state", room: M.code });
        W && ye(L);
      } catch (L) {
        W && (A(String(L)), se = window.setTimeout(_, 3e3));
      }
    }
    return se = window.setTimeout(_, M.finished ? 2500 : 1e3), () => {
      W = !1, clearTimeout(se);
    };
  }, [M]), D.useEffect(() => {
    let W = !0;
    O(""), ne(void 0);
    async function se() {
      if (g === "studio") {
        const [_, L] = await Promise.all([
          y.problem(f.slice(8)),
          y.listProblems().catch(() => [])
        ]);
        W && ne({ route: f, item: _, catalog: L });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        g
      )) {
        const [_, L] = await Promise.all([
          y.listProblems(),
          Promise.resolve().then(() => y.arena({ action: "stats" }, "")).catch((h) => {
            if (g !== "problems") throw h;
          })
        ]);
        W && (p.current = !!L, ne({ route: f, catalog: _, stats: L }));
      }
    }
    return se().catch((_) => {
      W && O(String(_));
    }), () => {
      W = !1;
    };
  }, [g, f, U, y]);
  const k = M?.rounds.at(-1)?.find((W) => W.seat >= 0);
  async function Q(W, se, _) {
    const L = f.slice(8), h = M && k && !k.finished && k.slug === L;
    if (Object.hasOwn(zl, L) && (p.current || h)) {
      const B = await y.arena(
        {
          action: "attempt",
          slug: L,
          code: W,
          language: se,
          seconds: _,
          ...h ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!ee.current) throw Error("Session ended.");
      if (s && await jv(L, se, W, "UNGRADED"), h)
        try {
          const re = await me({ action: "state", room: M.code });
          w(
            (fe) => fe?.code === re.code && fe.now <= re.now ? re : fe
          ), R((fe) => ev(fe, re));
        } catch {
          A("Waiting for a room update…");
        }
      if (s)
        return h ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded.";
      B.verdict === "ACCEPTED" && o();
      const F = "account:" + y.username, de = Iy(
        pv(F),
        L,
        B.verdict === "ACCEPTED"
      );
      return Wy(F, de), B.verdict.replaceAll("_", " ") + " · " + B.passed + "/" + B.total + " tests passed.";
    }
    return await y.submit(L, se, W), le.current.add(L), "Saved without grading.";
  }
  if (g === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(Ti, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: s ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(bv, { api: y })
    ] });
  if (["home", "login", "signup", "guest"].includes(g)) return null;
  if (j)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      j,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => G(U + 1), children: "Retry" })
    ] });
  if (!J || J.route !== f)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ce, stats: X, item: q } = J, V = { request: me, update: ye };
  if (q)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      rp,
      {
        item: q,
        catalog: ce,
        api: y,
        guest: s,
        user: y.username,
        submit: Q,
        children: M && k?.slug === q.slug && /* @__PURE__ */ u.jsx(Ph, { room: M, compact: !0, ...V })
      },
      f
    ) });
  if (g === "problems")
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ u.jsx(Ti, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ u.jsx(
        lp,
        {
          guest: s,
          ready: !!X,
          user: y.username,
          rows: ce.map((W) => {
            const se = X?.attempts.filter((_) => _.slug === W.slug);
            return {
              ...W,
              topic: zl[W.slug]?.topic || "Other",
              status: se ? se.some((_) => _.verdict === "ACCEPTED") ? "Solved" : se.length || le.current.has(W.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!X) return null;
  const Se = g === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: Z }),
    g === "dashboard" ? /* @__PURE__ */ u.jsx(mp, { stats: X, catalog: ce }) : g === "profile" ? /* @__PURE__ */ u.jsx(yp, { stats: X, catalog: ce }) : M && M.size > 2 === Se ? /* @__PURE__ */ u.jsx(Ph, { room: M, ...V }) : /* @__PURE__ */ u.jsx(
      fp,
      {
        request: me,
        recent: Y,
        tournament: Se,
        stats: X,
        catalog: ce,
        join: (W) => {
          ye(W), location.hash = W.size > 2 ? "tournaments" : "battles";
        }
      },
      g
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Ay.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(wp, {}));
