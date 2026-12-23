var Kr = { exports: {} }, pi = {};
var Rh;
function zp() {
  if (Rh) return pi;
  Rh = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function d(r, m, y) {
    var M = null;
    if (y !== void 0 && (M = "" + y), m.key !== void 0 && (M = "" + m.key), "key" in m) {
      y = {};
      for (var D in m)
        D !== "key" && (y[D] = m[D]);
    } else y = m;
    return m = y.ref, {
      $$typeof: c,
      type: r,
      key: M,
      ref: m !== void 0 ? m : null,
      props: y
    };
  }
  return pi.Fragment = f, pi.jsx = d, pi.jsxs = d, pi;
}
var Uh;
function Cp() {
  return Uh || (Uh = 1, Kr.exports = zp()), Kr.exports;
}
var u = Cp();
const Jr = (c, f, d, r = !1) => (r ? "codekar:review-draft:" : "codekar:draft:") + JSON.stringify([c, f, d]), Sn = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Ma = /* @__PURE__ */ new Map();
function cv(c, f) {
  if (Ma.has(c)) return Ma.get(c);
  try {
    return localStorage.getItem(c) ?? f;
  } catch {
    return f;
  }
}
function rv(c, f) {
  Ma.set(c, f);
  try {
    return localStorage.setItem(c, f), Ma.delete(c), !0;
  } catch {
    return !1;
  }
}
const il = (c, f) => "codekar:personal:" + JSON.stringify([c, f]);
function Hh(c, f) {
  return c === "codekar:revision:" + f || ["draft", "review-draft", "personal"].some(
    (d) => c.startsWith("codekar:" + d + ":[" + JSON.stringify(f) + ",")
  );
}
function wp(c) {
  for (const f of Ma.keys())
    Hh(f, c) && Ma.delete(f);
  for (const f of [localStorage, sessionStorage])
    for (const d of Object.keys(f))
      Hh(d, c) && f.removeItem(d);
}
function Dp(c) {
  if (Ma.has(c)) return !0;
  try {
    return localStorage.getItem(c) !== null;
  } catch {
    return !1;
  }
}
var kr = { exports: {} }, ye = {};
var Bh;
function _p() {
  if (Bh) return ye;
  Bh = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), m = /* @__PURE__ */ Symbol.for("react.profiler"), y = /* @__PURE__ */ Symbol.for("react.consumer"), M = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), _ = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), A = /* @__PURE__ */ Symbol.for("react.view_transition"), L = Symbol.iterator;
  function G(v) {
    return v === null || typeof v != "object" ? null : (v = L && v[L] || v["@@iterator"], typeof v == "function" ? v : null);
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
  }, J = Object.assign, x = {};
  function le(v, q, de) {
    this.props = v, this.context = q, this.refs = x, this.updater = de || X;
  }
  le.prototype.isReactComponent = {}, le.prototype.setState = function(v, q) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, q, "setState");
  }, le.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function te() {
  }
  te.prototype = le.prototype;
  function se(v, q, de) {
    this.props = v, this.context = q, this.refs = x, this.updater = de || X;
  }
  var re = se.prototype = new te();
  re.constructor = se, J(re, le.prototype), re.isPureReactComponent = !0;
  var W = Array.isArray;
  function k() {
  }
  var Y = { H: null, A: null, T: null, S: null }, ae = Object.prototype.hasOwnProperty;
  function K(v, q, de) {
    var ce = de.ref;
    return {
      $$typeof: c,
      type: v,
      key: q,
      ref: ce !== void 0 ? ce : null,
      props: de
    };
  }
  function ee(v, q) {
    return K(v.type, q, v.props);
  }
  function ue(v) {
    return typeof v == "object" && v !== null && v.$$typeof === c;
  }
  function ve(v) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(de) {
      return q[de];
    });
  }
  var I = /\/+/g;
  function Q(v, q) {
    return typeof v == "object" && v !== null && v.key != null ? ve("" + v.key) : q.toString(36);
  }
  function w(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(k, k) : (v.status = "pending", v.then(
          function(q) {
            v.status === "pending" && (v.status = "fulfilled", v.value = q);
          },
          function(q) {
            v.status === "pending" && (v.status = "rejected", v.reason = q);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function U(v, q, de, ce, je) {
    var Ne = typeof v;
    (Ne === "undefined" || Ne === "boolean") && (v = null);
    var F = !1;
    if (v === null) F = !0;
    else
      switch (Ne) {
        case "bigint":
        case "string":
        case "number":
          F = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case c:
            case f:
              F = !0;
              break;
            case z:
              return F = v._init, U(
                F(v._payload),
                q,
                de,
                ce,
                je
              );
          }
      }
    if (F)
      return je = je(v), F = ce === "" ? "." + Q(v, 0) : ce, W(je) ? (de = "", F != null && (de = F.replace(I, "$&/") + "/"), U(je, q, de, "", function(Yt) {
        return Yt;
      })) : je != null && (ue(je) && (je = ee(
        je,
        de + (je.key == null || v && v.key === je.key ? "" : ("" + je.key).replace(
          I,
          "$&/"
        ) + "/") + F
      )), q.push(je)), 1;
    F = 0;
    var P = ce === "" ? "." : ce + ":";
    if (W(v))
      for (var he = 0; he < v.length; he++)
        ce = v[he], Ne = P + Q(ce, he), F += U(
          ce,
          q,
          de,
          Ne,
          je
        );
    else if (he = G(v), typeof he == "function")
      for (v = he.call(v), he = 0; !(ce = v.next()).done; )
        ce = ce.value, Ne = P + Q(ce, he++), F += U(
          ce,
          q,
          de,
          Ne,
          je
        );
    else if (Ne === "object") {
      if (typeof v.then == "function")
        return U(
          w(v),
          q,
          de,
          ce,
          je
        );
      throw q = String(v), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return F;
  }
  function Z(v, q, de) {
    if (v == null) return v;
    var ce = [], je = 0;
    return U(v, ce, "", "", function(Ne) {
      return q.call(de, Ne, je++);
    }), ce;
  }
  function b(v) {
    if (v._status === -1) {
      var q = v._result, de = q();
      de.then(
        function(ce) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = ce, de.status === void 0 && (de.status = "fulfilled", de.value = ce));
        },
        function(ce) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = ce, de.status === void 0 && (de.status = "rejected", de.reason = ce));
        }
      ), v._status === -1 && (v._status = 0, v._result = de);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var V = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function oe(v) {
    var q = Y.T, de = {};
    de.types = q !== null ? q.types : null, Y.T = de;
    try {
      var ce = v(), je = Y.S;
      je !== null && je(de, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(k, V);
    } catch (Ne) {
      V(Ne);
    } finally {
      q !== null && de.types !== null && (q.types = de.types), Y.T = q;
    }
  }
  function ne(v) {
    var q = Y.T;
    if (q !== null) {
      var de = q.types;
      de === null ? q.types = [v] : de.indexOf(v) === -1 && de.push(v);
    } else oe(ne.bind(null, v));
  }
  var pe = {
    map: Z,
    forEach: function(v, q, de) {
      Z(
        v,
        function() {
          q.apply(this, arguments);
        },
        de
      );
    },
    count: function(v) {
      var q = 0;
      return Z(v, function() {
        q++;
      }), q;
    },
    toArray: function(v) {
      return Z(v, function(q) {
        return q;
      }) || [];
    },
    only: function(v) {
      if (!ue(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return ye.Activity = g, ye.Children = pe, ye.Component = le, ye.Fragment = d, ye.Profiler = m, ye.PureComponent = se, ye.StrictMode = r, ye.Suspense = O, ye.ViewTransition = A, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return Y.H.useMemoCache(v);
    }
  }, ye.addTransitionType = ne, ye.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(v, q, de) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var ce = J({}, v.props), je = v.key;
    if (q != null)
      for (Ne in q.key !== void 0 && (je = "" + q.key), q)
        !ae.call(q, Ne) || Ne === "key" || Ne === "__self" || Ne === "__source" || Ne === "ref" && q.ref === void 0 || (ce[Ne] = q[Ne]);
    var Ne = arguments.length - 2;
    if (Ne === 1) ce.children = de;
    else if (1 < Ne) {
      for (var F = Array(Ne), P = 0; P < Ne; P++)
        F[P] = arguments[P + 2];
      ce.children = F;
    }
    return K(v.type, je, ce);
  }, ye.createContext = function(v) {
    return v = {
      $$typeof: M,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: y,
      _context: v
    }, v;
  }, ye.createElement = function(v, q, de) {
    var ce, je = {}, Ne = null;
    if (q != null)
      for (ce in q.key !== void 0 && (Ne = "" + q.key), q)
        ae.call(q, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (je[ce] = q[ce]);
    var F = arguments.length - 2;
    if (F === 1) je.children = de;
    else if (1 < F) {
      for (var P = Array(F), he = 0; he < F; he++)
        P[he] = arguments[he + 2];
      je.children = P;
    }
    if (v && v.defaultProps)
      for (ce in F = v.defaultProps, F)
        je[ce] === void 0 && (je[ce] = F[ce]);
    return K(v, Ne, je);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(v) {
    return { $$typeof: D, render: v };
  }, ye.isValidElement = ue, ye.lazy = function(v) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: v },
      _init: b
    };
  }, ye.memo = function(v, q) {
    return {
      $$typeof: _,
      type: v,
      compare: q === void 0 ? null : q
    };
  }, ye.startTransition = oe, ye.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, ye.use = function(v) {
    return Y.H.use(v);
  }, ye.useActionState = function(v, q, de) {
    return Y.H.useActionState(v, q, de);
  }, ye.useCallback = function(v, q) {
    return Y.H.useCallback(v, q);
  }, ye.useContext = function(v) {
    return Y.H.useContext(v);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(v, q) {
    return Y.H.useDeferredValue(v, q);
  }, ye.useEffect = function(v, q) {
    return Y.H.useEffect(v, q);
  }, ye.useEffectEvent = function(v) {
    return Y.H.useEffectEvent(v);
  }, ye.useId = function() {
    return Y.H.useId();
  }, ye.useImperativeHandle = function(v, q, de) {
    return Y.H.useImperativeHandle(v, q, de);
  }, ye.useInsertionEffect = function(v, q) {
    return Y.H.useInsertionEffect(v, q);
  }, ye.useLayoutEffect = function(v, q) {
    return Y.H.useLayoutEffect(v, q);
  }, ye.useMemo = function(v, q) {
    return Y.H.useMemo(v, q);
  }, ye.useOptimistic = function(v, q) {
    return Y.H.useOptimistic(v, q);
  }, ye.useReducer = function(v, q, de) {
    return Y.H.useReducer(v, q, de);
  }, ye.useRef = function(v) {
    return Y.H.useRef(v);
  }, ye.useState = function(v) {
    return Y.H.useState(v);
  }, ye.useSyncExternalStore = function(v, q, de) {
    return Y.H.useSyncExternalStore(
      v,
      q,
      de
    );
  }, ye.useTransition = function() {
    return Y.H.useTransition();
  }, ye.version = "19.3.1", ye;
}
var Lh;
function io() {
  return Lh || (Lh = 1, kr.exports = _p()), kr.exports;
}
var R = io(), Fr = { exports: {} }, yi = {}, Wr = { exports: {} }, $r = {};
var Yh;
function Rp() {
  return Yh || (Yh = 1, (function(c) {
    function f(w, U) {
      var Z = w.length;
      w.push(U);
      e: for (; 0 < Z; ) {
        var b = Z - 1 >>> 1, V = w[b];
        if (0 < m(V, U))
          w[b] = U, w[Z] = V, Z = b;
        else break e;
      }
    }
    function d(w) {
      return w.length === 0 ? null : w[0];
    }
    function r(w) {
      if (w.length === 0) return null;
      var U = w[0], Z = w.pop();
      if (Z !== U) {
        w[0] = Z;
        e: for (var b = 0, V = w.length, oe = V >>> 1; b < oe; ) {
          var ne = 2 * (b + 1) - 1, pe = w[ne], v = ne + 1, q = w[v];
          if (0 > m(pe, Z))
            v < V && 0 > m(q, pe) ? (w[b] = q, w[v] = Z, b = v) : (w[b] = pe, w[ne] = Z, b = ne);
          else if (v < V && 0 > m(q, Z))
            w[b] = q, w[v] = Z, b = v;
          else break e;
        }
      }
      return U;
    }
    function m(w, U) {
      var Z = w.sortIndex - U.sortIndex;
      return Z !== 0 ? Z : w.id - U.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var y = performance;
      c.unstable_now = function() {
        return y.now();
      };
    } else {
      var M = Date, D = M.now();
      c.unstable_now = function() {
        return M.now() - D;
      };
    }
    var O = [], _ = [], z = 1, g = null, A = 3, L = !1, G = !1, X = !1, J = !1, x = typeof setTimeout == "function" ? setTimeout : null, le = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function se(w) {
      for (var U = d(_); U !== null; ) {
        if (U.callback === null) r(_);
        else if (U.startTime <= w)
          r(_), U.sortIndex = U.expirationTime, f(O, U);
        else break;
        U = d(_);
      }
    }
    function re(w) {
      if (X = !1, se(w), !G)
        if (d(O) !== null)
          G = !0, W || (W = !0, ue());
        else {
          var U = d(_);
          U !== null && Q(re, U.startTime - w);
        }
    }
    var W = !1, k = -1, Y = 5, ae = -1;
    function K() {
      return J ? !0 : !(c.unstable_now() - ae < Y);
    }
    function ee() {
      if (J = !1, W) {
        var w = c.unstable_now();
        ae = w;
        var U = !0;
        try {
          e: {
            G = !1, X && (X = !1, le(k), k = -1), L = !0;
            var Z = A;
            try {
              t: {
                for (se(w), g = d(O); g !== null && !(g.expirationTime > w && K()); ) {
                  var b = g.callback;
                  if (typeof b == "function") {
                    g.callback = null, A = g.priorityLevel;
                    var V = b(
                      g.expirationTime <= w
                    );
                    if (w = c.unstable_now(), typeof V == "function") {
                      g.callback = V, se(w), U = !0;
                      break t;
                    }
                    g === d(O) && r(O), se(w);
                  } else r(O);
                  g = d(O);
                }
                if (g !== null) U = !0;
                else {
                  var oe = d(_);
                  oe !== null && Q(
                    re,
                    oe.startTime - w
                  ), U = !1;
                }
              }
              break e;
            } finally {
              g = null, A = Z, L = !1;
            }
            U = void 0;
          }
        } finally {
          U ? ue() : W = !1;
        }
      }
    }
    var ue;
    if (typeof te == "function")
      ue = function() {
        te(ee);
      };
    else if (typeof MessageChannel < "u") {
      var ve = new MessageChannel(), I = ve.port2;
      ve.port1.onmessage = ee, ue = function() {
        I.postMessage(null);
      };
    } else
      ue = function() {
        x(ee, 0);
      };
    function Q(w, U) {
      k = x(function() {
        w(c.unstable_now());
      }, U);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(w) {
      w.callback = null;
    }, c.unstable_forceFrameRate = function(w) {
      0 > w || 125 < w ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < w ? Math.floor(1e3 / w) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, c.unstable_next = function(w) {
      switch (A) {
        case 1:
        case 2:
        case 3:
          var U = 3;
          break;
        default:
          U = A;
      }
      var Z = A;
      A = U;
      try {
        return w();
      } finally {
        A = Z;
      }
    }, c.unstable_requestPaint = function() {
      J = !0;
    }, c.unstable_runWithPriority = function(w, U) {
      switch (w) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          w = 3;
      }
      var Z = A;
      A = w;
      try {
        return U();
      } finally {
        A = Z;
      }
    }, c.unstable_scheduleCallback = function(w, U, Z) {
      var b = c.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? b + Z : b) : Z = b, w) {
        case 1:
          var V = -1;
          break;
        case 2:
          V = 250;
          break;
        case 5:
          V = 1073741823;
          break;
        case 4:
          V = 1e4;
          break;
        default:
          V = 5e3;
      }
      return V = Z + V, w = {
        id: z++,
        callback: U,
        priorityLevel: w,
        startTime: Z,
        expirationTime: V,
        sortIndex: -1
      }, Z > b ? (w.sortIndex = Z, f(_, w), d(O) === null && w === d(_) && (X ? (le(k), k = -1) : X = !0, Q(re, Z - b))) : (w.sortIndex = V, f(O, w), G || L || (G = !0, W || (W = !0, ue()))), w;
    }, c.unstable_shouldYield = K, c.unstable_wrapCallback = function(w) {
      var U = A;
      return function() {
        var Z = A;
        A = U;
        try {
          return w.apply(this, arguments);
        } finally {
          A = Z;
        }
      };
    };
  })($r)), $r;
}
var qh;
function Up() {
  return qh || (qh = 1, Wr.exports = Rp()), Wr.exports;
}
var Ir = { exports: {} }, st = {};
var Gh;
function Hp() {
  if (Gh) return st;
  Gh = 1;
  var c = io();
  function f(z) {
    var g = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        g += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return "Minified React error #" + z + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var r = {
    d: {
      f: d,
      r: function() {
        throw Error(f(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d
    },
    p: 0,
    findDOMNode: null
  }, m = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.recoverable"), M = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function D(z, g, A) {
    var L = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: L == null ? null : L === M ? M : "" + L,
      children: z,
      containerInfo: g,
      implementation: A
    };
  }
  var O = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(z, g) {
    if (z === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, st.browser = function(z) {
    return { $$typeof: y, _reason: z };
  }, st.createPortal = function(z, g) {
    var A = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(f(299));
    return D(z, g, null, A);
  }, st.flushSync = function(z) {
    var g = O.T, A = r.p;
    try {
      if (O.T = null, r.p = 2, z) return z();
    } finally {
      O.T = g, r.p = A, r.d.f();
    }
  }, st.preconnect = function(z, g) {
    typeof z == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, r.d.C(z, g));
  }, st.prefetchDNS = function(z) {
    typeof z == "string" && r.d.D(z);
  }, st.preinit = function(z, g) {
    if (typeof z == "string" && g && typeof g.as == "string") {
      var A = g.as, L = _(A, g.crossOrigin), G = typeof g.integrity == "string" ? g.integrity : void 0, X = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      A === "style" ? r.d.S(
        z,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: L,
          integrity: G,
          fetchPriority: X
        }
      ) : A === "script" && r.d.X(z, {
        crossOrigin: L,
        integrity: G,
        fetchPriority: X,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, st.preinitModule = function(z, g) {
    if (typeof z == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var A = _(
            g.as,
            g.crossOrigin
          );
          r.d.M(z, {
            crossOrigin: A,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && r.d.M(z);
  }, st.preload = function(z, g) {
    if (typeof z == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var A = g.as, L = _(A, g.crossOrigin);
      r.d.L(z, A, {
        crossOrigin: L,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, st.preloadModule = function(z, g) {
    if (typeof z == "string")
      if (g) {
        var A = _(g.as, g.crossOrigin);
        r.d.m(z, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: A,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else r.d.m(z);
  }, st.requestFormReset = function(z) {
    r.d.r(z);
  }, st.unstable_batchedUpdates = function(z, g) {
    return z(g);
  }, st.useFormState = function(z, g, A) {
    return O.H.useFormState(z, g, A);
  }, st.useFormStatus = function() {
    return O.H.useHostTransitionStatus();
  }, st.version = "19.3.1", st;
}
var Qh;
function ov() {
  if (Qh) return Ir.exports;
  Qh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), Ir.exports = Hp(), Ir.exports;
}
var Xh;
function Bp() {
  if (Xh) return yi;
  Xh = 1;
  var c = Up(), f = io(), d = ov();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function y(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function M(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function D(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function O(e) {
    if (y(e) !== e)
      throw Error(r(188));
  }
  function _(e) {
    var t = e.alternate;
    if (!t) {
      if (t = y(e), t === null) throw Error(r(188));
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
          if (i === l) return O(n), e;
          if (i === a) return O(n), t;
          i = i.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var s = !1, o = n.child; o; ) {
          if (o === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (o === a) {
            s = !0, a = n, l = i;
            break;
          }
          o = o.sibling;
        }
        if (!s) {
          for (o = i.child; o; ) {
            if (o === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (o === a) {
              s = !0, a = i, l = n;
              break;
            }
            o = o.sibling;
          }
          if (!s) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function z(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = z(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function g(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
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
  function A(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function L(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function G(e) {
    var t = [null, null], l = A(e);
    return l === null || X(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function X(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && X(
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
  function J(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var x = null, le = null;
  function te(e, t, l) {
    return e === l ? !0 : e === t ? (x = e, !0) : !1;
  }
  function se(e, t, l) {
    return e === l ? (le = e, !1) : e === t ? (le !== null && (x = e), !0) : !1;
  }
  function re(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function W(e, t, l) {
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
  var k = Object.assign, Y = /* @__PURE__ */ Symbol.for("react.element"), ae = /* @__PURE__ */ Symbol.for("react.transitional.element"), K = /* @__PURE__ */ Symbol.for("react.portal"), ee = /* @__PURE__ */ Symbol.for("react.fragment"), ue = /* @__PURE__ */ Symbol.for("react.strict_mode"), ve = /* @__PURE__ */ Symbol.for("react.profiler"), I = /* @__PURE__ */ Symbol.for("react.consumer"), Q = /* @__PURE__ */ Symbol.for("react.context"), w = /* @__PURE__ */ Symbol.for("react.forward_ref"), U = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), b = /* @__PURE__ */ Symbol.for("react.memo"), V = /* @__PURE__ */ Symbol.for("react.lazy"), oe = /* @__PURE__ */ Symbol.for("react.activity"), ne = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), pe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), q = /* @__PURE__ */ Symbol.for("react.recoverable"), de = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = de && e[de] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var je = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ne(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === je ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ee:
        return "Fragment";
      case ve:
        return "Profiler";
      case ue:
        return "StrictMode";
      case U:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case oe:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case K:
          return "Portal";
        case Q:
          return e.displayName || "Context";
        case I:
          return (e._context.displayName || "Context") + ".Consumer";
        case w:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case b:
          return t = e.displayName || null, t !== null ? t : Ne(e.type) || "Memo";
        case V:
          t = e._payload, e = e._init;
          try {
            return Ne(e(t));
          } catch {
          }
      }
    return null;
  }
  var F = Array.isArray, P = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Yt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, sl = [], Aa = -1;
  function Kt(e) {
    return { current: e };
  }
  function et(e) {
    0 > Aa || (e.current = sl[Aa], sl[Aa] = null, Aa--);
  }
  function Be(e, t) {
    Aa++, sl[Aa] = e.current, e.current = t;
  }
  var Jt = Kt(null), Nn = Kt(null), Tl = Kt(null), Mi = Kt(null);
  function Ai(e, t) {
    switch (Be(Tl, t), Be(Nn, e), Be(Jt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Xm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Xm(t), e = Vm(t, e);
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
    et(Jt), Be(Jt, e);
  }
  function za() {
    et(Jt), et(Nn), et(Tl);
  }
  function ds(e) {
    var t = e.memoizedState;
    t !== null && (pn._currentValue = t.memoizedState, Be(Mi, e)), t = Jt.current;
    var l = Vm(t, e.type);
    t !== l && (Be(Nn, e), Be(Jt, l));
  }
  function zi(e) {
    Nn.current === e && (et(Jt), et(Nn)), Mi.current === e && (et(Mi), pn._currentValue = Yt);
  }
  var ms, co;
  function Ol(e) {
    if (ms === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ms = t && t[1] || "", co = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ms + e + co;
  }
  var hs = !1;
  function vs(e, t) {
    if (!e || hs) return "";
    hs = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch ($) {
                  var S = $;
                }
                Reflect.construct(e, [], B);
              } else {
                try {
                  B.call();
                } catch ($) {
                  S = $;
                }
                B = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new e();
                } finally {
                  B && (T !== void 0 ? Object.defineProperty(e.prototype, "props", T) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch ($) {
                S = $;
              }
              (B = e()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch ($) {
            if ($ && S && typeof $.stack == "string")
              return [$.stack, S.stack];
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
      var i = a.DetermineComponentFrameRoot(), s = i[0], o = i[1];
      if (s && o) {
        var h = s.split(`
`), N = o.split(`
`);
        for (n = a = 0; a < h.length && !h[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === h.length || n === N.length)
          for (a = h.length - 1, n = N.length - 1; 1 <= a && 0 <= n && h[a] !== N[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (h[a] !== N[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || h[a] !== N[n]) {
                  var C = `
` + h[a].replace(" at new ", " at ");
                  return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      hs = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Ol(l) : "";
  }
  function _v(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ol(e.type);
      case 16:
        return Ol("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ol("Suspense Fallback") : Ol("Suspense");
      case 19:
        return Ol("SuspenseList");
      case 0:
      case 15:
        return vs(e.type, !1);
      case 11:
        return vs(e.type.render, !1);
      case 1:
        return vs(e.type, !0);
      case 31:
        return Ol("Activity");
      case 30:
        return Ol("ViewTransition");
      default:
        return "";
    }
  }
  function ro(e) {
    try {
      var t = "", l = null;
      do
        t += _v(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var gs = Object.prototype.hasOwnProperty, ps = c.unstable_scheduleCallback, ys = c.unstable_cancelCallback, Rv = c.unstable_shouldYield, Uv = c.unstable_requestPaint, bt = c.unstable_now, Hv = c.unstable_getCurrentPriorityLevel, oo = c.unstable_ImmediatePriority, fo = c.unstable_UserBlockingPriority, Ci = c.unstable_NormalPriority, Bv = c.unstable_LowPriority, mo = c.unstable_IdlePriority, Lv = c.log, Yv = c.unstable_setDisableYieldValue, En = null, xt = null;
  function Ml(e) {
    if (typeof Lv == "function" && Yv(e), xt && typeof xt.setStrictMode == "function")
      try {
        xt.setStrictMode(En, e);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Qv, qv = Math.log, Gv = Math.LN2;
  function Qv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (qv(e) / Gv | 0) | 0;
  }
  var wi = 256, Di = 262144, _i = 4194304;
  function ta(e) {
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
  function Ri(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var o = a & 134217727;
    return o !== 0 ? (a = o & ~i, a !== 0 ? n = ta(a) : (s &= o, s !== 0 ? n = ta(s) : l || (l = o & ~e, l !== 0 && (n = ta(l))))) : (o = a & ~i, o !== 0 ? n = ta(o) : s !== 0 ? n = ta(s) : l || (l = a & ~e, l !== 0 && (n = ta(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Tn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function ho(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - St(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Xv(e, t) {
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
  function vo() {
    var e = _i;
    return _i <<= 1, (_i & 62914560) === 0 && (_i = 4194304), e;
  }
  function bs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function On(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Vv(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var o = e.entanglements, h = e.expirationTimes, N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var C = 31 - St(l), B = 1 << C;
      o[C] = 0, h[C] = -1;
      var S = N[C];
      if (S !== null)
        for (N[C] = null, C = 0; C < S.length; C++) {
          var T = S[C];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~B;
    }
    a !== 0 && go(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function go(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - St(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function po(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - St(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function yo(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : xs(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function xs(e) {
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
  function Ss(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function bo() {
    var e = he.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Mh(e.type));
  }
  function xo(e, t) {
    var l = he.p;
    try {
      return he.p = e, t();
    } finally {
      he.p = l;
    }
  }
  var cl = Math.random().toString(36).slice(2), tt = "__reactFiber$" + cl, mt = "__reactProps$" + cl, Ca = "__reactContainer$" + cl, So = "__reactEvents$" + cl, Zv = "__reactListeners$" + cl, Kv = "__reactHandles$" + cl, jo = "__reactResources$" + cl, Mn = "__reactMarker$" + cl, Ui = "__reactLoad$" + cl;
  function Hi(e) {
    delete e[tt], delete e[mt], delete e[Zv], delete e[Kv];
  }
  function la(e) {
    var t;
    if (t = e[tt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ca] || l[tt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = sh(e); e !== null; ) {
            if (l = e[tt]) return l;
            e = sh(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function wa(e) {
    if (e = e[tt] || e[Ca]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function An(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Da(e) {
    var t = e[jo];
    return t || (t = e[jo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function We(e) {
    e[Mn] = !0;
  }
  function No(e) {
    e[Ui] = void 0;
  }
  var Eo = /* @__PURE__ */ new Set(), To = {};
  function aa(e, t) {
    _a(e, t), _a(e + "Capture", t);
  }
  function _a(e, t) {
    for (To[e] = t, e = 0; e < t.length; e++)
      Eo.add(t[e]);
  }
  var Jv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Oo = {}, Mo = {};
  function kv(e) {
    return gs.call(Mo, e) ? !0 : gs.call(Oo, e) ? !1 : Jv.test(e) ? Mo[e] = !0 : (Oo[e] = !0, !1);
  }
  var ze = !1;
  function Ao() {
    var e = ze;
    return ze = !1, e;
  }
  function Bi(e, t, l) {
    if (kv(t))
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
  function Li(e, t, l) {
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
  function rl(e, t, l, a) {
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
  function jt(e) {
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
  function zo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Fv(e, t, l) {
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
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function js(e) {
    if (!e._valueTracker) {
      var t = zo(e) ? "checked" : "value";
      e._valueTracker = Fv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Co(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = zo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Wv = /[\n"\\]/g;
  function Ct(e) {
    return e.replace(
      Wv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ns(e, t, l, a, n, i, s, o) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + jt(t)) : e.value !== "" + jt(t) && (e.value = "" + jt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Es(e, jt(e.value)) : Es(e, jt(t)) : l != null ? Es(e, jt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.name = "" + jt(o) : e.removeAttribute("name");
  }
  function wo(e, t, l, a, n, i, s, o) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        js(e);
        return;
      }
      l = l != null ? "" + jt(l) : "", t = t != null ? "" + jt(t) : l, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = o ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), js(e);
  }
  function Es(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ra(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + jt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Do(e, t, l) {
    if (t != null && (t = "" + jt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + jt(l) : "";
  }
  function _o(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (F(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = jt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), js(e);
  }
  function Ua(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var $v = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ro(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || $v.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Uo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", ze = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Ro(e, n, a), ze = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Ro(e, i, t[i]);
  }
  function Ts(e) {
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
  var Iv = /* @__PURE__ */ new Map([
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
  ]), Pv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Yi(e) {
    return Pv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function kt() {
  }
  var Os = null;
  function Ms(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ha = null, Ba = null;
  function Ho(e) {
    var t = wa(e);
    if (t && (e = t.stateNode)) {
      var l = e[mt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ns(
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
              'input[name="' + Ct(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[mt] || null;
                if (!n) throw Error(r(90));
                Ns(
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
              a = l[t], a.form === e.form && Co(a);
          }
          break e;
        case "textarea":
          Do(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ra(e, !!l.multiple, t, !1);
      }
    }
  }
  var As = !1;
  function Bo(e, t, l) {
    if (As) return e(t, l);
    As = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (As = !1, (Ha !== null || Ba !== null) && (Yu(), Ha && (t = Ha, e = Ba, Ba = Ha = null, Ho(t), e)))
        for (t = 0; t < e.length; t++) Ho(e[t]);
    }
  }
  function zn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[mt] || null;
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
        r(231, t, typeof l)
      );
    return l;
  }
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), zs = !1;
  if (ol)
    try {
      var Cn = {};
      Object.defineProperty(Cn, "passive", {
        get: function() {
          zs = !0;
        }
      }), window.addEventListener("test", Cn, Cn), window.removeEventListener("test", Cn, Cn);
    } catch {
      zs = !1;
    }
  var Al = null, Cs = null, qi = null;
  function Lo() {
    if (qi) return qi;
    var e, t = Cs, l = t.length, a, n = "value" in Al ? Al.value : Al.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return qi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Gi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Qi() {
    return !0;
  }
  function Yo() {
    return !1;
  }
  function rt(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var o in e)
        e.hasOwnProperty(o) && (l = e[o], this[o] = l ? l(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Qi : Yo, this.isPropagationStopped = Yo, this;
    }
    return k(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Qi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Qi);
      },
      persist: function() {
      },
      isPersistent: Qi
    }), t;
  }
  var zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Xi = rt(zl), wn = k({}, zl, { view: 0, detail: 0 }), e0 = rt(wn), ws, Ds, Dn, Vi = k({}, wn, {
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
    getModifierState: Rs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Dn && (Dn && e.type === "mousemove" ? (ws = e.screenX - Dn.screenX, Ds = e.screenY - Dn.screenY) : Ds = ws = 0, Dn = e), ws);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ds;
    }
  }), qo = rt(Vi), t0 = k({}, Vi, { dataTransfer: 0 }), l0 = rt(t0), a0 = k({}, wn, { relatedTarget: 0 }), _s = rt(a0), n0 = k({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), i0 = rt(n0), u0 = k({}, zl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), s0 = rt(u0), c0 = k({}, zl, { data: 0 }), Go = rt(c0), r0 = {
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
  }, o0 = {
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
  }, f0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function d0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = f0[e]) ? !!t[e] : !1;
  }
  function Rs() {
    return d0;
  }
  var m0 = k({}, wn, {
    key: function(e) {
      if (e.key) {
        var t = r0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Gi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? o0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rs,
    charCode: function(e) {
      return e.type === "keypress" ? Gi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Gi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), h0 = rt(m0), v0 = k({}, Vi, {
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
  }), Qo = rt(v0), g0 = k({}, zl, { submitter: 0 }), p0 = rt(g0), y0 = k({}, wn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rs
  }), b0 = rt(y0), x0 = k({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), S0 = rt(x0), j0 = k({}, Vi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), N0 = rt(j0), E0 = k({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), T0 = rt(E0), O0 = [9, 13, 27, 32], Us = ol && "CompositionEvent" in window, _n = null;
  ol && "documentMode" in document && (_n = document.documentMode);
  var M0 = ol && "TextEvent" in window && !_n, Xo = ol && (!Us || _n && 8 < _n && 11 >= _n), Vo = " ", Zo = !1;
  function Ko(e, t) {
    switch (e) {
      case "keyup":
        return O0.indexOf(t.keyCode) !== -1;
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
  function Jo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var La = !1;
  function A0(e, t) {
    switch (e) {
      case "compositionend":
        return Jo(t);
      case "keypress":
        return t.which !== 32 ? null : (Zo = !0, Vo);
      case "textInput":
        return e = t.data, e === Vo && Zo ? null : e;
      default:
        return null;
    }
  }
  function z0(e, t) {
    if (La)
      return e === "compositionend" || !Us && Ko(e, t) ? (e = Lo(), qi = Cs = Al = null, La = !1, e) : null;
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
        return Xo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var C0 = {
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
  function ko(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!C0[e.type] : t === "textarea";
  }
  function Fo(e, t, l, a) {
    Ha ? Ba ? Ba.push(a) : Ba = [a] : Ha = a, t = Zu(t, "onChange"), 0 < t.length && (l = new Xi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var Rn = null, Un = null;
  function w0(e) {
    Bm(e, 0);
  }
  function Zi(e) {
    var t = An(e);
    if (Co(t)) return e;
  }
  function Wo(e, t) {
    if (e === "change") return t;
  }
  var $o = !1;
  if (ol) {
    var Hs;
    if (ol) {
      var Bs = "oninput" in document;
      if (!Bs) {
        var Io = document.createElement("div");
        Io.setAttribute("oninput", "return;"), Bs = typeof Io.oninput == "function";
      }
      Hs = Bs;
    } else Hs = !1;
    $o = Hs && (!document.documentMode || 9 < document.documentMode);
  }
  function Po() {
    Rn && (Rn.detachEvent("onpropertychange", ef), Un = Rn = null);
  }
  function ef(e) {
    if (e.propertyName === "value" && Zi(Un)) {
      var t = [];
      Fo(
        t,
        Un,
        e,
        Ms(e)
      ), Bo(w0, t);
    }
  }
  function D0(e, t, l) {
    e === "focusin" ? (Po(), Rn = t, Un = l, Rn.attachEvent("onpropertychange", ef)) : e === "focusout" && Po();
  }
  function _0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Zi(Un);
  }
  function R0(e, t) {
    if (e === "click") return Zi(t);
  }
  function U0(e, t) {
    if (e === "input" || e === "change")
      return Zi(t);
  }
  function H0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Nt = typeof Object.is == "function" ? Object.is : H0;
  function Hn(e, t) {
    if (Nt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!gs.call(t, n) || !Nt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ls(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function tf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function lf(e, t) {
    var l = tf(e);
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
      l = tf(l);
    }
  }
  function af(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? af(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function nf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ls(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Ls(e.document);
    }
    return t;
  }
  function Ys(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var B0 = ol && "documentMode" in document && 11 >= document.documentMode, Ya = null, qs = null, Bn = null, Gs = !1;
  function uf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Gs || Ya == null || Ya !== Ls(a) || (a = Ya, "selectionStart" in a && Ys(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Bn && Hn(Bn, a) || (Bn = a, a = Zu(qs, "onSelect"), 0 < a.length && (t = new Xi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Ya)));
  }
  function na(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var qa = {
    animationend: na("Animation", "AnimationEnd"),
    animationiteration: na("Animation", "AnimationIteration"),
    animationstart: na("Animation", "AnimationStart"),
    transitionrun: na("Transition", "TransitionRun"),
    transitionstart: na("Transition", "TransitionStart"),
    transitioncancel: na("Transition", "TransitionCancel"),
    transitionend: na("Transition", "TransitionEnd")
  }, Qs = {}, sf = {};
  ol && (sf = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function ia(e) {
    if (Qs[e]) return Qs[e];
    if (!qa[e]) return e;
    var t = qa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in sf)
        return Qs[e] = t[l];
    return e;
  }
  var cf = ia("animationend"), rf = ia("animationiteration"), of = ia("animationstart"), L0 = ia("transitionrun"), Y0 = ia("transitionstart"), q0 = ia("transitioncancel"), ff = ia("transitionend"), df = /* @__PURE__ */ new Map(), Xs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xs.push("scrollEnd");
  function qt(e, t) {
    df.set(e, t), aa(t, [e]);
  }
  var G0 = 0;
  function fl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Vt.identifierPrefix;
    var l = G0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function mf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = sn;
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
  function dl(e, t) {
    return e = mf(e), t = mf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Ki = typeof reportError == "function" ? reportError : function(e) {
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
  }, wt = [], Ga = 0, Vs = 0;
  function Ji() {
    for (var e = Ga, t = Vs = Ga = 0; t < e; ) {
      var l = wt[t];
      wt[t++] = null;
      var a = wt[t];
      wt[t++] = null;
      var n = wt[t];
      wt[t++] = null;
      var i = wt[t];
      if (wt[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && hf(l, n, i);
    }
  }
  function ki(e, t, l, a) {
    wt[Ga++] = e, wt[Ga++] = t, wt[Ga++] = l, wt[Ga++] = a, Vs |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Zs(e, t, l, a) {
    return ki(e, t, l, a), Fi(e);
  }
  function ua(e, t) {
    return ki(e, null, null, t), Fi(e);
  }
  function hf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - St(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Fi(e) {
    if (50 < ii)
      throw ii = 0, Lu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Qa = {};
  function Q0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ht(e, t, l, a) {
    return new Q0(e, t, l, a);
  }
  function Ks(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ml(e, t) {
    var l = e.alternate;
    return l === null ? (l = ht(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function vf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Wi(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") Ks(a) && (s = 1);
    else if (typeof a == "string")
      s = gp(
        e,
        l,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case oe:
          return e = ht(31, l, t, n), e.elementType = oe, e.lanes = i, e;
        case ee:
          return sa(l.children, n, i, t);
        case ue:
          s = 8, n |= 24;
          break;
        case ve:
          return e = ht(12, l, t, n | 2), e.elementType = ve, e.lanes = i, e;
        case U:
          return e = ht(13, l, t, n), e.elementType = U, e.lanes = i, e;
        case Z:
          return e = ht(19, l, t, n), e.elementType = Z, e.lanes = i, e;
        case ne:
        case v:
          return e = n | 32, e = ht(30, l, t, e), e.elementType = v, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Q:
                s = 10;
                break e;
              case I:
                s = 9;
                break e;
              case w:
                s = 11;
                break e;
              case b:
                s = 14;
                break e;
              case V:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = ht(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function sa(e, t, l, a) {
    return e = ht(7, e, a, t), e.lanes = l, e;
  }
  function Js(e, t, l) {
    return e = ht(6, e, null, t), e.lanes = l, e;
  }
  function gf(e) {
    var t = ht(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ks(e, t, l) {
    return t = ht(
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
  var pf = /* @__PURE__ */ new WeakMap();
  function Dt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = pf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: ro(t)
      }, pf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ro(t)
    };
  }
  var Xa = [], Va = 0, $i = null, Ln = 0, _t = [], Rt = 0, Cl = null, Ft = 1, Wt = "";
  function hl(e, t) {
    Xa[Va++] = Ln, Xa[Va++] = $i, $i = e, Ln = t;
  }
  function yf(e, t, l) {
    _t[Rt++] = Ft, _t[Rt++] = Wt, _t[Rt++] = Cl, Cl = e;
    var a = Ft;
    e = Wt;
    var n = 32 - St(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - St(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, Ft = 1 << 32 - St(t) + n | l << n | a, Wt = i + e;
    } else
      Ft = 1 << i | l << n | a, Wt = e;
  }
  function Ii(e) {
    e.return !== null && (hl(e, 1), yf(e, 1, 0));
  }
  function Fs(e) {
    for (; e === $i; )
      $i = Xa[--Va], Xa[Va] = null, Ln = Xa[--Va], Xa[Va] = null;
    for (; e === Cl; )
      Cl = _t[--Rt], _t[Rt] = null, Wt = _t[--Rt], _t[Rt] = null, Ft = _t[--Rt], _t[Rt] = null;
  }
  function bf(e, t) {
    _t[Rt++] = Ft, _t[Rt++] = Wt, _t[Rt++] = Cl, Ft = t.id, Wt = t.overflow, Cl = e;
  }
  var $e = null, Le = null, Se = !1, wl = null, Ut = !1, Ws = Error(r(519));
  function Dl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Yn(Dt(t, e)), Ws;
  }
  function xf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[tt] = e, t[mt] = a, l) {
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
        for (l = 0; l < si.length; l++)
          Te(si[l], t);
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
        Te("invalid", t), wo(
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
        Te("invalid", t), _o(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Gm(t.textContent, l) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = kt), t = !0) : t = !1, t || Dl(e, !0);
  }
  function Pi(e) {
    for ($e = e.return; $e; )
      switch ($e.tag) {
        case 5:
        case 31:
        case 13:
          Ut = !1;
          return;
        case 27:
        case 3:
          Ut = !0;
          return;
        default:
          $e = $e.return;
      }
  }
  function Za(e) {
    if (e !== $e) return !1;
    if (!Se) return Pi(e), Se = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Or(e.type, e.memoizedProps)), l = !l), l && Le && Dl(e), Pi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = uh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = uh(e);
    } else
      t === 27 ? (t = Le, kl(e.type) ? (e = Ur, Ur = null, Le = e) : Le = t) : Le = $e ? Bt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    Le = $e = null, Se = !1;
  }
  function $s() {
    var e = wl;
    return e !== null && (pt === null ? pt = e : pt.push.apply(
      pt,
      e
    ), wl = null), e;
  }
  function Yn(e) {
    wl === null ? wl = [e] : wl.push(e);
  }
  var Is = Kt(null), ra = null, vl = null;
  function _l(e, t, l) {
    Be(Is, t._currentValue), t._currentValue = l;
  }
  function gl(e) {
    e._currentValue = Is.current, et(Is);
  }
  function eu(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Ps(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var o = i;
          i = n;
          for (var h = 0; h < t.length; h++)
            if (o.context === t[h]) {
              i.lanes |= l, o = i.alternate, o !== null && (o.lanes |= l), eu(
                i.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          i = o.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(r(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), eu(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), eu(
          n.return,
          l,
          e
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function oa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(r(387));
        if (s = s.memoizedProps, s !== null) {
          var o = n.type;
          Nt(n.pendingProps.value, s.value) || (e !== null ? e.push(o) : e = [o]);
        }
      } else if (n === Mi.current) {
        if (s = n.alternate, s === null) throw Error(r(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(pn) : e = [pn]);
      }
      n = n.return;
    }
    return e !== null && Ps(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function tu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Nt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function fa(e) {
    ra = e, vl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function lt(e) {
    return Sf(ra, e);
  }
  function lu(e, t) {
    return ra === null && fa(e), Sf(e, t);
  }
  function Sf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, vl === null) {
      if (e === null) throw Error(r(308));
      vl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else vl = vl.next = t;
    return l;
  }
  var X0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, V0 = c.unstable_scheduleCallback, Z0 = c.unstable_NormalPriority, Ze = {
    $$typeof: Q,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ec() {
    return {
      controller: new X0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function qn(e) {
    e.refCount--, e.refCount === 0 && V0(Z0, function() {
      e.controller.abort();
    });
  }
  function jf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Gn = null;
  function K0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Qn = null, tc = 0, da = 0, Ka = null;
  function J0(e, t) {
    if (Qn === null) {
      var l = Qn = [];
      tc = 0, da = pr(), Ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return tc++, t.then(Nf, Nf), t;
  }
  function Nf() {
    if (--tc === 0 && (Gn = null, Qn !== null)) {
      Ka !== null && (Ka.status = "fulfilled");
      var e = Qn;
      Qn = null, da = 0, Ka = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function k0(e, t) {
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
  var Ef = P.S;
  P.S = function(e, t) {
    if (gm = bt(), typeof t == "object" && t !== null && typeof t.then == "function" && J0(e, t), Gn !== null)
      for (var l = fn; l !== null; )
        jf(l, Gn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = fn; a !== null; )
        jf(a, l), a = a.next;
      if (da !== 0) {
        a = Gn, a === null && (a = Gn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Ef !== null && Ef(e, t);
  };
  var ma = Kt(null);
  function lc() {
    var e = ma.current;
    return e !== null ? e : He.pooledCache;
  }
  function au(e, t) {
    t === null ? Be(ma, ma.current) : Be(ma, t.pool);
  }
  function Tf() {
    var e = lc();
    return e === null ? null : { parent: Ze._currentValue, pool: e };
  }
  var Ja = Error(r(460)), ac = Error(r(474)), nu = Error(r(542)), iu = { then: function() {
  } };
  function Of(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Mf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(kt, kt), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, zf(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(kt, kt);
        else {
          if (e = He, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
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
            throw e = t.reason, zf(e), e;
        }
        throw va = t, Ja;
    }
  }
  function ha(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (va = l, Ja) : l;
    }
  }
  var va = null;
  function Af() {
    if (va === null) throw Error(r(459));
    var e = va;
    return va = null, e;
  }
  function zf(e) {
    if (e === Ja || e === nu)
      throw Error(r(483));
  }
  var ka = null, Xn = 0;
  function uu(e) {
    var t = Xn;
    return Xn += 1, ka === null && (ka = []), Mf(ka, e, t);
  }
  function Rl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function su(e, t) {
    throw t.$$typeof === Y ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Cf(e) {
    function t(j, p) {
      if (e) {
        var E = j.deletions;
        E === null ? (j.deletions = [p], j.flags |= 16) : E.push(p);
      }
    }
    function l(j, p) {
      if (!e) return null;
      for (; p !== null; )
        t(j, p), p = p.sibling;
      return null;
    }
    function a(j) {
      for (var p = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? p.set(j.index, j) : p.set(j.key, j), j = j.sibling;
      return p;
    }
    function n(j, p) {
      return j = ml(j, p), j.index = 0, j.sibling = null, j;
    }
    function i(j, p, E) {
      return j.index = E, e ? (E = j.alternate, E !== null ? (E = E.index, E < p ? (j.flags |= 2, p) : E) : (j.flags |= 134217730, p)) : (j.flags |= 1048576, p);
    }
    function s(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function o(j, p, E, H) {
      return p === null || p.tag !== 6 ? (p = Js(E, j.mode, H), p.return = j, p) : (p = n(p, E), p.return = j, p);
    }
    function h(j, p, E, H) {
      var ie = E.type;
      return ie === ee ? (j = C(
        j,
        p,
        E.props.children,
        H,
        E.key
      ), Rl(j, E), j) : p !== null && (p.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === V && ha(ie) === p.type) ? (p = n(p, E.props), Rl(p, E), p.return = j, p) : (p = Wi(
        E.type,
        E.key,
        E.props,
        null,
        j.mode,
        H
      ), Rl(p, E), p.return = j, p);
    }
    function N(j, p, E, H) {
      return p === null || p.tag !== 4 || p.stateNode.containerInfo !== E.containerInfo || p.stateNode.implementation !== E.implementation ? (p = ks(E, j.mode, H), p.return = j, p) : (p = n(p, E.children || []), p.return = j, p);
    }
    function C(j, p, E, H, ie) {
      return p === null || p.tag !== 7 ? (p = sa(
        E,
        j.mode,
        H,
        ie
      ), p.return = j, p) : (p = n(p, E), p.return = j, p);
    }
    function B(j, p, E) {
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return p = Js(
          "" + p,
          j.mode,
          E
        ), p.return = j, p;
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ae:
            return E = Wi(
              p.type,
              p.key,
              p.props,
              null,
              j.mode,
              E
            ), Rl(E, p), E.return = j, E;
          case K:
            return p = ks(
              p,
              j.mode,
              E
            ), p.return = j, p;
          case V:
            return p = ha(p), B(j, p, E);
        }
        if (F(p) || ce(p))
          return p = sa(
            p,
            j.mode,
            E,
            null
          ), p.return = j, p;
        if (typeof p.then == "function")
          return B(j, uu(p), E);
        if (p.$$typeof === Q)
          return B(
            j,
            lu(j, p),
            E
          );
        su(j, p);
      }
      return null;
    }
    function S(j, p, E, H) {
      var ie = p !== null ? p.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return ie !== null ? null : o(j, p, "" + E, H);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case ae:
            return E.key === ie ? h(j, p, E, H) : null;
          case K:
            return E.key === ie ? N(j, p, E, H) : null;
          case V:
            return E = ha(E), S(j, p, E, H);
        }
        if (F(E) || ce(E))
          return ie !== null ? null : C(j, p, E, H, null);
        if (typeof E.then == "function")
          return S(
            j,
            p,
            uu(E),
            H
          );
        if (E.$$typeof === Q)
          return S(
            j,
            p,
            lu(j, E),
            H
          );
        su(j, E);
      }
      return null;
    }
    function T(j, p, E, H, ie) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return j = j.get(E) || null, o(p, j, "" + H, ie);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case ae:
            return j = j.get(
              H.key === null ? E : H.key
            ) || null, h(p, j, H, ie);
          case K:
            return j = j.get(
              H.key === null ? E : H.key
            ) || null, N(p, j, H, ie);
          case V:
            return H = ha(H), T(
              j,
              p,
              E,
              H,
              ie
            );
        }
        if (F(H) || ce(H))
          return j = j.get(E) || null, C(p, j, H, ie, null);
        if (typeof H.then == "function")
          return T(
            j,
            p,
            E,
            uu(H),
            ie
          );
        if (H.$$typeof === Q)
          return T(
            j,
            p,
            E,
            lu(p, H),
            ie
          );
        su(p, H);
      }
      return null;
    }
    function $(j, p, E, H) {
      for (var ie = null, Me = null, me = p, ge = p = 0, ke = null; me !== null && ge < E.length; ge++) {
        me.index > ge ? (ke = me, me = null) : ke = me.sibling;
        var Ae = S(
          j,
          me,
          E[ge],
          H
        );
        if (Ae === null) {
          me === null && (me = ke);
          break;
        }
        e && me && Ae.alternate === null && t(j, me), p = i(Ae, p, ge), Me === null ? ie = Ae : Me.sibling = Ae, Me = Ae, me = ke;
      }
      if (ge === E.length)
        return l(j, me), Se && hl(j, ge), ie;
      if (me === null) {
        for (; ge < E.length; ge++)
          me = B(j, E[ge], H), me !== null && (p = i(
            me,
            p,
            ge
          ), Me === null ? ie = me : Me.sibling = me, Me = me);
        return Se && hl(j, ge), ie;
      }
      for (me = a(me); ge < E.length; ge++)
        ke = T(
          me,
          j,
          ge,
          E[ge],
          H
        ), ke !== null && (e && (Ae = ke.alternate, Ae !== null && me.delete(Ae.key === null ? ge : Ae.key)), p = i(
          ke,
          p,
          ge
        ), Me === null ? ie = ke : Me.sibling = ke, Me = ke);
      return e && me.forEach(function(Pl) {
        return t(j, Pl);
      }), Se && hl(j, ge), ie;
    }
    function fe(j, p, E, H) {
      if (E == null) throw Error(r(151));
      for (var ie = null, Me = null, me = p, ge = p = 0, ke = null, Ae = E.next(); me !== null && !Ae.done; ge++, Ae = E.next()) {
        me.index > ge ? (ke = me, me = null) : ke = me.sibling;
        var Pl = S(j, me, Ae.value, H);
        if (Pl === null) {
          me === null && (me = ke);
          break;
        }
        e && me && Pl.alternate === null && t(j, me), p = i(Pl, p, ge), Me === null ? ie = Pl : Me.sibling = Pl, Me = Pl, me = ke;
      }
      if (Ae.done)
        return l(j, me), Se && hl(j, ge), ie;
      if (me === null) {
        for (; !Ae.done; ge++, Ae = E.next())
          Ae = B(j, Ae.value, H), Ae !== null && (p = i(Ae, p, ge), Me === null ? ie = Ae : Me.sibling = Ae, Me = Ae);
        return Se && hl(j, ge), ie;
      }
      for (me = a(me); !Ae.done; ge++, Ae = E.next())
        Ae = T(me, j, ge, Ae.value, H), Ae !== null && (e && (ke = Ae.alternate, ke !== null && me.delete(
          ke.key === null ? ge : ke.key
        )), p = i(Ae, p, ge), Me === null ? ie = Ae : Me.sibling = Ae, Me = Ae);
      return e && me.forEach(function(Ap) {
        return t(j, Ap);
      }), Se && hl(j, ge), ie;
    }
    function xe(j, p, E, H) {
      if (typeof E == "object" && E !== null && E.type === ee && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case ae:
            e: {
              for (var ie = E.key; p !== null; ) {
                if (p.key === ie) {
                  if (ie = E.type, ie === ee) {
                    if (p.tag === 7) {
                      l(
                        j,
                        p.sibling
                      ), H = n(
                        p,
                        E.props.children
                      ), Rl(H, E), H.return = j, j = H;
                      break e;
                    }
                  } else if (p.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === V && ha(ie) === p.type) {
                    l(
                      j,
                      p.sibling
                    ), H = n(p, E.props), Rl(H, E), H.return = j, j = H;
                    break e;
                  }
                  l(j, p);
                  break;
                } else t(j, p);
                p = p.sibling;
              }
              E.type === ee ? (H = sa(
                E.props.children,
                j.mode,
                H,
                E.key
              ), Rl(H, E), H.return = j, j = H) : (H = Wi(
                E.type,
                E.key,
                E.props,
                null,
                j.mode,
                H
              ), Rl(H, E), H.return = j, j = H);
            }
            return s(j);
          case K:
            e: {
              for (ie = E.key; p !== null; ) {
                if (p.key === ie)
                  if (p.tag === 4 && p.stateNode.containerInfo === E.containerInfo && p.stateNode.implementation === E.implementation) {
                    l(
                      j,
                      p.sibling
                    ), H = n(p, E.children || []), H.return = j, j = H;
                    break e;
                  } else {
                    l(j, p);
                    break;
                  }
                else t(j, p);
                p = p.sibling;
              }
              H = ks(E, j.mode, H), H.return = j, j = H;
            }
            return s(j);
          case V:
            return E = ha(E), xe(
              j,
              p,
              E,
              H
            );
        }
        if (F(E))
          return $(
            j,
            p,
            E,
            H
          );
        if (ce(E)) {
          if (ie = ce(E), typeof ie != "function") throw Error(r(150));
          return E = ie.call(E), fe(
            j,
            p,
            E,
            H
          );
        }
        if (typeof E.then == "function")
          return xe(
            j,
            p,
            uu(E),
            H
          );
        if (E.$$typeof === Q)
          return xe(
            j,
            p,
            lu(j, E),
            H
          );
        su(j, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, p !== null && p.tag === 6 ? (l(j, p.sibling), H = n(p, E), H.return = j, j = H) : (l(j, p), H = Js(E, j.mode, H), H.return = j, j = H), s(j)) : l(j, p);
    }
    return function(j, p, E, H) {
      try {
        Xn = 0;
        var ie = xe(
          j,
          p,
          E,
          H
        );
        return ka = null, ie;
      } catch (me) {
        if (me === Ja || me === nu) throw me;
        var Me = ht(29, me, null, j.mode);
        return Me.lanes = H, Me.return = j, Me;
      }
    };
  }
  var ga = Cf(!0), wf = Cf(!1), Ul = !1;
  function nc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ic(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Hl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Bl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ce & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Fi(e), hf(e, null, l), t;
    }
    return ki(e, a, t, l), Fi(e);
  }
  function Vn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, po(e, l);
    }
  }
  function uc(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, l = l.next;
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
  var sc = !1;
  function Zn() {
    if (sc) {
      var e = Ka;
      if (e !== null) throw e;
    }
  }
  function Kn(e, t, l, a) {
    sc = !1;
    var n = e.updateQueue;
    Ul = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var h = o, N = h.next;
      h.next = null, s === null ? i = N : s.next = N, s = h;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, o = C.lastBaseUpdate, o !== s && (o === null ? C.firstBaseUpdate = N : o.next = N, C.lastBaseUpdate = h));
    }
    if (i !== null) {
      var B = n.baseState;
      s = 0, C = N = h = null, o = i;
      do {
        var S = o.lane & -536870913, T = S !== o.lane;
        if (T ? (Oe & S) === S : (a & S) === S) {
          S !== 0 && S === da && (sc = !0), C !== null && (C = C.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          e: {
            var $ = e, fe = o;
            S = t;
            var xe = l;
            switch (fe.tag) {
              case 1:
                if ($ = fe.payload, typeof $ == "function") {
                  B = $.call(xe, B, S);
                  break e;
                }
                B = $;
                break e;
              case 3:
                $.flags = $.flags & -65537 | 128;
              case 0:
                if ($ = fe.payload, S = typeof $ == "function" ? $.call(xe, B, S) : $, S == null) break e;
                B = k({}, B, S);
                break e;
              case 2:
                Ul = !0;
            }
          }
          S = o.callback, S !== null && (e.flags |= 64, T && (e.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [S] : T.push(S));
        } else
          T = {
            lane: S,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, C === null ? (N = C = T, h = B) : C = C.next = T, s |= S;
        if (o = o.next, o === null) {
          if (o = n.shared.pending, o === null)
            break;
          T = o, o = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      C === null && (h = B), n.baseState = h, n.firstBaseUpdate = N, n.lastBaseUpdate = C, i === null && (n.shared.lanes = 0), Vl |= s, e.lanes = s, e.memoizedState = B;
    }
  }
  function Df(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function _f(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Df(l[e], t);
  }
  var Ll = Kt(null), cu = Kt(0);
  function Rf(e, t) {
    e = Sl, Be(cu, e), Be(Ll, t), Sl = e | t.baseLanes;
  }
  function cc() {
    Be(cu, Sl), Be(Ll, Ll.current);
  }
  function rc() {
    Sl = cu.current, et(Ll), et(cu);
  }
  var at = Kt(null), ct = null;
  function Yl(e) {
    var t = e.alternate;
    Be(nt, nt.current & 1), Be(at, e), ct === null && (t === null || Ll.current !== null || t.memoizedState !== null) && (ct = e);
  }
  function oc(e) {
    Be(nt, nt.current), Be(at, e), ct === null && (ct = e);
  }
  function Uf(e) {
    e.tag === 22 ? (Be(nt, nt.current), Be(at, e), ct === null && (ct = e)) : ql();
  }
  function ql() {
    Be(nt, nt.current), Be(at, at.current);
  }
  function Et(e) {
    et(at), ct === e && (ct = null), et(nt);
  }
  var nt = Kt(0);
  function Jn(e, t) {
    Be(at, at.current), Be(nt, t);
  }
  function fc(e) {
    et(nt), et(at), ct === e && (ct = null);
  }
  function ru(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || _r(l) || Rr(l)))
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
  var pl = 0, be = null, Ue = null, Ke = null, ou = !1, Fa = !1, pa = !1, fu = 0, kn = 0, Wa = null, F0 = 0;
  function Qe() {
    throw Error(r(321));
  }
  function dc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Nt(e[l], t[l])) return !1;
    return !0;
  }
  function mc(e, t, l, a, n, i) {
    return pl = i, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, P.H = e === null || e.memoizedState === null ? yd : bd, pa = !1, i = l(a, n), pa = !1, Fa && (i = Bf(
      t,
      l,
      a,
      n
    )), Hf(e), i;
  }
  function Hf(e) {
    P.H = yu;
    var t = Ue !== null && Ue.next !== null;
    if (pl = 0, Ke = Ue = be = null, ou = !1, kn = 0, Wa = null, t) throw Error(r(300));
    e === null || Je || (e = e.dependencies, e !== null && tu(e) && (Je = !0));
  }
  function Bf(e, t, l, a) {
    be = e;
    var n = 0;
    do {
      if (Fa && (Wa = null), kn = 0, Fa = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Ke = Ue = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      P.H = ag, i = t(l, a);
    } while (Fa);
    return i;
  }
  function W0() {
    var e = P.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Fn(t) : t, e = e.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function hc() {
    var e = fu !== 0;
    return fu = 0, e;
  }
  function vc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function gc(e) {
    if (ou) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      ou = !1;
    }
    pl = 0, Ke = Ue = be = null, Fa = !1, kn = fu = 0, Wa = null;
  }
  function ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ke === null ? be.memoizedState = Ke = e : Ke = Ke.next = e, Ke;
  }
  function Ve() {
    if (Ue === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = Ke === null ? be.memoizedState : Ke.next;
    if (t !== null)
      Ke = t, Ue = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(r(467)) : Error(r(310));
      Ue = e, e = {
        memoizedState: Ue.memoizedState,
        baseState: Ue.baseState,
        baseQueue: Ue.baseQueue,
        queue: Ue.queue,
        next: null
      }, Ke === null ? be.memoizedState = Ke = e : Ke = Ke.next = e;
    }
    return Ke;
  }
  function du() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fn(e) {
    var t = kn;
    return kn += 1, Wa === null && (Wa = []), e = Mf(Wa, e, t), t = be, (Ke === null ? t.memoizedState : Ke.next) === null && (t = t.alternate, P.H = t === null || t.memoizedState === null ? yd : bd), e;
  }
  function mu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Fn(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === Q) return lt(e);
    }
    throw Error(r(438, String(e)));
  }
  function pc(e) {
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
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = du(), be.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = pe;
    return t.index++, l;
  }
  function yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function hu(e) {
    var t = Ve();
    return yc(t, Ue, e);
  }
  function yc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var o = s = null, h = null, N = t, C = !1;
      do {
        var B = N.lane & -536870913;
        if (B !== N.lane ? (Oe & B) === B : (pl & B) === B) {
          var S = N.revertLane;
          if (S === 0)
            h !== null && (h = h.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), B === da && (C = !0);
          else if ((pl & S) === S) {
            N = N.next, S === da && (C = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, h === null ? (o = h = B, s = i) : h = h.next = B, be.lanes |= S, Vl |= S;
          B = N.action, pa && l(i, B), i = N.hasEagerState ? N.eagerState : l(i, B);
        } else
          S = {
            lane: B,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, h === null ? (o = h = S, s = i) : h = h.next = S, be.lanes |= B, Vl |= B;
        N = N.next;
      } while (N !== null && N !== t);
      if (h === null ? s = i : h.next = o, !Nt(i, e.memoizedState) && (Je = !0, C && (l = Ka, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = h, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function bc(e) {
    var t = Ve(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Nt(i, t.memoizedState) || (Je = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Lf(e, t, l) {
    var a = be, n = Ve(), i = Se;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var s = !Nt(
      (Ue || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, Je = !0), n = n.queue, jc(Gf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || Ke !== null && (Ke.memoizedState.tag & 1) !== 0, $a(
      e ? 9 : 8,
      { destroy: void 0 },
      qf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, He === null) throw Error(r(349));
      i || (pl & 127) !== 0 || Yf(a, t, l);
    }
    return l;
  }
  function Yf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = be.updateQueue, t === null ? (t = du(), be.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function qf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Qf(t) && Xf(e);
  }
  function Gf(e, t, l) {
    return l(function() {
      Qf(t) && Xf(e);
    });
  }
  function Qf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Nt(e, l);
    } catch {
      return !0;
    }
  }
  function Xf(e) {
    var t = ua(e, 2);
    t !== null && yt(t, e, 2);
  }
  function xc(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), pa) {
        Ml(!0);
        try {
          l();
        } finally {
          Ml(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yl,
      lastRenderedState: e
    }, t;
  }
  function Vf(e, t, l, a) {
    return e.baseState = l, yc(
      e,
      Ue,
      typeof a == "function" ? a : yl
    );
  }
  function $0(e, t, l, a, n) {
    if (pu(e)) throw Error(r(485));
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
        then: function(s) {
          i.listeners.push(s);
        }
      };
      P.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Zf(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Zf(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = P.T, s = {};
      s.types = i !== null ? i.types : null, P.T = s;
      try {
        var o = l(n, a), h = P.S;
        h !== null && h(s, o), Kf(e, t, o);
      } catch (N) {
        Sc(e, t, N);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), P.T = i;
      }
    } else
      try {
        i = l(n, a), Kf(e, t, i);
      } catch (N) {
        Sc(e, t, N);
      }
  }
  function Kf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Jf(e, t, a);
      },
      function(a) {
        return Sc(e, t, a);
      }
    ) : Jf(e, t, l);
  }
  function Jf(e, t, l) {
    t.status = "fulfilled", t.value = l, kf(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Zf(e, l)));
  }
  function Sc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, kf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function kf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Ff(e, t) {
    return t;
  }
  function Wf(e, t) {
    if (Se) {
      var l = He.formState;
      if (l !== null) {
        e: {
          var a = be;
          if (Se) {
            if (Le) {
              t: {
                for (var n = Le, i = Ut; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = Bt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Le = Bt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Dl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = ot(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ff,
      lastRenderedState: t
    }, l.queue = a, l = vd.bind(
      null,
      be,
      a
    ), a.dispatch = l, a = xc(!1), i = Mc.bind(
      null,
      be,
      !1,
      a.queue
    ), a = ot(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = $0.bind(
      null,
      be,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function $f(e) {
    var t = Ve();
    return If(t, Ue, e);
  }
  function If(e, t, l) {
    if (t = yc(
      e,
      t,
      Ff
    )[0], e = hu(yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Fn(t);
      } catch (s) {
        throw s === Ja ? nu : s;
      }
    else a = t;
    t = Ve();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (be.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      I0.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function I0(e, t) {
    e.action = t;
  }
  function Pf(e) {
    var t = Ve(), l = Ue;
    if (l !== null)
      return If(t, l, e);
    Ve(), t = t.memoizedState, l = Ve();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function $a(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = be.updateQueue, t === null && (t = du(), be.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function ed() {
    return Ve().memoizedState;
  }
  function vu(e, t, l, a) {
    var n = ot();
    be.flags |= e, n.memoizedState = $a(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function gu(e, t, l, a) {
    var n = Ve();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ue !== null && a !== null && dc(a, Ue.memoizedState.deps) ? n.memoizedState = $a(t, i, l, a) : (be.flags |= e, n.memoizedState = $a(
      1 | t,
      i,
      l,
      a
    ));
  }
  function td(e, t) {
    vu(8390656, 8, e, t);
  }
  function jc(e, t) {
    gu(2048, 8, e, t);
  }
  function P0(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = du(), be.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function ld(e) {
    var t = Ve().memoizedState;
    return P0({ ref: t, nextImpl: e }), function() {
      if ((Ce & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ad(e, t) {
    return gu(4, 2, e, t);
  }
  function nd(e, t) {
    return gu(4, 4, e, t);
  }
  function id(e, t) {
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
  function ud(e, t, l) {
    l = l != null ? l.concat([e]) : null, gu(4, 4, id.bind(null, t, e), l);
  }
  function Nc() {
  }
  function sd(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && dc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function cd(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && dc(t, a[1]))
      return a[0];
    if (a = e(), pa) {
      Ml(!0);
      try {
        e();
      } finally {
        Ml(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Ec(e, t, l) {
    return l === void 0 || (pl & 1073741824) !== 0 && (Oe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = ym(), be.lanes |= e, Vl |= e, l);
  }
  function rd(e, t, l, a) {
    return Nt(l, t) ? l : Ll.current !== null ? (e = Ec(e, l, a), Nt(e, t) || (Je = !0), e) : (pl & 106) === 0 || (pl & 1073741824) !== 0 && (Oe & 261930) === 0 ? (Je = !0, e.memoizedState = l) : (e = ym(), be.lanes |= e, Vl |= e, t);
  }
  function od(e, t, l, a, n) {
    var i = he.p;
    he.p = i !== 0 && 8 > i ? i : 8;
    var s = P.T, o = {};
    o.types = s !== null ? s.types : null, P.T = o, Mc(e, !1, t, l);
    try {
      var h = n(), N = P.S;
      if (N !== null && N(o, h), h !== null && typeof h == "object" && typeof h.then == "function") {
        var C = k0(
          h,
          a
        );
        Wn(
          e,
          t,
          C,
          At(e)
        );
      } else
        Wn(
          e,
          t,
          a,
          At(e)
        );
    } catch (B) {
      Wn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: B },
        At()
      );
    } finally {
      he.p = i, s !== null && o.types !== null && (s.types = o.types), P.T = s;
    }
  }
  function eg() {
  }
  function Tc(e, t, l, a) {
    if (e.tag !== 5) throw Error(r(476));
    var n = fd(e).queue;
    od(
      e,
      n,
      t,
      Yt,
      l === null ? eg : function() {
        return dd(e), l(a);
      }
    );
  }
  function fd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Yt,
      baseState: Yt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: Yt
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
        lastRenderedReducer: yl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function dd(e) {
    var t = fd(e);
    t.next === null && (t = e.alternate.memoizedState), Wn(
      e,
      t.next.queue,
      {},
      At()
    );
  }
  function Oc() {
    return lt(pn);
  }
  function md() {
    return Ve().memoizedState;
  }
  function hd() {
    return Ve().memoizedState;
  }
  function tg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = At();
          e = Hl(l);
          var a = Bl(t, e, l);
          a !== null && (yt(a, t, l), Vn(a, t, l)), t = { cache: ec() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function lg(e, t, l) {
    var a = At();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e) ? gd(t, l) : (l = Zs(e, t, l, a), l !== null && (yt(l, e, a), pd(l, t, a)));
  }
  function vd(e, t, l) {
    var a = At();
    Wn(e, t, l, a);
  }
  function Wn(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (pu(e)) gd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, o = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = o, Nt(o, s))
            return ki(e, t, n, 0), He === null && Ji(), !1;
        } catch {
        }
      if (l = Zs(e, t, n, a), l !== null)
        return yt(l, e, a), pd(l, t, a), !0;
    }
    return !1;
  }
  function Mc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: pr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e)) {
      if (t) throw Error(r(479));
    } else
      t = Zs(
        e,
        l,
        a,
        2
      ), t !== null && yt(t, e, 2);
  }
  function pu(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function gd(e, t) {
    Fa = ou = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function pd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, po(e, l);
    }
  }
  var yu = {
    readContext: lt,
    use: mu,
    useCallback: Qe,
    useContext: Qe,
    useEffect: Qe,
    useImperativeHandle: Qe,
    useLayoutEffect: Qe,
    useInsertionEffect: Qe,
    useMemo: Qe,
    useReducer: Qe,
    useRef: Qe,
    useState: Qe,
    useDebugValue: Qe,
    useDeferredValue: Qe,
    useTransition: Qe,
    useSyncExternalStore: Qe,
    useId: Qe,
    useHostTransitionStatus: Qe,
    useFormState: Qe,
    useActionState: Qe,
    useOptimistic: Qe,
    useMemoCache: Qe,
    useCacheRefresh: Qe,
    useEffectEvent: Qe
  }, yd = {
    readContext: lt,
    use: mu,
    useCallback: function(e, t) {
      return ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: lt,
    useEffect: td,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, vu(
        4194308,
        4,
        id.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return vu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      vu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = ot();
      t = t === void 0 ? null : t;
      var a = e();
      if (pa) {
        Ml(!0);
        try {
          e();
        } finally {
          Ml(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ot();
      if (l !== void 0) {
        var n = l(t);
        if (pa) {
          Ml(!0);
          try {
            l(t);
          } finally {
            Ml(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = lg.bind(
        null,
        be,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = xc(e);
      var t = e.queue, l = vd.bind(null, be, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Nc,
    useDeferredValue: function(e, t) {
      var l = ot();
      return Ec(l, e, t);
    },
    useTransition: function() {
      var e = xc(!1);
      return e = od.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = be, n = ot();
      if (Se) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), He === null)
          throw Error(r(349));
        (Oe & 127) !== 0 || Yf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, td(Gf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        qf.bind(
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
      var e = ot(), t = He.identifierPrefix;
      if (Se) {
        var l = Wt, a = Ft;
        l = (a & ~(1 << 32 - St(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = fu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = F0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Oc,
    useFormState: Wf,
    useActionState: Wf,
    useOptimistic: function(e) {
      var t = ot();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Mc.bind(
        null,
        be,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: pc,
    useCacheRefresh: function() {
      return ot().memoizedState = tg.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ce & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, bd = {
    readContext: lt,
    use: mu,
    useCallback: sd,
    useContext: lt,
    useEffect: jc,
    useImperativeHandle: ud,
    useInsertionEffect: ad,
    useLayoutEffect: nd,
    useMemo: cd,
    useReducer: hu,
    useRef: ed,
    useState: function() {
      return hu(yl);
    },
    useDebugValue: Nc,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return rd(
        l,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = hu(yl)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : Fn(e),
        t
      ];
    },
    useSyncExternalStore: Lf,
    useId: md,
    useHostTransitionStatus: Oc,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Vf(l, Ue, e, t);
    },
    useMemoCache: pc,
    useCacheRefresh: hd,
    useEffectEvent: ld
  }, ag = {
    readContext: lt,
    use: mu,
    useCallback: sd,
    useContext: lt,
    useEffect: jc,
    useImperativeHandle: ud,
    useInsertionEffect: ad,
    useLayoutEffect: nd,
    useMemo: cd,
    useReducer: bc,
    useRef: ed,
    useState: function() {
      return bc(yl);
    },
    useDebugValue: Nc,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return Ue === null ? Ec(l, e, t) : rd(
        l,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = bc(yl)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : Fn(e),
        t
      ];
    },
    useSyncExternalStore: Lf,
    useId: md,
    useHostTransitionStatus: Oc,
    useFormState: Pf,
    useActionState: Pf,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Ue !== null ? Vf(l, Ue, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: pc,
    useCacheRefresh: hd,
    useEffectEvent: ld
  };
  function Ac(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : k({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var zc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = At(), n = Hl(a);
      n.payload = t, l != null && (n.callback = l), t = Bl(e, n, a), t !== null && (yt(t, e, a), Vn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = At(), n = Hl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Bl(e, n, a), t !== null && (yt(t, e, a), Vn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = At(), a = Hl(l);
      a.tag = 2, t != null && (a.callback = t), t = Bl(e, a, l), t !== null && (yt(t, e, l), Vn(t, e, l));
    }
  };
  function xd(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Hn(l, a) || !Hn(n, i) : !0;
  }
  function Sd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && zc.enqueueReplaceState(t, t.state, null);
  }
  function ya(e, t) {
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
  function jd(e) {
    Ki(e);
  }
  function Nd(e) {
    console.error(e);
  }
  function Ed(e) {
    Ki(e);
  }
  function bu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Td(e, t, l) {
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
  function Cc(e, t, l) {
    return l = Hl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      bu(e, t);
    }, l;
  }
  function Od(e) {
    return e = Hl(e), e.tag = 3, e;
  }
  function Md(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Td(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Td(t, l, a), typeof n != "function" && (Zl === null ? Zl = /* @__PURE__ */ new Set([this]) : Zl.add(this));
      var o = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function ng(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && oa(
        t,
        l,
        n,
        !0
      ), l = at.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ct === null ? qu() : l.alternate === null && Xe === 0 && (Xe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === iu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), hr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === iu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), hr(e, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return hr(e, a, n), qu(), !1;
    }
    if (Se)
      return t = at.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Ws && (e = Error(r(422), { cause: a }), Yn(Dt(e, l)))) : (a !== Ws && (t = Error(r(423), {
        cause: a
      }), Yn(
        Dt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Dt(a, l), n = Cc(
        e.stateNode,
        a,
        n
      ), uc(e, n), Xe !== 4 && (Xe = 2)), !1;
    var i = Error(r(520), { cause: a });
    if (i = Dt(i, l), ni === null ? ni = [i] : ni.push(i), Xe !== 4 && (Xe = 2), t === null) return !0;
    a = Dt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Cc(l.stateNode, a, e), uc(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Zl === null || !Zl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Od(n), Md(
              n,
              e,
              l,
              a
            ), uc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var wc = Error(r(461)), Je = !1;
  function Fe(e, t, l, a) {
    t.child = e === null ? wf(t, null, l, a) : ga(
      t,
      e.child,
      l,
      a
    );
  }
  function Ad(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var o in a)
        o !== "ref" && (s[o] = a[o]);
    } else s = a;
    return fa(t), a = mc(
      e,
      t,
      l,
      s,
      i,
      n
    ), o = hc(), e !== null && !Je ? (vc(e, t, n), bl(e, t, n)) : (Se && o && Ii(t), t.flags |= 1, Fe(e, t, a, n), t.child);
  }
  function zd(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !Ks(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, Cd(
        e,
        t,
        i,
        a,
        n
      )) : (e = Wi(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Yc(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Hn, l(s, a) && e.ref === t.ref)
        return bl(e, t, n);
    }
    return t.flags |= 1, e = ml(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Cd(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Hn(i, a) && e.ref === t.ref)
        if (Je = !1, t.pendingProps = a = i, Yc(e, n))
          (e.flags & 131072) !== 0 && (Je = !0);
        else
          return t.lanes = e.lanes, bl(e, t, n);
    }
    return Dc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function wd(e, t, l, a) {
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
        return Dd(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && au(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Rf(t, i) : cc(), Uf(t);
      else
        return a = t.lanes = 536870912, Dd(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (au(t, i.cachePool), Rf(t, i), ql(), t.memoizedState = null) : (e !== null && au(t, null), cc(), ql());
    return Fe(e, t, n, l), t.child;
  }
  function $n(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Dd(e, t, l, a, n) {
    var i = lc();
    return i = i === null ? null : { parent: Ze._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && au(t, null), cc(), Uf(t), e !== null && oa(e, t, a, !0), t.childLanes = n, null;
  }
  function xu(e, t) {
    return t = Su(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function _d(e, t, l) {
    return ga(t, e.child, null, l), e = xu(t, t.pendingProps), e.flags |= 2, Et(t), t.memoizedState = null, e;
  }
  function ig(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Se) {
        if (a.mode === "hidden")
          return e = xu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, $n(null, e);
        if (oc(t), (e = Le) ? (e = ih(
          e,
          Ut
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Cl !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = gf(e), l.return = t, t.child = l, $e = t, Le = null)) : e = null, e === null) throw Dl(t);
        return t.lanes = 536870912, null;
      }
      return xu(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (oc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = _d(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Je || oa(e, t, l, !1), n = (l & e.childLanes) !== 0, Je || n) {
        if (Ll.current === null) {
          if (a = He, a !== null && (s = yo(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, ua(e, s), yt(a, e, s), wc;
          qu();
        }
        t = _d(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Le = Bt(s.nextSibling), $e = t, Se = !0, wl = null, Ut = !1, e !== null && bf(t, e), t = xu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = ml(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ia(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Dc(e, t, l, a, n) {
    return fa(t), l = mc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = hc(), e !== null && !Je ? (vc(e, t, n), bl(e, t, n)) : (Se && a && Ii(t), t.flags |= 1, Fe(e, t, l, n), t.child);
  }
  function Rd(e, t, l, a, n, i) {
    return fa(t), t.updateQueue = null, l = Bf(
      t,
      a,
      l,
      n
    ), Hf(e), a = hc(), e !== null && !Je ? (vc(e, t, i), bl(e, t, i)) : (Se && a && Ii(t), t.flags |= 1, Fe(e, t, l, i), t.child);
  }
  function Ud(e, t, l, a, n) {
    if (fa(t), t.stateNode === null) {
      var i = Qa, s = l.contextType;
      typeof s == "object" && s !== null && (i = lt(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = zc, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, nc(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? lt(s) : Qa, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ac(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && zc.enqueueReplaceState(i, i.state, null), Kn(t, a, i, n), Zn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var o = t.memoizedProps, h = ya(l, o);
      i.props = h;
      var N = i.context, C = l.contextType;
      s = Qa, typeof C == "object" && C !== null && (s = lt(C));
      var B = l.getDerivedStateFromProps;
      C = typeof B == "function" || typeof i.getSnapshotBeforeUpdate == "function", o = t.pendingProps !== o, C || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o || N !== s) && Sd(
        t,
        i,
        a,
        s
      ), Ul = !1;
      var S = t.memoizedState;
      i.state = S, Kn(t, a, i, n), Zn(), N = t.memoizedState, o || S !== N || Ul ? (typeof B == "function" && (Ac(
        t,
        l,
        B,
        a
      ), N = t.memoizedState), (h = Ul || xd(
        t,
        l,
        h,
        a,
        S,
        N,
        s
      )) ? (C || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = N), i.props = a, i.state = N, i.context = s, a = h) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, ic(e, t), s = t.memoizedProps, C = ya(l, s), i.props = C, B = t.pendingProps, S = i.context, N = l.contextType, h = Qa, typeof N == "object" && N !== null && (h = lt(N)), o = l.getDerivedStateFromProps, (N = typeof o == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== B || S !== h) && Sd(
        t,
        i,
        a,
        h
      ), Ul = !1, S = t.memoizedState, i.state = S, Kn(t, a, i, n), Zn();
      var T = t.memoizedState;
      s !== B || S !== T || Ul || e !== null && e.dependencies !== null && tu(e.dependencies) ? (typeof o == "function" && (Ac(
        t,
        l,
        o,
        a
      ), T = t.memoizedState), (C = Ul || xd(
        t,
        l,
        C,
        a,
        S,
        T,
        h
      ) || e !== null && e.dependencies !== null && tu(e.dependencies)) ? (N || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, T, h), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        T,
        h
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = T), i.props = a, i.state = T, i.context = h, a = C) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, Ia(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = ga(
      t,
      e.child,
      null,
      n
    ), t.child = ga(
      t,
      null,
      l,
      n
    )) : Fe(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = bl(
      e,
      t,
      n
    ), e;
  }
  function Hd(e, t, l, a) {
    return ca(), t.flags |= 256, Fe(e, t, l, a), t.child;
  }
  var _c = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Rc(e) {
    return { baseLanes: e, cachePool: Tf() };
  }
  function Uc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Mt), e;
  }
  function Bd(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (nt.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Se) {
        if (n ? Yl(t) : ql(), (e = Le) ? (e = ih(
          e,
          Ut
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Cl !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = gf(e), l.return = t, t.child = l, $e = t, Le = null)) : e = null, e === null) throw Dl(t);
        return Rr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (ql(), n = t.mode, i = Su(
        { mode: "hidden", children: i },
        n
      ), a = sa(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = Rc(l), a.childLanes = Uc(
        e,
        s,
        l
      ), t.memoizedState = _c, $n(null, a)) : (Yl(t), Hc(t, i));
    }
    var o = e.memoizedState;
    if (o !== null) {
      var h = o.dehydrated;
      if (h !== null)
        return ug(
          e,
          t,
          i,
          s,
          a,
          h,
          o,
          l
        );
    }
    return n ? (ql(), n = a.fallback, i = t.mode, o = e.child, h = o.sibling, a = ml(o, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = o.subtreeFlags & 1206910976, h !== null ? n = ml(h, n) : (n = sa(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, $n(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Rc(l) : (i = n.cachePool, i !== null ? (o = Ze._currentValue, i = i.parent !== o ? { parent: o, pool: o } : i) : i = Tf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Uc(
      e,
      s,
      l
    ), t.memoizedState = _c, $n(e.child, a)) : (Yl(t), l = e.child, e = l.sibling, l = ml(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Hc(e, t) {
    return t = Su(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Su(e, t) {
    return e = ht(22, e, null, t), e.lanes = 0, e;
  }
  function ju(e, t, l) {
    return ga(t, e.child, null, l), e = Hc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ug(e, t, l, a, n, i, s, o) {
    if (l)
      return t.flags & 256 ? (Yl(t), t.flags &= -257, ju(
        e,
        t,
        o
      )) : t.memoizedState !== null ? (ql(), t.child = e.child, t.flags |= 128, null) : (ql(), i = n.fallback, s = t.mode, n = Su(
        { mode: "visible", children: n.children },
        s
      ), i = sa(
        i,
        s,
        o,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, ga(t, e.child, null, o), n = t.child, n.memoizedState = Rc(o), n.childLanes = Uc(
        e,
        a,
        o
      ), t.memoizedState = _c, $n(null, n));
    if (Yl(t), Rr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var h = a.dgst;
      return a = h, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, Yn({ value: n, source: null, stack: null })), ju(
        e,
        t,
        o
      );
    }
    if (Je || oa(e, t, o, !1), a = (o & e.childLanes) !== 0, Je || a) {
      if (Ll.current !== null)
        return ju(
          e,
          t,
          o
        );
      if (a = He, a !== null && (n = yo(
        a,
        o
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, ua(e, n), yt(a, e, n), wc;
      return _r(i) || qu(), ju(
        e,
        t,
        o
      );
    }
    return _r(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Le = Bt(i.nextSibling), $e = t, Se = !0, wl = null, Ut = !1, e !== null && bf(t, e), t = Hc(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Ld(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), eu(e.return, t, l);
  }
  function Yd(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && ru(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Nu(e, t, l, a, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function Bc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Lc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = nt.current;
    if (t.flags & 128)
      return Jn(t, s), null;
    var o = (s & 2) !== 0;
    if (o ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Jn(t, s), n === "backwards" && e !== null ? (Bc(e), Fe(e, t, a, l), Bc(e)) : Fe(e, t, a, l), a = Se ? Ln : 0, !o && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Ld(e, l, t);
        else if (e.tag === 19)
          Ld(e, l, t);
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
        l = Yd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Bc(t)), Nu(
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
          if (e = n.alternate, e !== null && ru(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Nu(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Nu(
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
        l = Yd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Nu(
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
  function qd(e, t, l) {
    var a = t.pendingProps;
    return _l(t, t.type, a.value), Fe(e, t, a.children, l), t.child;
  }
  function bl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Vl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (oa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, l = ml(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = ml(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Yc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && tu(e)));
  }
  function sg(e, t, l) {
    switch (t.tag) {
      case 3:
        Ai(t, t.stateNode.containerInfo), _l(t, Ze, e.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        ds(t);
        break;
      case 4:
        Ai(t, t.stateNode.containerInfo);
        break;
      case 10:
        _l(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, oc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Yl(t), t.flags |= 128, null;
          a = oa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Bd(e, t, l) : (Yl(t), e = bl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Yl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Lc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (oa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Lc(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Jn(t, nt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, wd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        _l(t, Ze, e.memoizedState.cache);
    }
    return bl(e, t, l);
  }
  function Gd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Je = !0;
      else {
        if (!Yc(e, l) && (t.flags & 128) === 0)
          return Je = !1, sg(
            e,
            t,
            l
          );
        Je = (e.flags & 131072) !== 0;
      }
    else
      Je = !1, Se && (t.flags & 1048576) !== 0 && yf(t, Ln, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ha(t.elementType), t.type = e, typeof e == "function")
            Ks(e) ? (a = ya(e, a), t.tag = 1, t = Ud(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Dc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === w) {
                t.tag = 11, t = Ad(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === b) {
                t.tag = 14, t = zd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === Q) {
                t.tag = 10, t.type = e, t = qd(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = Ne(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Dc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = ya(
          a,
          t.pendingProps
        ), Ud(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Ai(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, ic(e, t), Kn(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, _l(t, Ze, a), a !== i.cache && Ps(
            t,
            [Ze],
            l,
            !0
          ), Zn(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Hd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Dt(
                Error(r(424)),
                t
              ), Yn(n), t = Hd(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Le = Bt(e.firstChild), $e = t, Se = !0, wl = null, Ut = !0, l = wf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ca(), a === n) {
              t = bl(
                e,
                t,
                l
              );
              break e;
            }
            Fe(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ia(e, t), e === null ? (l = dh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Se || (t.stateNode = Zm(
          t.type,
          t.pendingProps,
          Tl.current,
          t
        )) : t.memoizedState = dh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ds(t), e === null && Se && (a = t.stateNode = ch(
          t.type,
          t.pendingProps,
          Tl.current
        ), $e = t, Ut = !0, n = Le, kl(t.type) ? (Ur = n, Le = Bt(a.firstChild)) : Le = n), Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ia(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Se && ((n = a = Le) && (a = tp(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, $e = t, Le = Bt(a.firstChild), Ut = !1, n = !0) : n = !1), n || Dl(t)), ds(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Or(n, i) ? a = null : s !== null && Or(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = mc(
          e,
          t,
          W0,
          null,
          null,
          l
        ), pn._currentValue = n), Ia(e, t), Fe(e, t, a, l), t.child;
      case 6:
        return e === null && Se && ((e = l = Le) && (l = lp(
          l,
          t.pendingProps,
          Ut
        ), l !== null ? (t.stateNode = l, $e = t, Le = null, e = !0) : e = !1), e || Dl(t)), null;
      case 13:
        return Bd(e, t, l);
      case 4:
        return Ai(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ga(
          t,
          null,
          a,
          l
        ) : Fe(e, t, a, l), t.child;
      case 11:
        return Ad(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, Ia(e, t), Fe(e, t, a, l), t.child;
      case 8:
        return Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return qd(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, fa(t), n = lt(n), a = a(n), t.flags |= 1, Fe(e, t, a, l), t.child;
      case 14:
        return zd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Cd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Lc(e, t, l);
      case 31:
        return ig(e, t, l);
      case 22:
        return wd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return fa(t), a = lt(Ze), e === null ? (n = lc(), n === null && (n = He, i = ec(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, nc(t), _l(t, Ze, n)) : ((e.lanes & l) !== 0 && (ic(e, t), Kn(t, null, null, l), Zn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), _l(t, Ze, a)) : (a = i.cache, _l(t, Ze, a), a !== n.cache && Ps(
          t,
          [Ze],
          l,
          !0
        ))), Fe(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Se && Ii(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ia(e, t), Fe(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function xl(e) {
    e.flags |= 4;
  }
  function qc(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? gh(t, a) : gh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (jm()) e.flags |= 8192;
        else
          throw va = iu, ac;
    } else e.flags &= -16777217;
  }
  function Qd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ph(t))
      if (jm()) e.flags |= 8192;
      else
        throw va = iu, ac;
  }
  function Eu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? vo() : 536870912, e.lanes |= t, an |= t);
  }
  function In(e, t) {
    if (!Se)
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
  function Ye(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function cg(e, t, l) {
    var a = t.pendingProps;
    switch (Fs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ye(t), null;
      case 1:
        return Ye(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), gl(Ze), za(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Za(t) ? xl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, $s())), Ye(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (xl(t), i !== null ? (Ye(t), Qd(t, i)) : (Ye(t), qc(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (xl(t), Ye(t), Qd(t, i)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && xl(t), Ye(t), qc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (zi(t), l = Tl.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          e = Jt.current, Za(t) ? xf(t) : (e = ch(n, a, l), t.stateNode = e, xl(t));
        }
        return Ye(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (zi(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = Jt.current, Za(t))
            xf(t);
          else {
            var s = ri(
              Tl.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? s.createElement(n, { is: a.is }) : s.createElement(n);
                }
            }
            i[tt] = t, i[mt] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (ut(i, n, a), n) {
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
            a && xl(t);
          }
        }
        return Ye(t), t.subtreeFlags &= -33554433, qc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Tl.current, Za(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = $e, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[tt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Gm(e.nodeValue, l)), e || Dl(t, !0);
          } else
            e = ri(e).createTextNode(
              a
            ), e[tt] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Za(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[tt] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            l = $s(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ye(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Za(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[tt] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), n = !1;
          } else
            n = $s(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
        }
        return Et(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Eu(t, t.updateQueue), Ye(t), null);
      case 4:
        return za(), e === null && Sr(t.stateNode.containerInfo), t.flags |= 67108864, Ye(t), null;
      case 10:
        return gl(t.type), Ye(t), null;
      case 19:
        if (fc(t), a = t.memoizedState, a === null) return Ye(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) In(a, !1);
          else {
            if (Xe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = ru(e), i !== null) {
                  for (t.flags |= 128, In(a, !1), e = i.updateQueue, t.updateQueue = e, Eu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    vf(l, e), l = l.sibling;
                  return Jn(
                    t,
                    nt.current & 1 | 2
                  ), Se && hl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && bt() > Hu && (t.flags |= 128, n = !0, In(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = ru(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Eu(t, e), In(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !Se)
                return Ye(t), null;
            } else
              2 * bt() - a.renderingStartTime > Hu && l !== 536870912 && (t.flags |= 128, n = !0, In(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = bt(), e.sibling = null, i = nt.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Se ? Jn(t, i) : (l = i, Be(at, t), Be(nt, l), ct === null && (ct = t)), Se && hl(t, a.treeForkCount), e;
        }
        return Ye(t), null;
      case 22:
      case 23:
        return Et(t), rc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), l = t.updateQueue, l !== null && Eu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && et(ma), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), gl(Ze), Ye(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ye(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function rg(e, t) {
    switch (Fs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return gl(Ze), za(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return zi(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Et(t), t.alternate === null)
            throw Error(r(340));
          ca();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Et(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ca();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return fc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return za(), null;
      case 10:
        return gl(t.type), null;
      case 22:
      case 23:
        return Et(t), rc(), e !== null && et(ma), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return gl(Ze), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Xd(e, t) {
    switch (Fs(t), t.tag) {
      case 3:
        gl(Ze), za();
        break;
      case 26:
      case 27:
      case 5:
        zi(t);
        break;
      case 4:
        za();
        break;
      case 31:
        t.memoizedState !== null && Et(t);
        break;
      case 13:
        Et(t);
        break;
      case 19:
        fc(t);
        break;
      case 10:
        gl(t.type);
        break;
      case 22:
      case 23:
        Et(t), rc(), e !== null && et(ma);
        break;
      case 24:
        gl(Ze);
    }
  }
  function Pn(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, s = l.inst;
            a = i(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (o) {
      _e(t, t.return, o);
    }
  }
  function Gl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, o = s.destroy;
            if (o !== void 0) {
              s.destroy = void 0, n = t;
              var h = l, N = o;
              try {
                N();
              } catch (C) {
                _e(
                  n,
                  h,
                  C
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (C) {
      _e(t, t.return, C);
    }
  }
  function Vd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        _f(t, l);
      } catch (a) {
        _e(e, e.return, a);
      }
    }
  }
  function Zd(e, t, l) {
    l.props = ya(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      _e(e, t, a);
    }
  }
  function $t(e, t) {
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
            var n = e.stateNode, i = fl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Im(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new zt(e);
              g(
                e.child,
                !1,
                Pg,
                s,
                void 0,
                void 0
              ), e.stateNode = s;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (o) {
      _e(e, t, o);
    }
  }
  function it(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          _e(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          _e(e, t, n);
        }
      else l.current = null;
  }
  function Tu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        nh(
          e.stateNode,
          t[l]
        );
  }
  function Kd(e) {
    for (var t = e.return; t !== null && (Qc(t) && nh(e.stateNode, t.stateNode), !Gc(t)); )
      t = t.return;
  }
  function ei(e) {
    for (var t = e.return; t !== null && (Qc(t) && ep(e.stateNode, t.stateNode), !Gc(t)); )
      t = t.return;
  }
  function Gc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Qc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Xc(e) {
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
      _e(e, e.return, n);
    }
  }
  function Vc(e, t, l) {
    try {
      var a = e.stateNode;
      Ug(a, e.type, l, t), a[mt] = t;
    } catch (n) {
      _e(e, e.return, n);
    }
  }
  function Jd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && kl(e.type) || e.tag === 4;
  }
  function Zc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Jd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && kl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Kc(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = kt)), Tu(e, a), ze = !0;
    else if (n !== 4 && (n === 27 && (Tu(e, a), a = null, kl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Kc(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Kc(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Ou(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Tu(e, a), ze = !0;
    else if (n !== 4 && (n === 27 && (Tu(e, a), a = null, kl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Ou(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Ou(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function kd(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ut(t, a, l), t[tt] = e, t[mt] = l;
    } catch (i) {
      _e(e, e.return, i);
    }
  }
  var Mu = !1, Tt = null;
  function Fd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Mu = !0);
  }
  var It = null;
  function Wd() {
    var e = It;
    return It = null, e;
  }
  var vt = 0;
  function Pa(e, t, l, a, n) {
    return vt = 0, $d(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function $d(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var o = zr(s);
          a.push(o), o.view && (i = !0);
        } else
          i || zr(s).view && (i = !0);
        Mu = !0, Wm(
          s,
          vt === 0 ? t : t + "_" + vt,
          l
        ), vt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || $d(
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
  function Pt(e, t) {
    for (; e !== null; )
      e.tag === 5 ? $m(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Pt(
        e.child,
        t
      )), e = e.sibling;
  }
  function Au(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Au(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = dl(t.default, t.share), t !== "none" && (Pa(
            e,
            l,
            t,
            null,
            !1
          ) || Pt(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Jc(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = fl(a, l), i = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Pa(e, n, i, null, !1) ? (Au(e), l.paired || t || cn(e, a.onEnter)) : Pt(e.child, !1) : Au(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Jc(e, t), e = e.sibling;
    else Au(e);
  }
  function kc(e) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = dl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Pa(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, cn(e, l.onShare)) : Pt(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Fc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = fl(t, e.stateNode), a = Tt !== null ? Tt.get(l) : void 0, n = dl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Pa(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Tt.delete(l), cn(e, t.onShare)) : cn(e, t.onExit) : Pt(e.child, !1)), Tt !== null && kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Fc(e), e = e.sibling;
    else
      Tt !== null && kc(e);
  }
  function Id(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = fl(t, e.stateNode);
        t = dl(t.default, t.update), e.flags &= -5, t !== "none" && Pa(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Id(e);
      e = e.sibling;
    }
  }
  function Wc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Pt(e.child, !1));
          }
          Wc(e);
        }
        e = e.sibling;
      }
  }
  function zu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Pt(e.child, !1), Wc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        zu(e), e = e.sibling;
    else Wc(e);
  }
  function Pd(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Pt(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Pd(e), e = e.sibling;
  }
  function $c(e, t, l, a, n, i, s) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var h = t.stateNode;
        if (i !== null && vt < i.length) {
          var N = i[vt], C = zr(h);
          (N.view || C.view) && (o = !0);
          var B;
          if (B = (e.flags & 4) === 0)
            if (C.clip) B = !0;
            else {
              B = N.rect;
              var S = C.rect;
              B = B.y !== S.y || B.x !== S.x || B.height !== S.height || B.width !== S.width;
            }
          B && (e.flags |= 4), C.abs ? C = !N.abs : (N = N.rect, C = C.rect, C = N.height !== C.height || N.width !== C.width), C && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Wm(
          h,
          vt === 0 ? l : l + "_" + vt,
          n
        ), o && (e.flags & 4) !== 0 || (It === null && (It = []), It.push(
          h,
          vt === 0 ? a : a + "_" + vt,
          t.memoizedProps
        )), vt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : $c(
        e,
        t.child,
        l,
        a,
        n,
        i,
        s
      ) && (o = !0));
      t = t.sibling;
    }
    return o;
  }
  function em(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = fl(l, a), i = dl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var o = e.child;
        vt = 0, n = $c(
          a,
          o,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && cn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && em(e);
      e = e.sibling;
    }
  }
  var Ie = !1, we = !1, el = !1, Ic = !1, tm = typeof WeakSet == "function" ? WeakSet : Set, Pe = null, tl = !1, ti = !1, Cu = !1, Pc = !1;
  function og(e, t, l) {
    if (e = e.containerInfo, Er = yn, e = nf(e), Ys(e)) {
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
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var o = 0, h = -1, N = -1, C = 0, B = 0, S = e, T = null;
            t: for (; ; ) {
              for (var $; S !== a || i !== 0 && S.nodeType !== 3 || (h = o + i), S !== s || n !== 0 && S.nodeType !== 3 || (N = o + n), S.nodeType === 3 && (o += S.nodeValue.length), ($ = S.firstChild) !== null; )
                T = S, S = $;
              for (; ; ) {
                if (S === e) break t;
                if (T === a && ++C === i && (h = o), T === s && ++B === n && (N = o), ($ = S.nextSibling) !== null) break;
                S = T, T = S.parentNode;
              }
              S = $;
            }
            a = h === -1 || N === -1 ? null : { start: h, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Tr = { focusedElem: e, selectionRange: a }, yn = !1, l = (l & 335544064) === l, Pe = t, t = l ? 9270 : 1024; Pe !== null; ) {
      if (e = Pe, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Fc(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Fd(e), wu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Fc(a), wu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Fd(e), wu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Pe = a) : (l && Id(e), wu(l));
      }
    }
    Tt = null;
  }
  function wu(e) {
    for (; Pe !== null; ) {
      var t = Pe, l = e, a = t.alternate, n = t.flags;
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
              var s = ya(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (o) {
              _e(t, t.return, o);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Dr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Dr(a);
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
          ), n = t.memoizedProps, n = dl(n.default, n.update), n !== "none" && Pa(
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
      if (a = t.sibling, a !== null) {
        a.return = t.return, Pe = a;
        break;
      }
      Pe = t.return;
    }
  }
  function lm(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ll(e, l), a & 4 && Pn(5, l);
        break;
      case 1:
        if (ll(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              _e(l, l.return, s);
            }
          else {
            var n = ya(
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
            } catch (s) {
              _e(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Vd(l), a & 512 && $t(l, l.return);
        break;
      case 3:
        if (ll(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            _f(e, t);
          } catch (s) {
            _e(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && kd(l);
      case 26:
      case 5:
        ll(e, l), t === null && a & 4 && Xc(l), a & 512 && $t(l, l.return);
        break;
      case 12:
        ll(e, l);
        break;
      case 31:
        ll(e, l), a & 4 && um(e, l);
        break;
      case 13:
        ll(e, l), a & 4 && sm(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = jg.bind(
          null,
          l
        ), ap(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Ie, !a) {
          var i = t !== null && t.memoizedState !== null || we;
          t = Ie, n = we, Ie = a, (we = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xt(
            e,
            l,
            a
          )) : ll(e, l), Ie = t, we = n;
        }
        break;
      case 30:
        ll(e, l), a & 512 && $t(l, l.return);
        break;
      case 7:
        a & 512 && $t(l, l.return);
      default:
        ll(e, l);
    }
  }
  function er(e, t) {
    for (e = e.child; e !== null; )
      am(e, t), e = e.sibling;
  }
  function am(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (h) {
          _e(e, e.return, h);
        }
        tr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (h) {
          _e(e, e.return, h);
        }
        break;
      case 18:
        try {
          var o = e.stateNode;
          t ? Fm(o, !0) : Fm(e.stateNode, !1);
        } catch (h) {
          _e(e, e.return, h);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && er(e, t);
        break;
      default:
        er(e, t);
    }
  }
  function tr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              am(l, a);
              break e;
            case 22:
              l.memoizedState === null && tr(l, a);
              break e;
            default:
              tr(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function nm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, nm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Hi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var qe = null, gt = !1;
  function Gt(e, t, l) {
    for (l = l.child; l !== null; )
      im(e, t, l), l = l.sibling;
  }
  function im(e, t, l) {
    if (xt && typeof xt.onCommitFiberUnmount == "function")
      try {
        xt.onCommitFiberUnmount(En, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        we || it(l, t), Gt(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !we && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        we || it(l, t), ei(l);
        var a = qe, n = gt;
        kl(l.type) && (qe = l.stateNode, gt = !1), Gt(
          e,
          t,
          l
        ), rh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), qe = a, gt = n;
        break;
      case 5:
        we || it(l, t), ei(l);
      case 6:
        if (l.tag === 6 && ei(l), a = qe, n = gt, qe = null, Gt(
          e,
          t,
          l
        ), qe = a, gt = n, qe !== null)
          if (gt)
            try {
              (qe.nodeType === 9 ? qe.body : qe.nodeName === "HTML" ? qe.ownerDocument.body : qe).removeChild(l.stateNode), ze = !0;
            } catch (i) {
              _e(
                l,
                t,
                i
              );
            }
          else
            try {
              qe.removeChild(l.stateNode), ze = !0;
            } catch (i) {
              _e(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        qe !== null && (gt ? (e = qe, km(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), bn(e)) : km(qe, l.stateNode));
        break;
      case 4:
        a = qe, n = gt, qe = l.stateNode.containerInfo, gt = !0, Gt(
          e,
          t,
          l
        ), qe = a, gt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Gl(2, l, t), we || Gl(4, l, t), Gt(
          e,
          t,
          l
        );
        break;
      case 1:
        we || (it(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Zd(
          l,
          t,
          a
        )), Gt(
          e,
          t,
          l
        );
        break;
      case 21:
        Gt(
          e,
          t,
          l
        );
        break;
      case 22:
        we = (a = we) || l.memoizedState !== null, Gt(
          e,
          t,
          l
        ), we = a;
        break;
      case 30:
        it(l, t), Gt(
          e,
          t,
          l
        );
        break;
      case 7:
        we || it(l, t), Gt(
          e,
          t,
          l
        );
        break;
      default:
        Gt(
          e,
          t,
          l
        );
    }
  }
  function um(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        bn(e);
      } catch (l) {
        _e(t, t.return, l);
      }
    }
  }
  function sm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        bn(e);
      } catch (l) {
        _e(t, t.return, l);
      }
  }
  function fg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new tm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tm()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Du(e, t) {
    var l = fg(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Ng.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function ft(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, o = t, h = o;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (kl(h.type)) {
                qe = h.stateNode, gt = !1;
                break e;
              }
              break;
            case 5:
              qe = h.stateNode, gt = !1;
              break e;
            case 3:
            case 4:
              qe = h.stateNode.containerInfo, gt = !0;
              break e;
          }
          h = h.return;
        }
        if (qe === null) throw Error(r(160));
        im(s, o, i), qe = null, gt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        cm(t, e, l), t = t.sibling;
  }
  var Qt = null;
  function cm(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var s = a[i];
            s.ref.impl = s.nextImpl;
          }
        ft(t, e, l), dt(e), n & 4 && (Gl(3, e, e.return), Pn(3, e), Gl(5, e, e.return));
        break;
      case 1:
        ft(t, e, l), dt(e), n & 512 && (we || a === null || it(a, a.return)), n & 64 && Ie && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = Qt, ft(t, e, l), dt(e), n & 512 && (we || a === null || it(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (Ie)
                  e.stateNode = Zm(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Mn] || a[tt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ut(a, t, l), a[tt] = e, We(a), t = a;
                        break e;
                      case "link":
                        if (i = vh(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ut(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = vh(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ut(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[tt] = e, We(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Ie || Yr(i, e.type, e.stateNode);
            else
              e.stateNode = hh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || we || t.parentNode.removeChild(t)) : n.count--, l === null ? Ie || Yr(i, e.type, e.stateNode) : hh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Vc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ft(t, e, l), dt(e), n & 512 && (we || a === null || it(a, a.return)), a !== null && n & 4 && Vc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = el, el = !1, ft(t, e, l), el = i, dt(e), n & 512 && (we || a === null || it(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ua(t, ""), ze = !0;
          } catch (C) {
            _e(e, e.return, C);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Vc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Ic = !0);
        break;
      case 6:
        if (ft(t, e, l), dt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, ze = !0;
          } catch (C) {
            _e(e, e.return, C);
          }
        }
        break;
      case 3:
        if (ze = !1, Ju = null, i = Qt, Qt = oi(t.containerInfo), ft(t, e, l), Qt = i, dt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(t.containerInfo);
          } catch (C) {
            _e(e, e.return, C);
          }
        Ic && (Ic = !1, rm(e)), ze = !1;
        break;
      case 4:
        n = el, el = Ie, a = Ao(), i = Qt, Qt = oi(
          e.stateNode.containerInfo
        ), ft(t, e, l), dt(e), Qt = i, ze && ti && (Cu = !0), ze = a, el = n;
        break;
      case 12:
        ft(t, e, l), dt(e);
        break;
      case 31:
        ft(t, e, l), dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
        break;
      case 13:
        ft(t, e, l), dt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Uu = bt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var o = Ie, h = we, N = el;
        Ie = o || i, el = N || i, we = h || s, ft(t, e, l), we = h, el = N, Ie = o, dt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || Ie || we || (t = s || we, l = Ie, a = we, Ie = i || Ie, we = t, Ql(e, 2), Ie = l, we = a), !i && el || er(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Du(e, l))));
        break;
      case 19:
        ft(t, e, l), dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
        break;
      case 30:
        n & 512 && (we || a === null || it(a, a.return)), n = Ao(), i = ti, s = (l & 335544064) === l, o = e.memoizedProps, ti = s && dl(
          o.default,
          o.update
        ) !== "none", ft(t, e, l), dt(e), s && a !== null && ze && (e.flags |= 4), ti = i, ze = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (we || a === null || it(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        ft(t, e, l), dt(e);
    }
  }
  function dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Jd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Qc(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Gc(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var o = l.stateNode, h = Zc(e);
            Ou(
              e,
              h,
              o,
              s
            );
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (Ua(N, ""), l.flags &= -33);
            var C = Zc(e);
            Ou(
              e,
              C,
              N,
              s
            );
            break;
          case 3:
          case 4:
            var B = l.stateNode.containerInfo, S = Zc(e);
            Kc(
              e,
              S,
              B,
              s
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (T) {
        _e(e, e.return, T);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function rm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        rm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, yn = !0, t.reset(), yn = !1), e = e.sibling;
      }
  }
  function en(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        om(t, e), t = t.sibling;
    else em(t);
  }
  function om(e, t) {
    var l = e.alternate;
    if (l === null) Jc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Pc = tl = !1, Wd(), en(t, e), !tl && !Cu) {
            if (e = It, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                $m(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Pc = !0;
          }
          It = null;
          break;
        case 5:
          en(t, e);
          break;
        case 4:
          a = tl, tl = !1, en(t, e), tl && (Cu = !0), tl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Jc(e, !1) : en(t, e));
          break;
        case 30:
          a = tl, n = Wd(), tl = !1, en(t, e), tl && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = fl(i, s), s = fl(l.memoizedProps, s);
          var o = dl(i.default, i.update);
          o === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, vt = 0, t = $c(
            e,
            l,
            t,
            s,
            o,
            i,
            !0
          ), vt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (cn(
            e,
            e.memoizedProps.onUpdate
          ), It = n) : n !== null && (n.push.apply(n, It), It = n), tl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          en(t, e);
      }
  }
  function ll(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        lm(e, t.alternate, t), t = t.sibling;
  }
  function Ql(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gl(4, l, l.return), Ql(
            l,
            a
          );
          break;
        case 1:
          it(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Zd(
            l,
            l.return,
            n
          ), Ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && rh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          it(l, l.return), l.tag !== 5 && l.tag !== 27 || ei(l), Ql(
            l,
            a
          );
          break;
        case 6:
          ei(l);
          break;
        case 26:
          it(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || we || n.parentNode.removeChild(n), Ql(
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
          it(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          it(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Xt(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, s = i.flags, o = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Xt(
            n,
            i,
            l
          ), Pn(4, i);
          break;
        case 1:
          if (Xt(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (C) {
              _e(a, a.return, C);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var h = a.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  Df(N[n], h);
            } catch (C) {
              _e(a, a.return, C);
            }
          }
          o && s & 64 && Vd(i), $t(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && kd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Kd(i), Xt(
            n,
            i,
            l
          ), o && a === null && s & 4 && Xc(i), $t(i, i.return);
          break;
        case 6:
          Kd(i);
          break;
        case 26:
          h = i.stateNode, i.memoizedState !== null || h === null || Ie || Yr(
            oi(h.ownerDocument),
            i.type,
            h
          ), Xt(
            n,
            i,
            l
          ), o && a === null && s & 4 && Xc(i), $t(i, i.return);
          break;
        case 12:
          Xt(
            n,
            i,
            l
          );
          break;
        case 31:
          Xt(
            n,
            i,
            l
          ), o && s & 4 && um(n, i);
          break;
        case 13:
          Xt(
            n,
            i,
            l
          ), o && s & 4 && sm(n, i);
          break;
        case 22:
          i.memoizedState === null && Xt(
            n,
            i,
            l
          ), $t(i, i.return);
          break;
        case 30:
          Xt(
            n,
            i,
            l
          ), $t(i, i.return);
          break;
        case 7:
          $t(i, i.return);
        default:
          Xt(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function lr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && qn(l));
  }
  function ar(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && qn(e));
  }
  function Ht(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        fm(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && Pd(t);
  }
  function fm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && zu(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ht(
          e,
          t,
          l,
          a
        ), i & 2048 && Pn(9, t);
        break;
      case 1:
        Ht(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Ht(
          e,
          t,
          l,
          a
        ), n && Pc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && qn(i)));
        break;
      case 12:
        if (i & 2048) {
          Ht(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, o = s.id, h = s.onPostCommit;
            typeof h == "function" && h(
              o,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (N) {
            _e(t, t.return, N);
          }
        } else
          Ht(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Ht(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Ht(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, o = t.alternate, t.memoizedState !== null ? (n && o !== null && o.memoizedState === null && zu(o), s._visibility & 2 ? Ht(
          e,
          t,
          l,
          a
        ) : li(
          e,
          t
        )) : (n && o !== null && o.memoizedState !== null && zu(t), s._visibility & 2 ? Ht(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, tn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && lr(o, t);
        break;
      case 24:
        Ht(
          e,
          t,
          l,
          a
        ), i & 2048 && ar(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (Pt(i.child, !0), Pt(t.child, !0))), Ht(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Ht(
          e,
          t,
          l,
          a
        );
    }
  }
  function tn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, o = l, h = a, N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          tn(
            i,
            s,
            o,
            h,
            n
          ), Pn(8, s);
          break;
        case 23:
          break;
        case 22:
          var C = s.stateNode;
          s.memoizedState !== null ? C._visibility & 2 ? tn(
            i,
            s,
            o,
            h,
            n
          ) : li(
            i,
            s
          ) : (C._visibility |= 2, tn(
            i,
            s,
            o,
            h,
            n
          )), n && N & 2048 && lr(
            s.alternate,
            s
          );
          break;
        case 24:
          tn(
            i,
            s,
            o,
            h,
            n
          ), n && N & 2048 && ar(s.alternate, s);
          break;
        default:
          tn(
            i,
            s,
            o,
            h,
            n
          );
      }
      t = t.sibling;
    }
  }
  function li(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            li(l, a), n & 2048 && lr(
              a.alternate,
              a
            );
            break;
          case 24:
            li(l, a), n & 2048 && ar(a.alternate, a);
            break;
          default:
            li(l, a);
        }
        t = t.sibling;
      }
  }
  var ba = 8192;
  function xa(e, t, l) {
    if (e.subtreeFlags & ba)
      for (e = e.child; e !== null; )
        dm(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function dm(e, t, l) {
    switch (e.tag) {
      case 26:
        xa(
          e,
          t,
          l
        ), e.flags & ba && (e.memoizedState !== null ? pp(
          l,
          Qt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && bh(l, e)));
        break;
      case 5:
        xa(
          e,
          t,
          l
        ), e.flags & ba && (e = e.stateNode, (t & 335544128) === t && bh(l, e));
        break;
      case 3:
      case 4:
        var a = Qt;
        Qt = oi(e.stateNode.containerInfo), xa(
          e,
          t,
          l
        ), Qt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = ba, ba = 16777216, xa(
          e,
          t,
          l
        ), ba = a) : xa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & ba) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(a, n);
        }
        xa(
          e,
          t,
          l
        );
        break;
      default:
        xa(
          e,
          t,
          l
        );
    }
  }
  function mm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ai(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Pe = a, vm(
            a,
            e
          );
        }
      mm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        hm(e), e = e.sibling;
  }
  function hm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ai(e), e.flags & 2048 && Gl(9, e, e.return);
        break;
      case 3:
        ai(e);
        break;
      case 12:
        ai(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, _u(e)) : ai(e);
        break;
      default:
        ai(e);
    }
  }
  function _u(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Pe = a, vm(
            a,
            e
          );
        }
      mm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, t, t.return), _u(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, _u(t));
          break;
        default:
          _u(t);
      }
      e = e.sibling;
    }
  }
  function vm(e, t) {
    for (; Pe !== null; ) {
      var l = Pe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          qn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Pe = a;
      else
        e: for (l = e; Pe !== null; ) {
          a = Pe;
          var n = a.sibling, i = a.return;
          if (nm(a), a === l) {
            Pe = null;
            break e;
          }
          if (n !== null) {
            n.return = i, Pe = n;
            break e;
          }
          Pe = i;
        }
    }
  }
  var dg = {
    getCacheForType: function(e) {
      var t = lt(Ze), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return lt(Ze).controller.signal;
    }
  }, mg = typeof WeakMap == "function" ? WeakMap : Map, Ce = 0, He = null, Ee = null, Oe = 0, De = 0, Ot = null, Xl = !1, ln = !1, nr = !1, Sl = 0, Xe = 0, Vl = 0, Sa = 0, Ru = 0, Mt = 0, an = 0, ni = null, pt = null, ir = !1, Uu = 0, gm = 0, Hu = 1 / 0, Bu = null, Zl = null, Ge = 0, Vt = null, ja = null, al = 0, ur = 0, sr = null, pm = null, nn = null, un = null, sn = null, ii = 0, Lu = null;
  function At() {
    return (Ce & 2) !== 0 && Oe !== 0 ? Oe & -Oe : P.T !== null ? pr() : bo();
  }
  function ym() {
    if (Mt === 0)
      if ((Oe & 536870912) === 0 || Se) {
        var e = Di;
        Di <<= 1, (Di & 3932160) === 0 && (Di = 262144), Mt = e;
      } else Mt = 536870912;
    return e = at.current, e !== null && (e.flags |= 32), Mt;
  }
  function cn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Im(
        fl(e.memoizedProps, l)
      )), un === null && (un = []), un.push(t.bind(null, a));
    }
  }
  function yt(e, t, l) {
    (e === He && (De === 2 || De === 9) || e.cancelPendingCommit !== null) && (rn(e, 0), Kl(
      e,
      Oe,
      Mt,
      !1
    )), On(e, l), ((Ce & 2) === 0 || e !== He) && (e === He && ((Ce & 2) === 0 && (Sa |= l), Xe === 4 && Kl(
      e,
      Oe,
      Mt,
      !1
    )), nl(e));
  }
  function bm(e, t, l) {
    if ((Ce & 6) !== 0) throw Error(r(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Tn(e, t), n = a ? gg(e, t) : rr(e, t, !0), i = a;
    do {
      if (n === 0) {
        ln && !a && Kl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !hg(l)) {
          n = rr(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var o = e;
              n = ni;
              var h = o.current.memoizedState.isDehydrated;
              if (h && (rn(o, s).flags |= 256), s = rr(
                o,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (nr && !h) {
                  o.errorRecoveryDisabledLanes |= i, Sa |= i, n = 4;
                  break e;
                }
                i = pt, pt = n, i !== null && (pt === null ? pt = i : pt.push.apply(
                  pt,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          rn(e, 0), Kl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Kl(
                a,
                t,
                Mt,
                !Xl
              );
              break e;
            case 2:
              pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (n = Uu + 300 - bt(), 10 < n)) {
            if (Kl(
              a,
              t,
              Mt,
              !Xl
            ), Ri(a, 0, !0) !== 0) break e;
            al = t, a.timeoutHandle = Ar(
              xm.bind(
                null,
                a,
                l,
                pt,
                Bu,
                ir,
                t,
                Mt,
                Sa,
                an,
                Xl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          xm(
            a,
            l,
            pt,
            Bu,
            ir,
            t,
            Mt,
            Sa,
            an,
            Xl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    nl(e);
  }
  function xm(e, t, l, a, n, i, s, o, h, N, C, B, S, T) {
    e.timeoutHandle = -1;
    var $ = t.subtreeFlags, fe = (i & 335544064) === i;
    if (B = null, (fe || $ & 8192 || ($ & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: kt
    }, Tt = null, dm(
      t,
      i,
      B
    ), fe && ($ = B, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && ($.count++, $.waitingForViewTransition = !0, $ = mi.bind($), fe.finished.then($, $))), $ = (i & 62914560) === i ? Uu - bt() : (i & 4194048) === i ? gm - bt() : 0, $ = yp(
      B,
      $
    ), $ !== null)) {
      al = i, e.cancelPendingCommit = $(
        Am.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          s,
          o,
          h,
          N,
          C,
          B,
          null,
          S,
          T
        )
      ), Kl(e, i, s, !N);
      return;
    }
    Am(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      o,
      h,
      N,
      C,
      B
    );
  }
  function hg(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Nt(i(), n)) return !1;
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
  function Kl(e, t, l, a) {
    t = ho(e, t), t &= ~Ru, t &= ~Sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - St(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && go(e, l, t);
  }
  function Yu() {
    return (Ce & 6) === 0 ? (ui(0), !1) : !0;
  }
  function cr() {
    if (Ee !== null) {
      if (De === 0)
        var e = Ee.return;
      else
        e = Ee, vl = ra = null, gc(e), ka = null, Xn = 0, e = Ee;
      for (; e !== null; )
        Xd(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function rn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Lg(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), al = 0, cr(), He = e, Ee = l = ml(e.current, null), Oe = t, De = 0, Ot = null, Xl = !1, ln = Tn(e, t), nr = !1, an = Mt = Ru = Sa = Vl = Xe = 0, pt = ni = null, ir = !1, Sl = ho(e, t), Ji(), l;
  }
  function Sm(e, t) {
    be = null, P.H = yu, t === Ja || t === nu ? (t = Af(), De = 3) : t === ac ? (t = Af(), De = 4) : De = t === wc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ot = t, Ee === null && (Xe = 1, bu(
      e,
      Dt(t, e.current)
    ));
  }
  function jm() {
    var e = at.current;
    return e === null ? !0 : (Oe & 4194048) === Oe ? ct === null : (Oe & 62914560) === Oe || (Oe & 536870912) !== 0 ? e === ct : !1;
  }
  function Nm() {
    var e = P.H;
    return P.H = yu, e === null ? yu : e;
  }
  function Em() {
    var e = P.A;
    return P.A = dg, e;
  }
  function qu() {
    Xe = 4, Xl || (Oe & 4194048) !== Oe && at.current !== null || (ln = !0), (Vl & 134217727) === 0 && (Sa & 134217727) === 0 || He === null || Kl(
      He,
      Oe,
      Mt,
      !1
    );
  }
  function rr(e, t, l) {
    var a = Ce;
    Ce |= 2;
    var n = Nm(), i = Em();
    (He !== e || Oe !== t) && (Bu = null, rn(e, t)), t = !1;
    var s = Xe;
    e: do
      try {
        if (De !== 0 && Ee !== null) {
          var o = Ee, h = Ot;
          switch (De) {
            case 8:
              cr(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              at.current === null && (t = !0);
              var N = De;
              if (De = 0, Ot = null, on(e, o, h, N), l && ln) {
                s = 0;
                break e;
              }
              break;
            default:
              N = De, De = 0, Ot = null, on(e, o, h, N);
          }
        }
        vg(), s = Xe;
        break;
      } catch (C) {
        Sm(e, C);
      }
    while (!0);
    return t && e.shellSuspendCounter++, vl = ra = null, Ce = a, P.H = n, P.A = i, Ee === null && (He = null, Oe = 0, Ji()), s;
  }
  function vg() {
    for (; Ee !== null; ) Tm(Ee);
  }
  function gg(e, t) {
    var l = Ce;
    Ce |= 2;
    var a = Nm(), n = Em();
    He !== e || Oe !== t ? (Bu = null, Hu = bt() + 500, rn(e, t)) : ln = Tn(
      e,
      t
    );
    e: do
      try {
        if (De !== 0 && Ee !== null) {
          t = Ee;
          var i = Ot;
          t: switch (De) {
            case 1:
              De = 0, Ot = null, on(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Of(i)) {
                De = 0, Ot = null, Om(t);
                break;
              }
              t = function() {
                De !== 2 && De !== 9 || He !== e || (De = 7), nl(e);
              }, i.then(t, t);
              break e;
            case 3:
              De = 7;
              break e;
            case 4:
              De = 5;
              break e;
            case 7:
              Of(i) ? (De = 0, Ot = null, Om(t)) : (De = 0, Ot = null, on(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Ee.tag) {
                case 26:
                  s = Ee.memoizedState;
                case 5:
                case 27:
                  var o = Ee;
                  if (s ? ph(s) : o.stateNode.complete) {
                    De = 0, Ot = null;
                    var h = o.sibling;
                    if (h !== null) Ee = h;
                    else {
                      var N = o.return;
                      N !== null ? (Ee = N, Gu(N)) : Ee = null;
                    }
                    break t;
                  }
              }
              De = 0, Ot = null, on(e, t, i, 5);
              break;
            case 6:
              De = 0, Ot = null, on(e, t, i, 6);
              break;
            case 8:
              cr(), Xe = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        pg();
        break;
      } catch (C) {
        Sm(e, C);
      }
    while (!0);
    return vl = ra = null, P.H = a, P.A = n, Ce = l, Ee !== null ? 0 : (He = null, Oe = 0, Ji(), Xe);
  }
  function pg() {
    for (; Ee !== null && !Rv(); )
      Tm(Ee);
  }
  function Tm(e) {
    var t = Gd(e.alternate, e, Sl);
    e.memoizedProps = e.pendingProps, t === null ? Gu(e) : Ee = t;
  }
  function Om(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Rd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Oe
        );
        break;
      case 11:
        t = Rd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Oe
        );
        break;
      case 5:
        gc(t);
        var a = t;
        a === $e && (Se ? (Pi(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : (Pi(a), Se = !0));
      default:
        Xd(l, t), t = Ee = vf(t, Sl), t = Gd(l, t, Sl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Gu(e) : Ee = t;
  }
  function on(e, t, l, a) {
    vl = ra = null, gc(t), ka = null, Xn = 0;
    var n = t.return;
    try {
      if (ng(
        e,
        n,
        t,
        l,
        Oe
      )) {
        Xe = 1, bu(
          e,
          Dt(l, e.current)
        ), Ee = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Ee = n, i;
      Xe = 1, bu(
        e,
        Dt(l, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Se || a === 1 ? e = !0 : ln || (Oe & 536870912) !== 0 ? e = !1 : (Xl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = at.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Mm(t, e)) : Gu(t);
  }
  function Gu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Mm(
          t,
          Xl
        );
        return;
      }
      e = t.return;
      var l = cg(
        t.alternate,
        t,
        Sl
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
    Xe === 0 && (Xe = 5);
  }
  function Mm(e, t) {
    do {
      var l = rg(e.alternate, e);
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
    Xe = 6, Ee = null;
  }
  function Am(e, t, l, a, n, i, s, o, h, N, C, B) {
    e.cancelPendingCommit = null;
    do
      Qu();
    while (Ge !== 0);
    if ((Ce & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === He && (Ee = He = null, Oe = 0), ja = t, Vt = e, al = l, sr = n, pm = a, yg(
        e,
        t,
        l,
        s,
        o,
        h,
        B
      );
    }
  }
  function yg(e, t, l, a, n, i, s) {
    var o = t.lanes | t.childLanes;
    if (ur = o, o |= Vs, Vv(
      e,
      l,
      o,
      a,
      n,
      i
    ), un = null, (l & 335544064) === l ? (sn = K0(e), a = 10262) : (sn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Eg(Ci, function() {
      return mr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Mu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = P.T, P.T = null, n = he.p, he.p = 2, i = Ce, Ce |= 4;
      try {
        og(e, t, l);
      } finally {
        Ce = i, he.p = n, P.T = a;
      }
    }
    Ge = 1, Mu ? nn = Vg(
      s,
      e.containerInfo,
      sn,
      or,
      fr,
      xg,
      dr,
      mr,
      bg
    ) : (or(), fr(), dr());
  }
  function bg(e) {
    if (Ge !== 0) {
      var t = Vt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function xg() {
    Ge === 3 && (Ge = 0, om(ja, Vt), Ge = 4);
  }
  function or() {
    if (Ge === 1) {
      Ge = 0;
      var e = Vt, t = ja, l = al, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = P.T, P.T = null;
        var n = he.p;
        he.p = 2;
        var i = Ce;
        Ce |= 4;
        try {
          ti = Cu = !1, cm(t, e, l), l = Tr;
          var s = nf(e.containerInfo), o = l.focusedElem, h = l.selectionRange;
          if (s !== o && o && o.ownerDocument && af(
            o.ownerDocument.documentElement,
            o
          )) {
            if (h !== null && Ys(o)) {
              var N = h.start, C = h.end;
              if (C === void 0 && (C = N), "selectionStart" in o)
                o.selectionStart = N, o.selectionEnd = Math.min(
                  C,
                  o.value.length
                );
              else {
                var B = o.ownerDocument || document, S = B && B.defaultView || window;
                if (S.getSelection) {
                  var T = S.getSelection(), $ = o.textContent.length, fe = Math.min(h.start, $), xe = h.end === void 0 ? fe : Math.min(h.end, $);
                  !T.extend && fe > xe && (s = xe, xe = fe, fe = s);
                  var j = lf(
                    o,
                    fe
                  ), p = lf(
                    o,
                    xe
                  );
                  if (j && p && (T.rangeCount !== 1 || T.anchorNode !== j.node || T.anchorOffset !== j.offset || T.focusNode !== p.node || T.focusOffset !== p.offset)) {
                    var E = B.createRange();
                    E.setStart(j.node, j.offset), T.removeAllRanges(), fe > xe ? (T.addRange(E), T.extend(p.node, p.offset)) : (E.setEnd(p.node, p.offset), T.addRange(E));
                  }
                }
              }
            }
            for (B = [], T = o; T = T.parentNode; )
              T.nodeType === 1 && B.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < B.length; o++) {
              var H = B[o];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          yn = !!Er, Tr = Er = null;
        } finally {
          Ce = i, he.p = n, P.T = a;
        }
      }
      e.current = t, Ge = 2;
    }
  }
  function fr() {
    if (Ge === 2) {
      Ge = 0;
      var e = Vt, t = ja, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var a = he.p;
        he.p = 2;
        var n = Ce;
        Ce |= 4;
        try {
          lm(e, t.alternate, t);
        } finally {
          Ce = n, he.p = a, P.T = l;
        }
      }
      Ge = 3;
    }
  }
  function dr() {
    if (Ge === 4 || Ge === 3) {
      Ge = 0;
      var e = nn;
      nn = null, Uv();
      var t = Vt, l = ja, a = al, n = pm, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ge = 5 : (Ge = 0, ja = Vt = null, zm(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Zl = null), Ss(a), l = l.stateNode, xt && typeof xt.onCommitFiberRoot == "function")
        try {
          xt.onCommitFiberRoot(
            En,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = P.T, i = he.p, he.p = 2, P.T = null;
        try {
          for (var s = t.onRecoverableError, o = 0; o < n.length; o++) {
            var h = n[o];
            s(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          P.T = l, he.p = i;
        }
      }
      if (n = un, s = sn, sn = null, n !== null && (un = null, s === null && (s = []), e !== null))
        for (h = 0; h < n.length; h++)
          l = (0, n[h])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (al & 3) !== 0 && Qu(), nl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Lu ? ii++ : (ii = 0, Lu = t) : (ii = 0, Lu = null), ui(0);
    }
  }
  function zm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, qn(t)));
  }
  function Qu() {
    return nn !== null && (nn.skipTransition(), nn = null), or(), fr(), dr(), mr();
  }
  function mr() {
    if (Ge !== 5) return !1;
    var e = Vt, t = ur;
    ur = 0;
    var l = Ss(al), a = P.T, n = he.p;
    try {
      he.p = 32 > l ? 32 : l, P.T = null, l = sr, sr = null;
      var i = Vt, s = al;
      if (Ge = 0, ja = Vt = null, al = 0, (Ce & 6) !== 0) throw Error(r(331));
      var o = Ce;
      if (Ce |= 4, hm(i.current), fm(
        i,
        i.current,
        s,
        l
      ), Ce = o, ui(0, !1), xt && typeof xt.onPostCommitFiberRoot == "function")
        try {
          xt.onPostCommitFiberRoot(En, i);
        } catch {
        }
      return !0;
    } finally {
      he.p = n, P.T = a, zm(e, t);
    }
  }
  function Cm(e, t, l) {
    t = Dt(l, t), t = Cc(e.stateNode, t, 2), e = Bl(e, t, 2), e !== null && (On(e, 2), nl(e));
  }
  function _e(e, t, l) {
    if (e.tag === 3)
      Cm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Cm(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Zl === null || !Zl.has(a))) {
            e = Dt(l, e), l = Od(2), a = Bl(t, l, 2), a !== null && (Md(
              l,
              a,
              t,
              e
            ), On(a, 2), nl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function hr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new mg();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (nr = !0, n.add(l), e = Sg.bind(null, e, t, l), t.then(e, e));
  }
  function Sg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, He === e && (Oe & l) === l && ((Xe === 4 || Xe === 3 && (Oe & 62914560) === Oe && 300 > bt() - Uu) && (Ce & 2) === 0 ? rn(e, 0) : Ru |= l, an === Oe && (an = 0)), nl(e);
  }
  function wm(e, t) {
    t === 0 && (t = vo()), e = ua(e, t), e !== null && (On(e, t), nl(e));
  }
  function jg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), wm(e, l);
  }
  function Ng(e, t) {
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
        throw Error(r(314));
    }
    a !== null && a.delete(t), wm(e, l);
  }
  function Eg(e, t) {
    return ps(e, t);
  }
  var fn = null, dn = null, vr = !1, Xu = !1, gr = !1, Jl = 0;
  function nl(e) {
    e !== dn && e.next === null && (dn === null ? fn = dn = e : dn = dn.next = e), Xu = !0, vr || (vr = !0, Og());
  }
  function ui(e, t) {
    if (!gr && Xu) {
      gr = !0;
      do
        for (var l = !1, a = fn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, o = a.pingedLanes;
              i = (1 << 31 - St(42 | e) + 1) - 1, i &= n & ~(s & ~o), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Um(a, i));
          } else
            i = Oe, i = Ri(
              a,
              a === He ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Tn(a, i) || (l = !0, Um(a, i));
          a = a.next;
        }
      while (l);
      gr = !1;
    }
  }
  function Tg() {
    Dm();
  }
  function Dm() {
    Xu = vr = !1;
    var e = 0;
    Jl !== 0 && Bg() && (e = Jl);
    for (var t = bt(), l = null, a = fn; a !== null; ) {
      var n = a.next, i = _m(a, t);
      i === 0 ? (a.next = null, l === null ? fn = n : l.next = n, n === null && (dn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Xu = !0)), a = n;
    }
    Ge !== 0 && Ge !== 5 || ui(e), Jl !== 0 && (Jl = 0);
  }
  function _m(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - St(i), o = 1 << s, h = n[s];
      h === -1 ? ((o & l) === 0 || (o & a) !== 0) && (n[s] = Xv(o, t)) : h <= t && (e.expiredLanes |= o), i &= ~o;
    }
    if (t = He, l = Oe, l = Ri(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (De === 2 || De === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ys(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Tn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && ys(a), Ss(l)) {
        case 2:
        case 8:
          l = fo;
          break;
        case 32:
          l = Ci;
          break;
        case 268435456:
          l = mo;
          break;
        default:
          l = Ci;
      }
      return a = Rm.bind(null, e), l = ps(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && ys(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rm(e, t) {
    if (Ge !== 0 && Ge !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Qu() && e.callbackNode !== l)
      return null;
    var a = Oe;
    return a = Ri(
      e,
      e === He ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (bm(e, a, t), _m(e, bt()), e.callbackNode != null && e.callbackNode === l ? Rm.bind(null, e) : null);
  }
  function Um(e, t) {
    if (Qu()) return null;
    bm(e, t, !0);
  }
  function Og() {
    Yg(function() {
      (Ce & 6) !== 0 ? ps(
        oo,
        Tg
      ) : Dm();
    });
  }
  function pr() {
    if (Jl === 0) {
      var e = da;
      e === 0 && (e = wi, wi <<= 1, (wi & 261888) === 0 && (wi = 256)), Jl = e;
    }
    return Jl;
  }
  function Hm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Yi(e);
  }
  function Mg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Hm(
        (n[mt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[mt] || null) ? Hm(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var o = new Xi(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Jl !== 0) {
                  var h = new FormData(n, s);
                  Tc(
                    l,
                    {
                      pending: !0,
                      data: h,
                      method: n.method,
                      action: i
                    },
                    null,
                    h
                  );
                }
              } else
                typeof i == "function" && (o.preventDefault(), h = new FormData(n, s), Tc(
                  l,
                  {
                    pending: !0,
                    data: h,
                    method: n.method,
                    action: i
                  },
                  i,
                  h
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var yr = 0; yr < Xs.length; yr++) {
    var br = Xs[yr], Ag = br.toLowerCase(), zg = br[0].toUpperCase() + br.slice(1);
    qt(
      Ag,
      "on" + zg
    );
  }
  qt(cf, "onAnimationEnd"), qt(rf, "onAnimationIteration"), qt(of, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(L0, "onTransitionRun"), qt(Y0, "onTransitionStart"), qt(q0, "onTransitionCancel"), qt(ff, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), aa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), aa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), aa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), aa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var si = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Cg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si)
  );
  function Bm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var o = a[s], h = o.instance, N = o.currentTarget;
            if (o = o.listener, h !== i && n.isPropagationStopped())
              break e;
            i = o, n.currentTarget = N;
            try {
              i(n);
            } catch (C) {
              Ki(C);
            }
            n.currentTarget = null, i = h;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (o = a[s], h = o.instance, N = o.currentTarget, o = o.listener, h !== i && n.isPropagationStopped())
              break e;
            i = o, n.currentTarget = N;
            try {
              i(n);
            } catch (C) {
              Ki(C);
            }
            n.currentTarget = null, i = h;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[So];
    l === void 0 && (l = t[So] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Lm(t, e, 2, !1), l.add(a));
  }
  function xr(e, t, l) {
    var a = 0;
    t && (a |= 4), Lm(
      l,
      e,
      a,
      t
    );
  }
  var Vu = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[Vu]) {
      e[Vu] = !0, Eo.forEach(function(l) {
        l !== "selectionchange" && (Cg.has(l) || xr(l, !1, e), xr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vu] || (t[Vu] = !0, xr("selectionchange", !1, t));
    }
  }
  function Lm(e, t, l, a) {
    switch (Mh(t)) {
      case 2:
        var n = jp;
        break;
      case 8:
        n = Np;
        break;
      default:
        n = Gr;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !zs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function jr(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var o = a.stateNode.containerInfo;
          if (o === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var h = s.tag;
              if ((h === 3 || h === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; o !== null; ) {
            if (s = la(o), s === null) return;
            if (h = s.tag, h === 5 || h === 6 || h === 26 || h === 27) {
              a = i = s;
              continue e;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    Bo(function() {
      var N = i, C = Ms(l), B = [];
      e: {
        var S = df.get(e);
        if (S !== void 0) {
          var T = Xi, $ = e;
          switch (e) {
            case "keypress":
              if (Gi(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = h0;
              break;
            case "focusin":
              $ = "focus", T = _s;
              break;
            case "focusout":
              $ = "blur", T = _s;
              break;
            case "beforeblur":
            case "afterblur":
              T = _s;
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
              T = qo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = l0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = b0;
              break;
            case cf:
            case rf:
            case of:
              T = i0;
              break;
            case ff:
              T = S0;
              break;
            case "scroll":
            case "scrollend":
              T = e0;
              break;
            case "wheel":
              T = N0;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = s0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Qo;
              break;
            case "submit":
              T = p0;
              break;
            case "toggle":
            case "beforetoggle":
              T = T0;
          }
          var fe = (t & 4) !== 0, xe = !fe && (e === "scroll" || e === "scrollend"), j = fe ? S !== null ? S + "Capture" : null : S;
          fe = [];
          for (var p = N, E; p !== null; ) {
            var H = p;
            if (E = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || E === null || j === null || (H = zn(p, j), H != null && fe.push(
              ci(p, H, E)
            )), xe) break;
            p = p.return;
          }
          0 < fe.length && (S = new T(
            S,
            $,
            null,
            l,
            C
          ), B.push({ event: S, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (T = e === "mouseover" || e === "pointerover", S = e === "mouseout" || e === "pointerout", T && l !== Os && ($ = l.relatedTarget || l.fromElement) && (la($) || $[Ca]))
            break e;
          (S || T) && ($ = C.window === C ? C : (T = C.ownerDocument) ? T.defaultView || T.parentWindow : window, S ? (T = l.relatedTarget || l.toElement, S = N, T = T ? la(T) : null, T !== null && (xe = y(T), fe = T.tag, T !== xe || fe !== 5 && fe !== 27 && fe !== 6) && (T = null)) : (S = null, T = N), S !== T && (fe = qo, H = "onMouseLeave", j = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (fe = Qo, H = "onPointerLeave", j = "onPointerEnter", p = "pointer"), xe = S == null ? $ : An(S), E = T == null ? $ : An(T), $ = new fe(
            H,
            p + "leave",
            S,
            l,
            C
          ), $.target = xe, $.relatedTarget = E, H = null, la(C) === N && (fe = new fe(
            j,
            p + "enter",
            T,
            l,
            C
          ), fe.target = E, fe.relatedTarget = xe, H = fe), xe = H, fe = S && T ? W(
            S,
            T,
            wg
          ) : null, S !== null && Ym(
            B,
            $,
            S,
            fe,
            !1
          ), T !== null && xe !== null && Ym(
            B,
            xe,
            T,
            fe,
            !0
          )));
        }
        e: {
          if (S = N ? An(N) : window, T = S.nodeName && S.nodeName.toLowerCase(), T === "select" || T === "input" && S.type === "file")
            var ie = Wo;
          else if (ko(S))
            if ($o)
              ie = U0;
            else {
              ie = _0;
              var Me = D0;
            }
          else
            T = S.nodeName, !T || T.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? N && Ts(N.elementType) && (ie = Wo) : ie = R0;
          if (ie && (ie = ie(e, N))) {
            Fo(
              B,
              ie,
              l,
              C
            );
            break e;
          }
          Me && Me(e, S, N);
        }
        switch (Me = N ? An(N) : window, e) {
          case "focusin":
            (ko(Me) || Me.contentEditable === "true") && (Ya = Me, qs = N, Bn = null);
            break;
          case "focusout":
            Bn = qs = Ya = null;
            break;
          case "mousedown":
            Gs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gs = !1, uf(B, l, C);
            break;
          case "selectionchange":
            if (B0) break;
          case "keydown":
          case "keyup":
            uf(B, l, C);
        }
        var me;
        if (Us)
          e: {
            switch (e) {
              case "compositionstart":
                var ge = "onCompositionStart";
                break e;
              case "compositionend":
                ge = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ge = "onCompositionUpdate";
                break e;
            }
            ge = void 0;
          }
        else
          La ? Ko(e, l) && (ge = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ge = "onCompositionStart");
        ge && (Xo && l.locale !== "ko" && (La || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && La && (me = Lo()) : (Al = C, Cs = "value" in Al ? Al.value : Al.textContent, La = !0)), Me = Zu(N, ge), 0 < Me.length && (ge = new Go(
          ge,
          e,
          null,
          l,
          C
        ), B.push({ event: ge, listeners: Me }), me ? ge.data = me : (me = Jo(l), me !== null && (ge.data = me)))), (me = M0 ? A0(e, l) : z0(e, l)) && (ge = Zu(N, "onBeforeInput"), 0 < ge.length && (Me = new Go(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          C
        ), B.push({
          event: Me,
          listeners: ge
        }), Me.data = me)), Mg(
          B,
          e,
          N,
          l,
          C
        );
      }
      Bm(B, t);
    });
  }
  function ci(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Zu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = zn(e, l), n != null && a.unshift(
        ci(e, n, i)
      ), n = zn(e, t), n != null && a.push(
        ci(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function wg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ym(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var o = l, h = o.alternate, N = o.stateNode;
      if (o = o.tag, h !== null && h === a) break;
      o !== 5 && o !== 26 && o !== 27 || N === null || (h = N, n ? (N = zn(l, i), N != null && s.unshift(
        ci(l, N, h)
      )) : n || (N = zn(l, i), N != null && s.push(
        ci(l, N, h)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Dg = /\r\n?/g, _g = /\u0000|\uFFFD/g;
  function qm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Dg, `
`).replace(_g, "");
  }
  function Gm(e, t) {
    return t = qm(t), qm(e) === t;
  }
  function Re(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ua(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ua(e, "" + a);
        else return;
        break;
      case "className":
        Li(e, "class", a);
        break;
      case "tabIndex":
        Li(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Li(e, l, a);
        break;
      case "style":
        Uo(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Li(e, "data", a);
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
        a = Yi(a), e.setAttribute(l, a);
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
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Re(e, t, "name", n.name, n, null), Re(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Re(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Re(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Re(e, t, "encType", n.encType, n, null), Re(e, t, "method", n.method, n, null), Re(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Yi(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = kt);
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
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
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
        l = Yi(a), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), Bi(e, "popover", a);
        break;
      case "xlinkActuate":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Bi(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Iv.get(l) || l, Bi(e, l, a);
        else return;
    }
    ze = !0;
  }
  function Nr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Uo(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = kt);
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
        if (!To.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[mt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            ze = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Bi(e, l, a);
          }
        return;
    }
    ze = !0;
  }
  function ut(e, t, l) {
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
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Re(e, t, i, s, l, null);
              }
          }
        n && Re(e, t, "srcSet", l.srcSet, l, null), a && Re(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var o = i = s = n = null, h = null, N = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var C = l[a];
            if (C != null)
              switch (a) {
                case "name":
                  n = C;
                  break;
                case "type":
                  s = C;
                  break;
                case "checked":
                  h = C;
                  break;
                case "defaultChecked":
                  N = C;
                  break;
                case "value":
                  i = C;
                  break;
                case "defaultValue":
                  o = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Re(e, t, a, C, l, null);
              }
          }
        wo(
          e,
          i,
          o,
          h,
          N,
          s,
          n,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (o = l[n], o != null))
            switch (n) {
              case "value":
                i = o;
                break;
              case "defaultValue":
                s = o;
                break;
              case "multiple":
                a = o;
              default:
                Re(e, t, n, o, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? Ra(e, !!a, t, !1) : l != null && Ra(e, !!a, l, !0);
        return;
      case "textarea":
        Te("invalid", e), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (o = l[s], o != null))
            switch (s) {
              case "value":
                a = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                i = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(r(91));
                break;
              default:
                Re(e, t, s, o, l, null);
            }
        _o(e, a, n, i);
        return;
      case "option":
        for (h in l)
          l.hasOwnProperty(h) && (a = l[h], a != null) && (h === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Re(e, t, h, a, l, null));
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
        for (a = 0; a < si.length; a++)
          Te(si[a], e);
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
        for (N in l)
          if (l.hasOwnProperty(N) && (a = l[N], a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Re(e, t, N, a, l, null);
            }
        return;
      default:
        if (Ts(t)) {
          for (C in l)
            l.hasOwnProperty(C) && (a = l[C], a !== void 0 && Nr(
              e,
              t,
              C,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && (a = l[o], a != null && Re(e, t, o, a, l, null));
  }
  var Rg = {};
  function Ug(e, t, l, a) {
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
        var n = null, i = null, s = null, o = null, h = null, N = null, C = null;
        for (T in l) {
          var B = l[T];
          if (l.hasOwnProperty(T) && B != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                h = B;
              default:
                a.hasOwnProperty(T) || Re(e, t, T, null, a, B);
            }
        }
        for (var S in a) {
          var T = a[S];
          if (B = l[S], a.hasOwnProperty(S) && (T != null || B != null))
            switch (S) {
              case "type":
                T !== B && (ze = !0), i = T;
                break;
              case "name":
                T !== B && (ze = !0), n = T;
                break;
              case "checked":
                T !== B && (ze = !0), N = T;
                break;
              case "defaultChecked":
                T !== B && (ze = !0), C = T;
                break;
              case "value":
                T !== B && (ze = !0), s = T;
                break;
              case "defaultValue":
                T !== B && (ze = !0), o = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(r(137, t));
                break;
              default:
                T !== B && Re(
                  e,
                  t,
                  S,
                  T,
                  a,
                  B
                );
            }
        }
        Ns(
          e,
          s,
          o,
          h,
          N,
          C,
          i,
          n
        );
        return;
      case "select":
        T = s = o = S = null;
        for (i in l)
          if (h = l[i], l.hasOwnProperty(i) && h != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                T = h;
              default:
                a.hasOwnProperty(i) || Re(
                  e,
                  t,
                  i,
                  null,
                  a,
                  h
                );
            }
        for (n in a)
          if (i = a[n], h = l[n], a.hasOwnProperty(n) && (i != null || h != null))
            switch (n) {
              case "value":
                i !== h && (ze = !0), S = i;
                break;
              case "defaultValue":
                i !== h && (ze = !0), o = i;
                break;
              case "multiple":
                i !== h && (ze = !0), s = i;
              default:
                i !== h && Re(
                  e,
                  t,
                  n,
                  i,
                  a,
                  h
                );
            }
        t = o, l = s, a = T, S != null ? Ra(e, !!l, S, !1) : !!a != !!l && (t != null ? Ra(e, !!l, t, !0) : Ra(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = S = null;
        for (o in l)
          if (n = l[o], l.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                Re(e, t, o, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (ze = !0), S = n;
                break;
              case "defaultValue":
                n !== i && (ze = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== i && Re(e, t, s, n, a, i);
            }
        Do(e, S, T);
        return;
      case "option":
        for (var $ in l)
          S = l[$], l.hasOwnProperty($) && S != null && !a.hasOwnProperty($) && ($ === "selected" ? e.selected = !1 : Re(
            e,
            t,
            $,
            null,
            a,
            S
          ));
        for (h in a)
          S = a[h], T = l[h], a.hasOwnProperty(h) && S !== T && (S != null || T != null) && (h === "selected" ? (S !== T && (ze = !0), e.selected = S && typeof S != "function" && typeof S != "symbol") : Re(
            e,
            t,
            h,
            S,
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
        for (var fe in l)
          S = l[fe], l.hasOwnProperty(fe) && S != null && !a.hasOwnProperty(fe) && Re(e, t, fe, null, a, S);
        for (N in a)
          if (S = a[N], T = l[N], a.hasOwnProperty(N) && S !== T && (S != null || T != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(r(137, t));
                break;
              default:
                Re(
                  e,
                  t,
                  N,
                  S,
                  a,
                  T
                );
            }
        return;
      default:
        if (Ts(t)) {
          for (var xe in l)
            S = l[xe], l.hasOwnProperty(xe) && S !== void 0 && !a.hasOwnProperty(xe) && Nr(
              e,
              t,
              xe,
              void 0,
              a,
              S
            );
          for (C in a)
            S = a[C], T = l[C], !a.hasOwnProperty(C) || S === T || S === void 0 && T === void 0 || Nr(
              e,
              t,
              C,
              S,
              a,
              T
            );
          return;
        }
    }
    for (var j in l)
      S = l[j], l.hasOwnProperty(j) && S != null && !a.hasOwnProperty(j) && Re(e, t, j, null, a, S);
    for (B in a)
      S = a[B], T = l[B], !a.hasOwnProperty(B) || S === T || S == null && T == null || Re(e, t, B, S, a, T);
  }
  function Qm(e) {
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
  function Hg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, o = n.duration;
        if (i && o && Qm(s)) {
          for (s = 0, o = n.responseEnd, a += 1; a < l.length; a++) {
            var h = l[a], N = h.startTime;
            if (N > o) break;
            var C = h.transferSize, B = h.initiatorType;
            C && Qm(B) && (h = h.responseEnd, s += C * (h < o ? 1 : (o - N) / (h - N)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Er = null, Tr = null;
  function ri(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Xm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Vm(e, t) {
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
  function Zm(e, t, l, a) {
    return l = ri(
      l
    ).createElement(e), l[tt] = a, l[mt] = t, ut(l, e, t), We(l), l;
  }
  function Or(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Mr = null;
  function Bg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Mr ? !1 : (Mr = e, !0) : (Mr = null, !1);
  }
  var Ar = typeof setTimeout == "function" ? setTimeout : void 0, Lg = typeof clearTimeout == "function" ? clearTimeout : void 0, Km = typeof Promise == "function" ? Promise : void 0, Jm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ar, Yg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Km < "u" ? function(e) {
    return Km.resolve(null).then(e).catch(qg);
  } : Ar;
  function qg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function kl(e) {
    return e === "head";
  }
  function km(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), bn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Hr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Hr(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, o = i.nodeName;
            i[Mn] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Hr(e.ownerDocument.body);
      l = n;
    } while (l);
    bn(t);
  }
  function Fm(e, t) {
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
  function Wm(e, t, l) {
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
  function $m(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Gg(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function zr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Gg(t, l, e);
  }
  function Qg(e) {
    return e.documentElement.clientHeight;
  }
  function Xg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Vg(e, t, l, a, n, i, s, o, h) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var C = N.startViewTransition({
        update: function() {
          var S = N.defaultView, T = S.navigation && S.navigation.transition, $ = N.fonts.status;
          a();
          var fe = [];
          if ($ === "loaded" && (Qg(N), N.fonts.status === "loading" && fe.push(N.fonts.ready)), $ = fe.length, e !== null)
            for (var xe = e.suspenseyImages, j = 0, p = 0; p < xe.length; p++) {
              var E = xe[p];
              if (!E.complete) {
                var H = E.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < S.innerHeight && H.left < S.innerWidth) {
                  if (j += yh(E), j > ku) {
                    fe.length = $;
                    break;
                  }
                  E = new Promise(
                    Xg.bind(E)
                  ), fe.push(E);
                }
              }
            }
          if (0 < fe.length)
            return S = Promise.race([
              Promise.all(fe),
              new Promise(function(ie) {
                return setTimeout(ie, 500);
              })
            ]).then(n, n), (T ? Promise.allSettled([T.finished, S]) : S).then(i, i);
          if (n(), T)
            return T.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      N.__reactViewTransition = C;
      var B = [];
      return C.ready.then(
        function() {
          for (var S = N.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < S.length; T++) {
            var $ = S[T], fe = $.effect, xe = fe.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              B.push($), $ = fe.getKeyframes();
              for (var j = xe = void 0, p = !0, E = 0; E < $.length; E++) {
                var H = $[E], ie = H.width;
                if (xe === void 0) xe = ie;
                else if (xe !== ie) {
                  p = !1;
                  break;
                }
                if (ie = H.height, j === void 0) j = ie;
                else if (j !== ie) {
                  p = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              p && xe !== void 0 && j !== void 0 && (fe.setKeyframes($), p = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), p.width !== xe || p.height !== j) && (p = $[0], p.width = xe, p.height = j, p = $[$.length - 1], p.width = xe, p.height = j, fe.setKeyframes($));
            }
          }
          s();
        },
        function(S) {
          N.__reactViewTransition === C && (N.__reactViewTransition = null);
          try {
            typeof S == "object" && S !== null && S.name === "InvalidStateError" && (S.message === "View transition was skipped because document visibility state is hidden." || S.message === "Skipping view transition because document visibility state has become hidden." || S.message === "Skipping view transition because viewport size changed." || S.message === "Transition was aborted because of invalid state") && (S = null), S !== null && h(S);
          } finally {
            a(), n(), s();
          }
        }
      ), C.finished.finally(function() {
        for (var S = 0; S < B.length; S++)
          B[S].cancel();
        N.__reactViewTransition === C && (N.__reactViewTransition = null), o();
      }), C;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function Na(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Na.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : k({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Na.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Im(e) {
    return {
      name: e,
      group: new Na("group", e),
      imagePair: new Na("image-pair", e),
      old: new Na("old", e),
      new: new Na("new", e)
    };
  }
  function zt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  zt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (eh(i, e, t, l) === -1) {
        var s = this, o = t;
        l != null && typeof l != "boolean" && l.once === !0 && (o = function(h) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, h) : t.handleEvent(h);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = mn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: o,
          cleanup: n
        }), g(
          this._fragmentFiber.child,
          !1,
          Zg,
          e,
          o,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Zg(e, t, l, a) {
    return J(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  zt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = eh(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = mn(n.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        Kg,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Kg(e, t, l, a) {
    return J(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function mn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Pm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function eh(e, t, l, a) {
    if (e.length === 0) return -1;
    a = Pm(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && Pm(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  zt.prototype.dispatchEvent = function(e) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = J(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            mn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            mn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, zt.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      th,
      e,
      void 0,
      void 0
    );
  };
  function th(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), np(e, t));
  }
  zt.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      Cr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !th(t[l], e); l--) ;
  };
  function Cr(e, t) {
    return t.push(e), !1;
  }
  zt.prototype.blur = function() {
    var e = A(
      this._fragmentFiber
    );
    e !== null && (e = J(e), e = ri(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      Jg,
      e,
      void 0,
      void 0
    ));
  };
  function Jg(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      kg,
      e,
      void 0,
      void 0
    );
  };
  function kg(e, t) {
    return e.tag === 6 || (e = J(e), t.observe(e)), !1;
  }
  zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        Fg,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Zt.length; l++) {
        var a = Zt[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Zt[t++] = a;
      }
      Zt.length = t;
    }
  };
  function Fg(e, t) {
    return e.tag === 6 || (e = J(e), t.unobserve(e)), !1;
  }
  var Zt = [], wr = !1;
  function Wg(e, t, l) {
    Zt.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), wr || (wr = !0, ip(function() {
      wr = !1;
      var a = Zt;
      Zt = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  zt.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      $g,
      e,
      void 0,
      void 0
    ), e;
  };
  function $g(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = J(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  zt.prototype.getRootNode = function(e) {
    var t = A(
      this._fragmentFiber
    );
    return t === null ? this : J(t).getRootNode(e);
  }, zt.prototype.compareDocumentPosition = function(e) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    g(
      this._fragmentFiber.child,
      !1,
      Cr,
      l,
      void 0,
      void 0
    );
    var a = J(t);
    if (l.length === 0) {
      if (l = a, L(this._fragmentFiber)) {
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
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = G(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = J(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = J(l[0]), n = J(l[l.length - 1]);
    var i = L(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), o = n.compareDocumentPosition(e), h = s & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return o = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || h || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ig(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ig(e, t, l, a, n) {
    var i = la(n);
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
        for (i = t, t = A(t); i !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = W(
      l,
      i,
      re
    ), t === null ? t = !1 : (g(
      t,
      !0,
      te,
      i,
      l
    ), i = x, x = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = W(
      a,
      i,
      re
    ), t === null ? t = !1 : (g(
      t,
      !0,
      se,
      i,
      a
    ), i = x, le = x = null, t = i !== null)), t) : !1;
  }
  function lh(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  zt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      Cr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = G(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || A(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = J(a), lh(e, l);
        return;
      }
      if (a = J(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = J(n), lh(n, l)) : J(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function Pg(e, t) {
    return e = J(e), ah(e, t), !1;
  }
  function ah(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function nh(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          mn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, o = 0; o < Zt.length; o++) {
        var h = Zt[o];
        (h.fragmentInstance !== t || h.observer !== i || h.instance !== e) && (Zt[s++] = h);
      }
      Zt.length = s, i.observe(e);
    }), ah(e, t));
  }
  function ep(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          mn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Wg(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Dr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Dr(l), Hi(l);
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
  function tp(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Mn])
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
      if (e = Bt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function lp(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Bt(e.nextSibling), e === null)) return null;
    return e;
  }
  function ih(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Bt(e.nextSibling), e === null)) return null;
    return e;
  }
  function _r(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Rr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function ap(e, t) {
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
  function Bt(e) {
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
  var Ur = null;
  function uh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Bt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function sh(e) {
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
  function np(e, t) {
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
  function ip(e) {
    Jm(function() {
      Jm(function(t) {
        return e(t);
      });
    });
  }
  function ch(e, t, l) {
    switch (t = ri(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function rh(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Re(e, t, a, null, Rg, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === kt && (e.onclick = null), Hi(e);
  }
  function Hr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Hi(e);
  }
  var Lt = /* @__PURE__ */ new Map(), oh = /* @__PURE__ */ new Set();
  function oi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var jl = he.d;
  he.d = {
    f: up,
    r: sp,
    D: cp,
    C: rp,
    L: op,
    m: fp,
    X: mp,
    S: dp,
    M: hp
  };
  function up() {
    var e = jl.f(), t = Yu();
    return e || t;
  }
  function sp(e) {
    var t = wa(e);
    t !== null && t.tag === 5 && t.type === "form" ? dd(t) : jl.r(e);
  }
  var hn = typeof document > "u" ? null : document;
  function fh(e, t, l) {
    var a = hn;
    if (a && typeof t == "string" && t) {
      var n = Ct(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), oh.has(n) || (oh.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ut(t, "link", e), We(t), a.head.appendChild(t)));
    }
  }
  function cp(e) {
    jl.D(e), fh("dns-prefetch", e, null);
  }
  function rp(e, t) {
    jl.C(e, t), fh("preconnect", e, t);
  }
  function op(e, t, l) {
    jl.L(e, t, l);
    var a = hn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Ct(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ct(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ct(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ct(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = vn(e);
          break;
        case "script":
          i = gn(e);
      }
      if (!(Lt.has(i) || (e = k(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Lt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(fi(i)) || t === "script" && a.querySelector(di(i))))) {
        var s = a.createElement("link");
        ut(s, "link", e), t === "style" && (s[Ui] = !0, s.onload = s.onerror = function() {
          No(s);
        }), We(s), a.head.appendChild(s);
      }
    }
  }
  function fp(e, t) {
    jl.m(e, t);
    var l = hn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Ct(a) + '"][href="' + Ct(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = gn(e);
      }
      if (!Lt.has(i) && (e = k({ rel: "modulepreload", href: e }, t), Lt.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(di(i)))
              return;
        }
        a = l.createElement("link"), ut(a, "link", e), We(a), l.head.appendChild(a);
      }
    }
  }
  function dp(e, t, l) {
    jl.S(e, t, l);
    var a = hn;
    if (a && e) {
      var n = Da(a).hoistableStyles, i = vn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var o = { loading: 0, preload: null };
        if (s = a.querySelector(
          fi(i)
        ))
          o.loading = 5;
        else {
          e = k(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Lt.get(i)) && Br(e, l);
          var h = s = a.createElement("link");
          We(h), ut(h, "link", e), h._p = new Promise(function(N, C) {
            h.onload = N, h.onerror = C;
          }), h.addEventListener("load", function() {
            o.loading |= 1;
          }), h.addEventListener("error", function() {
            o.loading |= 2;
          }), o.loading |= 4, Ku(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: o
        }, n.set(i, s);
      }
    }
  }
  function mp(e, t) {
    jl.X(e, t);
    var l = hn;
    if (l && e) {
      var a = Da(l).hoistableScripts, n = gn(e), i = a.get(n);
      i || (i = l.querySelector(di(n)), i || (e = k({ src: e, async: !0 }, t), (t = Lt.get(n)) && Lr(e, t), i = l.createElement("script"), We(i), ut(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function hp(e, t) {
    jl.M(e, t);
    var l = hn;
    if (l && e) {
      var a = Da(l).hoistableScripts, n = gn(e), i = a.get(n);
      i || (i = l.querySelector(di(n)), i || (e = k({ src: e, async: !0, type: "module" }, t), (t = Lt.get(n)) && Lr(e, t), i = l.createElement("script"), We(i), ut(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function dh(e, t, l, a) {
    var n = (n = Tl.current) ? oi(n) : null;
    if (!n) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = vn(l.href), t = Da(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = vn(l.href);
          var i = Da(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            fi(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = Lt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Lt.set(e, i)), vp(
            n,
            e,
            i,
            s.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = gn(l), t = Da(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function vn(e) {
    return 'href="' + Ct(e) + '"';
  }
  function fi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function mh(e) {
    return k({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function vp(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ui] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ui] = !0, t.onload = t.onerror = No.bind(null, t), ut(t, "link", l), We(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function gn(e) {
    return '[src="' + Ct(e) + '"]';
  }
  function di(e) {
    return "script[async]" + e;
  }
  function hh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Ct(l.href) + '"]'
          );
          if (a)
            return t.instance = a, We(a), a;
          var n = k({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), We(a), ut(a, "style", n), Ku(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = vn(l.href);
          var i = e.querySelector(
            fi(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, We(i), i;
          a = mh(l), (n = Lt.get(n)) && Br(a, n), i = (e.ownerDocument || e).createElement("link"), We(i);
          var s = i;
          return s._p = new Promise(function(o, h) {
            s.onload = o, s.onerror = h;
          }), ut(i, "link", a), t.state.loading |= 4, Ku(i, l.precedence, e), t.instance = i;
        case "script":
          return i = gn(l.src), (n = e.querySelector(
            di(i)
          )) ? (t.instance = n, We(n), n) : (a = l, (n = Lt.get(i)) && (a = k({}, l), Lr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), We(n), ut(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ku(a, l.precedence, e));
    return t.instance;
  }
  function Ku(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var o = a[s];
      if (o.dataset.precedence === t) i = o;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Br(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Lr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ju = null;
  function vh(e, t, l) {
    if (Ju === null) {
      var a = /* @__PURE__ */ new Map(), n = Ju = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ju, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Mn] || i[tt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var o = a.get(s);
        o ? o.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Yr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function gp(e, t, l) {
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
  function gh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function ph(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function yh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function bh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += yh(t), e.suspenseyImages.push(t)), e = bp.bind(e), t.decode().then(e, e));
  }
  function pp(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = vn(a.href), i = t.querySelector(
          fi(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = mi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, We(i);
          return;
        }
        i = t.ownerDocument || t, a = mh(a), (n = Lt.get(n)) && Br(a, n), i = i.createElement("link"), We(i);
        var s = i;
        s._p = new Promise(function(o, h) {
          s.onload = o, s.onerror = h;
        }), ut(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = mi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var ku = 0;
  function yp(e, t) {
    return e.stylesheets && e.count === 0 && Wu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Wu(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ku === 0 && (ku = 62500 * Hg());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Wu(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > ku ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function xh(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Wu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function mi() {
    this.count--, xh(this);
  }
  function bp() {
    this.imgCount--, xh(this);
  }
  var Fu = null;
  function Wu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Fu = /* @__PURE__ */ new Map(), t.forEach(xp, e), Fu = null, mi.call(e));
  }
  function xp(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Fu.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Fu.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = mi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var pn = {
    $$typeof: Q,
    Provider: null,
    Consumer: null,
    _currentValue: Yt,
    _currentValue2: Yt,
    _threadCount: 0
  };
  function Sp(e, t, l, a, n, i, s, o, h) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = bs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bs(0), this.hiddenUpdates = bs(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = h, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sh(e, t, l, a, n, i, s, o, h, N, C, B) {
    return e = new Sp(
      e,
      t,
      l,
      s,
      h,
      N,
      C,
      B,
      o
    ), t = 1, i === !0 && (t |= 24), i = ht(3, null, null, t), e.current = i, i.stateNode = e, t = ec(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, nc(i), e;
  }
  function jh(e) {
    return e ? (e = Qa, e) : Qa;
  }
  function Nh(e, t, l, a, n, i) {
    n = jh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Hl(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Bl(e, a, t), l !== null && (yt(l, e, t), Vn(l, e, t));
  }
  function Eh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function qr(e, t) {
    Eh(e, t), (e = e.alternate) && Eh(e, t);
  }
  function Th(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ua(e, 67108864);
      t !== null && yt(t, e, 67108864), qr(e, 67108864);
    }
  }
  function Oh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = At();
      t = xs(t);
      var l = ua(e, t);
      l !== null && yt(l, e, t), qr(e, t);
    }
  }
  var yn = !0;
  function jp(e, t, l, a) {
    var n = P.T;
    P.T = null;
    var i = he.p;
    try {
      he.p = 2, Gr(e, t, l, a);
    } finally {
      he.p = i, P.T = n;
    }
  }
  function Np(e, t, l, a) {
    var n = P.T;
    P.T = null;
    var i = he.p;
    try {
      he.p = 8, Gr(e, t, l, a);
    } finally {
      he.p = i, P.T = n;
    }
  }
  function Gr(e, t, l, a) {
    if (yn) {
      var n = Qr(a);
      if (n === null)
        jr(
          e,
          t,
          a,
          $u,
          l
        ), Ah(e, a);
      else if (Tp(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Ah(e, a), t & 4 && -1 < Ep.indexOf(e)) {
        for (; n !== null; ) {
          var i = wa(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = ta(i.pendingLanes);
                  if (s !== 0) {
                    var o = i;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; s; ) {
                      var h = 1 << 31 - St(s);
                      o.entanglements[1] |= h, s &= ~h;
                    }
                    nl(i), (Ce & 6) === 0 && (Hu = bt() + 500, ui(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = ua(i, 2), o !== null && yt(o, i, 2), Yu(), qr(i, 2);
            }
          if (i = Qr(a), i === null && jr(
            e,
            t,
            a,
            $u,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        jr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Qr(e) {
    return e = Ms(e), Xr(e);
  }
  var $u = null;
  function Xr(e) {
    if ($u = null, e = la(e), e !== null) {
      var t = y(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = M(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = D(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return $u = e, null;
  }
  function Mh(e) {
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
        switch (Hv()) {
          case oo:
            return 2;
          case fo:
            return 8;
          case Ci:
          case Bv:
            return 32;
          case mo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Vr = !1, Fl = null, Wl = null, $l = null, hi = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), Il = [], Ep = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ah(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Fl = null;
        break;
      case "dragenter":
      case "dragleave":
        Wl = null;
        break;
      case "mouseover":
      case "mouseout":
        $l = null;
        break;
      case "pointerover":
      case "pointerout":
        hi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vi.delete(t.pointerId);
    }
  }
  function gi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = wa(t), t !== null && Th(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Tp(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Fl = gi(
          Fl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Wl = gi(
          Wl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return $l = gi(
          $l,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return hi.set(
          i,
          gi(
            hi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, vi.set(
          i,
          gi(
            vi.get(i) || null,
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
  function zh(e) {
    var t = la(e.target);
    if (t !== null) {
      var l = y(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = M(l), t !== null) {
            e.blockedOn = t, xo(e.priority, function() {
              Oh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = D(l), t !== null) {
            e.blockedOn = t, xo(e.priority, function() {
              Oh(l);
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
  function Iu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Qr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Os = a, l.target.dispatchEvent(a), Os = null;
      } else
        return t = wa(l), t !== null && Th(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Ch(e, t, l) {
    Iu(e) && l.delete(t);
  }
  function Op() {
    Vr = !1, Fl !== null && Iu(Fl) && (Fl = null), Wl !== null && Iu(Wl) && (Wl = null), $l !== null && Iu($l) && ($l = null), hi.forEach(Ch), vi.forEach(Ch);
  }
  function Pu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Vr || (Vr = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Op
    )));
  }
  var es = null;
  function wh(e) {
    es !== e && (es = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        es === e && (es = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Xr(a || l) === null)
              continue;
            break;
          }
          var i = wa(l);
          i !== null && (e.splice(t, 3), t -= 3, Tc(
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
  function bn(e) {
    function t(h) {
      return Pu(h, e);
    }
    Fl !== null && Pu(Fl, e), Wl !== null && Pu(Wl, e), $l !== null && Pu($l, e), hi.forEach(t), vi.forEach(t);
    for (var l = 0; l < Il.length; l++) {
      var a = Il[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Il.length && (l = Il[0], l.blockedOn === null); )
      zh(l), l.blockedOn === null && Il.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[mt] || null;
        if (typeof i == "function")
          s || wh(l);
        else if (s) {
          var o = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[mt] || null)
              o = s.formAction;
            else if (Xr(n) !== null) continue;
          } else o = s.action;
          typeof o == "function" ? l[a + 1] = o : (l.splice(a, 3), a -= 3), wh(l);
        }
      }
  }
  function Dh() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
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
  function Zr(e) {
    this._internalRoot = e;
  }
  ts.prototype.render = Zr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, a = At();
    Nh(l, a, e, t, null, null);
  }, ts.prototype.unmount = Zr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nh(e.current, 2, null, e, null, null), Yu(), t[Ca] = null;
    }
  };
  function ts(e) {
    this._internalRoot = e;
  }
  ts.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = bo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Il.length && t !== 0 && t < Il[l].priority; l++) ;
      Il.splice(l, 0, e), l === 0 && zh(e);
    }
  };
  var _h = f.version;
  if (_h !== "19.3.1")
    throw Error(
      r(
        527,
        _h,
        "19.3.1"
      )
    );
  he.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = _(t), e = e !== null ? z(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Mp = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ls = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ls.isDisabled && ls.supportsFiber)
      try {
        En = ls.inject(
          Mp
        ), xt = ls;
      } catch {
      }
  }
  return yi.createRoot = function(e, t) {
    if (!m(e)) throw Error(r(299));
    var l = !1, a = "", n = jd, i = Nd, s = Ed;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = Sh(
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
      s,
      Dh
    ), e[Ca] = t.current, Sr(e), new Zr(t);
  }, yi.hydrateRoot = function(e, t, l) {
    if (!m(e)) throw Error(r(299));
    var a = !1, n = "", i = jd, s = Nd, o = Ed, h = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (o = l.onRecoverableError), l.formState !== void 0 && (h = l.formState)), t = Sh(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      h,
      i,
      s,
      o,
      Dh
    ), t.context = jh(null), l = t.current, a = At(), a = xs(a), n = Hl(a), n.callback = null, Bl(l, n, a), l = a, t.current.lanes = l, On(t, l), nl(t), e[Ca] = t.current, Sr(e), new ts(t);
  }, yi.version = "19.3.1", yi;
}
var Vh;
function Lp() {
  if (Vh) return Fr.exports;
  Vh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), Fr.exports = Bp(), Fr.exports;
}
var Yp = Lp();
const bi = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Zh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function qp({ paused: c }) {
  const f = R.useRef(null), d = R.useRef(null), [r, m] = R.useState(!1), [y, M] = R.useState(0);
  R.useEffect(() => {
    const O = new IntersectionObserver(
      (_) => {
        for (const z of _)
          z.isIntersecting && (z.target.classList.add("seen"), z.target === d.current && m(!0), O.unobserve(z.target));
      },
      { threshold: 0.15 }
    );
    return f.current?.querySelectorAll("section").forEach((_) => O.observe(_)), () => O.disconnect();
  }, []), R.useEffect(() => {
    const O = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (c || O) {
      M(bi.length);
      return;
    }
    if (!r) return;
    let _ = 0;
    const z = window.setInterval(() => {
      _ = Math.min(bi.length, _ + 4), M(_), _ >= bi.length && clearInterval(z);
    }, 32);
    return () => clearInterval(z);
  }, [r, c]);
  const D = y >= bi.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: f, "data-paused": c, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((O) => /* @__PURE__ */ u.jsx("li", { children: O }, O)) }),
    /* @__PURE__ */ u.jsxs("section", { ref: d, className: "story-section", children: [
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
          "data-active": r,
          "data-done": D,
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ u.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                bi.slice(0, y),
                !D && !c && /* @__PURE__ */ u.jsx("span", { className: "caret-block" })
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
            Zh.map((O) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: O.x,
                  cy: O.y,
                  r: "10",
                  className: "station-dot " + O.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: O.x,
                  y: O.y + (O.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: O.name
                }
              )
            ] }, O.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Zh.map((O) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#problems", children: O.name }) }, O.name)) })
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
      ].map(([O, _]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: O }),
        /* @__PURE__ */ u.jsx("p", { children: _ })
      ] }, O))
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
function Gp(c, f, d) {
  const r = c.getContext("2d"), m = matchMedia("(prefers-reduced-motion: reduce)");
  let y = !1, M = !1, D, O, _ = 0;
  const z = [0, 1].map((Y) => Array.from({ length: Y ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function g(Y, ae) {
    const K = ae === 1;
    r.strokeStyle = K ? "#aadfff55" : "#86bfff33", r.lineWidth = K ? 1.7 : 1, r.beginPath();
    for (const [ee, ue, ve] of z[ae]) {
      const I = (ue + Y * ((K ? 750 : 330) + ve * 130)) % 1e3, Q = ee - I * 0.21, w = (K ? 25 : 10) + ve * 9;
      r.moveTo(Q, I), r.lineTo(Q - w * 0.21, I + w);
    }
    if (r.stroke(), r.lineWidth = 1, !!K)
      for (let ee = 0; ee < 16; ee++) {
        const ue = (Y * 2.8 + ee * 0.731) % 1;
        if (ue > 0.56) continue;
        const ve = 154 + ee * 67 % 352, I = 854 - (ve - 154) * 0.035;
        for (const Q of [-1, 1]) G(ve + Q * ue * 12, I - 65 * ue * (0.56 - ue), 3, 2, "#c1eaff99");
      }
  }
  function A(Y) {
    for (let ae = 0; ae < 26; ae++) {
      const K = 26 + ae % 5 * 7, ee = Y * 1.6 + ae * 3, ue = (ae * 173 + Y * K) % 980, ve = (ae * 719 + Y * K * 1.5) % 1760 + Math.sin(ee) * 13 - 44, I = 2 + Math.abs(Math.cos(ee)) * 6;
      G(ve, ue, I, 4, "#ea7586bb"), G(ve + 2, ue - 2, I * 0.6, 3, "#ffced3");
    }
  }
  let L = -1;
  function G(Y, ae, K, ee, ue) {
    r.fillStyle = ue, r.fillRect(Math.round(Y), Math.round(ae), Math.round(K), Math.round(ee));
  }
  function X(Y, ae, K, ee) {
    const ue = r.createRadialGradient(Y, ae, 0, Y, ae, K);
    ue.addColorStop(0, ee), ue.addColorStop(1, "transparent"), r.fillStyle = ue, r.fillRect(Y - K, ae - K, K * 2, K * 2);
  }
  function J(Y, ae, K, ee, ue) {
    const ve = Math.floor(Y * 12) % 6, I = Math.max(0, 1 - Math.abs(ue - Math.round(ue)) * 6), Q = I * (2 - I) * 6, w = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][ve], U = "#080e21", Z = "#8296b9", b = "#253755";
    r.save(), r.translate(ae, K), r.scale(ee / 34, ee / 34), G(-6, -1, 12, 1, "#0008"), r.translate(0, -Q - (ve % 3 === 0 ? 1 : 0));
    function V(oe, ne, pe, v, q) {
      const de = Math.max(Math.abs(pe - oe), Math.abs(v - ne));
      for (let ce = 0; ce <= de; ce++) G(oe + (pe - oe) * ce / de, ne + (v - ne) * ce / de, 3, 3, q);
    }
    for (const oe of [0, 2]) {
      const ne = w[oe], pe = Math.round(ne / 2) + 1, v = oe ? U : b;
      V(-2, -8, pe, -6, v), V(pe, -6, ne, w[oe + 1] - 3, v), G(ne, w[oe + 1] - 1, 4, 1, Z);
    }
    V(-2, -9, 1, -13, U), V(1, -12, -6, -10, b), G(-3, -9, 6, 2, "#c23322"), G(0, -18, 7, 6, U), G(1, -19, 5, 1, Z), G(1, -16, 6, 2, "#f4a55c"), G(4, -16, 2, 1, "white"), G(-1, -13, 6, 2, "#ff492a");
    for (let oe = 0; oe < 13; oe++) {
      const ne = -13 - oe * 0.21 + Math.sin(Y * 10 - oe * 0.6) * oe * 0.11;
      G(-oe, ne, 1, 2, oe < 7 ? "#ff5531" : "#dc2814");
    }
    V(2, -11, 5, -9, b), G(6, -11, 2, 3, U), r.restore();
  }
  function x(Y, ae) {
    const K = (Y + 8) % 24, ee = Math.floor((Y + 8) / 24);
    f && K >= 6 && L !== ee && (L = ee, d(ee));
    const ue = 3.04 - K * 0.19;
    if (ue < -1.65) return;
    const ve = (U) => 590 + 940 / Math.max(0.77, U), I = (U) => 710 + (U - 590) * 0.051, Q = (U) => (U - 590) * 0.205;
    function w(U, Z, b, V, oe) {
      r.fillStyle = oe, r.beginPath(), r.moveTo(U, I(U) - Q(U) * b), r.lineTo(Z, I(Z) - Q(Z) * b), r.lineTo(Z, I(Z) - Q(Z) * V), r.lineTo(U, I(U) - Q(U) * V), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, K / 2);
    for (let U = 8; U >= 0; U--) {
      const Z = ue + U * 0.31, b = ve(Z), V = ve(Z + 0.305);
      if (V >= 1493) continue;
      const oe = (ne) => V + (b - V) * ne;
      w(V, b, 1, 0, ae ? "#acb9be" : "#475568"), w(V, b, 1, 0.97, "#bec7ce"), w(V, b, 0.94, 0.88, "#253040"), w(V, b, 0.25, 0.18, "#ec4931"), w(V, b, 0.1, 0, "#142331");
      for (let ne = 0; ne < 9; ne++) {
        const pe = oe((ne + 0.14) / 9), v = oe((ne + 0.92) / 9);
        ne % 3 === 0 && w(pe, v, 0.86, 0.12, "#273648"), w(pe, v, 0.78, 0.41, "#0c1625"), w(pe + 1, v - 1, 0.75, 0.44, ae ? "#485c74" : ne % 2 ? "#ffda98" : "#ffba77"), w(pe, v, 0.56, 0.53, "#533c4477"), w((pe + v) / 2, (pe + v) / 2 + 1, 0.77, 0.42, "#242733"), !ae && ne % 3 === 1 && w(pe + 2, v - 2, 0.53, 0.44, "#6c4540");
      }
      if (U === 0) {
        const ne = Q(b), pe = ne * 0.72, v = I(b) - ne;
        G(b, v, pe, ne, "#253340"), G(b + 2, v + 3, pe - 4, ne * 0.69, "#080f1c"), G(b + pe * 0.21, v + ne * 0.065, pe * 0.58, ne * 0.067, "#fa603f"), G(b, v + ne * 0.73, pe, ne * 0.09, "#fa4425");
        for (const q of [0.07, 0.57])
          G(b + q * pe, v + ne * 0.2, pe * 0.36, ne * 0.37, "#18283b"), G(b + q * pe, v + ne * 0.7, pe * 0.24, ne * 0.09, "#fff1cf"), X(b + (q + 0.12) * pe, v + ne * 0.75, pe * 0.38, "#ff9556cc");
      }
    }
    if (f) {
      const U = 4.25 - K * 0.31, Z = ve(ue + U * 0.31);
      U > 0 && Z < 1470 && J(Y, Z, I(Z) - Q(Z), Q(Z), U);
    }
    r.restore();
  }
  function le(Y, ae) {
    if (ae) return;
    const K = 520 + (Y + 6) % 27 * 34, ee = 205 - (K - 520) * 0.157;
    if (!(K >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (K - 520) / 130, (1220 - K) / 80));
      for (let ue = 0; ue < 12; ue++) G(K - 9 - ue * 5, ee + 2 + ue * 0.8, 5, 1, "#d2e5ff" + (85 - ue * 6).toString(16).padStart(2, "0"));
      G(K - 10, ee, 21, 3, "#111e32"), G(K - 9, ee - 4, 3, 5, "#111e32"), G(K - 3, ee - 3, 5, 9, "#111e32"), G(K + 9, ee, 3, 2, "#ffeed5"), Y % 1.8 < 0.24 && (G(K - 10, ee - 5, 3, 3, "#ff5037"), X(K - 9, ee - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function te(Y) {
    const ae = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), f && le(Y, ae), ae || g(Y, 0), x(Y, ae);
    for (let K = 0; K < 17; K++) {
      const ee = 739 + Math.sin(K * 0.27 - Y * 3) * K * 0.42;
      G(208 - K * 2, ee, 2, 12 - K * 0.6, ae ? "#cc2716" : "#b92114"), G(208 - K * 2, ee, 2, 2, "#ff4627");
    }
    if (ae) {
      A(Y);
      for (let K = 0; K < 5; K++) {
        const ee = (Y * 38 + 710 + K * 25) % 1800, ue = 145 + Math.abs(K - 2) * 12, ve = Math.sin(Y * 6 + K) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo(ee - 8, ue + ve), r.lineTo(ee, ue), r.lineTo(ee + 8, ue + ve), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(Y * 2.4) + 0.08 * Math.sin(Y * 13), X(1474, 350, 124, "#ff301642");
      for (let K = 0; K < 10; K++) {
        const ee = 745 + K * 76, ue = 741 + (ee - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(Y * 3 + K * 1.7), G(ee, ue, 7, 5, "#ffc496"), G(ee - 2, ue + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(Y * 2.3), X(307, 627, 32, "#ff472f"), X(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, g(Y, 1);
    }
  }
  function se(Y) {
    Y - O >= 30 && (_ += Math.min(Y - O, 90) / 1e3 * (f ? 1 : 0.5), O = Y, te(_)), D = requestAnimationFrame(se);
  }
  function re() {
    cancelAnimationFrame(D);
    const Y = y || m.matches || !M || document.hidden;
    te(_), O = performance.now(), Y || (D = requestAnimationFrame(se));
  }
  const W = new IntersectionObserver(([Y]) => {
    M = Y.isIntersecting, re();
  });
  W.observe(c);
  const k = new MutationObserver(re);
  return k.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", re), m.addEventListener("change", re), re(), { pause(Y) {
    y = Y, re();
  }, dispose() {
    cancelAnimationFrame(D), W.disconnect(), k.disconnect(), document.removeEventListener("visibilitychange", re), m.removeEventListener("change", re);
  } };
}
var Qp = ov();
function to(c) {
  const f = (c % 24 + 24) % 24;
  return f >= 5 && f < 8 ? "sunrise" : f >= 8 && f < 17 ? "day" : f >= 17 && f < 19 ? "sunset" : "night";
}
function fv(c) {
  try {
    return localStorage.getItem("codekar:" + c);
  } catch {
    return null;
  }
}
const ns = to((/* @__PURE__ */ new Date()).getHours()), ss = fv("theme");
let ji = ss === "light" ? "light" : ss === "dark" || ns === "night" ? "dark" : "light", dv = ss === "light" ? ns === "night" ? "day" : ns : ss === "dark" ? "night" : ns;
const lo = /* @__PURE__ */ new Set();
function mv(c) {
  return lo.add(c), () => lo.delete(c);
}
function hv() {
  return R.useSyncExternalStore(mv, () => ji);
}
function Xp() {
  return R.useSyncExternalStore(mv, () => dv);
}
function Vp() {
  const c = hv(), f = Xp(), [d, r] = R.useState(() => fv("dissolve") !== "false"), m = R.useRef(!1);
  R.useLayoutEffect(() => {
    document.documentElement.dataset.theme = c, document.documentElement.dataset.phase = f;
    try {
      localStorage.setItem("codekar:dissolve", String(d));
    } catch {
    }
  }, [c, f, d]);
  async function y(M) {
    if (m.current) return;
    const D = () => {
      ji = ji === "light" ? "dark" : "light", dv = ji === "dark" ? "night" : to((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : to((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", ji);
      } catch {
      }
      lo.forEach((z) => z());
    };
    if (!d || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      D();
      return;
    }
    m.current = !0;
    const O = Zp(M.getBoundingClientRect()), _ = document.startViewTransition(() => Qp.flushSync(D));
    try {
      await _.ready, document.documentElement.animate(O, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await _.finished;
      } finally {
        m.current = !1;
      }
    }
  }
  return [c, y, d, r];
}
function Zp(c) {
  const f = innerWidth, d = innerHeight, r = Math.max(18, Math.ceil(Math.max(f, d) / 52)), m = c.left + c.width / 2, y = c.top + c.height / 2, M = Math.hypot(Math.max(m, f - m), Math.max(y, d - y)), D = 26, O = Array.from(
    { length: Math.ceil(d / r) },
    (_, z) => Array.from({ length: Math.ceil(f / r) }, (g, A) => {
      const L = Math.hypot(
        (A + 0.5) * r - m,
        (z + 0.5) * r - y
      );
      return Math.min(1, 0.74 * L / M + 0.26 * Math.random());
    })
  );
  return Array.from({ length: D + 1 }, (_, z) => {
    let g = "M0 0Z";
    return O.forEach((A, L) => {
      let G = -1;
      for (let X = 0; X <= A.length; X++)
        X < A.length && A[X] <= z / D ? G < 0 && (G = X) : G >= 0 && (g += "M" + G * r + " " + L * r + "H" + X * r + "v" + r + "H" + G * r + "Z", G = -1);
    }), { clipPath: 'path("' + g + '")', easing: "steps(1, end)" };
  });
}
const Kh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function vv({
  home: c,
  paused: f,
  toggle: d
}) {
  const r = hv(), m = R.useRef(null), y = R.useRef(null), [M, D] = R.useState(0), [O, _, z] = Kh[M % Kh.length];
  R.useEffect(() => {
    const A = Gp(m.current, c, D);
    return y.current = A, () => {
      A.dispose(), y.current = null;
    };
  }, [c]), R.useEffect(() => y.current?.pause(f), [f]);
  const g = f ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx(
        "img",
        {
          className: r === "light" ? "day" : "night",
          src: r === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      c && /* @__PURE__ */ u.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ u.jsx("canvas", { ref: m, id: "world", width: "1672", height: "941" })
    ] }),
    c && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + O, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      _,
      " · ",
      z
    ] }, M) }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": g,
        title: g,
        onClick: d,
        children: f ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Jh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Kp({ paused: c }) {
  const [f, d] = R.useState(0), [r, m] = R.useState(!1);
  return R.useEffect(() => {
    if (c) return;
    const y = matchMedia("(prefers-reduced-motion: reduce)");
    let M;
    const D = window.setInterval(() => {
      document.hidden || y.matches || (m(!0), M = window.setTimeout(() => {
        y.matches || d((O) => (O + 1) % Jh.length), m(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(D), clearTimeout(M), m(!1);
    };
  }, [c]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: Jh[f] });
}
let Ta = "", Ni = "", uo = 0, gv, pv;
function yv() {
  Ta && (rs(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= uo && yv();
}
function Jp(c) {
  try {
    const f = c.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: d } = JSON.parse(atob(f));
    if (Number.isSafeInteger(d) && d * 1e3 > Date.now()) return d * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function rs() {
  clearTimeout(gv), clearTimeout(pv), uo = 0, Ta = "", Ni = "";
}
async function El(c, f, d = !0, r = "") {
  d && Ea();
  const m = Ta, y = { Accept: "application/json, text/plain" };
  if (d) {
    if (!m) throw Error("Log in to continue.");
    y.Authorization = "Bearer " + m;
  }
  r && (y["X-Demo"] = r), f && (y["Content-Type"] = "application/json");
  let M;
  try {
    M = await fetch("/api/" + c, {
      method: f ? "POST" : "GET",
      body: JSON.stringify(f),
      headers: y,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(c === "arena" && f?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(c === "arena" ? "Local arena unavailable." : f && d ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (d && m !== Ta) throw Error("Session changed.");
  if (!M.ok)
    throw d && M.status === 401 && yv(), Error({
      400: "Check the fields and try again.",
      401: d ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[M.status] || "The server could not complete this request.");
  if (c === "auth/logout") return;
  if (f && c !== "auth/login" && c !== "arena") {
    if (M.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!M.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let D;
  try {
    D = await M.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (d && m !== Ta) throw Error("Session changed.");
  return D;
}
async function kp(c, f) {
  const d = await El("arena", c, !f, f);
  if (d.error) throw Error(d.error);
  return d;
}
async function bv(c, f, d = () => !0) {
  const r = await El("auth/login", { username: c, password: f }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!d()) return;
  const m = Jp(r.token);
  rs(), uo = m;
  const y = m - Date.now();
  gv = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, y - 12e4)), pv = setTimeout(Ea, y + 10), Ta = r.token, Ni = r.username;
}
const xv = (c) => El("auth/register", c, !1), Sv = () => El("auth/logout", {});
function os(c) {
  if (!c) throw Error("Unexpected data from CodeKar. Try again.");
}
const jv = (c) => Number.isSafeInteger(c) && c > 0, Nv = (c) => Oi(c?.slug) && typeof c.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(c.difficulty);
async function Fp() {
  const c = await El("problems");
  return os(Array.isArray(c) && c.every(Nv)), c;
}
async function Wp() {
  const c = await El("users/me/submissions");
  return os(Array.isArray(c) && c.every((f) => jv(f?.id) && typeof f.language == "string" && typeof f.verdict == "string")), c;
}
async function $p(c) {
  if (!jv(c)) throw Error("Invalid submission.");
  const f = await El("submissions/" + c);
  return os(f?.id === c && Oi(f.problemSlug) && typeof f.code == "string"), f;
}
function Oi(c) {
  return typeof c == "string" && /^[a-z0-9-]{1,220}$/i.test(c);
}
async function Ip(c) {
  if (!Oi(c)) throw Error("Invalid problem link.");
  const f = await El("problems/" + c);
  return os(Nv(f) && f.slug === c && typeof f.statement == "string"), f;
}
async function Pp(c, f, d) {
  if (!Oi(c)) throw Error("Invalid problem.");
  await El("problems/" + c + "/submissions", { language: f, code: d });
}
const ey = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: kp,
  checkExpiry: Ea,
  clearSession: rs,
  history: Wp,
  listProblems: Fp,
  login: bv,
  logout: Sv,
  problem: Ip,
  register: xv,
  submission: $p,
  submit: Pp,
  get username() {
    return Ni;
  },
  validSlug: Oi
}, Symbol.toStringTag, { value: "Module" })), is = document.documentElement.dataset.preview === "true";
function ty({ motion: c }) {
  return /* @__PURE__ */ u.jsxs("section", { className: c.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(vv, { home: !0, ...c }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Kp, { paused: c.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: is ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function ly({
  signup: c,
  motion: f,
  notice: d,
  done: r
}) {
  const [m, y] = R.useState(!1), [M, D] = R.useState(!1), [O, _] = R.useState(d), z = R.useRef(!0);
  R.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function g(A) {
    if (A.preventDefault(), m || is) return;
    const L = Object.fromEntries(new FormData(A.currentTarget)), G = String(L.password);
    if (!G.trim() || G.length < 8 || G.length > 24 || new TextEncoder().encode(G).length > 72) {
      _(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), A.currentTarget.querySelector("#password")?.focus();
      return;
    }
    y(!0), _("");
    try {
      c ? await xv(L) : await bv(L.username, G, () => z.current), z.current && r(c);
    } catch (X) {
      z.current && _(String(X));
    } finally {
      z.current && y(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(vv, { home: !1, ...f }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: c ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: is ? "Sign-in is unavailable on this preview. Continue as a guest." : c ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: g, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: is || m, children: [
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
          c && /* @__PURE__ */ u.jsxs("label", { id: "email-row", children: [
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
                type: M ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: c ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => D(!M),
                "aria-label": M ? "Hide password" : "Show password",
                children: M ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: m ? "Please wait…" : c ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: O })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: c ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: c ? "#login" : "#signup", children: c ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const ay = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function ny({
  page: c,
  session: f
}) {
  const [d, r] = R.useState(!1);
  R.useEffect(() => r(!1), [f.username, f.guest]);
  const [m, y] = R.useState(
    null
  ), [M, D, O, _] = Vp(), z = R.useRef(null), g = R.useRef(null), A = R.useRef(null), L = R.useRef(null), [G, X] = R.useState({
    x: 0,
    visible: !1
  }), { username: J, guest: x, onLogout: le } = f, te = m === "profile" || m === "settings", se = c === "studio" ? "problems" : c, re = () => y(null);
  return R.useEffect(re, [c, J]), R.useLayoutEffect(() => {
    const W = g.current;
    if (!W) return;
    const k = () => {
      const ae = W.querySelector(
        'a[aria-current="page"]'
      );
      if (!ae || W.offsetParent === null) {
        X((ee) => ee.visible ? { x: 0, visible: !1 } : ee);
        return;
      }
      const K = Math.round(ae.offsetLeft + ae.offsetWidth / 2);
      X({ x: K, visible: !0 });
    };
    k();
    const Y = new ResizeObserver(k);
    return Y.observe(W), () => Y.disconnect();
  }, [se]), R.useEffect(() => {
    if (!m) return;
    function W(ae) {
      z.current?.contains(ae.target) || re();
    }
    function k(ae) {
      ae.key === "Escape" && (re(), (m === "mobile" ? A : L).current?.focus());
    }
    const Y = matchMedia("(max-width: 1020px)");
    return Y.addEventListener("change", re), document.addEventListener("pointerdown", W), document.addEventListener("focusin", W), document.addEventListener("keydown", k), () => {
      Y.removeEventListener("change", re), document.removeEventListener("pointerdown", W), document.removeEventListener("focusin", W), document.removeEventListener("keydown", k);
    };
  }, [m]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: z,
      "aria-label": "Main",
      onClick: (W) => {
        W.target instanceof Element && W.target.closest("a") && re();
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
            "aria-expanded": m === "mobile",
            onClick: () => y(m === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx(
              "path",
              {
                d: m === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            id: "destinations",
            ref: g,
            className: "links",
            "data-open": m === "mobile",
            children: [
              ay.map(([W, k]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + W,
                  "aria-current": se === W ? "page" : void 0,
                  children: k
                },
                W
              )),
              /* @__PURE__ */ u.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": G.visible,
                  style: { transform: `translateX(${G.x}px)` },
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
              "aria-label": "Switch to " + (M === "dark" ? "light" : "dark") + " mode",
              onClick: (W) => {
                re(), D(W.currentTarget);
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
              ref: L,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (J || "signed out"),
              "aria-expanded": te,
              "aria-controls": "profile-panel",
              onClick: () => y(te ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: x ? "Guest" : J || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !te, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": c === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !J && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": m === "settings",
                onClick: () => y(m === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true", children: m === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ u.jsxs("div", { id: "preferences", hidden: m !== "settings", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: O,
                    onChange: (W) => _(W.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              J && /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: d,
                    onChange: (W) => r(W.target.checked)
                  }
                ),
                " ",
                "Clear my drafts, bookmarks and revision queue on explicit logout"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!J || x) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !J && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            J && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  re(), le(d);
                },
                children: x ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const kh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function iy({
  trigger: c,
  paused: f
}) {
  const d = R.useRef(null);
  return R.useEffect(() => {
    if (!c || f) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const m = d.current;
    if (!m) return;
    const y = m.getContext("2d");
    if (!y) return;
    const M = () => {
      m.width = window.innerWidth, m.height = window.innerHeight;
    };
    M(), window.addEventListener("resize", M);
    const D = [], O = 5;
    for (let A = 0; A < O; A++) {
      const L = m.width * (0.2 + 0.6 * Math.random()), G = m.height * (0.18 + 0.35 * Math.random()), X = kh[A % kh.length];
      for (let J = 0; J < 24; J++) {
        const x = Math.PI * 2 * J / 24 + (Math.random() - 0.5) * 0.2, le = 2.2 + Math.random() * 4.2;
        D.push({
          x: L,
          y: G,
          vx: Math.cos(x) * le,
          vy: Math.sin(x) * le - 1,
          color: X,
          life: 1 + A * 0.14
        });
      }
    }
    let _ = 0, z = performance.now();
    function g(A) {
      if (f || r.matches) {
        y.clearRect(0, 0, m.width, m.height);
        return;
      }
      const L = Math.min(0.05, (A - z) / 1e3);
      z = A, y.clearRect(0, 0, m.width, m.height);
      let G = !1;
      for (const X of D) {
        if (X.life > 1) {
          X.life -= L, G = !0;
          continue;
        }
        X.life <= 0 || (G = !0, X.x += X.vx * 60 * L, X.y += X.vy * 60 * L, X.vy += 4.5 * L, X.life -= L * 0.72, y.globalAlpha = Math.max(0, Math.min(1, X.life)), y.fillStyle = X.color, y.fillRect(Math.round(X.x / 3) * 3, Math.round(X.y / 3) * 3, 4, 4));
      }
      y.globalAlpha = 1, G ? _ = requestAnimationFrame(g) : y.clearRect(0, 0, m.width, m.height);
    }
    return _ = requestAnimationFrame(g), () => {
      cancelAnimationFrame(_), window.removeEventListener("resize", M), y.clearRect(0, 0, m.width, m.height);
    };
  }, [c, f]), !c || f ? null : /* @__PURE__ */ u.jsx(
    "canvas",
    {
      ref: d,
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
function uy({ route: c, label: f }) {
  const d = R.useRef(c), [r, m] = R.useState(!1);
  return R.useEffect(() => {
    if (d.current === c || (d.current = c, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    m(!0);
    const y = window.setTimeout(() => m(!1), 420);
    return () => clearTimeout(y);
  }, [c]), r ? /* @__PURE__ */ u.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("div", { className: "door left" }),
    /* @__PURE__ */ u.jsx("div", { className: "door right" }),
    /* @__PURE__ */ u.jsx("span", { className: "door-sign", children: f })
  ] }) : null;
}
function Ei({ label: c, title: f }) {
  return /* @__PURE__ */ u.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c }),
    /* @__PURE__ */ u.jsx("h1", { children: f })
  ] });
}
const Fh = /* @__PURE__ */ new Set([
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
]), Ev = {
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
    hint1: "Compare characters from opposite ends.",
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
}, xi = [3, 7, 30];
function so(c = /* @__PURE__ */ new Date()) {
  const f = c.getFullYear(), d = String(c.getMonth() + 1).padStart(2, "0"), r = String(c.getDate()).padStart(2, "0");
  return `${f}-${d}-${r}`;
}
function ul(c, f) {
  const [d, r, m] = c.split("-").map(Number), y = new Date(Date.UTC(d, r - 1, m + f)), M = y.getUTCFullYear(), D = String(y.getUTCMonth() + 1).padStart(2, "0"), O = String(y.getUTCDate()).padStart(2, "0");
  return `${M}-${D}-${O}`;
}
function Tv(c) {
  return "codekar:revision:" + c;
}
function Ov(c) {
  try {
    const f = localStorage.getItem(Tv(c));
    if (!f) return {};
    const d = JSON.parse(f);
    if (!d || typeof d != "object" || Array.isArray(d))
      return {};
    const r = {};
    for (const [m, y] of Object.entries(d)) {
      if (!y || typeof y != "object") continue;
      const M = y;
      (M.stage === 0 || M.stage === 1 || M.stage === 2 || M.stage === 3) && typeof M.dueDate == "string" && /^\d{4}-\d{2}-\d{2}$/.test(M.dueDate) && typeof M.lastReviewed == "string" && (r[m] = {
        slug: m,
        stage: M.stage,
        dueDate: M.dueDate,
        lastReviewed: M.lastReviewed
      });
    }
    return r;
  } catch {
    return {};
  }
}
function sy(c, f) {
  try {
    return localStorage.setItem(Tv(c), JSON.stringify(f)), !0;
  } catch {
    return !1;
  }
}
function cy(c, f, d, r = so()) {
  const m = c[f];
  return m ? m.stage === 3 ? d ? c : {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: ul(r, xi[0]),
      lastReviewed: r
    }
  } : d && r < m.dueDate ? c : d ? m.stage === 0 ? {
    ...c,
    [f]: {
      slug: f,
      stage: 1,
      dueDate: ul(r, xi[1]),
      lastReviewed: r
    }
  } : m.stage === 1 ? {
    ...c,
    [f]: {
      slug: f,
      stage: 2,
      dueDate: ul(r, xi[2]),
      lastReviewed: r
    }
  } : {
    ...c,
    [f]: {
      slug: f,
      stage: 3,
      dueDate: r,
      lastReviewed: r
    }
  } : {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: ul(r, xi[0]),
      lastReviewed: r
    }
  } : d ? {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: ul(r, xi[0]),
      lastReviewed: r
    }
  } : c;
}
function ry(c = so()) {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: c,
      lastReviewed: ul(c, -3)
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: ul(c, 2),
      lastReviewed: ul(c, -5)
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: ul(c, 12),
      lastReviewed: ul(c, -18)
    }
  };
}
const Si = (c) => c && c[0].toUpperCase() + c.slice(1).toLowerCase();
function oy(c) {
  try {
    const f = localStorage.getItem(c);
    return new Set(f ? JSON.parse(f) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function Wh(c, f) {
  try {
    localStorage.setItem(il(f, "last"), c);
  } catch {
  }
}
function fy(c) {
  try {
    return localStorage.getItem(il(c, "last"));
  } catch {
    return null;
  }
}
function dy({
  rows: c,
  guest: f,
  ready: d,
  user: r = ""
}) {
  const m = f ? "guest" : "account:" + r, [y, M] = R.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [D, O] = R.useState(""), [_, z] = R.useState("Number"), [g, A] = R.useState(
    () => oy(il(m, "bookmarks"))
  ), [L, G] = R.useState(null), [X, J] = R.useState({}), x = (b) => {
    A((V) => {
      const oe = new Set(V);
      oe.has(b) ? oe.delete(b) : oe.add(b);
      try {
        localStorage.setItem(
          il(m, "bookmarks"),
          JSON.stringify([...oe])
        );
      } catch {
      }
      return oe;
    });
  }, le = (b, V = !1) => {
    Wh(b, m);
    try {
      V ? sessionStorage.setItem(il(m, "review"), b) : sessionStorage.removeItem(il(m, "review"));
    } catch {
    }
    location.hash = "problem/" + b;
  }, te = so(), se = R.useMemo(
    () => f ? ry(te) : Ov("account:" + r),
    [f, r, te]
  ), re = Object.values(se).filter((b) => b.stage < 3 && b.dueDate <= te).map((b) => ({
    ...b,
    title: c.find((V) => V.slug === b.slug)?.title || b.slug
  })), W = Object.values(se).filter((b) => b.stage < 3 && b.dueDate > te).sort((b, V) => b.dueDate.localeCompare(V.dueDate)).slice(0, 4).map((b) => ({
    ...b,
    title: c.find((V) => V.slug === b.slug)?.title || b.slug
  })), k = Object.values(se).filter(
    (b) => b.stage === 3
  ).length, Y = R.useMemo(() => [...new Set(c.map((b) => b.topic))], [c]), ae = R.useMemo(
    () => [...new Set(c.map((b) => b.status))],
    [c]
  ), K = ["EASY", "MEDIUM", "HARD"], ee = c.map((b, V) => ({ ...b, n: V + 1 })).filter((b) => D === "start" && !Fh.has(b.slug) ? !1 : b.title.toLowerCase().includes(y.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (V) => !y[V] || b[V] === y[V]
  ));
  _ === "Title" && ee.sort((b, V) => b.title.localeCompare(V.title)), _ === "Difficulty" && ee.sort(
    (b, V) => K.indexOf(b.difficulty) - K.indexOf(V.difficulty)
  ), _ === "Bookmarked" && ee.sort(
    (b, V) => Number(g.has(V.slug)) - Number(g.has(b.slug))
  );
  const ue = (b) => b.filter((V) => V.status === "Solved").length, ve = c.filter((b) => Fh.has(b.slug)), I = c.length ? Math.floor(Date.now() / 864e5) % c.length : 0, Q = c[I], w = fy(m), U = c.find((b) => b.slug === w) || c[0], Z = Object.entries(y).filter(([, b]) => !!b);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: f ? "Guest mode · Sample progress (not graded)" : d ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "quick-card revision-card", children: [
          /* @__PURE__ */ u.jsxs("small", { children: [
            f ? "Revision queue · Sample" : "Revision queue",
            k > 0 ? ` · ${k} mastered` : ""
          ] }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            "Due today (",
            re.length,
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "revision-links", children: [
            re.length > 0 ? re.slice(0, 2).map((b) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: "revision-btn",
                onClick: () => le(b.slug, !0),
                children: [
                  "Review ",
                  b.title,
                  " →"
                ]
              },
              b.slug
            )) : /* @__PURE__ */ u.jsx("span", { className: "quick-muted", children: "Nothing due today" }),
            W.length > 0 && /* @__PURE__ */ u.jsxs("span", { className: "quick-muted", children: [
              "Next:",
              " ",
              W.slice(0, 2).map((b) => `${b.title} (${b.dueDate.slice(5)})`).join(", ")
            ] })
          ] })
        ] }),
        Q && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => le(Q.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: Q.title }),
              /* @__PURE__ */ u.jsx("span", { className: Q.difficulty, children: Si(Q.difficulty) })
            ]
          }
        ),
        U && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => le(U.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Continue where you left off" }),
              /* @__PURE__ */ u.jsx("strong", { children: U.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: "Resume →" })
            ]
          }
        ),
        c.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => le(c[Math.floor(Math.random() * c.length)].slug),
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
              className: D === "start" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": D === "start",
              onClick: () => O(D === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    ve.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ue(ve),
                    "/",
                    ve.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, ve.length),
                    value: ue(ve)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: D === "all" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": D === "all",
              onClick: () => O(D === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    c.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ue(c),
                    "/",
                    c.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, c.length),
                    value: ue(c)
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
                /* @__PURE__ */ u.jsx("small", { children: c.length })
              ]
            }
          ) }),
          Y.map((b) => {
            const V = c.filter((oe) => oe.topic === b).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: y.topic === b ? "topic-btn active" : "topic-btn",
                onClick: () => M({ ...y, topic: y.topic === b ? "" : b }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: b }),
                  /* @__PURE__ */ u.jsx("small", { children: V })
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
              value: y.query,
              onChange: (b) => M({ ...y, query: b.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: y.topic,
              onChange: (b) => M({ ...y, topic: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                Y.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: b }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: y.difficulty,
              onChange: (b) => M({ ...y, difficulty: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                K.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: Si(b) }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !d,
              value: y.status,
              onChange: (b) => M({ ...y, status: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                ae.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: b }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: _,
              onChange: (b) => z(b.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((b) => /* @__PURE__ */ u.jsx("option", { children: b }, b))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            ee.length,
            " of ",
            c.length,
            " problems"
          ] }),
          D && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => O(""),
              children: [
                D === "start" ? "Start here (10)" : "Interview basics (25)",
                " ",
                "×"
              ]
            }
          ),
          Z.map(([b, V]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => M({ ...y, [b]: "" }),
              children: [
                b === "difficulty" ? Si(V) : V,
                " ×"
              ]
            },
            b
          )),
          (Z.length > 0 || D) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                M({ query: "", topic: "", difficulty: "", status: "" }), O("");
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
          /* @__PURE__ */ u.jsx("tbody", { children: ee.map((b) => {
            const V = L === b.slug, oe = Ev[b.slug], ne = X[b.slug] ?? 0, pe = g.has(b.slug);
            return /* @__PURE__ */ u.jsxs(R.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: V ? "practice-row selected" : "practice-row",
                  onClick: () => le(b.slug),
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
                          onClick: (v) => {
                            v.stopPropagation(), Wh(b.slug, m);
                            try {
                              sessionStorage.removeItem(
                                il(m, "review")
                              );
                            } catch {
                            }
                          },
                          children: b.title
                        }
                      ),
                      oe && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": V,
                          onClick: (v) => {
                            v.stopPropagation(), G(V ? null : b.slug);
                          },
                          children: V ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: b.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: b.difficulty, children: Si(b.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: pe ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": pe ? `Remove bookmark for ${b.title}` : `Bookmark ${b.title}`,
                        "aria-pressed": pe,
                        onClick: (v) => {
                          v.stopPropagation(), x(b.slug);
                        },
                        children: pe ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              V && oe && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => J((v) => ({
                        ...v,
                        [b.slug]: Math.max(1, ne)
                      })),
                      children: ne >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => J((v) => ({
                        ...v,
                        [b.slug]: Math.max(2, ne)
                      })),
                      children: ne >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => J((v) => ({
                        ...v,
                        [b.slug]: 3
                      })),
                      children: ne >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                ne >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  oe.hint1
                ] }),
                ne >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  oe.hint2
                ] }),
                ne >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Approach:" }),
                  " ",
                  oe.approach,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "complexity-pill", children: [
                    "Time ",
                    oe.time,
                    " · Space ",
                    oe.space
                  ] })
                ] })
              ] }) }) })
            ] }, b.slug);
          }) })
        ] }) }),
        !ee.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: c.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: f ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            ue(c),
            " / ",
            c.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          K.map((b) => {
            const V = c.filter((ne) => ne.difficulty === b), oe = ue(V);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: b, children: Si(b) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, V.length), value: oe }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                oe,
                "/",
                V.length
              ] })
            ] }, b);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          Y.map((b) => {
            const V = c.filter((ne) => ne.topic === b), oe = ue(V);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: b }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, V.length), value: oe }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                oe,
                "/",
                V.length
              ] })
            ] }, b);
          })
        ] })
      ] })
    ] })
  ] });
}
function Mv({ api: c, slug: f }) {
  const [d, r] = R.useState(""), [m, y] = R.useState(""), [M, D] = R.useState(""), [O, _] = R.useState(), [z, g] = R.useState(), [A, L] = R.useState(""), [G, X] = R.useState(0);
  if (R.useEffect(() => {
    let x = !0;
    async function le() {
      const te = (await c.history()).slice().sort((re, W) => W.id - re.id), se = [];
      for (let re = 0; re < te.length; re += 4) {
        if (!x) return;
        const W = await Promise.all(
          te.slice(re, re + 4).map(async (k) => k.problemSlug && k.code !== void 0 ? k : { ...k, ...await c.submission(k.id) })
        );
        se.push(...W.filter((k) => !f || k.problemSlug === f)), x && se.length && g([...se]);
      }
      x && g(se);
    }
    return le().catch((te) => {
      x && L(te.message);
    }), () => {
      x = !1;
    };
  }, [c, f, G]), A)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      A,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            L(""), X(G + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const J = z.filter(
    (x) => (!d || x.language === d) && (!m || x.verdict === m) && x.problemSlug?.replaceAll("-", " ").toLowerCase().includes(M.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !f && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: M,
          onChange: (x) => D(x.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: d,
          onChange: (x) => r(x.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((x) => x.language))].map((x) => /* @__PURE__ */ u.jsx("option", { value: x, children: Sn[x]?.[0] || x }, x))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: m,
          onChange: (x) => y(x.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(z.map((x) => x.verdict))].map((x) => /* @__PURE__ */ u.jsx("option", { children: x }, x))
          ]
        }
      )
    ] }),
    J.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: J.map((x) => /* @__PURE__ */ u.jsxs(R.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": x.id === O,
              onClick: () => _(O === x.id ? void 0 : x.id),
              children: [
                "#",
                x.id,
                " ",
                x.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: Sn[x.language]?.[0] || x.language }),
          /* @__PURE__ */ u.jsx("td", { children: x.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: x.createdAt ? new Date(x.createdAt).toLocaleString() : "—" })
        ] }),
        x.id === O && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + x.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: x.code })
        ] }) })
      ] }, x.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      z.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
let $h;
function my() {
  return $h ??= new Promise((c, f) => {
    const d = document.createElement("link");
    d.rel = "stylesheet", d.href = "assets/monaco.css", d.onload = () => c(), d.onerror = () => {
      $h = void 0, d.remove(), f(Error("Styles unavailable"));
    }, document.head.append(d);
  });
}
function hy({
  lang: c,
  language: f,
  slug: d,
  full: r,
  expand: m,
  busy: y,
  code: M,
  edit: D,
  initial: O,
  current: _,
  reviewCopy: z,
  switchDraft: g,
  notify: A
}) {
  const L = R.useRef(null), G = R.useRef(D);
  G.current = D;
  const [X, J] = R.useState(!1), x = R.useRef(null), le = R.useRef(null);
  R.useEffect(() => {
    let se = !0, re;
    const W = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        W
      ),
      my(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([k]) => {
      if (!se) return;
      const Y = k.mount(
        x.current,
        _.current,
        c,
        (ae) => G.current(ae),
        () => le.current?.click()
      );
      L.current = Y.set, re = Y.dispose, J(!0);
    }).catch(() => {
      se && A("Basic editor active. Download and submit still work.");
    }), () => {
      se = !1, L.current = null, re?.();
    };
  }, []);
  const te = Sn[c][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: y,
          "aria-label": "Programming language",
          value: c,
          onChange: (se) => f(se.target.value),
          children: Object.entries(Sn).map(([se, re]) => /* @__PURE__ */ u.jsx("option", { value: se, children: re[0] }, se))
        }
      ),
      g && /* @__PURE__ */ u.jsx("button", { className: "action", disabled: y, onClick: g, children: z ? "Restore original draft" : "Open review draft" }),
      /* @__PURE__ */ u.jsxs("span", { id: "filename", children: [
        "solution.",
        te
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
                await navigator.clipboard.writeText(M), A("Code copied.");
              } catch {
                A("Clipboard unavailable. Copy manually.");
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
              confirm("Replace this draft with starter code?") && (D(O()), L.current?.(O()));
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
            ref: le,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const se = document.createElement("a");
              se.download = d + "." + te, se.href = URL.createObjectURL(
                new Blob([M], { type: "text/plain" })
              ), se.click(), setTimeout(() => URL.revokeObjectURL(se.href), 1e4);
            },
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": r ? "Exit fullscreen" : "Fullscreen editor",
            title: r ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": r,
            onClick: () => m(!r),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: r ? /* @__PURE__ */ u.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ u.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { ref: x, id: "monaco", hidden: !X }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: X,
        "aria-label": "Solution",
        spellCheck: !1,
        value: M,
        maxLength: 5e4,
        onChange: (se) => D(se.target.value)
      }
    )
  ] });
}
function vy({
  outcome: c,
  message: f,
  guest: d
}) {
  return /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
    c?.verdict && /* @__PURE__ */ u.jsx(
      "span",
      {
        className: "verdict-pill " + (c.verdict === "ACCEPTED" ? "pass" : "fail"),
        children: c.verdict.replaceAll("_", " ")
      }
    ),
    /* @__PURE__ */ u.jsx("p", { role: "status", id: "result", children: f }),
    c?.ms !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "runtime-pill", children: [
      "Local JS evaluation · ",
      c.ms.toFixed(2),
      " ms"
    ] }),
    c?.output !== void 0 && /* @__PURE__ */ u.jsx("div", { className: "case-grid", children: [
      ["Input", c.input],
      ["Your output", c.output],
      ["Expected", c.expected]
    ].map(
      ([r, m]) => m !== void 0 && /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "kicker", children: r }),
        /* @__PURE__ */ u.jsx("pre", { children: m })
      ] }, r)
    ) }),
    d && /* @__PURE__ */ u.jsxs("div", { className: "signal-track guest", "aria-label": "Ungraded preview", children: [
      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((r) => /* @__PURE__ */ u.jsx("span", { className: "signal-lamp grey" }, r)) }),
      /* @__PURE__ */ u.jsx("span", { children: "Guest attempts are ungraded." })
    ] }),
    c?.total !== void 0 && c.passed !== void 0 && c.total > 0 && /* @__PURE__ */ u.jsxs("div", { className: "signal-track", children: [
      /* @__PURE__ */ u.jsx("span", { className: "signal-train", "aria-hidden": "true", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "currentColor", children: [
        /* @__PURE__ */ u.jsx("rect", { x: "1", y: "2", rx: "2", width: "20", height: "7" }),
        /* @__PURE__ */ u.jsx("path", { d: "M20 5h4v4h-4z" }),
        /* @__PURE__ */ u.jsx("circle", { cx: "6", cy: "10", r: "2" }),
        /* @__PURE__ */ u.jsx("circle", { cx: "17", cy: "10", r: "2" })
      ] }) }),
      /* @__PURE__ */ u.jsx(
        "progress",
        {
          "aria-label": "Tests passed",
          max: c.total,
          value: c.passed
        }
      ),
      /* @__PURE__ */ u.jsxs("span", { children: [
        c.passed,
        " passed · ",
        c.total - c.passed,
        " ",
        "remaining. Individual results unavailable."
      ] })
    ] })
  ] });
}
const gy = [
  "two-sum",
  "peak-profit",
  "max-streak",
  "binary-locate",
  "bracket-balance"
];
function py(c, f) {
  if (c.length > 5e4) throw Error("Use at most 50,000 characters.");
  let d;
  try {
    d = JSON.parse(c);
  } catch {
    throw Error("Enter a JSON array of arguments.");
  }
  if (!Array.isArray(d) || d.length !== f)
    throw Error("Expected " + f + " arguments in a JSON array.");
  return d;
}
function yy(c, f) {
  return new Promise((d, r) => {
    const m = new Worker("assets/localRun.js", { type: "module" }), y = () => D(() => r(Error("Run cancelled."))), M = window.setTimeout(
      () => D(() => r(Error("Local run timed out."))),
      c.benchmark ? 12e3 : 5e3
    );
    function D(O) {
      clearTimeout(M), f.removeEventListener("abort", y), m.terminate(), O();
    }
    if (m.onerror = () => D(() => r(Error("Could not load the local runner."))), m.onmessage = ({ data: O }) => D(() => O.error ? r(Error(O.error)) : d(O)), f.aborted) return y();
    f.addEventListener("abort", y), m.postMessage(c);
  });
}
function by({
  job: c,
  slug: f,
  guest: d,
  lang: r
}) {
  const m = c.measurement, y = c.action === "speed", M = c.outcome?.verdict === "ACCEPTED";
  return /* @__PURE__ */ u.jsx("div", { className: "case-box speed-box", children: d || document.documentElement.dataset.preview === "true" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check requires a signed-in local account." }) : r !== "JS" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check supports JavaScript only." }) : gy.includes(f) ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "speed-head", children: [
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "action",
          disabled: !!c.action || !M,
          onClick: () => c.execute("speed"),
          children: y ? "Measuring…" : "Run speed check"
        }
      ),
      !M && /* @__PURE__ */ u.jsx("small", { children: "Submit this version and pass all tests first." }),
      m?.estimate && /* @__PURE__ */ u.jsx("span", { className: "runtime-pill", children: m.estimate })
    ] }),
    /* @__PURE__ */ u.jsx("p", { children: "Median of three local JavaScript evaluations after warm-up. Includes parsing, excludes network time." }),
    c.error && /* @__PURE__ */ u.jsx("p", { role: "alert", children: c.error }),
    m?.points && m.points.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "speed-grid", children: [
      /* @__PURE__ */ u.jsx(xy, { points: m.points }),
      /* @__PURE__ */ u.jsxs("table", { className: "speed-table", children: [
        /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { children: "Size" }),
          /* @__PURE__ */ u.jsx("th", { children: "Median (ms)" }),
          /* @__PURE__ */ u.jsx("th", { children: "Status" })
        ] }) }),
        /* @__PURE__ */ u.jsx("tbody", { children: m.points.map((D) => /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: D.size.toLocaleString() }),
          /* @__PURE__ */ u.jsx("td", { children: D.ms === null ? "—" : D.ms }),
          /* @__PURE__ */ u.jsx("td", { children: D.status })
        ] }, D.size)) })
      ] })
    ] })
  ] }) : /* @__PURE__ */ u.jsx("p", { children: "No speed check is available for this problem." }) });
}
function xy({
  points: c
}) {
  const f = c.filter((_) => _.ms !== null);
  if (!f.length) return null;
  const d = Math.max(1, ...f.map((_) => _.ms)), r = Math.max(1, ...c.map((_) => _.size)), m = 280, y = 120, M = 18, D = (_, z) => [
    M + _ / r * (m - M * 2),
    y - M - z / d * (y - M * 2)
  ], O = f.map((_) => D(_.size, _.ms).join(",")).join(" ");
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      className: "speed-chart",
      viewBox: `0 0 ${m} ${y}`,
      role: "img",
      "aria-label": "Input size vs median runtime in milliseconds",
      children: [
        /* @__PURE__ */ u.jsx("line", { x1: M, y1: y - M, x2: m - M, y2: y - M, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx("line", { x1: M, y1: M, x2: M, y2: y - M, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx(
          "polyline",
          {
            fill: "none",
            stroke: "var(--signal)",
            strokeWidth: "2.5",
            points: O
          }
        ),
        f.map((_) => {
          const [z, g] = D(_.size, _.ms);
          return /* @__PURE__ */ u.jsx("circle", { cx: z, cy: g, r: "3.5", fill: "var(--peach)" }, _.size);
        })
      ]
    }
  );
}
const ea = {
  "two-sum": {
    topic: "Arrays",
    args: "nums, target",
    example: "solve([2,7,11,15], 9) → [0,1]",
    input: [
      [
        2,
        7,
        11,
        15
      ],
      9
    ],
    expected: [
      0,
      1
    ]
  },
  "mirror-check": {
    topic: "Strings",
    args: "word",
    example: 'solve("level") → true',
    input: [
      "level"
    ],
    expected: !0
  },
  "coin-change": {
    topic: "Dynamic programming",
    args: "coins, amount",
    example: "solve([1,2,5], 11) → 3",
    input: [
      [
        1,
        2,
        5
      ],
      11
    ],
    expected: 3
  },
  "minimum-window": {
    topic: "Strings",
    args: "text, pattern",
    example: 'solve("ADOBECODEBANC", "ABC") → "BANC"',
    input: [
      "ADOBECODEBANC",
      "ABC"
    ],
    expected: "BANC"
  },
  "peak-profit": {
    topic: "Arrays",
    args: "prices",
    example: "solve([7,1,5,3,6,4]) → 5",
    input: [
      [
        7,
        1,
        5,
        3,
        6,
        4
      ]
    ],
    expected: 5
  },
  "max-streak": {
    topic: "Arrays",
    args: "nums",
    example: "solve([-2,1,-3,4,-1,2,1,-5,4]) → 6",
    input: [
      [
        -2,
        1,
        -3,
        4,
        -1,
        2,
        1,
        -5,
        4
      ]
    ],
    expected: 6
  },
  "trap-rain": {
    topic: "Arrays",
    args: "heights",
    example: "solve([0,1,0,2,1,0,1,3,2,1,2,1]) → 6",
    input: [
      [
        0,
        1,
        0,
        2,
        1,
        0,
        1,
        3,
        2,
        1,
        2,
        1
      ]
    ],
    expected: 6
  },
  "unique-span": {
    topic: "Strings",
    args: "text",
    example: 'solve("abcabcbb") → 3',
    input: [
      "abcabcbb"
    ],
    expected: 3
  },
  "first-unique": {
    topic: "Hashing",
    args: "word",
    example: 'solve("codekar") → 0',
    input: [
      "codekar"
    ],
    expected: 0
  },
  "anagram-pair": {
    topic: "Hashing",
    args: "first, second",
    example: 'solve("listen", "silent") → true',
    input: [
      "listen",
      "silent"
    ],
    expected: !0
  },
  "majority-vote": {
    topic: "Hashing",
    args: "nums",
    example: "solve([3,2,3]) → 3",
    input: [
      [
        3,
        2,
        3
      ]
    ],
    expected: 3
  },
  "pair-diff": {
    topic: "Hashing",
    args: "nums, k",
    example: "solve([1,2,2,1], 1) → 4",
    input: [
      [
        1,
        2,
        2,
        1
      ],
      1
    ],
    expected: 4
  },
  "bracket-balance": {
    topic: "Stacks",
    args: "text",
    example: 'solve("()[]{}") → true',
    input: [
      "()[]{}"
    ],
    expected: !0
  },
  "postfix-eval": {
    topic: "Stacks",
    args: "expr",
    example: 'solve("2 1 + 3 *") → 9',
    input: [
      "2 1 + 3 *"
    ],
    expected: 9
  },
  "binary-locate": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([-1,0,3,5,9,12], 9) → 4",
    input: [
      [
        -1,
        0,
        3,
        5,
        9,
        12
      ],
      9
    ],
    expected: 4
  },
  "insert-slot": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([1,3,5,6], 5) → 2",
    input: [
      [
        1,
        3,
        5,
        6
      ],
      5
    ],
    expected: 2
  },
  "list-sum": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,null]]]]) → 10",
    input: [
      [
        1,
        [
          2,
          [
            3,
            [
              4,
              null
            ]
          ]
        ]
      ]
    ],
    expected: 10
  },
  "list-middle": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,[5,null]]]]]) → 3",
    input: [
      [
        1,
        [
          2,
          [
            3,
            [
              4,
              [
                5,
                null
              ]
            ]
          ]
        ]
      ]
    ],
    expected: 3
  },
  "tree-depth": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 3",
    input: [
      [
        1,
        [
          2
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    expected: 3
  },
  "tree-sum": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 10",
    input: [
      [
        1,
        [
          2
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    expected: 10
  },
  "tree-max": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[9],[3,[4]]]) → 9",
    input: [
      [
        1,
        [
          9
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    expected: 9
  },
  "step-ways": {
    topic: "Dynamic programming",
    args: "steps",
    example: "solve(1) → 1",
    input: [
      1
    ],
    expected: 1
  },
  "robber-line": {
    topic: "Dynamic programming",
    args: "houses",
    example: "solve([1,2,3,1]) → 4",
    input: [
      [
        1,
        2,
        3,
        1
      ]
    ],
    expected: 4
  },
  "jump-reach": {
    topic: "Dynamic programming",
    args: "jumps",
    example: "solve([2,3,1,1,4]) → true",
    input: [
      [
        2,
        3,
        1,
        1,
        4
      ]
    ],
    expected: !0
  },
  "edit-steps": {
    topic: "Dynamic programming",
    args: "source, target",
    example: 'solve("horse", "ros") → 3',
    input: [
      "horse",
      "ros"
    ],
    expected: 3
  }
}, Sy = {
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
}, jy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Ny(c, f) {
  const { args: d } = ea[c];
  if (f === "JS") return "function solve(" + d + `) {
    
}`;
  if (f === "PYTHON") return "def solve(" + d + `):
    pass`;
  const [r, ...m] = Sy[c], y = f === "JAVA", M = f === "C", D = jy[f], O = d.split(", ").map((_, z) => {
    const g = m[z];
    return M && g === "array" ? "int *" + _ + ", int length" : (D[g] || g) + " " + _;
  }).join(", ");
  return (y ? "public static " : "") + (D[r] || r) + " solve(" + O + `) {
    
}`;
}
function Ey(c, f) {
  const d = il(c, "review"), [r, m] = R.useState(() => {
    try {
      return sessionStorage.getItem(d) === f;
    } catch {
      return !1;
    }
  }), [y, M] = R.useState(r), [D, O] = R.useState("JS"), _ = (W = D) => Object.hasOwn(ea, f) ? Ny(f, W) : "", z = (W, k) => cv(Jr(c, f, W, k), _(W)), [g, A] = R.useState(() => z(D, y)), [L, G] = R.useState("Drafts stay in this browser."), X = R.useRef(g), J = R.useRef(0);
  function x(W) {
    J.current++, X.current = W, A(W);
  }
  function le(W) {
    x(W);
    const k = rv(Jr(c, f, D, y), W);
    G(
      k ? y ? "Review draft saved separately." : "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  function te(W) {
    O(W), x(z(W, y)), G("Drafts stay in this browser.");
  }
  function se() {
    m(!1);
    try {
      sessionStorage.removeItem(d);
    } catch {
    }
  }
  function re() {
    const W = !y;
    M(W), x(z(D, W)), G(W ? "Review draft" : "Original draft");
  }
  return {
    lang: D,
    code: g,
    current: X,
    revision: J,
    edit: le,
    language: te,
    initial: _,
    message: L,
    notify: G,
    reviewMode: r,
    reviewed: se,
    reviewCopy: y,
    canSwitch: !r && (y || Dp(Jr(c, f, D, !0))),
    switchDraft: re
  };
}
function Ty(c, f, d, r, m, y) {
  const [M, D] = R.useState("cases"), [O, _] = R.useState(""), [z, g] = R.useState(!1), [A, L] = R.useState(), [G, X] = R.useState(), [J, x] = R.useState(""), le = R.useRef(null), [te, se] = R.useState(""), { code: re, lang: W, notify: k, revision: Y } = f, ae = R.useRef(0);
  function K() {
    L(void 0), X(void 0), se(""), le.current && le.current.abort();
  }
  function ee(ve) {
    D(ve), (ve === "custom" || ve === "cases") && g(ve === "custom");
  }
  R.useEffect(() => () => le.current?.abort(), []);
  async function ue(ve) {
    if (le.current) return;
    const I = ve === "speed", Q = Y.current, w = new AbortController();
    le.current = w;
    const U = () => w.signal.aborted || Q !== Y.current;
    x(ve), se(""), X(void 0), I || (L(void 0), D("results"), y());
    try {
      if (!re.trim() || re.length > 5e4)
        throw Error("Enter 1–50,000 characters.");
      if (ve === "submit") {
        k("Submitting…");
        const ne = await r(re, W, m.current);
        if (m.current = 0, U()) {
          k("Submitted the previous draft. Submit your edits separately.");
          return;
        }
        f.reviewMode && f.reviewed(), L(ne), k(ne.message);
        return;
      }
      if (W !== "JS")
        throw Error(
          "Local runs support JavaScript only. Submit to grade other languages."
        );
      if (!d) throw Error("No sample is available for this problem.");
      if (I) {
        if (A?.verdict !== "ACCEPTED")
          throw Error("Submit this version successfully first.");
        if (Date.now() - ae.current < 5e3)
          throw Error("Wait five seconds between speed checks.");
        ae.current = Date.now();
      }
      const Z = z && !I, b = Z ? py(O, d.input.length) : d.input, V = await yy(
        { code: re, args: b, benchmark: I ? c : void 0 },
        w.signal
      );
      if (U()) return;
      if (I) {
        X(V);
        return;
      }
      const oe = Z ? "Custom run · ungraded" : "Sample run · ungraded";
      L({
        message: oe,
        input: JSON.stringify(b),
        expected: Z ? void 0 : JSON.stringify(d.expected),
        output: V.output,
        ms: V.ms
      }), k(oe);
    } catch (Z) {
      if (!U()) {
        const b = Z instanceof Error ? Z.message : String(Z);
        se(b), k(b);
      }
    } finally {
      le.current = null, x("");
    }
  }
  return {
    panel: M,
    tab: ee,
    custom: O,
    useCustom: z,
    change: (ve) => {
      K(), _(ve), k("Custom input changed. Run to check it.");
    },
    invalidate: K,
    action: J,
    error: te,
    outcome: A,
    measurement: G,
    execute: ue
  };
}
function Oy(c) {
  const f = Math.floor(c / 60), d = c % 60;
  return String(f).padStart(2, "0") + ":" + String(d).padStart(2, "0");
}
function My({
  item: c,
  catalog: f = [],
  user: d,
  guest: r,
  api: m,
  children: y,
  submit: M
}) {
  const { slug: D } = c, [O, _] = R.useState(!1), z = Ey(r ? "guest" : "account:" + d, D), { lang: g, code: A, current: L, reviewMode: G, initial: X, notify: J, message: x } = z, [le, te] = R.useState(
    "code"
  ), [se, re] = R.useState(44), [W, k] = R.useState(62), [Y, ae] = R.useState(!1), [K, ee] = R.useState(0), ue = R.useRef(null), ve = R.useRef(0);
  R.useEffect(() => {
    ue.current?.focus({ preventScroll: !0 });
    let F = Date.now();
    const P = () => {
      F = Date.now();
    }, he = ["keydown", "pointerdown", "wheel", "input"];
    he.forEach((sl) => document.addEventListener(sl, P));
    const Yt = setInterval(() => {
      !document.hidden && Date.now() - F < 6e4 && (ve.current++, ee((sl) => sl + 1));
    }, 1e3);
    return () => {
      clearInterval(Yt), he.forEach((sl) => document.removeEventListener(sl, P));
    };
  }, []), R.useEffect(() => {
    if (!Y) return;
    const F = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    F.forEach((he) => he.inert = !0);
    const P = (he) => {
      he.key === "Escape" && !he.defaultPrevented && ae(!1);
    };
    return document.addEventListener("keydown", P), () => {
      document.removeEventListener("keydown", P), F.forEach((he) => he.inert = !1);
    };
  }, [Y]);
  const I = (F) => re(Math.max(26, Math.min(62, Math.round(F)))), Q = (F) => k(Math.max(32, Math.min(78, Math.round(F)))), w = ea[D], U = Ty(
    D,
    z,
    w,
    M,
    ve,
    () => te("result")
  ), { panel: Z, tab: b, custom: V } = U, oe = !!U.action, ne = w?.example || "", pe = w ? JSON.stringify(w.input) : "", v = w ? JSON.stringify(w.expected) : "";
  function q(F) {
    U.invalidate(), z.edit(F);
  }
  function de(F) {
    U.invalidate(), z.language(F);
  }
  const ce = f.findIndex((F) => F.slug === D), je = ce > 0 ? f[ce - 1] : null, Ne = ce >= 0 && ce < f.length - 1 ? f[ce + 1] : null;
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ u.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          je ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + je.slug,
              "aria-label": "Previous problem: " + je.title,
              title: "Prev: " + je.title,
              children: "←"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          Ne ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Ne.slug,
              "aria-label": "Next problem: " + Ne.title,
              title: "Next: " + Ne.title,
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
            disabled: oe,
            title: g === "JS" ? "Run without submitting" : "Local Run is available for JavaScript only",
            onClick: () => U.execute("run"),
            children: U.action === "run" ? "Running…" : U.useCustom ? "Run custom" : "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: oe,
            onClick: (F) => {
              F.detail < 2 && (_(!1), U.execute("submit"));
            },
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: Oy(K) }) })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([F, P]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": le === F,
        onClick: () => te(F),
        children: P
      },
      F
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": le,
        style: {
          "--left": se + "%",
          "--editor-h": W + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
              ["Description", ...G ? [] : ["Submissions"]].map(
                (F, P) => /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": O === !!P,
                    onClick: () => _(!!P),
                    children: F
                  },
                  F
                )
              ),
              G && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Review mode · Your original draft is saved separately." })
            ] }),
            /* @__PURE__ */ u.jsx("h1", { ref: ue, tabIndex: -1, id: "title", children: c.title }),
            O ? /* @__PURE__ */ u.jsx(Mv, { api: m, slug: D }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: c.difficulty, children: c.difficulty }),
                w?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: w.topic }),
                /* @__PURE__ */ u.jsxs("span", { id: "limits", children: [
                  c.timeLimitMs,
                  " ms · ",
                  c.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx("div", { id: "statement", children: c.statement }),
              c.examples && /* @__PURE__ */ u.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ u.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ u.jsx("pre", { children: c.examples })
              ] }),
              c.constraints && /* @__PURE__ */ u.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ u.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ u.jsx("pre", { children: c.constraints })
              ] }),
              ne && !c.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                ne
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "match", children: y })
          ] }),
          /* @__PURE__ */ u.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": se,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (F) => F.currentTarget.setPointerCapture(F.pointerId),
              onPointerMove: (F) => {
                if (!F.currentTarget.hasPointerCapture(F.pointerId)) return;
                const P = F.currentTarget.parentElement.getBoundingClientRect();
                I(100 * (F.clientX - P.left) / P.width);
              },
              onKeyDown: (F) => {
                ["ArrowLeft", "ArrowRight"].includes(F.key) && (F.preventDefault(), I(se + (F.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsxs("section", { id: "editor", className: "panel" + (Y ? " full" : ""), children: [
              Z !== "results" && /* @__PURE__ */ u.jsx("span", { className: "draft-notice", role: "status", children: x }),
              /* @__PURE__ */ u.jsx(
                hy,
                {
                  lang: g,
                  language: de,
                  slug: D,
                  full: Y,
                  expand: ae,
                  busy: oe,
                  code: A,
                  edit: q,
                  initial: X,
                  current: L,
                  notify: J,
                  reviewCopy: z.reviewCopy,
                  switchDraft: z.canSwitch ? () => {
                    U.invalidate(), z.switchDraft();
                  } : void 0
                },
                g + String(z.reviewCopy)
              )
            ] }),
            /* @__PURE__ */ u.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": W,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (F) => F.currentTarget.setPointerCapture(F.pointerId),
                onPointerMove: (F) => {
                  if (!F.currentTarget.hasPointerCapture(F.pointerId)) return;
                  const P = F.currentTarget.parentElement.getBoundingClientRect();
                  Q(100 * (F.clientY - P.top) / P.height);
                },
                onKeyDown: (F) => {
                  ["ArrowUp", "ArrowDown"].includes(F.key) && (F.preventDefault(), Q(W + (F.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": Z === "cases",
                    onClick: () => b("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Z === "custom",
                    onClick: () => b("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Z === "results",
                    onClick: () => b("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Z === "speed",
                    onClick: () => b("speed"),
                    children: "Speed check"
                  }
                ),
                r && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Guest · Local JS runs are ungraded" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              Z === "cases" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": !0,
                    onClick: () => b("cases"),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: pe || "—" })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: v || "—" })
                  ] })
                ] })
              ] }) : Z === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  w?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx("p", { className: "quick-muted", children: g === "JS" ? "Enter a JSON array with one entry per argument. Run checks this input locally. Submit uses the official cases." : "Custom runs require JavaScript. Submit grades this language against the official cases." }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    maxLength: 5e4,
                    placeholder: pe || "Enter JSON arguments...",
                    value: V,
                    onChange: (F) => U.change(F.target.value)
                  }
                )
              ] }) : Z === "speed" ? /* @__PURE__ */ u.jsx(by, { job: U, guest: r, slug: D, lang: g }) : /* @__PURE__ */ u.jsx(vy, { outcome: U.outcome, message: x, guest: r })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function Ih({
  name: c,
  self: f,
  winner: d,
  sample: r
}) {
  return /* @__PURE__ */ u.jsxs("details", { children: [
    /* @__PURE__ */ u.jsxs("summary", { children: [
      c,
      f ? " (you)" : ""
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ u.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ u.jsx("strong", { children: c }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        r ? "Sample badges" : "Match badges",
        " ·",
        " ",
        d ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Ph({ count: c }) {
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${c} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((f) => /* @__PURE__ */ u.jsx(
          "span",
          {
            className: f < c ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: f < c ? "●" : "×"
          },
          f
        )),
        /* @__PURE__ */ u.jsxs("small", { children: [
          c,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function ev({
  seconds: c,
  overtime: f
}) {
  const d = String(Math.floor(c / 60)).padStart(2, "0"), r = String(c % 60).padStart(2, "0");
  return /* @__PURE__ */ u.jsxs("div", { className: "flip-board", "aria-label": `Time left ${d}:${r}`, children: [
    f && /* @__PURE__ */ u.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ u.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: d[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: d[1] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: r[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: r[1] })
    ] })
  ] });
}
function tv({ accent: c }) {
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
        fill: c ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ u.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: c ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function lv({
  room: c,
  request: f,
  update: d,
  compact: r
}) {
  const [m, y] = R.useState(""), [M, D] = R.useState(""), [O, _] = R.useState(!1), [z, g] = R.useState(!1), A = c.rounds.length - 1, L = c.rounds.findLastIndex(
    (Q) => Q.some((w) => w.seat >= 0)
  ), [G, X] = R.useState(null);
  R.useEffect(() => X(null), [A, c.code]);
  const J = G ?? L, x = c.rounds[J]?.find((Q) => Q.seat >= 0), le = Math.max(0, Math.ceil(((x?.end || 0) - c.now) / 1e3)), te = x && !x.finished && A === J, se = x?.tickets ?? [3, 3], re = x && x.seat >= 0 ? x.seat : 0, W = se[re] ?? 3, k = !!x?.pendingHint?.[re], Y = !!x?.pendingHint?.[1 - re], [ae, K] = R.useState(!1);
  R.useEffect(() => K(!1), [Y, J, c.code]);
  async function ee(Q) {
    if (!(Q && (!te || k || W <= 0)) && !(!Q && Y && !ae) && !O) {
      _(!0);
      try {
        d(
          await f({
            action: "chat",
            room: c.code,
            round: J,
            help: Q,
            text: Q ? "Could I get a hint?" : m
          })
        ), Q || y((w) => w === m ? "" : w), D("");
      } catch (w) {
        D(String(w));
      } finally {
        _(!1);
      }
    }
  }
  const ue = x ? Math.max(4, ...x.scores) : 4, ve = (Q) => x ? x.winner === x.players[Q] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(x.scores[Q] / ue * 84) + 8)
  ) : 8, I = x && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: te ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => g(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ u.jsxs("p", { className: "chat-subtitle", children: [
      c.sample ? "Simulated chat · " : "",
      te ? "Ask for a nudge without leaving your code. One pending request at a time. An opponent reply costs one ticket." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      x.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      x.messages.map((Q, w) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: Q.from }),
        " ",
        Q.help ? " · Hint request · " : " · ",
        Q.text
      ] }, w))
    ] }),
    k && /* @__PURE__ */ u.jsx("p", { role: "status", children: "Hint requested · Waiting for a reply" }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (Q) => {
          Q.preventDefault(), m.trim() && ee(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: te ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: m,
              onChange: (Q) => y(Q.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            Y && /* @__PURE__ */ u.jsxs("label", { children: [
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: ae,
                  onChange: (Q) => K(Q.target.checked)
                }
              ),
              " ",
              "Send as a hint and use one opponent ticket"
            ] }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "action",
                disabled: O || !m.trim() || Y && !ae,
                children: "Send"
              }
            ),
            te && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: O || k || W <= 0,
                onClick: (Q) => {
                  Q.detail < 2 && ee(!0);
                },
                children: W <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    M && /* @__PURE__ */ u.jsx("p", { role: "alert", children: M })
  ] });
  return r && x ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: x.players.map((Q, w) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        Q,
        x.seat === w ? " (you)" : "",
        " · ",
        x.scores[w],
        " ·",
        " ",
        se[w] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ve(w) + "%" },
          children: /* @__PURE__ */ u.jsx(tv, { accent: x.seat === w })
        }
      ) })
    ] }, Q)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      te && /* @__PURE__ */ u.jsx(ev, { seconds: le, overtime: x.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": z,
          onClick: () => g((Q) => !Q),
          children: [
            te ? "Hint chat" : "Discussion",
            " (",
            x.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: c.size > 2 ? "#tournaments" : "#battles", children: c.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    z && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: I })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "match", children: [
    !r && /* @__PURE__ */ u.jsx(
      Ei,
      {
        label: (c.size > 2 ? "Tournament" : "1v1 battle") + " · " + (c.sample ? "Guest preview · Simulated opponent" : "Local room"),
        title: c.title || "Battle room"
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        c.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ u.jsx("code", { children: c.code })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        x && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": z,
            onClick: () => g((Q) => !Q),
            children: [
              te ? "Hint chat" : "Discussion",
              " (",
              x.messages.length,
              ")"
            ]
          }
        ),
        !r && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => d(null), children: "Leave view" })
      ] })
    ] }),
    x ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      c.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: c.champion ? c.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            Ih,
            {
              name: x.players[0],
              sample: !!c.sample,
              self: x.seat === 0,
              winner: x.winner === x.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx(Ph, { count: se[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            x.scores[0],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            x.tries[0],
            " ",
            x.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            ev,
            {
              seconds: te ? le : 0,
              overtime: x.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: te ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            Ih,
            {
              name: x.players[1],
              sample: !!c.sample,
              self: x.seat === 1,
              winner: x.winner === x.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx(Ph, { count: se[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            x.scores[1],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            x.tries[1],
            " ",
            x.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: x.players.map((Q, w) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          Q,
          x.seat === w ? " (you)" : "",
          " · ",
          x.scores[w],
          " ",
          c.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ve(w) + "%" },
            children: /* @__PURE__ */ u.jsx(tv, { accent: x.seat === w })
          }
        ) })
      ] }, Q)) }),
      c.size > 2 && !r && c.rounds.map((Q, w) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          w + 1,
          " / ",
          Math.log2(c.size),
          " ·",
          " ",
          Q.length === 1 ? "Final" : Q.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        Q.map((U, Z) => /* @__PURE__ */ u.jsxs("p", { children: [
          U.players.join(" vs "),
          " ·",
          " ",
          U.winner ? U.winner + (Q.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          U.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => X(w),
              "aria-pressed": J === w,
              children: "View round"
            }
          )
        ] }, Z))
      ] }, w)),
      te && !r && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + x.slug, children: "Solve problem →" }),
      z ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: I }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: I })
    ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsxs("h2", { children: [
        "Waiting for players · ",
        c.players.length,
        "/",
        c.size
      ] }),
      /* @__PURE__ */ u.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ u.jsx("p", { children: c.players.join("  /  ") })
    ] })
  ] });
}
function Ay({
  tournament: c,
  request: f,
  catalog: d,
  stats: r,
  join: m,
  recent: y
}) {
  const [M, D] = R.useState(""), [O, _] = R.useState(!1);
  async function z(A) {
    _(!0), D("");
    try {
      m(await f({ action: "event", series: A }));
    } catch (L) {
      D(String(L));
    } finally {
      _(!1);
    }
  }
  async function g(A) {
    A.preventDefault();
    const L = Object.fromEntries(new FormData(A.currentTarget));
    _(!0), D("");
    try {
      m(
        await f(
          L.room ? { action: "join", room: String(L.room).trim().toUpperCase() } : {
            ...L,
            action: "create",
            size: Number(L.size),
            minutes: Number(L.minutes)
          }
        )
      );
    } catch (G) {
      D(String(G));
    } finally {
      _(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      Ei,
      {
        label: (c ? "Knockout series" : "Head to head") + " · " + r.name,
        title: c ? "Tournaments" : "1v1 battles"
      }
    ),
    r.sample && /* @__PURE__ */ u.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ u.jsx("p", { children: c ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !c && /* @__PURE__ */ u.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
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
    !c && /* @__PURE__ */ u.jsx(
      "button",
      {
        className: "action primary",
        disabled: O,
        onClick: () => z("quick"),
        children: r.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    c && /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        r.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        r.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: O,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: O,
            onClick: () => z("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: g, children: [
        /* @__PURE__ */ u.jsx("h2", { children: c ? "Host a private cup" : "Challenge a friend" }),
        c ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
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
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: d.filter((A) => Object.hasOwn(ea, A.slug)).map((A) => /* @__PURE__ */ u.jsxs("option", { value: A.slug, children: [
            A.title,
            " · ",
            A.difficulty
          ] }, A.slug)) })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ u.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((A) => /* @__PURE__ */ u.jsxs("option", { value: A, children: [
            A,
            " minutes"
          ] }, A)) })
        ] }),
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: O, children: "Create room →" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: g, children: [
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: O, children: "Join room →" }),
          /* @__PURE__ */ u.jsx("p", { children: r.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ u.jsxs("p", { children: [
            r.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            c ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    M && /* @__PURE__ */ u.jsx("p", { role: "alert", children: M }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      r.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    y.some((A) => A.size > 2 === c) ? y.filter((A) => A.size > 2 === c).map((A) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: O,
        onClick: async () => {
          _(!0);
          try {
            m(await f({ action: "state", room: A.code }));
          } catch (L) {
            D(String(L));
          } finally {
            _(!1);
          }
        },
        children: [
          A.title || "Room",
          " · ",
          A.code,
          " ·",
          " ",
          A.finished ? A.champion || "Draw" : "Resume"
        ]
      },
      A.code
    )) : /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ u.jsx("h2", { children: r.sample ? "Sample standings" : "Standings" }),
    r.ranking.length ? r.ranking.map((A, L) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      L + 1,
      " ",
      A.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        A.wins,
        " wins"
      ] }),
      L === 0 ? "Champion" : ""
    ] }, L)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const us = [
  ["Rookie", 1],
  ["Ronin", 25],
  ["Samurai", 100],
  ["Shinobi", 250],
  ["Shogun", 500],
  ["Sensei", 500]
];
function zy(c, f) {
  return us.findLastIndex(
    ([, d], r) => c >= d && (r !== 5 || f >= 5)
  );
}
function Ti(c) {
  const f = new Date(c);
  return f.getFullYear() + "-" + String(f.getMonth() + 1).padStart(2, "0");
}
function Av(c) {
  try {
    const f = JSON.parse(
      cv(il("account:" + c, "dojo"), "null")
    );
    if (f && typeof f.wins == "object" && f.wins && f.helps && Object.values(f.helps).every(Array.isArray))
      return f;
  } catch {
  }
  return { wins: {}, helps: {} };
}
function av(c, f, d) {
  if (!c || !f || f.code !== d.code || d.sample) return;
  const r = Ti(d.now), m = d.size === 2 && !f.finished && d.finished && d.champion === c, y = [];
  if (d.rounds.forEach((D, O) => {
    const _ = D.find((A) => A.seat >= 0), z = f.rounds[O]?.find((A) => A.seat >= 0);
    if (!_ || !z || _.players[_.seat] !== c) return;
    const g = 1 - _.seat;
    (_.tickets?.[g] ?? 3) < (z.tickets?.[g] ?? 3) && y.push(_.players[g]);
  }), !m && !y.length) return;
  const M = Av(c);
  m && (M.wins[d.code] ??= r), y.length && (M.helps[r] = [.../* @__PURE__ */ new Set([...M.helps[r] ?? [], ...y])]), rv(il("account:" + c, "dojo"), JSON.stringify(M));
}
function Cy(c, f) {
  if (!f) return Av(c);
  const d = Ti(Date.now());
  return {
    wins: { a: d, b: d, c: d },
    helps: { [d]: ["Mika", "Kai"] }
  };
}
function nv(c) {
  const f = /* @__PURE__ */ new Map();
  for (const d of c) f.set(d, (f.get(d) ?? 0) + 1);
  return [...f].sort(
    (d, r) => r[1] - d[1] || d[0].localeCompare(r[0])
  )[0]?.[0] ?? "—";
}
function wy(c, f, d) {
  const r = c.filter(
    (O) => Ti(O.at) === f && O.verdict !== "SAVED" && O.verdict !== "UNGRADED"
  ), m = nv(
    r.map((O) => String(new Date(O.at).getHours()).padStart(2, "0"))
  ), y = nv(
    r.map((O) => O.language).filter(
      (O) => !!O && Object.hasOwn(Sn, O)
    )
  ), M = Object.values(d.wins).filter((O) => O === f).length, D = d.helps[f]?.length ?? 0;
  return {
    active: !!(r.length || M || D),
    solved: new Set(
      r.filter((O) => O.verdict === "ACCEPTED").map((O) => O.slug)
    ).size,
    entries: [
      ["Battles won", M ? String(M) : "—"],
      ["Developers helped", D ? String(D) : "—"],
      [
        "Peak submission hour",
        m === "—" ? m : (Number(m) % 12 || 12) + (Number(m) < 12 ? " AM" : " PM")
      ],
      ["Top language", Sn[y]?.[0] ?? "—"]
    ]
  };
}
function Dy(c, f, d, r) {
  const m = c.getContext("2d");
  m.fillStyle = "#091322", m.fillRect(0, 0, 1080, 1350);
  function y(O, _, z, g, A = "#fff5e5", L = "sans-serif") {
    m.fillStyle = A, m.font = "bold " + g + "px " + L, m.fillText(O, _, z, 920);
  }
  const M = "#ff6049", D = "#bccce0";
  y("CodeKar  /  WRAPPED", 72, 106, 40, M, "monospace"), y(f, 68, 218, 86), y("in code.", 68, 310, 86), m.fillStyle = M, m.beginPath(), m.arc(807, 494, 162, 0, Math.PI * 2), m.fill();
  for (let O = 0; O < 27; O++) {
    const _ = 634 - O * 89 % 173;
    m.fillStyle = "#172943", m.fillRect(O * 42, _, 40, 720 - _);
    for (let z = _ + 14; z < 708; z += 24)
      m.fillStyle = (z + O) % 5 === 0 ? "#ffbc80" : "#325073", m.fillRect(O * 42 + 9, z, 14, 8);
  }
  m.fillStyle = "#091322", m.fillRect(0, 720, 1080, 630), y(String(d.solved), 66, 878, 160, M), y(
    d.solved === 1 ? "problem solved" : "problems solved",
    72,
    938,
    44
  ), d.entries.forEach(([O, _], z) => {
    const g = 72 + z % 2 * 480, A = 1030 + Math.floor(z / 2) * 136;
    y(O, g, A, 32, D), y(_, g, A + 62, 50);
  }), y(
    r ? "SAMPLE ACTIVITY  /  GUEST MODE" : "LOCAL ACTIVITY  /  THIS DEVICE",
    72,
    1300,
    30,
    M,
    "monospace"
  );
}
function _y({
  stats: c,
  solved: f
}) {
  const d = Ti(Date.now()), [r, m] = R.useState(d), y = !!c.sample, M = Cy(c.name, y), D = [
    .../* @__PURE__ */ new Set([
      d,
      ...c.attempts.map((X) => Ti(X.at)),
      ...Object.values(M.wins),
      ...Object.keys(M.helps)
    ])
  ].sort().reverse(), O = (X) => (/* @__PURE__ */ new Date(X + "-01T12:00:00")).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  }), _ = wy(c.attempts, r, M), z = new Set(Object.values(M.helps).flat()).size, g = zy(f, z), A = us[g + 1], L = R.useRef(null);
  R.useEffect(() => {
    L.current && Dy(L.current, O(r), _, y);
  }, [r, _, y]);
  function G() {
    L.current?.toBlob((X) => {
      if (!X) return;
      const J = document.createElement("a");
      J.href = URL.createObjectURL(X), J.download = "CodeKar-" + r + ".png", J.click(), setTimeout(() => URL.revokeObjectURL(J.href), 3e4);
    });
  }
  return /* @__PURE__ */ u.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ u.jsxs("article", { className: "panel min-w-0", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "CodeKar Wrapped" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
        /* @__PURE__ */ u.jsxs("div", { style: { flex: "1 1 230px", minWidth: 0 }, children: [
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Recap month",
              className: "btn",
              value: r,
              onChange: (X) => m(X.target.value),
              children: D.map((X) => /* @__PURE__ */ u.jsx("option", { value: X, children: O(X) }, X))
            }
          ),
          _.active ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx("p", { "aria-live": "polite", children: /* @__PURE__ */ u.jsxs("strong", { children: [
              _.solved,
              " ",
              _.solved === 1 ? "problem" : "problems",
              " solved"
            ] }) }),
            _.entries.map(([X, J]) => /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between gap-2 my-2", children: [
              X,
              /* @__PURE__ */ u.jsx("strong", { children: J })
            ] }, X)),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary mt-3",
                onClick: G,
                children: "Download PNG ↓"
              }
            )
          ] }) : /* @__PURE__ */ u.jsx("p", { children: "No recorded activity for this month." })
        ] }),
        _.active && /* @__PURE__ */ u.jsx(
          "canvas",
          {
            ref: L,
            "aria-hidden": "true",
            width: "1080",
            height: "1350",
            style: {
              width: "min(100%, 180px)",
              height: "auto",
              borderRadius: 12
            }
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        y ? "Sample activity · Guest mode" : "Battle wins and hint replies tracked on this device only.",
        " ",
        "A dash means no record."
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("article", { className: "panel min-w-0", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "Coding Dojo" }),
      /* @__PURE__ */ u.jsx("strong", { style: { fontSize: "2rem", color: "var(--primary-color)" }, children: us[g]?.[0] ?? "Unranked" }),
      /* @__PURE__ */ u.jsx("p", { children: A ? g === 4 ? Math.max(0, 5 - z) + " more distinct opponents to help for Sensei" : A[1] - f + " more to reach " + A[0] : "Sensei reached" }),
      A && /* @__PURE__ */ u.jsx(
        "progress",
        {
          "aria-label": "Progress to " + A[0],
          className: "w-full",
          style: { accentColor: "var(--primary-color)" },
          max: g === 4 ? 5 : A[1],
          value: g === 4 ? z : f
        }
      ),
      us.map(([X, J], x) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: "flex justify-between gap-2 my-3",
          "aria-current": x === g ? "step" : void 0,
          children: [
            /* @__PURE__ */ u.jsxs("strong", { children: [
              x <= g ? "✓ " : "",
              X
            ] }),
            /* @__PURE__ */ u.jsx("span", { children: x === 5 ? "500 solves + help 5 people" : J === 1 ? "First solve" : J + " solves" })
          ]
        },
        X
      )),
      /* @__PURE__ */ u.jsxs("p", { children: [
        y ? "Sample rank · " : "",
        "Distinct problems in graded history ·",
        " ",
        z,
        " opponents helped with hints."
      ] })
    ] })
  ] });
}
const Pr = (c) => Math.floor(c / 60) + "m " + Math.floor(c % 60) + "s", xn = (c) => new Date(c).toLocaleDateString("sv-SE"), Ry = (c, f) => f ? Math.round(100 * c / f) + "%" : "—", eo = (c) => c.verdict === "ACCEPTED";
function Uy({ stats: c, catalog: f }) {
  const d = c.attempts.filter((x) => x.verdict !== "SAVED"), r = new Set(d.filter(eo).map((x) => x.slug)), m = new Set(d.map((x) => x.slug)), y = (x) => x.reduce((le, te) => le + te.seconds, 0), M = /* @__PURE__ */ new Date(), D = /* @__PURE__ */ new Map();
  for (const x of d) D.set(xn(x.at), (D.get(xn(x.at)) || 0) + 1);
  let O = 0;
  for (D.has(xn(M)) || M.setDate(M.getDate() - 1); D.has(xn(M)); )
    O++, M.setDate(M.getDate() - 1);
  const _ = f.reduce((x, le) => {
    const te = ea[le.slug]?.topic || "Other";
    return (x[te] ??= []).push(le), x;
  }, {}), z = Object.entries(_).map(([x, le]) => {
    const te = d.filter((se) => le.some((re) => re.slug === se.slug));
    return {
      name: x,
      items: le,
      attempts: te,
      rate: te.filter(eo).length / (te.length || 1)
    };
  }), g = z.filter((x) => x.attempts.length && x.rate < 1).sort((x, le) => x.rate - le.rate)[0], A = /* @__PURE__ */ new Date(), L = Array.from(
    { length: 14 },
    (x, le) => xn(
      new Date(A.getFullYear(), A.getMonth(), A.getDate() - 13 + le)
    )
  ), G = (x) => Ry(x.filter(eo).length, x.length), X = (x) => G(
    d.filter((le) => L.slice(x, x + 7).includes(xn(le.at)))
  ), J = [
    ["Solved", r.size + " / " + f.length],
    ["Success rate", G(d)],
    [
      "Avg. per problem",
      m.size ? Pr(y(d) / m.size) : "—"
    ],
    ["Active streak", O + (O === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(Ei, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      d.length ? d.length + (d.length === 1 ? " graded submission · " : " graded submissions · ") + Pr(y(d)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      c.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: J.map(([x, le]) => /* @__PURE__ */ u.jsxs("div", { children: [
      x,
      /* @__PURE__ */ u.jsx("strong", { children: le })
    ] }, x)) }),
    /* @__PURE__ */ u.jsx(_y, { stats: c, solved: r.size }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: L.map((x) => /* @__PURE__ */ u.jsxs("div", { title: x + " · " + (D.get(x) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: D.get(x) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (D.get(x) || 0) / Math.max(1, ...D.values())
                )
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: x.slice(-2) })
        ] }, x)) }),
        /* @__PURE__ */ u.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          X(0),
          " → latest 7 days",
          " ",
          X(7)
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Topic accuracy" }),
        z.map((x) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: x.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: x.rate }),
          G(x.attempts)
        ] }, x.name)),
        g && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (g.items.find((x) => !r.has(x.slug)) || g.items[0]).slug,
            children: [
              "Review ",
              g.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ u.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ u.jsx("p", { children: [
      r.size && "First solve",
      O >= 3 && "Three-day streak",
      c.wins && "Match winner",
      c.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    f.map((x) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + x.slug, children: [
      x.title,
      /* @__PURE__ */ u.jsx("span", { children: r.has(x.slug) ? "Solved" : m.has(x.slug) ? "Attempted" : "Unsolved" }),
      Pr(y(d.filter((le) => le.slug === x.slug)))
    ] }, x.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Hy = (c) => c.verdict === "ACCEPTED";
function By(c, f, d = ea) {
  const r = /* @__PURE__ */ new Map();
  for (const m of c) {
    const y = d[m.slug]?.topic || "Other", M = r.get(y) ?? [];
    M.push(m.slug), r.set(y, M);
  }
  return Array.from(r.entries()).map(([m, y]) => ({
    topic: m,
    total: y.length,
    done: y.filter((M) => f.has(M)).length,
    earned: y.length > 0 && y.every((M) => f.has(M))
  }));
}
function Ly(c, f, d) {
  const r = document.createElement("canvas");
  r.width = 640, r.height = 360;
  const m = r.getContext("2d");
  if (!m) return;
  m.fillStyle = "#090f18", m.fillRect(0, 0, 640, 360), m.strokeStyle = "#ff452d", m.lineWidth = 4, m.strokeRect(14, 14, 612, 332), m.fillStyle = "#ff715c", m.font = "bold 16px monospace", m.fillText("CODEKAR · TRAIN PASS", 38, 56), m.fillStyle = "#fff5e5", m.font = "bold 36px sans-serif", m.fillText(c, 38, 112), m.fillStyle = "#ffae77", m.font = "18px monospace", m.fillText(f, 38, 148), m.fillStyle = "#b3becc", m.font = "14px monospace", m.fillText("TOPIC STAMPS", 38, 198), d.forEach((M, D) => {
    const O = D % 4, _ = Math.floor(D / 4), z = 38 + O * 144, g = 216 + _ * 56;
    m.strokeStyle = M.earned ? "#ff452d" : "#304054", m.lineWidth = 2, m.strokeRect(z, g, 134, 42), m.fillStyle = M.earned ? "#ffae77" : "#6c7a8d", m.font = "bold 12px monospace", m.fillText(M.topic.slice(0, 14), z + 10, g + 25);
  });
  const y = document.createElement("a");
  y.download = "codekar-train-pass.png", y.href = r.toDataURL("image/png"), y.click();
}
function Yy({ stats: c, catalog: f }) {
  const d = c.custom || {}, [r, m] = R.useState(c.sample && d.name || c.name), [y, M] = R.useState(c.sample && d.icon || "byte"), D = new Set(c.attempts.filter(Hy).map((L) => L.slug)), O = By(f, D), _ = c.ranking.findIndex((L) => L.name === c.name), z = c.sample ? `Sample rank: #${_ >= 0 ? _ + 1 : "—"}` : _ >= 0 ? `Rank #${_ + 1}` : "Sample rank: Unranked", g = r.trim() || "Guest", A = [
    ["terminal", "First commit", "Submit a solution", c.attempts.length],
    ["mountain", "Summit", "Solve three problems", D.size >= 3],
    ["byte", "Duelist", "Win a match", c.wins],
    ["disk", "Cup holder", "Win a tournament", c.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      f.length && D.size === f.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + y + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: g }),
        /* @__PURE__ */ u.jsxs("span", { children: [
          D.size,
          " solved · ",
          c.wins,
          " wins · ",
          c.cups,
          " ",
          c.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "train-pass panel my-4", "aria-label": "Train pass", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Train Pass" }),
          /* @__PURE__ */ u.jsx("h2", { children: g }),
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: z })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => Ly(g, z, O),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: O.map((L) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: L.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ u.jsx("strong", { children: L.topic }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              L.done,
              "/",
              L.total,
              " ",
              L.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        L.topic
      )) }),
      /* @__PURE__ */ u.jsx("small", { className: "pass-note", children: "Stamps unlock when every problem in a topic is solved. No email is included." })
    ] }),
    c.sample && /* @__PURE__ */ u.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ u.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ u.jsx(
          "input",
          {
            maxLength: 22,
            value: r,
            onChange: (L) => {
              m(L.target.value), d.name = L.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((L) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + L,
          "aria-pressed": L === y,
          onClick: () => {
            M(L), d.icon = L;
          },
          children: /* @__PURE__ */ u.jsx("img", { alt: "", width: "26", src: "assets/" + L + ".svg" })
        },
        L
      ))
    ] }),
    /* @__PURE__ */ u.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ u.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ u.jsx("img", { src: "assets/" + y + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ u.jsx("strong", { children: g })
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        c.sample ? "Sample badges · " : "",
        A.filter((L) => L[3]).map((L) => L[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      A.filter((L) => L[3]).length,
      "/",
      A.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: A.map(([L, G, X, J]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + L + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: G }),
      /* @__PURE__ */ u.jsx("p", { children: X }),
      /* @__PURE__ */ u.jsx("strong", { children: J ? "Unlocked" : "Locked" })
    ] }, G)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function iv(c, { code: f, title: d, size: r, champion: m, finished: y }) {
  return [
    { code: f, title: d, size: r, champion: m, finished: y },
    ...c.filter((M) => M.code !== f)
  ].slice(0, 12);
}
const qy = [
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
function Gy(c) {
  const f = c.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(f) ? f : qy.find((d) => d === f) ?? "home";
}
let fs = "";
const Oa = [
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
function zv() {
  fs = "Guest", ky(), ao("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), ao("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function ao(c, f, d, r = !1) {
  jn.unshift({
    id: jn.length + 1,
    problemSlug: c,
    language: f,
    code: d,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const Qy = async () => Oa, Xy = (c) => Oa.some((f) => f.slug === c);
async function Cv(c) {
  const f = Oa.find((d) => d.slug === c);
  if (!f) throw Error("This problem is unavailable in guest mode.");
  return f;
}
async function wv(c, f, d, r = "GUEST") {
  await Cv(c), ao(c, f, d), jn[0].verdict = r;
}
const Vy = async () => jn.slice(), Zy = async (c) => jn.find((f) => f.id === c), Ky = () => {
}, Jy = async () => {
};
function no() {
  fs = "", jn = [], cs.clear(), Nl = null;
}
let Nl;
const cs = /* @__PURE__ */ new Map();
function ky() {
  cs.clear();
  const c = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((f, d) => ({
    slug: Oa[f].slug,
    language: ["CPP", "JS", "CPP", "PYTHON"][d % 4],
    seconds: 180 + d * 34,
    at: Date.now() - (13 - d) * 864e5,
    verdict: f === 3 || d % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Nl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: c,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function Dv(c, f, d) {
  c.rounds.push(Array.from({ length: f.length / 2 }, (r, m) => {
    const y = f.slice(m * 2, m * 2 + 2);
    return {
      players: y,
      seat: m ? -1 : 0,
      slug: d,
      end: Date.now() + c.duration,
      scores: m ? [4, 2] : [0, 2],
      tries: m ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: m ? y[0] : null,
      finished: !!m,
      messages: m ? [] : [{ from: y[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function uv(c, f) {
  const d = c.rounds.at(-1), r = d[0];
  if (r.finished = !0, r.winner = r.players[f ? 0 : 1], f && d.length > 1) {
    const m = (Oa.findIndex((y) => y.slug === r.slug) + 1) % Oa.length;
    Dv(c, d.map((y) => y.winner), Oa[m].slug);
  } else
    c.finished = !0, c.champion = f ? "Guest" : r.winner, f && (Nl.wins++, c.size > 2 && Nl.cups++, Nl.ranking.find((m) => m.name === "Guest").wins++, Nl.ranking.sort((m, y) => y.wins - m.wins));
}
function Fy(c) {
  if (c.action === "stats") return { ...structuredClone(Nl), custom: Nl.custom };
  let f = cs.get(c.room);
  if (c.action === "join" && !f && c.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(c.action) || c.action === "join" && !f) {
    const d = c.size || (c.series === "monthly" ? 8 : c.series === "weekly" ? 4 : 2), r = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, d), m = c.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    f = {
      sample: !0,
      size: d,
      code: m,
      players: r,
      title: c.title || (d === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (c.minutes || 15) * 6e4
    }, Dv(f, r, c.slug || "mirror-check"), cs.set(m, f);
  }
  if (f && !f.finished && Date.now() >= f.rounds.at(-1)[0].end && uv(f, !1), c.action === "attempt") {
    const d = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (f) {
      const r = f.rounds.at(-1)[0];
      if (f.finished || c.round !== f.rounds.length - 1 || c.slug !== r.slug) throw Error("Round ended. Open the bracket.");
      r.tries[0]++, r.scores[0] = 4, uv(f, !0);
    }
    return Nl.attempts.push({ slug: c.slug, at: Date.now(), seconds: c.seconds, verdict: "SAVED" }), d;
  }
  if (!f) throw Error("Guest room expired.");
  if (c.action === "chat") {
    const d = f.rounds[c.round][0];
    if (d.tickets ??= [3, 3], c.help) {
      if (d.tickets[0] <= 0) throw Error("No hint tickets left.");
      d.tickets[0] = Math.max(0, d.tickets[0] - 1);
    }
    d.messages.push({ from: "Guest", text: c.text, help: c.help }, {
      from: d.players[1],
      text: c.help ? Ev[d.slug]?.hint1 ?? "Walk through the example by hand." : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...f, now: Date.now() });
}
const Wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Fy,
  checkExpiry: Ky,
  clearSession: no,
  history: Vy,
  listProblems: Qy,
  logout: Jy,
  problem: Cv,
  startGuest: zv,
  submission: Zy,
  submit: wv,
  get username() {
    return fs;
  },
  validSlug: Xy
}, Symbol.toStringTag, { value: "Module" }));
function $y(c) {
  return window.addEventListener("hashchange", c), () => window.removeEventListener("hashchange", c);
}
const as = () => Gy(location.hash), sv = {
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
function Iy() {
  const c = R.useSyncExternalStore($y, as), f = c.startsWith("problem/") ? "studio" : c, [d, r] = R.useState(!1), [m, y] = R.useState(0), M = { paused: d, toggle: () => r((te) => !te) }, [D, O] = R.useState("visitor"), [_, z] = R.useState(""), [g, A] = R.useState(!1), L = R.useRef("problems"), G = R.useRef(null), X = f === "signup" || f === "login", J = !X && f !== "home";
  R.useEffect(() => {
    D === "visitor" && J && c === as() && (zv(), O("guest")), (f === "guest" || X && D === "account") && location.replace("#problems"), document.title = (sv[f] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), G.current?.focus({ preventScroll: !0 });
  }, [c, f, J, X, D]), R.useEffect(() => {
    const te = () => {
      L.current = ["login", "signup", "guest", "home"].includes(as()) ? "problems" : as(), A(!1), z("Your session expired. Log in again to continue."), O("visitor"), location.replace("#login");
    }, se = () => A(!0);
    return window.addEventListener("signed-out", te), window.addEventListener("session-warning", se), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", te), window.removeEventListener("session-warning", se), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const x = D === "guest";
  function le(te = !1) {
    if (te) {
      if (!confirm(
        "Delete your saved drafts, bookmarks and revision queue in this browser and sign out?"
      ))
        return;
      try {
        wp(x ? "guest" : "account:" + Ni);
      } catch {
        alert(
          "Browser storage could not be cleared. Check the site data on this device."
        );
      }
    }
    !te && x && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (x ? no() : (Sv().catch(() => {
    }), rs()), O("visitor"), z(""), A(!1), L.current = "problems", location.replace(x ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (te) => {
          te.preventDefault(), G.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      ny,
      {
        page: f,
        session: {
          username: x ? fs : Ni,
          guest: x,
          onLogout: le
        }
      }
    ),
    /* @__PURE__ */ u.jsxs("main", { ref: G, id: "main", tabIndex: -1, children: [
      g && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      f === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(ty, { motion: M }),
        /* @__PURE__ */ u.jsx(qp, { paused: d })
      ] }),
      X && /* @__PURE__ */ u.jsx(
        ly,
        {
          motion: M,
          signup: f === "signup",
          notice: _,
          done: (te) => {
            if (te) {
              z("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            no(), O("account"), z(""), location.hash = L.current, L.current = "problems";
          }
        },
        f
      ),
      D !== "visitor" && /* @__PURE__ */ u.jsx(
        Py,
        {
          sample: x,
          route: c,
          page: f,
          onCelebrate: () => y((te) => te + 1)
        },
        D
      )
    ] }),
    /* @__PURE__ */ u.jsx(iy, { trigger: m, paused: d }),
    /* @__PURE__ */ u.jsx(uy, { route: c, label: sv[f] ?? "Practice" })
  ] });
}
function Py({
  sample: c,
  route: f,
  page: d,
  onCelebrate: r
}) {
  const m = c ? Wy : ey, [y, M] = R.useState(null), [D, O] = R.useState([]), [_, z] = R.useState(""), [g, A] = R.useState(""), [L, G] = R.useState(0), [X, J] = R.useState(), x = R.useRef(!0), le = R.useRef(/* @__PURE__ */ new Set()), te = R.useRef(!0), se = R.useRef(null);
  R.useEffect(
    () => () => {
      te.current = !1;
    },
    []
  );
  const re = async (I) => {
    const Q = await m.arena(I, "");
    if (!te.current) throw Error("Session ended.");
    return Q;
  };
  function W(I) {
    const Q = I?.rounds.at(-1)?.find((U) => U.seat >= 0), w = se.current?.rounds.at(-1)?.find((U) => U.seat >= 0);
    I && Q?.finished && Q.winner === m.username && (se.current?.code !== I.code || !w?.finished) && r(), !c && I && av(m.username, se.current, I), se.current = I, M(I), z(""), I && O((U) => iv(U, I));
  }
  R.useEffect(() => {
    if (!y) return;
    let I = !0, Q;
    async function w() {
      try {
        const U = await re({ action: "state", room: y.code });
        I && W(U);
      } catch (U) {
        I && (z(String(U)), Q = window.setTimeout(w, 3e3));
      }
    }
    return Q = window.setTimeout(w, y.finished ? 2500 : 1e3), () => {
      I = !1, clearTimeout(Q);
    };
  }, [y]), R.useEffect(() => {
    let I = !0;
    A(""), J(void 0);
    async function Q() {
      if (d === "studio") {
        const [w, U] = await Promise.all([
          m.problem(f.slice(8)),
          m.listProblems().catch(() => [])
        ]);
        I && J({ route: f, item: w, catalog: U });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        d
      )) {
        const [w, U] = await Promise.all([
          m.listProblems(),
          Promise.resolve().then(() => m.arena({ action: "stats" }, "")).catch((Z) => {
            if (d !== "problems") throw Z;
          })
        ]);
        I && (x.current = !!U, J({ route: f, catalog: w, stats: U }));
      }
    }
    return Q().catch((w) => {
      I && A(String(w));
    }), () => {
      I = !1;
    };
  }, [d, f, L, m]);
  const k = y?.rounds.at(-1)?.find((I) => I.seat >= 0);
  async function Y(I, Q, w) {
    const U = f.slice(8), Z = y && k && !k.finished && k.slug === U;
    if (Object.hasOwn(ea, U) && (x.current || Z)) {
      const b = await m.arena(
        {
          action: "attempt",
          slug: U,
          code: I,
          language: Q,
          seconds: w,
          ...Z ? { room: y.code, round: y.rounds.length - 1 } : {}
        },
        ""
      );
      if (!te.current) throw Error("Session ended.");
      if (c && await wv(U, Q, I, "UNGRADED"), Z)
        try {
          const ne = await re({ action: "state", room: y.code });
          c || av(m.username, y, ne), M(
            (pe) => pe?.code === ne.code && pe.now <= ne.now ? ne : pe
          ), O((pe) => iv(pe, ne));
        } catch {
          z("Waiting for a room update…");
        }
      if (c)
        return {
          message: Z ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded."
        };
      b.verdict === "ACCEPTED" && r();
      const V = "account:" + m.username, oe = cy(
        Ov(V),
        U,
        b.verdict === "ACCEPTED"
      );
      return sy(V, oe), {
        verdict: String(b.verdict),
        passed: Number(b.passed),
        total: Number(b.total),
        message: b.verdict.replaceAll("_", " ") + " · " + b.passed + "/" + b.total + " tests passed."
      };
    }
    return await m.submit(U, Q, I), le.current.add(U), { message: "Saved without grading." };
  }
  if (d === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(Ei, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: c ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(Mv, { api: m })
    ] });
  if (["home", "login", "signup", "guest"].includes(d)) return null;
  if (g)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      g,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => G(L + 1), children: "Retry" })
    ] });
  if (!X || X.route !== f)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ae, stats: K, item: ee } = X, ue = { request: re, update: W };
  if (ee)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      My,
      {
        item: ee,
        catalog: ae,
        api: m,
        guest: c,
        user: m.username,
        submit: Y,
        children: y && k?.slug === ee.slug && /* @__PURE__ */ u.jsx(lv, { room: y, compact: !0, ...ue })
      },
      f
    ) });
  if (d === "problems")
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ u.jsx(Ei, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ u.jsx(
        dy,
        {
          guest: c,
          ready: !!K,
          user: m.username,
          rows: ae.map((I) => {
            const Q = K?.attempts.filter((w) => w.slug === I.slug);
            return {
              ...I,
              topic: ea[I.slug]?.topic || "Other",
              status: Q ? Q.some((w) => w.verdict === "ACCEPTED") ? "Solved" : Q.length || le.current.has(I.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!K) return null;
  const ve = d === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: _ }),
    d === "dashboard" ? /* @__PURE__ */ u.jsx(Uy, { stats: K, catalog: ae }) : d === "profile" ? /* @__PURE__ */ u.jsx(Yy, { stats: K, catalog: ae }) : y && y.size > 2 === ve ? /* @__PURE__ */ u.jsx(lv, { room: y, ...ue }) : /* @__PURE__ */ u.jsx(
      Ay,
      {
        request: re,
        recent: D,
        tournament: ve,
        stats: K,
        catalog: ae,
        join: (I) => {
          W(I), location.hash = I.size > 2 ? "tournaments" : "battles";
        }
      },
      d
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Yp.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(Iy, {}));
