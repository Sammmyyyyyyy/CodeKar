var Vr = { exports: {} }, gi = {};
var wh;
function jy() {
  if (wh) return gi;
  wh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function h(o, v, N) {
    var z = null;
    if (N !== void 0 && (z = "" + N), v.key !== void 0 && (z = "" + v.key), "key" in v) {
      N = {};
      for (var D in v)
        D !== "key" && (N[D] = v[D]);
    } else N = v;
    return v = N.ref, {
      $$typeof: s,
      type: o,
      key: z,
      ref: v !== void 0 ? v : null,
      props: N
    };
  }
  return gi.Fragment = f, gi.jsx = h, gi.jsxs = h, gi;
}
var _h;
function Ny() {
  return _h || (_h = 1, Vr.exports = jy()), Vr.exports;
}
var u = Ny();
const Zr = (s, f, h, o = !1) => (o ? "codekar:review-draft:" : "codekar:draft:") + JSON.stringify([s, f, h]), nc = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Ma = /* @__PURE__ */ new Map();
function Ey(s, f) {
  if (Ma.has(s)) return Ma.get(s);
  try {
    return localStorage.getItem(s) ?? f;
  } catch {
    return f;
  }
}
function Ty(s, f) {
  Ma.set(s, f);
  try {
    return localStorage.setItem(s, f), Ma.delete(s), !0;
  } catch {
    return !1;
  }
}
const Pl = (s, f) => "codekar:personal:" + JSON.stringify([s, f]);
function Rh(s, f) {
  return s === "codekar:revision:" + f || ["draft", "review-draft", "personal"].some(
    (h) => s.startsWith("codekar:" + h + ":[" + JSON.stringify(f) + ",")
  );
}
function Oy(s) {
  for (const f of Ma.keys())
    Rh(f, s) && Ma.delete(f);
  for (const f of [localStorage, sessionStorage])
    for (const h of Object.keys(f))
      Rh(h, s) && f.removeItem(h);
}
function My(s) {
  if (Ma.has(s)) return !0;
  try {
    return localStorage.getItem(s) !== null;
  } catch {
    return !1;
  }
}
var Kr = { exports: {} }, pe = {};
var Uh;
function Ay() {
  if (Uh) return pe;
  Uh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), v = /* @__PURE__ */ Symbol.for("react.profiler"), N = /* @__PURE__ */ Symbol.for("react.consumer"), z = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.memo"), C = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), A = /* @__PURE__ */ Symbol.for("react.view_transition"), B = Symbol.iterator;
  function Q(m) {
    return m === null || typeof m != "object" ? null : (m = B && m[B] || m["@@iterator"], typeof m == "function" ? m : null);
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
  }, I = Object.assign, b = {};
  function le(m, q, de) {
    this.props = m, this.context = q, this.refs = b, this.updater = de || k;
  }
  le.prototype.isReactComponent = {}, le.prototype.setState = function(m, q) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, q, "setState");
  }, le.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function te() {
  }
  te.prototype = le.prototype;
  function se(m, q, de) {
    this.props = m, this.context = q, this.refs = b, this.updater = de || k;
  }
  var re = se.prototype = new te();
  re.constructor = se, I(re, le.prototype), re.isPureReactComponent = !0;
  var F = Array.isArray;
  function K() {
  }
  var Y = { H: null, A: null, T: null, S: null }, ae = Object.prototype.hasOwnProperty;
  function Z(m, q, de) {
    var ce = de.ref;
    return {
      $$typeof: s,
      type: m,
      key: q,
      ref: ce !== void 0 ? ce : null,
      props: de
    };
  }
  function ee(m, q) {
    return Z(m.type, q, m.props);
  }
  function ie(m) {
    return typeof m == "object" && m !== null && m.$$typeof === s;
  }
  function ve(m) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(de) {
      return q[de];
    });
  }
  var P = /\/+/g;
  function G(m, q) {
    return typeof m == "object" && m !== null && m.key != null ? ve("" + m.key) : q.toString(36);
  }
  function M(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(K, K) : (m.status = "pending", m.then(
          function(q) {
            m.status === "pending" && (m.status = "fulfilled", m.value = q);
          },
          function(q) {
            m.status === "pending" && (m.status = "rejected", m.reason = q);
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
  function R(m, q, de, ce, je) {
    var Ne = typeof m;
    (Ne === "undefined" || Ne === "boolean") && (m = null);
    var J = !1;
    if (m === null) J = !0;
    else
      switch (Ne) {
        case "bigint":
        case "string":
        case "number":
          J = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case s:
            case f:
              J = !0;
              break;
            case C:
              return J = m._init, R(
                J(m._payload),
                q,
                de,
                ce,
                je
              );
          }
      }
    if (J)
      return je = je(m), J = ce === "" ? "." + G(m, 0) : ce, F(je) ? (de = "", J != null && (de = J.replace(P, "$&/") + "/"), R(je, q, de, "", function(Yt) {
        return Yt;
      })) : je != null && (ie(je) && (je = ee(
        je,
        de + (je.key == null || m && m.key === je.key ? "" : ("" + je.key).replace(
          P,
          "$&/"
        ) + "/") + J
      )), q.push(je)), 1;
    J = 0;
    var $ = ce === "" ? "." : ce + ":";
    if (F(m))
      for (var he = 0; he < m.length; he++)
        ce = m[he], Ne = $ + G(ce, he), J += R(
          ce,
          q,
          de,
          Ne,
          je
        );
    else if (he = Q(m), typeof he == "function")
      for (m = he.call(m), he = 0; !(ce = m.next()).done; )
        ce = ce.value, Ne = $ + G(ce, he++), J += R(
          ce,
          q,
          de,
          Ne,
          je
        );
    else if (Ne === "object") {
      if (typeof m.then == "function")
        return R(
          M(m),
          q,
          de,
          ce,
          je
        );
      throw q = String(m), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return J;
  }
  function V(m, q, de) {
    if (m == null) return m;
    var ce = [], je = 0;
    return R(m, ce, "", "", function(Ne) {
      return q.call(de, Ne, je++);
    }), ce;
  }
  function y(m) {
    if (m._status === -1) {
      var q = m._result, de = q();
      de.then(
        function(ce) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = ce, de.status === void 0 && (de.status = "fulfilled", de.value = ce));
        },
        function(ce) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = ce, de.status === void 0 && (de.status = "rejected", de.reason = ce));
        }
      ), m._status === -1 && (m._status = 0, m._result = de);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var X = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function oe(m) {
    var q = Y.T, de = {};
    de.types = q !== null ? q.types : null, Y.T = de;
    try {
      var ce = m(), je = Y.S;
      je !== null && je(de, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(K, X);
    } catch (Ne) {
      X(Ne);
    } finally {
      q !== null && de.types !== null && (q.types = de.types), Y.T = q;
    }
  }
  function ue(m) {
    var q = Y.T;
    if (q !== null) {
      var de = q.types;
      de === null ? q.types = [m] : de.indexOf(m) === -1 && de.push(m);
    } else oe(ue.bind(null, m));
  }
  var ye = {
    map: V,
    forEach: function(m, q, de) {
      V(
        m,
        function() {
          q.apply(this, arguments);
        },
        de
      );
    },
    count: function(m) {
      var q = 0;
      return V(m, function() {
        q++;
      }), q;
    },
    toArray: function(m) {
      return V(m, function(q) {
        return q;
      }) || [];
    },
    only: function(m) {
      if (!ie(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return pe.Activity = p, pe.Children = ye, pe.Component = le, pe.Fragment = h, pe.Profiler = v, pe.PureComponent = se, pe.StrictMode = o, pe.Suspense = _, pe.ViewTransition = A, pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, pe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return Y.H.useMemoCache(m);
    }
  }, pe.addTransitionType = ue, pe.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, pe.cacheSignal = function() {
    return null;
  }, pe.cloneElement = function(m, q, de) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var ce = I({}, m.props), je = m.key;
    if (q != null)
      for (Ne in q.key !== void 0 && (je = "" + q.key), q)
        !ae.call(q, Ne) || Ne === "key" || Ne === "__self" || Ne === "__source" || Ne === "ref" && q.ref === void 0 || (ce[Ne] = q[Ne]);
    var Ne = arguments.length - 2;
    if (Ne === 1) ce.children = de;
    else if (1 < Ne) {
      for (var J = Array(Ne), $ = 0; $ < Ne; $++)
        J[$] = arguments[$ + 2];
      ce.children = J;
    }
    return Z(m.type, je, ce);
  }, pe.createContext = function(m) {
    return m = {
      $$typeof: z,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: N,
      _context: m
    }, m;
  }, pe.createElement = function(m, q, de) {
    var ce, je = {}, Ne = null;
    if (q != null)
      for (ce in q.key !== void 0 && (Ne = "" + q.key), q)
        ae.call(q, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (je[ce] = q[ce]);
    var J = arguments.length - 2;
    if (J === 1) je.children = de;
    else if (1 < J) {
      for (var $ = Array(J), he = 0; he < J; he++)
        $[he] = arguments[he + 2];
      je.children = $;
    }
    if (m && m.defaultProps)
      for (ce in J = m.defaultProps, J)
        je[ce] === void 0 && (je[ce] = J[ce]);
    return Z(m, Ne, je);
  }, pe.createRef = function() {
    return { current: null };
  }, pe.forwardRef = function(m) {
    return { $$typeof: D, render: m };
  }, pe.isValidElement = ie, pe.lazy = function(m) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: m },
      _init: y
    };
  }, pe.memo = function(m, q) {
    return {
      $$typeof: L,
      type: m,
      compare: q === void 0 ? null : q
    };
  }, pe.startTransition = oe, pe.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, pe.use = function(m) {
    return Y.H.use(m);
  }, pe.useActionState = function(m, q, de) {
    return Y.H.useActionState(m, q, de);
  }, pe.useCallback = function(m, q) {
    return Y.H.useCallback(m, q);
  }, pe.useContext = function(m) {
    return Y.H.useContext(m);
  }, pe.useDebugValue = function() {
  }, pe.useDeferredValue = function(m, q) {
    return Y.H.useDeferredValue(m, q);
  }, pe.useEffect = function(m, q) {
    return Y.H.useEffect(m, q);
  }, pe.useEffectEvent = function(m) {
    return Y.H.useEffectEvent(m);
  }, pe.useId = function() {
    return Y.H.useId();
  }, pe.useImperativeHandle = function(m, q, de) {
    return Y.H.useImperativeHandle(m, q, de);
  }, pe.useInsertionEffect = function(m, q) {
    return Y.H.useInsertionEffect(m, q);
  }, pe.useLayoutEffect = function(m, q) {
    return Y.H.useLayoutEffect(m, q);
  }, pe.useMemo = function(m, q) {
    return Y.H.useMemo(m, q);
  }, pe.useOptimistic = function(m, q) {
    return Y.H.useOptimistic(m, q);
  }, pe.useReducer = function(m, q, de) {
    return Y.H.useReducer(m, q, de);
  }, pe.useRef = function(m) {
    return Y.H.useRef(m);
  }, pe.useState = function(m) {
    return Y.H.useState(m);
  }, pe.useSyncExternalStore = function(m, q, de) {
    return Y.H.useSyncExternalStore(
      m,
      q,
      de
    );
  }, pe.useTransition = function() {
    return Y.H.useTransition();
  }, pe.version = "19.3.1", pe;
}
var Hh;
function ao() {
  return Hh || (Hh = 1, Kr.exports = Ay()), Kr.exports;
}
var w = ao(), Jr = { exports: {} }, yi = {}, kr = { exports: {} }, Fr = {};
var Bh;
function zy() {
  return Bh || (Bh = 1, (function(s) {
    function f(M, R) {
      var V = M.length;
      M.push(R);
      e: for (; 0 < V; ) {
        var y = V - 1 >>> 1, X = M[y];
        if (0 < v(X, R))
          M[y] = R, M[V] = X, V = y;
        else break e;
      }
    }
    function h(M) {
      return M.length === 0 ? null : M[0];
    }
    function o(M) {
      if (M.length === 0) return null;
      var R = M[0], V = M.pop();
      if (V !== R) {
        M[0] = V;
        e: for (var y = 0, X = M.length, oe = X >>> 1; y < oe; ) {
          var ue = 2 * (y + 1) - 1, ye = M[ue], m = ue + 1, q = M[m];
          if (0 > v(ye, V))
            m < X && 0 > v(q, ye) ? (M[y] = q, M[m] = V, y = m) : (M[y] = ye, M[ue] = V, y = ue);
          else if (m < X && 0 > v(q, V))
            M[y] = q, M[m] = V, y = m;
          else break e;
        }
      }
      return R;
    }
    function v(M, R) {
      var V = M.sortIndex - R.sortIndex;
      return V !== 0 ? V : M.id - R.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      s.unstable_now = function() {
        return N.now();
      };
    } else {
      var z = Date, D = z.now();
      s.unstable_now = function() {
        return z.now() - D;
      };
    }
    var _ = [], L = [], C = 1, p = null, A = 3, B = !1, Q = !1, k = !1, I = !1, b = typeof setTimeout == "function" ? setTimeout : null, le = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function se(M) {
      for (var R = h(L); R !== null; ) {
        if (R.callback === null) o(L);
        else if (R.startTime <= M)
          o(L), R.sortIndex = R.expirationTime, f(_, R);
        else break;
        R = h(L);
      }
    }
    function re(M) {
      if (k = !1, se(M), !Q)
        if (h(_) !== null)
          Q = !0, F || (F = !0, ie());
        else {
          var R = h(L);
          R !== null && G(re, R.startTime - M);
        }
    }
    var F = !1, K = -1, Y = 5, ae = -1;
    function Z() {
      return I ? !0 : !(s.unstable_now() - ae < Y);
    }
    function ee() {
      if (I = !1, F) {
        var M = s.unstable_now();
        ae = M;
        var R = !0;
        try {
          e: {
            Q = !1, k && (k = !1, le(K), K = -1), B = !0;
            var V = A;
            try {
              t: {
                for (se(M), p = h(_); p !== null && !(p.expirationTime > M && Z()); ) {
                  var y = p.callback;
                  if (typeof y == "function") {
                    p.callback = null, A = p.priorityLevel;
                    var X = y(
                      p.expirationTime <= M
                    );
                    if (M = s.unstable_now(), typeof X == "function") {
                      p.callback = X, se(M), R = !0;
                      break t;
                    }
                    p === h(_) && o(_), se(M);
                  } else o(_);
                  p = h(_);
                }
                if (p !== null) R = !0;
                else {
                  var oe = h(L);
                  oe !== null && G(
                    re,
                    oe.startTime - M
                  ), R = !1;
                }
              }
              break e;
            } finally {
              p = null, A = V, B = !1;
            }
            R = void 0;
          }
        } finally {
          R ? ie() : F = !1;
        }
      }
    }
    var ie;
    if (typeof te == "function")
      ie = function() {
        te(ee);
      };
    else if (typeof MessageChannel < "u") {
      var ve = new MessageChannel(), P = ve.port2;
      ve.port1.onmessage = ee, ie = function() {
        P.postMessage(null);
      };
    } else
      ie = function() {
        b(ee, 0);
      };
    function G(M, R) {
      K = b(function() {
        M(s.unstable_now());
      }, R);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, s.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < M ? Math.floor(1e3 / M) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, s.unstable_next = function(M) {
      switch (A) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = A;
      }
      var V = A;
      A = R;
      try {
        return M();
      } finally {
        A = V;
      }
    }, s.unstable_requestPaint = function() {
      I = !0;
    }, s.unstable_runWithPriority = function(M, R) {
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
      var V = A;
      A = M;
      try {
        return R();
      } finally {
        A = V;
      }
    }, s.unstable_scheduleCallback = function(M, R, V) {
      var y = s.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? y + V : y) : V = y, M) {
        case 1:
          var X = -1;
          break;
        case 2:
          X = 250;
          break;
        case 5:
          X = 1073741823;
          break;
        case 4:
          X = 1e4;
          break;
        default:
          X = 5e3;
      }
      return X = V + X, M = {
        id: C++,
        callback: R,
        priorityLevel: M,
        startTime: V,
        expirationTime: X,
        sortIndex: -1
      }, V > y ? (M.sortIndex = V, f(L, M), h(_) === null && M === h(L) && (k ? (le(K), K = -1) : k = !0, G(re, V - y))) : (M.sortIndex = X, f(_, M), Q || B || (Q = !0, F || (F = !0, ie()))), M;
    }, s.unstable_shouldYield = Z, s.unstable_wrapCallback = function(M) {
      var R = A;
      return function() {
        var V = A;
        A = R;
        try {
          return M.apply(this, arguments);
        } finally {
          A = V;
        }
      };
    };
  })(Fr)), Fr;
}
var Lh;
function Cy() {
  return Lh || (Lh = 1, kr.exports = zy()), kr.exports;
}
var Wr = { exports: {} }, ct = {};
var Yh;
function Dy() {
  if (Yh) return ct;
  Yh = 1;
  var s = ao();
  function f(C) {
    var p = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        p += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return "Minified React error #" + C + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h() {
  }
  var o = {
    d: {
      f: h,
      r: function() {
        throw Error(f(522));
      },
      D: h,
      C: h,
      L: h,
      m: h,
      X: h,
      S: h,
      M: h
    },
    p: 0,
    findDOMNode: null
  }, v = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), z = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function D(C, p, A) {
    var B = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: v,
      key: B == null ? null : B === z ? z : "" + B,
      children: C,
      containerInfo: p,
      implementation: A
    };
  }
  var _ = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function L(C, p) {
    if (C === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ct.browser = function(C) {
    return { $$typeof: N, _reason: C };
  }, ct.createPortal = function(C, p) {
    var A = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(f(299));
    return D(C, p, null, A);
  }, ct.flushSync = function(C) {
    var p = _.T, A = o.p;
    try {
      if (_.T = null, o.p = 2, C) return C();
    } finally {
      _.T = p, o.p = A, o.d.f();
    }
  }, ct.preconnect = function(C, p) {
    typeof C == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(C, p));
  }, ct.prefetchDNS = function(C) {
    typeof C == "string" && o.d.D(C);
  }, ct.preinit = function(C, p) {
    if (typeof C == "string" && p && typeof p.as == "string") {
      var A = p.as, B = L(A, p.crossOrigin), Q = typeof p.integrity == "string" ? p.integrity : void 0, k = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      A === "style" ? o.d.S(
        C,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: B,
          integrity: Q,
          fetchPriority: k
        }
      ) : A === "script" && o.d.X(C, {
        crossOrigin: B,
        integrity: Q,
        fetchPriority: k,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, ct.preinitModule = function(C, p) {
    if (typeof C == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var A = L(
            p.as,
            p.crossOrigin
          );
          o.d.M(C, {
            crossOrigin: A,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && o.d.M(C);
  }, ct.preload = function(C, p) {
    if (typeof C == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var A = p.as, B = L(A, p.crossOrigin);
      o.d.L(C, A, {
        crossOrigin: B,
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
  }, ct.preloadModule = function(C, p) {
    if (typeof C == "string")
      if (p) {
        var A = L(p.as, p.crossOrigin);
        o.d.m(C, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: A,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else o.d.m(C);
  }, ct.requestFormReset = function(C) {
    o.d.r(C);
  }, ct.unstable_batchedUpdates = function(C, p) {
    return C(p);
  }, ct.useFormState = function(C, p, A) {
    return _.H.useFormState(C, p, A);
  }, ct.useFormStatus = function() {
    return _.H.useHostTransitionStatus();
  }, ct.version = "19.3.1", ct;
}
var qh;
function nv() {
  if (qh) return Wr.exports;
  qh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), Wr.exports = Dy(), Wr.exports;
}
var Gh;
function wy() {
  if (Gh) return yi;
  Gh = 1;
  var s = Cy(), f = ao(), h = nv();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function v(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function N(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function z(e) {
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
  function _(e) {
    if (N(e) !== e)
      throw Error(o(188));
  }
  function L(e) {
    var t = e.alternate;
    if (!t) {
      if (t = N(e), t === null) throw Error(o(188));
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
          if (i === l) return _(n), e;
          if (i === a) return _(n), t;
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
  function C(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = C(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function p(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(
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
  function B(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function Q(e) {
    var t = [null, null], l = A(e);
    return l === null || k(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function k(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && k(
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
  function I(e) {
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
  var b = null, le = null;
  function te(e, t, l) {
    return e === l ? !0 : e === t ? (b = e, !0) : !1;
  }
  function se(e, t, l) {
    return e === l ? (le = e, !1) : e === t ? (le !== null && (b = e), !0) : !1;
  }
  function re(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function F(e, t, l) {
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
  var K = Object.assign, Y = /* @__PURE__ */ Symbol.for("react.element"), ae = /* @__PURE__ */ Symbol.for("react.transitional.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), ee = /* @__PURE__ */ Symbol.for("react.fragment"), ie = /* @__PURE__ */ Symbol.for("react.strict_mode"), ve = /* @__PURE__ */ Symbol.for("react.profiler"), P = /* @__PURE__ */ Symbol.for("react.consumer"), G = /* @__PURE__ */ Symbol.for("react.context"), M = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), V = /* @__PURE__ */ Symbol.for("react.suspense_list"), y = /* @__PURE__ */ Symbol.for("react.memo"), X = /* @__PURE__ */ Symbol.for("react.lazy"), oe = /* @__PURE__ */ Symbol.for("react.activity"), ue = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ye = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), q = /* @__PURE__ */ Symbol.for("react.recoverable"), de = Symbol.iterator;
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
      case ie:
        return "StrictMode";
      case R:
        return "Suspense";
      case V:
        return "SuspenseList";
      case oe:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Z:
          return "Portal";
        case G:
          return e.displayName || "Context";
        case P:
          return (e._context.displayName || "Context") + ".Consumer";
        case M:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case y:
          return t = e.displayName || null, t !== null ? t : Ne(e.type) || "Memo";
        case X:
          t = e._payload, e = e._init;
          try {
            return Ne(e(t));
          } catch {
          }
      }
    return null;
  }
  var J = Array.isArray, $ = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Yt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ul = [], Aa = -1;
  function Kt(e) {
    return { current: e };
  }
  function et(e) {
    0 > Aa || (e.current = ul[Aa], ul[Aa] = null, Aa--);
  }
  function Be(e, t) {
    Aa++, ul[Aa] = e.current, e.current = t;
  }
  var Jt = Kt(null), jn = Kt(null), El = Kt(null), Ti = Kt(null);
  function Oi(e, t) {
    switch (Be(El, t), Be(jn, e), Be(Jt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Gm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Gm(t), e = Qm(t, e);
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
    et(Jt), et(jn), et(El);
  }
  function oc(e) {
    var t = e.memoizedState;
    t !== null && (yn._currentValue = t.memoizedState, Be(Ti, e)), t = Jt.current;
    var l = Qm(t, e.type);
    t !== l && (Be(jn, e), Be(Jt, l));
  }
  function Mi(e) {
    jn.current === e && (et(Jt), et(jn)), Ti.current === e && (et(Ti), yn._currentValue = Yt);
  }
  var fc, uo;
  function Tl(e) {
    if (fc === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        fc = t && t[1] || "", uo = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + fc + e + uo;
  }
  var dc = !1;
  function mc(e, t) {
    if (!e || dc) return "";
    dc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (W) {
                  var x = W;
                }
                Reflect.construct(e, [], H);
              } else {
                try {
                  H.call();
                } catch (W) {
                  x = W;
                }
                H = !1;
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
                  }), H = !0, new e();
                } finally {
                  H && (T !== void 0 ? Object.defineProperty(e.prototype, "props", T) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (W) {
                x = W;
              }
              (H = e()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (W) {
            if (W && x && typeof W.stack == "string")
              return [W.stack, x.stack];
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
`), j = r.split(`
`);
        for (n = a = 0; a < d.length && !d[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < j.length && !j[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === d.length || n === j.length)
          for (a = d.length - 1, n = j.length - 1; 1 <= a && 0 <= n && d[a] !== j[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (d[a] !== j[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || d[a] !== j[n]) {
                  var O = `
` + d[a].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      dc = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Tl(l) : "";
  }
  function Ov(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Tl(e.type);
      case 16:
        return Tl("Lazy");
      case 13:
        return e.child !== t && t !== null ? Tl("Suspense Fallback") : Tl("Suspense");
      case 19:
        return Tl("SuspenseList");
      case 0:
      case 15:
        return mc(e.type, !1);
      case 11:
        return mc(e.type.render, !1);
      case 1:
        return mc(e.type, !0);
      case 31:
        return Tl("Activity");
      case 30:
        return Tl("ViewTransition");
      default:
        return "";
    }
  }
  function co(e) {
    try {
      var t = "", l = null;
      do
        t += Ov(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var hc = Object.prototype.hasOwnProperty, vc = s.unstable_scheduleCallback, gc = s.unstable_cancelCallback, Mv = s.unstable_shouldYield, Av = s.unstable_requestPaint, bt = s.unstable_now, zv = s.unstable_getCurrentPriorityLevel, so = s.unstable_ImmediatePriority, ro = s.unstable_UserBlockingPriority, Ai = s.unstable_NormalPriority, Cv = s.unstable_LowPriority, oo = s.unstable_IdlePriority, Dv = s.log, wv = s.unstable_setDisableYieldValue, Nn = null, xt = null;
  function Ol(e) {
    if (typeof Dv == "function" && wv(e), xt && typeof xt.setStrictMode == "function")
      try {
        xt.setStrictMode(Nn, e);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Uv, _v = Math.log, Rv = Math.LN2;
  function Uv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (_v(e) / Rv | 0) | 0;
  }
  var zi = 256, Ci = 262144, Di = 4194304;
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
  function wi(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~i, a !== 0 ? n = ta(a) : (c &= r, c !== 0 ? n = ta(c) : l || (l = r & ~e, l !== 0 && (n = ta(l))))) : (r = a & ~i, r !== 0 ? n = ta(r) : c !== 0 ? n = ta(c) : l || (l = a & ~e, l !== 0 && (n = ta(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function En(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function fo(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - St(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Hv(e, t) {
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
  function mo() {
    var e = Di;
    return Di <<= 1, (Di & 62914560) === 0 && (Di = 4194304), e;
  }
  function yc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Tn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Bv(e, t, l, a, n, i) {
    var c = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var r = e.entanglements, d = e.expirationTimes, j = e.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var O = 31 - St(l), H = 1 << O;
      r[O] = 0, d[O] = -1;
      var x = j[O];
      if (x !== null)
        for (j[O] = null, O = 0; O < x.length; O++) {
          var T = x[O];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~H;
    }
    a !== 0 && ho(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(c & ~t));
  }
  function ho(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - St(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function vo(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - St(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function go(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : pc(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function pc(e) {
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
  function bc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function yo() {
    var e = he.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Th(e.type));
  }
  function po(e, t) {
    var l = he.p;
    try {
      return he.p = e, t();
    } finally {
      he.p = l;
    }
  }
  var cl = Math.random().toString(36).slice(2), tt = "__reactFiber$" + cl, mt = "__reactProps$" + cl, Ca = "__reactContainer$" + cl, bo = "__reactEvents$" + cl, Lv = "__reactListeners$" + cl, Yv = "__reactHandles$" + cl, xo = "__reactResources$" + cl, On = "__reactMarker$" + cl, _i = "__reactLoad$" + cl;
  function Ri(e) {
    delete e[tt], delete e[mt], delete e[Lv], delete e[Yv];
  }
  function la(e) {
    var t;
    if (t = e[tt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ca] || l[tt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = ih(e); e !== null; ) {
            if (l = e[tt]) return l;
            e = ih(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Da(e) {
    if (e = e[tt] || e[Ca]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Mn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function wa(e) {
    var t = e[xo];
    return t || (t = e[xo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function We(e) {
    e[On] = !0;
  }
  function So(e) {
    e[_i] = void 0;
  }
  var jo = /* @__PURE__ */ new Set(), No = {};
  function aa(e, t) {
    _a(e, t), _a(e + "Capture", t);
  }
  function _a(e, t) {
    for (No[e] = t, e = 0; e < t.length; e++)
      jo.add(t[e]);
  }
  var qv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Eo = {}, To = {};
  function Gv(e) {
    return hc.call(To, e) ? !0 : hc.call(Eo, e) ? !1 : qv.test(e) ? To[e] = !0 : (Eo[e] = !0, !1);
  }
  var ze = !1;
  function Oo() {
    var e = ze;
    return ze = !1, e;
  }
  function Ui(e, t, l) {
    if (Gv(t))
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
  function Hi(e, t, l) {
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
  function sl(e, t, l, a) {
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
  function Mo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Qv(e, t, l) {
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
  function xc(e) {
    if (!e._valueTracker) {
      var t = Mo(e) ? "checked" : "value";
      e._valueTracker = Qv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Ao(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Mo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Xv = /[\n"\\]/g;
  function Ct(e) {
    return e.replace(
      Xv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Sc(e, t, l, a, n, i, c, r) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + jt(t)) : e.value !== "" + jt(t) && (e.value = "" + jt(t)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), t != null ? c === "number" && e.value == t ? jc(e, jt(e.value)) : jc(e, jt(t)) : l != null ? jc(e, jt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + jt(r) : e.removeAttribute("name");
  }
  function zo(e, t, l, a, n, i, c, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        xc(e);
        return;
      }
      l = l != null ? "" + jt(l) : "", t = t != null ? "" + jt(t) : l, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = r ? e.checked : !!a, e.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), xc(e);
  }
  function jc(e, t) {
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
  function Co(e, t, l) {
    if (t != null && (t = "" + jt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + jt(l) : "";
  }
  function Do(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (J(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = jt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), xc(e);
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
  var Vv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Vv.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function _o(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", ze = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (wo(e, n, a), ze = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && wo(e, i, t[i]);
  }
  function Nc(e) {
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
  var Zv = /* @__PURE__ */ new Map([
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
  ]), Kv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Bi(e) {
    return Kv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function kt() {
  }
  var Ec = null;
  function Tc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ha = null, Ba = null;
  function Ro(e) {
    var t = Da(e);
    if (t && (e = t.stateNode)) {
      var l = e[mt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Sc(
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
                if (!n) throw Error(o(90));
                Sc(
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
              a = l[t], a.form === e.form && Ao(a);
          }
          break e;
        case "textarea":
          Co(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ra(e, !!l.multiple, t, !1);
      }
    }
  }
  var Oc = !1;
  function Uo(e, t, l) {
    if (Oc) return e(t, l);
    Oc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Oc = !1, (Ha !== null || Ba !== null) && (Bu(), Ha && (t = Ha, e = Ba, Ba = Ha = null, Ro(t), e)))
        for (t = 0; t < e.length; t++) Ro(e[t]);
    }
  }
  function An(e, t) {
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
        o(231, t, typeof l)
      );
    return l;
  }
  var rl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Mc = !1;
  if (rl)
    try {
      var zn = {};
      Object.defineProperty(zn, "passive", {
        get: function() {
          Mc = !0;
        }
      }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
    } catch {
      Mc = !1;
    }
  var Ml = null, Ac = null, Li = null;
  function Ho() {
    if (Li) return Li;
    var e, t = Ac, l = t.length, a, n = "value" in Ml ? Ml.value : Ml.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var c = l - e;
    for (a = 1; a <= c && t[l - a] === n[i - a]; a++) ;
    return Li = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Yi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function qi() {
    return !0;
  }
  function Bo() {
    return !1;
  }
  function rt(e) {
    function t(l, a, n, i, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = c, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (l = e[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? qi : Bo, this.isPropagationStopped = Bo, this;
    }
    return K(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = qi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = qi);
      },
      persist: function() {
      },
      isPersistent: qi
    }), t;
  }
  var Al = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Gi = rt(Al), Cn = K({}, Al, { view: 0, detail: 0 }), Jv = rt(Cn), zc, Cc, Dn, Qi = K({}, Cn, {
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
      return "movementX" in e ? e.movementX : (e !== Dn && (Dn && e.type === "mousemove" ? (zc = e.screenX - Dn.screenX, Cc = e.screenY - Dn.screenY) : Cc = zc = 0, Dn = e), zc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Cc;
    }
  }), Lo = rt(Qi), kv = K({}, Qi, { dataTransfer: 0 }), Fv = rt(kv), Wv = K({}, Cn, { relatedTarget: 0 }), Dc = rt(Wv), $v = K({}, Al, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Iv = rt($v), Pv = K({}, Al, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), e0 = rt(Pv), t0 = K({}, Al, { data: 0 }), Yo = rt(t0), l0 = {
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
  }, a0 = {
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
  }, n0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function i0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = n0[e]) ? !!t[e] : !1;
  }
  function wc() {
    return i0;
  }
  var u0 = K({}, Cn, {
    key: function(e) {
      if (e.key) {
        var t = l0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Yi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? a0[e.keyCode] || "Unidentified" : "";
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
  }), c0 = rt(u0), s0 = K({}, Qi, {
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
  }), qo = rt(s0), r0 = K({}, Al, { submitter: 0 }), o0 = rt(r0), f0 = K({}, Cn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wc
  }), d0 = rt(f0), m0 = K({}, Al, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), h0 = rt(m0), v0 = K({}, Qi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), g0 = rt(v0), y0 = K({}, Al, {
    newState: 0,
    oldState: 0,
    source: 0
  }), p0 = rt(y0), b0 = [9, 13, 27, 32], _c = rl && "CompositionEvent" in window, wn = null;
  rl && "documentMode" in document && (wn = document.documentMode);
  var x0 = rl && "TextEvent" in window && !wn, Go = rl && (!_c || wn && 8 < wn && 11 >= wn), Qo = " ", Xo = !1;
  function Vo(e, t) {
    switch (e) {
      case "keyup":
        return b0.indexOf(t.keyCode) !== -1;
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
  function Zo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var La = !1;
  function S0(e, t) {
    switch (e) {
      case "compositionend":
        return Zo(t);
      case "keypress":
        return t.which !== 32 ? null : (Xo = !0, Qo);
      case "textInput":
        return e = t.data, e === Qo && Xo ? null : e;
      default:
        return null;
    }
  }
  function j0(e, t) {
    if (La)
      return e === "compositionend" || !_c && Vo(e, t) ? (e = Ho(), Li = Ac = Ml = null, La = !1, e) : null;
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
        return Go && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var N0 = {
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
  function Ko(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!N0[e.type] : t === "textarea";
  }
  function Jo(e, t, l, a) {
    Ha ? Ba ? Ba.push(a) : Ba = [a] : Ha = a, t = Xu(t, "onChange"), 0 < t.length && (l = new Gi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var _n = null, Rn = null;
  function E0(e) {
    Um(e, 0);
  }
  function Xi(e) {
    var t = Mn(e);
    if (Ao(t)) return e;
  }
  function ko(e, t) {
    if (e === "change") return t;
  }
  var Fo = !1;
  if (rl) {
    var Rc;
    if (rl) {
      var Uc = "oninput" in document;
      if (!Uc) {
        var Wo = document.createElement("div");
        Wo.setAttribute("oninput", "return;"), Uc = typeof Wo.oninput == "function";
      }
      Rc = Uc;
    } else Rc = !1;
    Fo = Rc && (!document.documentMode || 9 < document.documentMode);
  }
  function $o() {
    _n && (_n.detachEvent("onpropertychange", Io), Rn = _n = null);
  }
  function Io(e) {
    if (e.propertyName === "value" && Xi(Rn)) {
      var t = [];
      Jo(
        t,
        Rn,
        e,
        Tc(e)
      ), Uo(E0, t);
    }
  }
  function T0(e, t, l) {
    e === "focusin" ? ($o(), _n = t, Rn = l, _n.attachEvent("onpropertychange", Io)) : e === "focusout" && $o();
  }
  function O0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Xi(Rn);
  }
  function M0(e, t) {
    if (e === "click") return Xi(t);
  }
  function A0(e, t) {
    if (e === "input" || e === "change")
      return Xi(t);
  }
  function z0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Nt = typeof Object.is == "function" ? Object.is : z0;
  function Un(e, t) {
    if (Nt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!hc.call(t, n) || !Nt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Hc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Po(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ef(e, t) {
    var l = Po(e);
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
      l = Po(l);
    }
  }
  function tf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function lf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Hc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Hc(e.document);
    }
    return t;
  }
  function Bc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var C0 = rl && "documentMode" in document && 11 >= document.documentMode, Ya = null, Lc = null, Hn = null, Yc = !1;
  function af(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Yc || Ya == null || Ya !== Hc(a) || (a = Ya, "selectionStart" in a && Bc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Hn && Un(Hn, a) || (Hn = a, a = Xu(Lc, "onSelect"), 0 < a.length && (t = new Gi(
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
  }, qc = {}, nf = {};
  rl && (nf = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function ia(e) {
    if (qc[e]) return qc[e];
    if (!qa[e]) return e;
    var t = qa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in nf)
        return qc[e] = t[l];
    return e;
  }
  var uf = ia("animationend"), cf = ia("animationiteration"), sf = ia("animationstart"), D0 = ia("transitionrun"), w0 = ia("transitionstart"), _0 = ia("transitioncancel"), rf = ia("transitionend"), of = /* @__PURE__ */ new Map(), Gc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Gc.push("scrollEnd");
  function qt(e, t) {
    of.set(e, t), aa(t, [e]);
  }
  var R0 = 0;
  function ol(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Vt.identifierPrefix;
    var l = R0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function ff(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = cn;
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
  function fl(e, t) {
    return e = ff(e), t = ff(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Vi = typeof reportError == "function" ? reportError : function(e) {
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
  }, Dt = [], Ga = 0, Qc = 0;
  function Zi() {
    for (var e = Ga, t = Qc = Ga = 0; t < e; ) {
      var l = Dt[t];
      Dt[t++] = null;
      var a = Dt[t];
      Dt[t++] = null;
      var n = Dt[t];
      Dt[t++] = null;
      var i = Dt[t];
      if (Dt[t++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      i !== 0 && df(l, n, i);
    }
  }
  function Ki(e, t, l, a) {
    Dt[Ga++] = e, Dt[Ga++] = t, Dt[Ga++] = l, Dt[Ga++] = a, Qc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Xc(e, t, l, a) {
    return Ki(e, t, l, a), Ji(e);
  }
  function ua(e, t) {
    return Ki(e, null, null, t), Ji(e);
  }
  function df(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - St(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Ji(e) {
    if (50 < ni)
      throw ni = 0, Hu = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Qa = {};
  function U0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ht(e, t, l, a) {
    return new U0(e, t, l, a);
  }
  function Vc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function dl(e, t) {
    var l = e.alternate;
    return l === null ? (l = ht(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function mf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ki(e, t, l, a, n, i) {
    var c = 0;
    if (a = e, typeof a == "function") Vc(a) && (c = 1);
    else if (typeof a == "string")
      c = ry(
        e,
        l,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case oe:
          return e = ht(31, l, t, n), e.elementType = oe, e.lanes = i, e;
        case ee:
          return ca(l.children, n, i, t);
        case ie:
          c = 8, n |= 24;
          break;
        case ve:
          return e = ht(12, l, t, n | 2), e.elementType = ve, e.lanes = i, e;
        case R:
          return e = ht(13, l, t, n), e.elementType = R, e.lanes = i, e;
        case V:
          return e = ht(19, l, t, n), e.elementType = V, e.lanes = i, e;
        case ue:
        case m:
          return e = n | 32, e = ht(30, l, t, e), e.elementType = m, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case G:
                c = 10;
                break e;
              case P:
                c = 9;
                break e;
              case M:
                c = 11;
                break e;
              case y:
                c = 14;
                break e;
              case X:
                c = 16, a = null;
                break e;
            }
          c = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = ht(c, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function ca(e, t, l, a) {
    return e = ht(7, e, a, t), e.lanes = l, e;
  }
  function Zc(e, t, l) {
    return e = ht(6, e, null, t), e.lanes = l, e;
  }
  function hf(e) {
    var t = ht(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Kc(e, t, l) {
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
  var vf = /* @__PURE__ */ new WeakMap();
  function wt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = vf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: co(t)
      }, vf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: co(t)
    };
  }
  var Xa = [], Va = 0, Fi = null, Bn = 0, _t = [], Rt = 0, zl = null, Ft = 1, Wt = "";
  function ml(e, t) {
    Xa[Va++] = Bn, Xa[Va++] = Fi, Fi = e, Bn = t;
  }
  function gf(e, t, l) {
    _t[Rt++] = Ft, _t[Rt++] = Wt, _t[Rt++] = zl, zl = e;
    var a = Ft;
    e = Wt;
    var n = 32 - St(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - St(t) + n;
    if (30 < i) {
      var c = n - n % 5;
      i = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, Ft = 1 << 32 - St(t) + n | l << n | a, Wt = i + e;
    } else
      Ft = 1 << i | l << n | a, Wt = e;
  }
  function Wi(e) {
    e.return !== null && (ml(e, 1), gf(e, 1, 0));
  }
  function Jc(e) {
    for (; e === Fi; )
      Fi = Xa[--Va], Xa[Va] = null, Bn = Xa[--Va], Xa[Va] = null;
    for (; e === zl; )
      zl = _t[--Rt], _t[Rt] = null, Wt = _t[--Rt], _t[Rt] = null, Ft = _t[--Rt], _t[Rt] = null;
  }
  function yf(e, t) {
    _t[Rt++] = Ft, _t[Rt++] = Wt, _t[Rt++] = zl, Ft = t.id, Wt = t.overflow, zl = e;
  }
  var $e = null, Le = null, Se = !1, Cl = null, Ut = !1, kc = Error(o(519));
  function Dl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ln(wt(t, e)), kc;
  }
  function pf(e) {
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
        for (l = 0; l < ui.length; l++)
          Te(ui[l], t);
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
        Te("invalid", t), zo(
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
        Te("invalid", t), Do(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Ym(t.textContent, l) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = kt), t = !0) : t = !1, t || Dl(e, !0);
  }
  function $i(e) {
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
    if (!Se) return $i(e), Se = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Er(e.type, e.memoizedProps)), l = !l), l && Le && Dl(e), $i(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Le = nh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Le = nh(e);
    } else
      t === 27 ? (t = Le, Jl(e.type) ? (e = _r, _r = null, Le = e) : Le = t) : Le = $e ? Bt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function sa() {
    Le = $e = null, Se = !1;
  }
  function Fc() {
    var e = Cl;
    return e !== null && (yt === null ? yt = e : yt.push.apply(
      yt,
      e
    ), Cl = null), e;
  }
  function Ln(e) {
    Cl === null ? Cl = [e] : Cl.push(e);
  }
  var Wc = Kt(null), ra = null, hl = null;
  function wl(e, t, l) {
    Be(Wc, t._currentValue), t._currentValue = l;
  }
  function vl(e) {
    e._currentValue = Wc.current, et(Wc);
  }
  function Ii(e, t, l) {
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
              i.lanes |= l, r = i.alternate, r !== null && (r.lanes |= l), Ii(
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
        c.lanes |= l, i = c.alternate, i !== null && (i.lanes |= l), Ii(c, l, e), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), Ii(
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
  function oa(e, t, l, a) {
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
          Nt(n.pendingProps.value, c.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === Ti.current) {
        if (c = n.alternate, c === null) throw Error(o(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(yn) : e = [yn]);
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
  function Pi(e) {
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
    ra = e, hl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function lt(e) {
    return bf(ra, e);
  }
  function eu(e, t) {
    return ra === null && fa(e), bf(e, t);
  }
  function bf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, hl === null) {
      if (e === null) throw Error(o(308));
      hl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else hl = hl.next = t;
    return l;
  }
  var H0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, B0 = s.unstable_scheduleCallback, L0 = s.unstable_NormalPriority, Ze = {
    $$typeof: G,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ic() {
    return {
      controller: new H0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(e) {
    e.refCount--, e.refCount === 0 && B0(L0, function() {
      e.controller.abort();
    });
  }
  function xf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var qn = null;
  function Y0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Gn = null, Pc = 0, da = 0, Ka = null;
  function q0(e, t) {
    if (Gn === null) {
      var l = Gn = [];
      Pc = 0, da = vr(), Ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Pc++, t.then(Sf, Sf), t;
  }
  function Sf() {
    if (--Pc === 0 && (qn = null, Gn !== null)) {
      Ka !== null && (Ka.status = "fulfilled");
      var e = Gn;
      Gn = null, da = 0, Ka = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function G0(e, t) {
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
  var jf = $.S;
  $.S = function(e, t) {
    if (hm = bt(), typeof t == "object" && t !== null && typeof t.then == "function" && q0(e, t), qn !== null)
      for (var l = fn; l !== null; )
        xf(l, qn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = fn; a !== null; )
        xf(a, l), a = a.next;
      if (da !== 0) {
        a = qn, a === null && (a = qn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    jf !== null && jf(e, t);
  };
  var ma = Kt(null);
  function es() {
    var e = ma.current;
    return e !== null ? e : He.pooledCache;
  }
  function tu(e, t) {
    t === null ? Be(ma, ma.current) : Be(ma, t.pool);
  }
  function Nf() {
    var e = es();
    return e === null ? null : { parent: Ze._currentValue, pool: e };
  }
  var Ja = Error(o(460)), ts = Error(o(474)), lu = Error(o(542)), au = { then: function() {
  } };
  function Ef(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Tf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(kt, kt), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Mf(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then(kt, kt);
        else {
          if (e = He, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Mf(e), e;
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
  function Of() {
    if (va === null) throw Error(o(459));
    var e = va;
    return va = null, e;
  }
  function Mf(e) {
    if (e === Ja || e === lu)
      throw Error(o(483));
  }
  var ka = null, Qn = 0;
  function nu(e) {
    var t = Qn;
    return Qn += 1, ka === null && (ka = []), Tf(ka, e, t);
  }
  function _l(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function iu(e, t) {
    throw t.$$typeof === Y ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Af(e) {
    function t(S, g) {
      if (e) {
        var E = S.deletions;
        E === null ? (S.deletions = [g], S.flags |= 16) : E.push(g);
      }
    }
    function l(S, g) {
      if (!e) return null;
      for (; g !== null; )
        t(S, g), g = g.sibling;
      return null;
    }
    function a(S) {
      for (var g = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? g.set(S.index, S) : g.set(S.key, S), S = S.sibling;
      return g;
    }
    function n(S, g) {
      return S = dl(S, g), S.index = 0, S.sibling = null, S;
    }
    function i(S, g, E) {
      return S.index = E, e ? (E = S.alternate, E !== null ? (E = E.index, E < g ? (S.flags |= 2, g) : E) : (S.flags |= 134217730, g)) : (S.flags |= 1048576, g);
    }
    function c(S) {
      return e && S.alternate === null && (S.flags |= 134217730), S;
    }
    function r(S, g, E, U) {
      return g === null || g.tag !== 6 ? (g = Zc(E, S.mode, U), g.return = S, g) : (g = n(g, E), g.return = S, g);
    }
    function d(S, g, E, U) {
      var ne = E.type;
      return ne === ee ? (S = O(
        S,
        g,
        E.props.children,
        U,
        E.key
      ), _l(S, E), S) : g !== null && (g.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === X && ha(ne) === g.type) ? (g = n(g, E.props), _l(g, E), g.return = S, g) : (g = ki(
        E.type,
        E.key,
        E.props,
        null,
        S.mode,
        U
      ), _l(g, E), g.return = S, g);
    }
    function j(S, g, E, U) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== E.containerInfo || g.stateNode.implementation !== E.implementation ? (g = Kc(E, S.mode, U), g.return = S, g) : (g = n(g, E.children || []), g.return = S, g);
    }
    function O(S, g, E, U, ne) {
      return g === null || g.tag !== 7 ? (g = ca(
        E,
        S.mode,
        U,
        ne
      ), g.return = S, g) : (g = n(g, E), g.return = S, g);
    }
    function H(S, g, E) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = Zc(
          "" + g,
          S.mode,
          E
        ), g.return = S, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case ae:
            return E = ki(
              g.type,
              g.key,
              g.props,
              null,
              S.mode,
              E
            ), _l(E, g), E.return = S, E;
          case Z:
            return g = Kc(
              g,
              S.mode,
              E
            ), g.return = S, g;
          case X:
            return g = ha(g), H(S, g, E);
        }
        if (J(g) || ce(g))
          return g = ca(
            g,
            S.mode,
            E,
            null
          ), g.return = S, g;
        if (typeof g.then == "function")
          return H(S, nu(g), E);
        if (g.$$typeof === G)
          return H(
            S,
            eu(S, g),
            E
          );
        iu(S, g);
      }
      return null;
    }
    function x(S, g, E, U) {
      var ne = g !== null ? g.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return ne !== null ? null : r(S, g, "" + E, U);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case ae:
            return E.key === ne ? d(S, g, E, U) : null;
          case Z:
            return E.key === ne ? j(S, g, E, U) : null;
          case X:
            return E = ha(E), x(S, g, E, U);
        }
        if (J(E) || ce(E))
          return ne !== null ? null : O(S, g, E, U, null);
        if (typeof E.then == "function")
          return x(
            S,
            g,
            nu(E),
            U
          );
        if (E.$$typeof === G)
          return x(
            S,
            g,
            eu(S, E),
            U
          );
        iu(S, E);
      }
      return null;
    }
    function T(S, g, E, U, ne) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return S = S.get(E) || null, r(g, S, "" + U, ne);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ae:
            return S = S.get(
              U.key === null ? E : U.key
            ) || null, d(g, S, U, ne);
          case Z:
            return S = S.get(
              U.key === null ? E : U.key
            ) || null, j(g, S, U, ne);
          case X:
            return U = ha(U), T(
              S,
              g,
              E,
              U,
              ne
            );
        }
        if (J(U) || ce(U))
          return S = S.get(E) || null, O(g, S, U, ne, null);
        if (typeof U.then == "function")
          return T(
            S,
            g,
            E,
            nu(U),
            ne
          );
        if (U.$$typeof === G)
          return T(
            S,
            g,
            E,
            eu(g, U),
            ne
          );
        iu(g, U);
      }
      return null;
    }
    function W(S, g, E, U) {
      for (var ne = null, Me = null, me = g, ge = g = 0, ke = null; me !== null && ge < E.length; ge++) {
        me.index > ge ? (ke = me, me = null) : ke = me.sibling;
        var Ae = x(
          S,
          me,
          E[ge],
          U
        );
        if (Ae === null) {
          me === null && (me = ke);
          break;
        }
        e && me && Ae.alternate === null && t(S, me), g = i(Ae, g, ge), Me === null ? ne = Ae : Me.sibling = Ae, Me = Ae, me = ke;
      }
      if (ge === E.length)
        return l(S, me), Se && ml(S, ge), ne;
      if (me === null) {
        for (; ge < E.length; ge++)
          me = H(S, E[ge], U), me !== null && (g = i(
            me,
            g,
            ge
          ), Me === null ? ne = me : Me.sibling = me, Me = me);
        return Se && ml(S, ge), ne;
      }
      for (me = a(me); ge < E.length; ge++)
        ke = T(
          me,
          S,
          ge,
          E[ge],
          U
        ), ke !== null && (e && (Ae = ke.alternate, Ae !== null && me.delete(Ae.key === null ? ge : Ae.key)), g = i(
          ke,
          g,
          ge
        ), Me === null ? ne = ke : Me.sibling = ke, Me = ke);
      return e && me.forEach(function(Il) {
        return t(S, Il);
      }), Se && ml(S, ge), ne;
    }
    function fe(S, g, E, U) {
      if (E == null) throw Error(o(151));
      for (var ne = null, Me = null, me = g, ge = g = 0, ke = null, Ae = E.next(); me !== null && !Ae.done; ge++, Ae = E.next()) {
        me.index > ge ? (ke = me, me = null) : ke = me.sibling;
        var Il = x(S, me, Ae.value, U);
        if (Il === null) {
          me === null && (me = ke);
          break;
        }
        e && me && Il.alternate === null && t(S, me), g = i(Il, g, ge), Me === null ? ne = Il : Me.sibling = Il, Me = Il, me = ke;
      }
      if (Ae.done)
        return l(S, me), Se && ml(S, ge), ne;
      if (me === null) {
        for (; !Ae.done; ge++, Ae = E.next())
          Ae = H(S, Ae.value, U), Ae !== null && (g = i(Ae, g, ge), Me === null ? ne = Ae : Me.sibling = Ae, Me = Ae);
        return Se && ml(S, ge), ne;
      }
      for (me = a(me); !Ae.done; ge++, Ae = E.next())
        Ae = T(me, S, ge, Ae.value, U), Ae !== null && (e && (ke = Ae.alternate, ke !== null && me.delete(
          ke.key === null ? ge : ke.key
        )), g = i(Ae, g, ge), Me === null ? ne = Ae : Me.sibling = Ae, Me = Ae);
      return e && me.forEach(function(Sy) {
        return t(S, Sy);
      }), Se && ml(S, ge), ne;
    }
    function xe(S, g, E, U) {
      if (typeof E == "object" && E !== null && E.type === ee && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case ae:
            e: {
              for (var ne = E.key; g !== null; ) {
                if (g.key === ne) {
                  if (ne = E.type, ne === ee) {
                    if (g.tag === 7) {
                      l(
                        S,
                        g.sibling
                      ), U = n(
                        g,
                        E.props.children
                      ), _l(U, E), U.return = S, S = U;
                      break e;
                    }
                  } else if (g.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === X && ha(ne) === g.type) {
                    l(
                      S,
                      g.sibling
                    ), U = n(g, E.props), _l(U, E), U.return = S, S = U;
                    break e;
                  }
                  l(S, g);
                  break;
                } else t(S, g);
                g = g.sibling;
              }
              E.type === ee ? (U = ca(
                E.props.children,
                S.mode,
                U,
                E.key
              ), _l(U, E), U.return = S, S = U) : (U = ki(
                E.type,
                E.key,
                E.props,
                null,
                S.mode,
                U
              ), _l(U, E), U.return = S, S = U);
            }
            return c(S);
          case Z:
            e: {
              for (ne = E.key; g !== null; ) {
                if (g.key === ne)
                  if (g.tag === 4 && g.stateNode.containerInfo === E.containerInfo && g.stateNode.implementation === E.implementation) {
                    l(
                      S,
                      g.sibling
                    ), U = n(g, E.children || []), U.return = S, S = U;
                    break e;
                  } else {
                    l(S, g);
                    break;
                  }
                else t(S, g);
                g = g.sibling;
              }
              U = Kc(E, S.mode, U), U.return = S, S = U;
            }
            return c(S);
          case X:
            return E = ha(E), xe(
              S,
              g,
              E,
              U
            );
        }
        if (J(E))
          return W(
            S,
            g,
            E,
            U
          );
        if (ce(E)) {
          if (ne = ce(E), typeof ne != "function") throw Error(o(150));
          return E = ne.call(E), fe(
            S,
            g,
            E,
            U
          );
        }
        if (typeof E.then == "function")
          return xe(
            S,
            g,
            nu(E),
            U
          );
        if (E.$$typeof === G)
          return xe(
            S,
            g,
            eu(S, E),
            U
          );
        iu(S, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, g !== null && g.tag === 6 ? (l(S, g.sibling), U = n(g, E), U.return = S, S = U) : (l(S, g), U = Zc(E, S.mode, U), U.return = S, S = U), c(S)) : l(S, g);
    }
    return function(S, g, E, U) {
      try {
        Qn = 0;
        var ne = xe(
          S,
          g,
          E,
          U
        );
        return ka = null, ne;
      } catch (me) {
        if (me === Ja || me === lu) throw me;
        var Me = ht(29, me, null, S.mode);
        return Me.lanes = U, Me.return = S, Me;
      }
    };
  }
  var ga = Af(!0), zf = Af(!1), Rl = !1;
  function ls(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function as(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ul(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Hl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ce & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Ji(e), df(e, null, l), t;
    }
    return Ki(e, a, t, l), Ji(e);
  }
  function Xn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, vo(e, l);
    }
  }
  function ns(e, t) {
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
  var is = !1;
  function Vn() {
    if (is) {
      var e = Ka;
      if (e !== null) throw e;
    }
  }
  function Zn(e, t, l, a) {
    is = !1;
    var n = e.updateQueue;
    Rl = !1;
    var i = n.firstBaseUpdate, c = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var d = r, j = d.next;
      d.next = null, c === null ? i = j : c.next = j, c = d;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, r = O.lastBaseUpdate, r !== c && (r === null ? O.firstBaseUpdate = j : r.next = j, O.lastBaseUpdate = d));
    }
    if (i !== null) {
      var H = n.baseState;
      c = 0, O = j = d = null, r = i;
      do {
        var x = r.lane & -536870913, T = x !== r.lane;
        if (T ? (Oe & x) === x : (a & x) === x) {
          x !== 0 && x === da && (is = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var W = e, fe = r;
            x = t;
            var xe = l;
            switch (fe.tag) {
              case 1:
                if (W = fe.payload, typeof W == "function") {
                  H = W.call(xe, H, x);
                  break e;
                }
                H = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = fe.payload, x = typeof W == "function" ? W.call(xe, H, x) : W, x == null) break e;
                H = K({}, H, x);
                break e;
              case 2:
                Rl = !0;
            }
          }
          x = r.callback, x !== null && (e.flags |= 64, T && (e.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [x] : T.push(x));
        } else
          T = {
            lane: x,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, O === null ? (j = O = T, d = H) : O = O.next = T, c |= x;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          T = r, r = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      O === null && (d = H), n.baseState = d, n.firstBaseUpdate = j, n.lastBaseUpdate = O, i === null && (n.shared.lanes = 0), Xl |= c, e.lanes = c, e.memoizedState = H;
    }
  }
  function Cf(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Df(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Cf(l[e], t);
  }
  var Bl = Kt(null), uu = Kt(0);
  function wf(e, t) {
    e = xl, Be(uu, e), Be(Bl, t), xl = e | t.baseLanes;
  }
  function us() {
    Be(uu, xl), Be(Bl, Bl.current);
  }
  function cs() {
    xl = uu.current, et(Bl), et(uu);
  }
  var at = Kt(null), st = null;
  function Ll(e) {
    var t = e.alternate;
    Be(nt, nt.current & 1), Be(at, e), st === null && (t === null || Bl.current !== null || t.memoizedState !== null) && (st = e);
  }
  function ss(e) {
    Be(nt, nt.current), Be(at, e), st === null && (st = e);
  }
  function _f(e) {
    e.tag === 22 ? (Be(nt, nt.current), Be(at, e), st === null && (st = e)) : Yl();
  }
  function Yl() {
    Be(nt, nt.current), Be(at, at.current);
  }
  function Et(e) {
    et(at), st === e && (st = null), et(nt);
  }
  var nt = Kt(0);
  function Kn(e, t) {
    Be(at, at.current), Be(nt, t);
  }
  function rs(e) {
    et(nt), et(at), st === e && (st = null);
  }
  function cu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Dr(l) || wr(l)))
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
  var gl = 0, be = null, Ue = null, Ke = null, su = !1, Fa = !1, ya = !1, ru = 0, Jn = 0, Wa = null, Q0 = 0;
  function Qe() {
    throw Error(o(321));
  }
  function os(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Nt(e[l], t[l])) return !1;
    return !0;
  }
  function fs(e, t, l, a, n, i) {
    return gl = i, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $.H = e === null || e.memoizedState === null ? gd : yd, ya = !1, i = l(a, n), ya = !1, Fa && (i = Uf(
      t,
      l,
      a,
      n
    )), Rf(e), i;
  }
  function Rf(e) {
    $.H = gu;
    var t = Ue !== null && Ue.next !== null;
    if (gl = 0, Ke = Ue = be = null, su = !1, Jn = 0, Wa = null, t) throw Error(o(300));
    e === null || Je || (e = e.dependencies, e !== null && Pi(e) && (Je = !0));
  }
  function Uf(e, t, l, a) {
    be = e;
    var n = 0;
    do {
      if (Fa && (Wa = null), Jn = 0, Fa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Ke = Ue = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      $.H = W0, i = t(l, a);
    } while (Fa);
    return i;
  }
  function X0() {
    var e = $.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? kn(t) : t, e = e.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function ds() {
    var e = ru !== 0;
    return ru = 0, e;
  }
  function ms(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function hs(e) {
    if (su) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      su = !1;
    }
    gl = 0, Ke = Ue = be = null, Fa = !1, Jn = ru = 0, Wa = null;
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
        throw be.alternate === null ? Error(o(467)) : Error(o(310));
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
  function ou() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function kn(e) {
    var t = Jn;
    return Jn += 1, Wa === null && (Wa = []), e = Tf(Wa, e, t), t = be, (Ke === null ? t.memoizedState : Ke.next) === null && (t = t.alternate, $.H = t === null || t.memoizedState === null ? gd : yd), e;
  }
  function fu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return kn(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === G) return lt(e);
    }
    throw Error(o(438, String(e)));
  }
  function vs(e) {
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
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = ou(), be.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = ye;
    return t.index++, l;
  }
  function yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function du(e) {
    var t = Ve();
    return gs(t, Ue, e);
  }
  function gs(e, t, l) {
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
      var r = c = null, d = null, j = t, O = !1;
      do {
        var H = j.lane & -536870913;
        if (H !== j.lane ? (Oe & H) === H : (gl & H) === H) {
          var x = j.revertLane;
          if (x === 0)
            d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), H === da && (O = !0);
          else if ((gl & x) === x) {
            j = j.next, x === da && (O = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, d === null ? (r = d = H, c = i) : d = d.next = H, be.lanes |= x, Xl |= x;
          H = j.action, ya && l(i, H), i = j.hasEagerState ? j.eagerState : l(i, H);
        } else
          x = {
            lane: H,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, d === null ? (r = d = x, c = i) : d = d.next = x, be.lanes |= H, Xl |= H;
        j = j.next;
      } while (j !== null && j !== t);
      if (d === null ? c = i : d.next = r, !Nt(i, e.memoizedState) && (Je = !0, O && (l = Ka, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = c, e.baseQueue = d, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function ys(e) {
    var t = Ve(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        i = e(i, c.action), c = c.next;
      while (c !== n);
      Nt(i, t.memoizedState) || (Je = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Hf(e, t, l) {
    var a = be, n = Ve(), i = Se;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var c = !Nt(
      (Ue || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, Je = !0), n = n.queue, xs(Yf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || c || Ke !== null && (Ke.memoizedState.tag & 1) !== 0, $a(
      e ? 9 : 8,
      { destroy: void 0 },
      Lf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, He === null) throw Error(o(349));
      i || (gl & 127) !== 0 || Bf(a, t, l);
    }
    return l;
  }
  function Bf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = be.updateQueue, t === null ? (t = ou(), be.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Lf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, qf(t) && Gf(e);
  }
  function Yf(e, t, l) {
    return l(function() {
      qf(t) && Gf(e);
    });
  }
  function qf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Nt(e, l);
    } catch {
      return !0;
    }
  }
  function Gf(e) {
    var t = ua(e, 2);
    t !== null && pt(t, e, 2);
  }
  function ps(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), ya) {
        Ol(!0);
        try {
          l();
        } finally {
          Ol(!1);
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
  function Qf(e, t, l, a) {
    return e.baseState = l, gs(
      e,
      Ue,
      typeof a == "function" ? a : yl
    );
  }
  function V0(e, t, l, a, n) {
    if (vu(e)) throw Error(o(485));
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
      $.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Xf(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Xf(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = $.T, c = {};
      c.types = i !== null ? i.types : null, $.T = c;
      try {
        var r = l(n, a), d = $.S;
        d !== null && d(c, r), Vf(e, t, r);
      } catch (j) {
        bs(e, t, j);
      } finally {
        i !== null && c.types !== null && (i.types = c.types), $.T = i;
      }
    } else
      try {
        i = l(n, a), Vf(e, t, i);
      } catch (j) {
        bs(e, t, j);
      }
  }
  function Vf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Zf(e, t, a);
      },
      function(a) {
        return bs(e, t, a);
      }
    ) : Zf(e, t, l);
  }
  function Zf(e, t, l) {
    t.status = "fulfilled", t.value = l, Kf(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Xf(e, l)));
  }
  function bs(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Kf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Kf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Jf(e, t) {
    return t;
  }
  function kf(e, t) {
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
      lastRenderedReducer: Jf,
      lastRenderedState: t
    }, l.queue = a, l = md.bind(
      null,
      be,
      a
    ), a.dispatch = l, a = ps(!1), i = Ts.bind(
      null,
      be,
      !1,
      a.queue
    ), a = ot(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = V0.bind(
      null,
      be,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Ff(e) {
    var t = Ve();
    return Wf(t, Ue, e);
  }
  function Wf(e, t, l) {
    if (t = gs(
      e,
      t,
      Jf
    )[0], e = du(yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = kn(t);
      } catch (c) {
        throw c === Ja ? lu : c;
      }
    else a = t;
    t = Ve();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (be.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      Z0.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function Z0(e, t) {
    e.action = t;
  }
  function $f(e) {
    var t = Ve(), l = Ue;
    if (l !== null)
      return Wf(t, l, e);
    Ve(), t = t.memoizedState, l = Ve();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function $a(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = be.updateQueue, t === null && (t = ou(), be.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function If() {
    return Ve().memoizedState;
  }
  function mu(e, t, l, a) {
    var n = ot();
    be.flags |= e, n.memoizedState = $a(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function hu(e, t, l, a) {
    var n = Ve();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ue !== null && a !== null && os(a, Ue.memoizedState.deps) ? n.memoizedState = $a(t, i, l, a) : (be.flags |= e, n.memoizedState = $a(
      1 | t,
      i,
      l,
      a
    ));
  }
  function Pf(e, t) {
    mu(8390656, 8, e, t);
  }
  function xs(e, t) {
    hu(2048, 8, e, t);
  }
  function K0(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = ou(), be.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function ed(e) {
    var t = Ve().memoizedState;
    return K0({ ref: t, nextImpl: e }), function() {
      if ((Ce & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function td(e, t) {
    return hu(4, 2, e, t);
  }
  function ld(e, t) {
    return hu(4, 4, e, t);
  }
  function ad(e, t) {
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
  function nd(e, t, l) {
    l = l != null ? l.concat([e]) : null, hu(4, 4, ad.bind(null, t, e), l);
  }
  function Ss() {
  }
  function id(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && os(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function ud(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && os(t, a[1]))
      return a[0];
    if (a = e(), ya) {
      Ol(!0);
      try {
        e();
      } finally {
        Ol(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function js(e, t, l) {
    return l === void 0 || (gl & 1073741824) !== 0 && (Oe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = gm(), be.lanes |= e, Xl |= e, l);
  }
  function cd(e, t, l, a) {
    return Nt(l, t) ? l : Bl.current !== null ? (e = js(e, l, a), Nt(e, t) || (Je = !0), e) : (gl & 106) === 0 || (gl & 1073741824) !== 0 && (Oe & 261930) === 0 ? (Je = !0, e.memoizedState = l) : (e = gm(), be.lanes |= e, Xl |= e, t);
  }
  function sd(e, t, l, a, n) {
    var i = he.p;
    he.p = i !== 0 && 8 > i ? i : 8;
    var c = $.T, r = {};
    r.types = c !== null ? c.types : null, $.T = r, Ts(e, !1, t, l);
    try {
      var d = n(), j = $.S;
      if (j !== null && j(r, d), d !== null && typeof d == "object" && typeof d.then == "function") {
        var O = G0(
          d,
          a
        );
        Fn(
          e,
          t,
          O,
          At(e)
        );
      } else
        Fn(
          e,
          t,
          a,
          At(e)
        );
    } catch (H) {
      Fn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: H },
        At()
      );
    } finally {
      he.p = i, c !== null && r.types !== null && (c.types = r.types), $.T = c;
    }
  }
  function J0() {
  }
  function Ns(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = rd(e).queue;
    sd(
      e,
      n,
      t,
      Yt,
      l === null ? J0 : function() {
        return od(e), l(a);
      }
    );
  }
  function rd(e) {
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
  function od(e) {
    var t = rd(e);
    t.next === null && (t = e.alternate.memoizedState), Fn(
      e,
      t.next.queue,
      {},
      At()
    );
  }
  function Es() {
    return lt(yn);
  }
  function fd() {
    return Ve().memoizedState;
  }
  function dd() {
    return Ve().memoizedState;
  }
  function k0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = At();
          e = Ul(l);
          var a = Hl(t, e, l);
          a !== null && (pt(a, t, l), Xn(a, t, l)), t = { cache: Ic() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function F0(e, t, l) {
    var a = At();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, vu(e) ? hd(t, l) : (l = Xc(e, t, l, a), l !== null && (pt(l, e, a), vd(l, t, a)));
  }
  function md(e, t, l) {
    var a = At();
    Fn(e, t, l, a);
  }
  function Fn(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (vu(e)) hd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var c = t.lastRenderedState, r = i(c, l);
          if (n.hasEagerState = !0, n.eagerState = r, Nt(r, c))
            return Ki(e, t, n, 0), He === null && Zi(), !1;
        } catch {
        }
      if (l = Xc(e, t, n, a), l !== null)
        return pt(l, e, a), vd(l, t, a), !0;
    }
    return !1;
  }
  function Ts(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: vr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, vu(e)) {
      if (t) throw Error(o(479));
    } else
      t = Xc(
        e,
        l,
        a,
        2
      ), t !== null && pt(t, e, 2);
  }
  function vu(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function hd(e, t) {
    Fa = su = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function vd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, vo(e, l);
    }
  }
  var gu = {
    readContext: lt,
    use: fu,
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
  }, gd = {
    readContext: lt,
    use: fu,
    useCallback: function(e, t) {
      return ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: lt,
    useEffect: Pf,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, mu(
        4194308,
        4,
        ad.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return mu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      mu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = ot();
      t = t === void 0 ? null : t;
      var a = e();
      if (ya) {
        Ol(!0);
        try {
          e();
        } finally {
          Ol(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ot();
      if (l !== void 0) {
        var n = l(t);
        if (ya) {
          Ol(!0);
          try {
            l(t);
          } finally {
            Ol(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = F0.bind(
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
      e = ps(e);
      var t = e.queue, l = md.bind(null, be, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Ss,
    useDeferredValue: function(e, t) {
      var l = ot();
      return js(l, e, t);
    },
    useTransition: function() {
      var e = ps(!1);
      return e = sd.bind(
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
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), He === null)
          throw Error(o(349));
        (Oe & 127) !== 0 || Bf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, Pf(Yf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        Lf.bind(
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
        l = (a & ~(1 << 32 - St(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = ru++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Q0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Es,
    useFormState: kf,
    useActionState: kf,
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
      return t.queue = l, t = Ts.bind(
        null,
        be,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: vs,
    useCacheRefresh: function() {
      return ot().memoizedState = k0.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ce & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, yd = {
    readContext: lt,
    use: fu,
    useCallback: id,
    useContext: lt,
    useEffect: xs,
    useImperativeHandle: nd,
    useInsertionEffect: td,
    useLayoutEffect: ld,
    useMemo: ud,
    useReducer: du,
    useRef: If,
    useState: function() {
      return du(yl);
    },
    useDebugValue: Ss,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return cd(
        l,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = du(yl)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : kn(e),
        t
      ];
    },
    useSyncExternalStore: Hf,
    useId: fd,
    useHostTransitionStatus: Es,
    useFormState: Ff,
    useActionState: Ff,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Qf(l, Ue, e, t);
    },
    useMemoCache: vs,
    useCacheRefresh: dd,
    useEffectEvent: ed
  }, W0 = {
    readContext: lt,
    use: fu,
    useCallback: id,
    useContext: lt,
    useEffect: xs,
    useImperativeHandle: nd,
    useInsertionEffect: td,
    useLayoutEffect: ld,
    useMemo: ud,
    useReducer: ys,
    useRef: If,
    useState: function() {
      return ys(yl);
    },
    useDebugValue: Ss,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return Ue === null ? js(l, e, t) : cd(
        l,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ys(yl)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : kn(e),
        t
      ];
    },
    useSyncExternalStore: Hf,
    useId: fd,
    useHostTransitionStatus: Es,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Ue !== null ? Qf(l, Ue, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: vs,
    useCacheRefresh: dd,
    useEffectEvent: ed
  };
  function Os(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : K({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Ms = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = At(), n = Ul(a);
      n.payload = t, l != null && (n.callback = l), t = Hl(e, n, a), t !== null && (pt(t, e, a), Xn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = At(), n = Ul(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Hl(e, n, a), t !== null && (pt(t, e, a), Xn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = At(), a = Ul(l);
      a.tag = 2, t != null && (a.callback = t), t = Hl(e, a, l), t !== null && (pt(t, e, l), Xn(t, e, l));
    }
  };
  function pd(e, t, l, a, n, i, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, c) : t.prototype && t.prototype.isPureReactComponent ? !Un(l, a) || !Un(n, i) : !0;
  }
  function bd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Ms.enqueueReplaceState(t, t.state, null);
  }
  function pa(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = K({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function xd(e) {
    Vi(e);
  }
  function Sd(e) {
    console.error(e);
  }
  function jd(e) {
    Vi(e);
  }
  function yu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Nd(e, t, l) {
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
  function As(e, t, l) {
    return l = Ul(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      yu(e, t);
    }, l;
  }
  function Ed(e) {
    return e = Ul(e), e.tag = 3, e;
  }
  function Td(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Nd(t, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      Nd(t, l, a), typeof n != "function" && (Vl === null ? Vl = /* @__PURE__ */ new Set([this]) : Vl.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function $0(e, t, l, a, n) {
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
            return st === null ? Lu() : l.alternate === null && Xe === 0 && (Xe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === au ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), dr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === au ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), dr(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return dr(e, a, n), Lu(), !1;
    }
    if (Se)
      return t = at.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== kc && (e = Error(o(422), { cause: a }), Ln(wt(e, l)))) : (a !== kc && (t = Error(o(423), {
        cause: a
      }), Ln(
        wt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = wt(a, l), n = As(
        e.stateNode,
        a,
        n
      ), ns(e, n), Xe !== 4 && (Xe = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = wt(i, l), ai === null ? ai = [i] : ai.push(i), Xe !== 4 && (Xe = 2), t === null) return !0;
    a = wt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = As(l.stateNode, a, e), ns(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Vl === null || !Vl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Ed(n), Td(
              n,
              e,
              l,
              a
            ), ns(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var zs = Error(o(461)), Je = !1;
  function Fe(e, t, l, a) {
    t.child = e === null ? zf(t, null, l, a) : ga(
      t,
      e.child,
      l,
      a
    );
  }
  function Od(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var r in a)
        r !== "ref" && (c[r] = a[r]);
    } else c = a;
    return fa(t), a = fs(
      e,
      t,
      l,
      c,
      i,
      n
    ), r = ds(), e !== null && !Je ? (ms(e, t, n), pl(e, t, n)) : (Se && r && Wi(t), t.flags |= 1, Fe(e, t, a, n), t.child);
  }
  function Md(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !Vc(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, Ad(
        e,
        t,
        i,
        a,
        n
      )) : (e = ki(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Bs(e, n)) {
      var c = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Un, l(c, a) && e.ref === t.ref)
        return pl(e, t, n);
    }
    return t.flags |= 1, e = dl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ad(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Un(i, a) && e.ref === t.ref)
        if (Je = !1, t.pendingProps = a = i, Bs(e, n))
          (e.flags & 131072) !== 0 && (Je = !0);
        else
          return t.lanes = e.lanes, pl(e, t, n);
    }
    return Cs(
      e,
      t,
      l,
      a,
      n
    );
  }
  function zd(e, t, l, a) {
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
        return Cd(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && tu(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? wf(t, i) : us(), _f(t);
      else
        return a = t.lanes = 536870912, Cd(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (tu(t, i.cachePool), wf(t, i), Yl(), t.memoizedState = null) : (e !== null && tu(t, null), us(), Yl());
    return Fe(e, t, n, l), t.child;
  }
  function Wn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Cd(e, t, l, a, n) {
    var i = es();
    return i = i === null ? null : { parent: Ze._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && tu(t, null), us(), _f(t), e !== null && oa(e, t, a, !0), t.childLanes = n, null;
  }
  function pu(e, t) {
    return t = bu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Dd(e, t, l) {
    return ga(t, e.child, null, l), e = pu(t, t.pendingProps), e.flags |= 2, Et(t), t.memoizedState = null, e;
  }
  function I0(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Se) {
        if (a.mode === "hidden")
          return e = pu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Wn(null, e);
        if (ss(t), (e = Le) ? (e = ah(
          e,
          Ut
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: zl !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = hf(e), l.return = t, t.child = l, $e = t, Le = null)) : e = null, e === null) throw Dl(t);
        return t.lanes = 536870912, null;
      }
      return pu(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (ss(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Dd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Je || oa(e, t, l, !1), n = (l & e.childLanes) !== 0, Je || n) {
        if (Bl.current === null) {
          if (a = He, a !== null && (c = go(a, l), c !== 0 && c !== i.retryLane))
            throw i.retryLane = c, ua(e, c), pt(a, e, c), zs;
          Lu();
        }
        t = Dd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Le = Bt(c.nextSibling), $e = t, Se = !0, Cl = null, Ut = !1, e !== null && yf(t, e), t = pu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = dl(e.child, {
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
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Cs(e, t, l, a, n) {
    return fa(t), l = fs(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = ds(), e !== null && !Je ? (ms(e, t, n), pl(e, t, n)) : (Se && a && Wi(t), t.flags |= 1, Fe(e, t, l, n), t.child);
  }
  function wd(e, t, l, a, n, i) {
    return fa(t), t.updateQueue = null, l = Uf(
      t,
      a,
      l,
      n
    ), Rf(e), a = ds(), e !== null && !Je ? (ms(e, t, i), pl(e, t, i)) : (Se && a && Wi(t), t.flags |= 1, Fe(e, t, l, i), t.child);
  }
  function _d(e, t, l, a, n) {
    if (fa(t), t.stateNode === null) {
      var i = Qa, c = l.contextType;
      typeof c == "object" && c !== null && (i = lt(c)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ms, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, ls(t), c = l.contextType, i.context = typeof c == "object" && c !== null ? lt(c) : Qa, i.state = t.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (Os(
        t,
        l,
        c,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (c = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), c !== i.state && Ms.enqueueReplaceState(i, i.state, null), Zn(t, a, i, n), Vn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var r = t.memoizedProps, d = pa(l, r);
      i.props = d;
      var j = i.context, O = l.contextType;
      c = Qa, typeof O == "object" && O !== null && (c = lt(O));
      var H = l.getDerivedStateFromProps;
      O = typeof H == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, O || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || j !== c) && bd(
        t,
        i,
        a,
        c
      ), Rl = !1;
      var x = t.memoizedState;
      i.state = x, Zn(t, a, i, n), Vn(), j = t.memoizedState, r || x !== j || Rl ? (typeof H == "function" && (Os(
        t,
        l,
        H,
        a
      ), j = t.memoizedState), (d = Rl || pd(
        t,
        l,
        d,
        a,
        x,
        j,
        c
      )) ? (O || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = j), i.props = a, i.state = j, i.context = c, a = d) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, as(e, t), c = t.memoizedProps, O = pa(l, c), i.props = O, H = t.pendingProps, x = i.context, j = l.contextType, d = Qa, typeof j == "object" && j !== null && (d = lt(j)), r = l.getDerivedStateFromProps, (j = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== H || x !== d) && bd(
        t,
        i,
        a,
        d
      ), Rl = !1, x = t.memoizedState, i.state = x, Zn(t, a, i, n), Vn();
      var T = t.memoizedState;
      c !== H || x !== T || Rl || e !== null && e.dependencies !== null && Pi(e.dependencies) ? (typeof r == "function" && (Os(
        t,
        l,
        r,
        a
      ), T = t.memoizedState), (O = Rl || pd(
        t,
        l,
        O,
        a,
        x,
        T,
        d
      ) || e !== null && e.dependencies !== null && Pi(e.dependencies)) ? (j || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, T, d), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        T,
        d
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && x === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && x === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = T), i.props = a, i.state = T, i.context = d, a = O) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && x === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && x === e.memoizedState || (t.flags |= 1024), a = !1);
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
    )) : Fe(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = pl(
      e,
      t,
      n
    ), e;
  }
  function Rd(e, t, l, a) {
    return sa(), t.flags |= 256, Fe(e, t, l, a), t.child;
  }
  var Ds = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ws(e) {
    return { baseLanes: e, cachePool: Nf() };
  }
  function _s(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Mt), e;
  }
  function Ud(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, c;
    if ((c = i) || (c = e !== null && e.memoizedState === null ? !1 : (nt.current & 2) !== 0), c && (n = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Se) {
        if (n ? Ll(t) : Yl(), (e = Le) ? (e = ah(
          e,
          Ut
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: zl !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = hf(e), l.return = t, t.child = l, $e = t, Le = null)) : e = null, e === null) throw Dl(t);
        return wr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Yl(), n = t.mode, i = bu(
        { mode: "hidden", children: i },
        n
      ), a = ca(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = ws(l), a.childLanes = _s(
        e,
        c,
        l
      ), t.memoizedState = Ds, Wn(null, a)) : (Ll(t), Rs(t, i));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var d = r.dehydrated;
      if (d !== null)
        return P0(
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
    return n ? (Yl(), n = a.fallback, i = t.mode, r = e.child, d = r.sibling, a = dl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, d !== null ? n = dl(d, n) : (n = ca(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, Wn(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = ws(l) : (i = n.cachePool, i !== null ? (r = Ze._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = Nf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = _s(
      e,
      c,
      l
    ), t.memoizedState = Ds, Wn(e.child, a)) : (Ll(t), l = e.child, e = l.sibling, l = dl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (c = t.deletions, c === null ? (t.deletions = [e], t.flags |= 16) : c.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Rs(e, t) {
    return t = bu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function bu(e, t) {
    return e = ht(22, e, null, t), e.lanes = 0, e;
  }
  function xu(e, t, l) {
    return ga(t, e.child, null, l), e = Rs(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function P0(e, t, l, a, n, i, c, r) {
    if (l)
      return t.flags & 256 ? (Ll(t), t.flags &= -257, xu(
        e,
        t,
        r
      )) : t.memoizedState !== null ? (Yl(), t.child = e.child, t.flags |= 128, null) : (Yl(), i = n.fallback, c = t.mode, n = bu(
        { mode: "visible", children: n.children },
        c
      ), i = ca(
        i,
        c,
        r,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, ga(t, e.child, null, r), n = t.child, n.memoizedState = ws(r), n.childLanes = _s(
        e,
        a,
        r
      ), t.memoizedState = Ds, Wn(null, n));
    if (Ll(t), wr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var d = a.dgst;
      return a = d, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Ln({ value: n, source: null, stack: null })), xu(
        e,
        t,
        r
      );
    }
    if (Je || oa(e, t, r, !1), a = (r & e.childLanes) !== 0, Je || a) {
      if (Bl.current !== null)
        return xu(
          e,
          t,
          r
        );
      if (a = He, a !== null && (n = go(
        a,
        r
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, ua(e, n), pt(a, e, n), zs;
      return Dr(i) || Lu(), xu(
        e,
        t,
        r
      );
    }
    return Dr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = c.treeContext, Le = Bt(i.nextSibling), $e = t, Se = !0, Cl = null, Ut = !1, e !== null && yf(t, e), t = Rs(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Hd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ii(e.return, t, l);
  }
  function Bd(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && cu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Su(e, t, l, a, n, i) {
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
  function Us(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Hs(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var c = nt.current;
    if (t.flags & 128)
      return Kn(t, c), null;
    var r = (c & 2) !== 0;
    if (r ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Kn(t, c), n === "backwards" && e !== null ? (Us(e), Fe(e, t, a, l), Us(e)) : Fe(e, t, a, l), a = Se ? Bn : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Hd(e, l, t);
        else if (e.tag === 19)
          Hd(e, l, t);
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
        l = Bd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Us(t)), Su(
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
          if (e = n.alternate, e !== null && cu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Su(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Su(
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
        l = Bd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Su(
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
  function Ld(e, t, l) {
    var a = t.pendingProps;
    return wl(t, t.type, a.value), Fe(e, t, a.children, l), t.child;
  }
  function pl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Xl |= t.lanes, (l & t.childLanes) === 0)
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
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, l = dl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = dl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Bs(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Pi(e)));
  }
  function eg(e, t, l) {
    switch (t.tag) {
      case 3:
        Oi(t, t.stateNode.containerInfo), wl(t, Ze, e.memoizedState.cache), sa();
        break;
      case 27:
      case 5:
        oc(t);
        break;
      case 4:
        Oi(t, t.stateNode.containerInfo);
        break;
      case 10:
        wl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ss(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ll(t), t.flags |= 128, null;
          a = oa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Ud(e, t, l) : (Ll(t), e = pl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Ll(t);
        break;
      case 19:
        if (t.flags & 128)
          return Hs(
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
            return Hs(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Kn(t, nt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, zd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        wl(t, Ze, e.memoizedState.cache);
    }
    return pl(e, t, l);
  }
  function Yd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Je = !0;
      else {
        if (!Bs(e, l) && (t.flags & 128) === 0)
          return Je = !1, eg(
            e,
            t,
            l
          );
        Je = (e.flags & 131072) !== 0;
      }
    else
      Je = !1, Se && (t.flags & 1048576) !== 0 && gf(t, Bn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ha(t.elementType), t.type = e, typeof e == "function")
            Vc(e) ? (a = pa(e, a), t.tag = 1, t = _d(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Cs(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === M) {
                t.tag = 11, t = Od(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === y) {
                t.tag = 14, t = Md(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === G) {
                t.tag = 10, t.type = e, t = Ld(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = Ne(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Cs(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = pa(
          a,
          t.pendingProps
        ), _d(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Oi(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, as(e, t), Zn(t, a, null, l);
          var c = t.memoizedState;
          if (a = c.cache, wl(t, Ze, a), a !== i.cache && $c(
            t,
            [Ze],
            l,
            !0
          ), Vn(), a = c.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Rd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = wt(
                Error(o(424)),
                t
              ), Ln(n), t = Rd(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Le = Bt(e.firstChild), $e = t, Se = !0, Cl = null, Ut = !0, l = zf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (sa(), a === n) {
              t = pl(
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
        return Ia(e, t), e === null ? (l = oh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Se || (t.stateNode = Xm(
          t.type,
          t.pendingProps,
          El.current,
          t
        )) : t.memoizedState = oh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return oc(t), e === null && Se && (a = t.stateNode = uh(
          t.type,
          t.pendingProps,
          El.current
        ), $e = t, Ut = !0, n = Le, Jl(t.type) ? (_r = n, Le = Bt(a.firstChild)) : Le = n), Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ia(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Se && ((n = a = Le) && (a = kg(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, $e = t, Le = Bt(a.firstChild), Ut = !1, n = !0) : n = !1), n || Dl(t)), oc(t), n = t.type, i = t.pendingProps, c = e !== null ? e.memoizedProps : null, a = i.children, Er(n, i) ? a = null : c !== null && Er(n, c) && (t.flags |= 32), t.memoizedState !== null && (n = fs(
          e,
          t,
          X0,
          null,
          null,
          l
        ), yn._currentValue = n), Ia(e, t), Fe(e, t, a, l), t.child;
      case 6:
        return e === null && Se && ((e = l = Le) && (l = Fg(
          l,
          t.pendingProps,
          Ut
        ), l !== null ? (t.stateNode = l, $e = t, Le = null, e = !0) : e = !1), e || Dl(t)), null;
      case 13:
        return Ud(e, t, l);
      case 4:
        return Oi(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ga(
          t,
          null,
          a,
          l
        ) : Fe(e, t, a, l), t.child;
      case 11:
        return Od(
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
        return Ld(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, fa(t), n = lt(n), a = a(n), t.flags |= 1, Fe(e, t, a, l), t.child;
      case 14:
        return Md(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Ad(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Hs(e, t, l);
      case 31:
        return I0(e, t, l);
      case 22:
        return zd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return fa(t), a = lt(Ze), e === null ? (n = es(), n === null && (n = He, i = Ic(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, ls(t), wl(t, Ze, n)) : ((e.lanes & l) !== 0 && (as(e, t), Zn(t, null, null, l), Vn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), wl(t, Ze, a)) : (a = i.cache, wl(t, Ze, a), a !== n.cache && $c(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Se && Wi(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ia(e, t), Fe(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function bl(e) {
    e.flags |= 4;
  }
  function Ls(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? hh(t, a) : hh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (xm()) e.flags |= 8192;
        else
          throw va = au, ts;
    } else e.flags &= -16777217;
  }
  function qd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !vh(t))
      if (xm()) e.flags |= 8192;
      else
        throw va = au, ts;
  }
  function ju(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? mo() : 536870912, e.lanes |= t, an |= t);
  }
  function $n(e, t) {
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
  function tg(e, t, l) {
    var a = t.pendingProps;
    switch (Jc(t), t.tag) {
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
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), vl(Ze), za(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Za(t) ? bl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Fc())), Ye(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (bl(t), i !== null ? (Ye(t), qd(t, i)) : (Ye(t), Ls(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (bl(t), Ye(t), qd(t, i)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && bl(t), Ye(t), Ls(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Mi(t), l = El.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && bl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          e = Jt.current, Za(t) ? pf(t) : (e = uh(n, a, l), t.stateNode = e, bl(t));
        }
        return Ye(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Mi(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && bl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = Jt.current, Za(t))
            pf(t);
          else {
            var c = si(
              El.current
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
            i[tt] = t, i[mt] = a;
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
            a && bl(t);
          }
        }
        return Ye(t), t.subtreeFlags &= -33554433, Ls(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && bl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = El.current, Za(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = $e, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[tt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Ym(e.nodeValue, l)), e || Dl(t, !0);
          } else
            e = si(e).createTextNode(
              a
            ), e[tt] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Za(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[tt] = t;
            } else
              sa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            l = Fc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ye(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Za(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[tt] = t;
            } else
              sa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), n = !1;
          } else
            n = Fc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
        }
        return Et(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), ju(t, t.updateQueue), Ye(t), null);
      case 4:
        return za(), e === null && br(t.stateNode.containerInfo), t.flags |= 67108864, Ye(t), null;
      case 10:
        return vl(t.type), Ye(t), null;
      case 19:
        if (rs(t), a = t.memoizedState, a === null) return Ye(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) $n(a, !1);
          else {
            if (Xe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = cu(e), i !== null) {
                  for (t.flags |= 128, $n(a, !1), e = i.updateQueue, t.updateQueue = e, ju(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    mf(l, e), l = l.sibling;
                  return Kn(
                    t,
                    nt.current & 1 | 2
                  ), Se && ml(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && bt() > Ru && (t.flags |= 128, n = !0, $n(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = cu(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, ju(t, e), $n(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !Se)
                return Ye(t), null;
            } else
              2 * bt() - a.renderingStartTime > Ru && l !== 536870912 && (t.flags |= 128, n = !0, $n(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = bt(), e.sibling = null, i = nt.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Se ? Kn(t, i) : (l = i, Be(at, t), Be(nt, l), st === null && (st = t)), Se && ml(t, a.treeForkCount), e;
        }
        return Ye(t), null;
      case 22:
      case 23:
        return Et(t), cs(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), l = t.updateQueue, l !== null && ju(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && et(ma), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), vl(Ze), Ye(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ye(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function lg(e, t) {
    switch (Jc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return vl(Ze), za(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Mi(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Et(t), t.alternate === null)
            throw Error(o(340));
          sa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Et(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          sa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return rs(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return za(), null;
      case 10:
        return vl(t.type), null;
      case 22:
      case 23:
        return Et(t), cs(), e !== null && et(ma), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return vl(Ze), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Gd(e, t) {
    switch (Jc(t), t.tag) {
      case 3:
        vl(Ze), za();
        break;
      case 26:
      case 27:
      case 5:
        Mi(t);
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
        rs(t);
        break;
      case 10:
        vl(t.type);
        break;
      case 22:
      case 23:
        Et(t), cs(), e !== null && et(ma);
        break;
      case 24:
        vl(Ze);
    }
  }
  function In(e, t) {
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
      _e(t, t.return, r);
    }
  }
  function ql(e, t, l) {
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
              var d = l, j = r;
              try {
                j();
              } catch (O) {
                _e(
                  n,
                  d,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (O) {
      _e(t, t.return, O);
    }
  }
  function Qd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Df(t, l);
      } catch (a) {
        _e(e, e.return, a);
      }
    }
  }
  function Xd(e, t, l) {
    l.props = pa(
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
            var n = e.stateNode, i = ol(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Wm(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new zt(e);
              p(
                e.child,
                !1,
                Kg,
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
      _e(e, t, r);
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
  function Nu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        lh(
          e.stateNode,
          t[l]
        );
  }
  function Vd(e) {
    for (var t = e.return; t !== null && (qs(t) && lh(e.stateNode, t.stateNode), !Ys(t)); )
      t = t.return;
  }
  function Pn(e) {
    for (var t = e.return; t !== null && (qs(t) && Jg(e.stateNode, t.stateNode), !Ys(t)); )
      t = t.return;
  }
  function Ys(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function qs(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Gs(e) {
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
  function Qs(e, t, l) {
    try {
      var a = e.stateNode;
      Ag(a, e.type, l, t), a[mt] = t;
    } catch (n) {
      _e(e, e.return, n);
    }
  }
  function Zd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Jl(e.type) || e.tag === 4;
  }
  function Xs(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Zd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Jl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Vs(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = kt)), Nu(e, a), ze = !0;
    else if (n !== 4 && (n === 27 && (Nu(e, a), a = null, Jl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Vs(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Vs(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Eu(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Nu(e, a), ze = !0;
    else if (n !== 4 && (n === 27 && (Nu(e, a), a = null, Jl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Eu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Eu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Kd(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ut(t, a, l), t[tt] = e, t[mt] = l;
    } catch (i) {
      _e(e, e.return, i);
    }
  }
  var Tu = !1, Tt = null;
  function Jd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Tu = !0);
  }
  var It = null;
  function kd() {
    var e = It;
    return It = null, e;
  }
  var vt = 0;
  function Pa(e, t, l, a, n) {
    return vt = 0, Fd(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Fd(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (a !== null) {
          var r = Mr(c);
          a.push(r), r.view && (i = !0);
        } else
          i || Mr(c).view && (i = !0);
        Tu = !0, km(
          c,
          vt === 0 ? t : t + "_" + vt,
          l
        ), vt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Fd(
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
      e.tag === 5 ? Fm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Pt(
        e.child,
        t
      )), e = e.sibling;
  }
  function Ou(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Ou(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var l = t.name;
          t = fl(t.default, t.share), t !== "none" && (Pa(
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
  function Zs(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = ol(a, l), i = fl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Pa(e, n, i, null, !1) ? (Ou(e), l.paired || t || sn(e, a.onEnter)) : Pt(e.child, !1) : Ou(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Zs(e, t), e = e.sibling;
    else Ou(e);
  }
  function Ks(e) {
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
                  var i = fl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Pa(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, sn(e, l.onShare)) : Pt(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Ks(e);
          }
          e = e.sibling;
        }
    }
  }
  function Js(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = ol(t, e.stateNode), a = Tt !== null ? Tt.get(l) : void 0, n = fl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Pa(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Tt.delete(l), sn(e, t.onShare)) : sn(e, t.onExit) : Pt(e.child, !1)), Tt !== null && Ks(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Js(e), e = e.sibling;
    else
      Tt !== null && Ks(e);
  }
  function Wd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = ol(t, e.stateNode);
        t = fl(t.default, t.update), e.flags &= -5, t !== "none" && Pa(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Wd(e);
      e = e.sibling;
    }
  }
  function ks(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Pt(e.child, !1));
          }
          ks(e);
        }
        e = e.sibling;
      }
  }
  function Mu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Pt(e.child, !1), ks(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mu(e), e = e.sibling;
    else ks(e);
  }
  function $d(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Pt(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && $d(e), e = e.sibling;
  }
  function Fs(e, t, l, a, n, i, c) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var d = t.stateNode;
        if (i !== null && vt < i.length) {
          var j = i[vt], O = Mr(d);
          (j.view || O.view) && (r = !0);
          var H;
          if (H = (e.flags & 4) === 0)
            if (O.clip) H = !0;
            else {
              H = j.rect;
              var x = O.rect;
              H = H.y !== x.y || H.x !== x.x || H.height !== x.height || H.width !== x.width;
            }
          H && (e.flags |= 4), O.abs ? O = !j.abs : (j = j.rect, O = O.rect, O = j.height !== O.height || j.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && km(
          d,
          vt === 0 ? l : l + "_" + vt,
          n
        ), r && (e.flags & 4) !== 0 || (It === null && (It = []), It.push(
          d,
          vt === 0 ? a : a + "_" + vt,
          t.memoizedProps
        )), vt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? e.flags |= t.flags & 32 : Fs(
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
  function Id(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = ol(l, a), i = fl(l.default, l.update), c;
        c = e.memoizedState, e.memoizedState = null, a = e;
        var r = e.child;
        vt = 0, n = Fs(
          a,
          r,
          n,
          n,
          i,
          c,
          !1
        ), (e.flags & 4) !== 0 && n && sn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Id(e);
      e = e.sibling;
    }
  }
  var Ie = !1, De = !1, el = !1, Ws = !1, Pd = typeof WeakSet == "function" ? WeakSet : Set, Pe = null, tl = !1, ei = !1, Au = !1, $s = !1;
  function ag(e, t, l) {
    if (e = e.containerInfo, jr = pn, e = lf(e), Bc(e)) {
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
            var r = 0, d = -1, j = -1, O = 0, H = 0, x = e, T = null;
            t: for (; ; ) {
              for (var W; x !== a || i !== 0 && x.nodeType !== 3 || (d = r + i), x !== c || n !== 0 && x.nodeType !== 3 || (j = r + n), x.nodeType === 3 && (r += x.nodeValue.length), (W = x.firstChild) !== null; )
                T = x, x = W;
              for (; ; ) {
                if (x === e) break t;
                if (T === a && ++O === i && (d = r), T === c && ++H === n && (j = r), (W = x.nextSibling) !== null) break;
                x = T, T = x.parentNode;
              }
              x = W;
            }
            a = d === -1 || j === -1 ? null : { start: d, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Nr = { focusedElem: e, selectionRange: a }, pn = !1, l = (l & 335544064) === l, Pe = t, t = l ? 9270 : 1024; Pe !== null; ) {
      if (e = Pe, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Js(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Jd(e), zu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Js(a), zu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Jd(e), zu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Pe = a) : (l && Wd(e), zu(l));
      }
    }
    Tt = null;
  }
  function zu(e) {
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
              var c = pa(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                c,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              _e(t, t.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Cr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Cr(a);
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
          ), n = t.memoizedProps, n = fl(n.default, n.update), n !== "none" && Pa(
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
        a.return = t.return, Pe = a;
        break;
      }
      Pe = t.return;
    }
  }
  function em(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ll(e, l), a & 4 && In(5, l);
        break;
      case 1:
        if (ll(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (c) {
              _e(l, l.return, c);
            }
          else {
            var n = pa(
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
              _e(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && Qd(l), a & 512 && $t(l, l.return);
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
            Df(e, t);
          } catch (c) {
            _e(l, l.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Kd(l);
      case 26:
      case 5:
        ll(e, l), t === null && a & 4 && Gs(l), a & 512 && $t(l, l.return);
        break;
      case 12:
        ll(e, l);
        break;
      case 31:
        ll(e, l), a & 4 && nm(e, l);
        break;
      case 13:
        ll(e, l), a & 4 && im(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = vg.bind(
          null,
          l
        ), Wg(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Ie, !a) {
          var i = t !== null && t.memoizedState !== null || De;
          t = Ie, n = De, Ie = a, (De = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xt(
            e,
            l,
            a
          )) : ll(e, l), Ie = t, De = n;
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
  function Is(e, t) {
    for (e = e.child; e !== null; )
      tm(e, t), e = e.sibling;
  }
  function tm(e, t) {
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
          _e(e, e.return, d);
        }
        Ps(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (d) {
          _e(e, e.return, d);
        }
        break;
      case 18:
        try {
          var r = e.stateNode;
          t ? Jm(r, !0) : Jm(e.stateNode, !1);
        } catch (d) {
          _e(e, e.return, d);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Is(e, t);
        break;
      default:
        Is(e, t);
    }
  }
  function Ps(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              tm(l, a);
              break e;
            case 22:
              l.memoizedState === null && Ps(l, a);
              break e;
            default:
              Ps(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function lm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, lm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ri(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var qe = null, gt = !1;
  function Gt(e, t, l) {
    for (l = l.child; l !== null; )
      am(e, t, l), l = l.sibling;
  }
  function am(e, t, l) {
    if (xt && typeof xt.onCommitFiberUnmount == "function")
      try {
        xt.onCommitFiberUnmount(Nn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        De || it(l, t), Gt(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !De && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        De || it(l, t), Pn(l);
        var a = qe, n = gt;
        Jl(l.type) && (qe = l.stateNode, gt = !1), Gt(
          e,
          t,
          l
        ), ch(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), qe = a, gt = n;
        break;
      case 5:
        De || it(l, t), Pn(l);
      case 6:
        if (l.tag === 6 && Pn(l), a = qe, n = gt, qe = null, Gt(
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
        qe !== null && (gt ? (e = qe, Km(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), bn(e)) : Km(qe, l.stateNode));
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
        ql(2, l, t), De || ql(4, l, t), Gt(
          e,
          t,
          l
        );
        break;
      case 1:
        De || (it(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Xd(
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
        De = (a = De) || l.memoizedState !== null, Gt(
          e,
          t,
          l
        ), De = a;
        break;
      case 30:
        it(l, t), Gt(
          e,
          t,
          l
        );
        break;
      case 7:
        De || it(l, t), Gt(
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
  function nm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        bn(e);
      } catch (l) {
        _e(t, t.return, l);
      }
    }
  }
  function im(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        bn(e);
      } catch (l) {
        _e(t, t.return, l);
      }
  }
  function ng(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Pd()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Pd()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Cu(e, t) {
    var l = ng(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = gg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function ft(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], c = e, r = t, d = r;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (Jl(d.type)) {
                qe = d.stateNode, gt = !1;
                break e;
              }
              break;
            case 5:
              qe = d.stateNode, gt = !1;
              break e;
            case 3:
            case 4:
              qe = d.stateNode.containerInfo, gt = !0;
              break e;
          }
          d = d.return;
        }
        if (qe === null) throw Error(o(160));
        am(c, r, i), qe = null, gt = !1, c = i.alternate, c !== null && (c.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        um(t, e, l), t = t.sibling;
  }
  var Qt = null;
  function um(e, t, l) {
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
        ft(t, e, l), dt(e), n & 4 && (ql(3, e, e.return), In(3, e), ql(5, e, e.return));
        break;
      case 1:
        ft(t, e, l), dt(e), n & 512 && (De || a === null || it(a, a.return)), n & 64 && Ie && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = Qt, ft(t, e, l), dt(e), n & 512 && (De || a === null || it(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (Ie)
                  e.stateNode = Xm(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[On] || a[tt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ut(a, t, l), a[tt] = e, We(a), t = a;
                        break e;
                      case "link":
                        if (i = mh(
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
                        a = n.createElement(t), ut(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = mh(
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
                        a = n.createElement(t), ut(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[tt] = e, We(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Ie || Br(i, e.type, e.stateNode);
            else
              e.stateNode = dh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || De || t.parentNode.removeChild(t)) : n.count--, l === null ? Ie || Br(i, e.type, e.stateNode) : dh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Qs(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ft(t, e, l), dt(e), n & 512 && (De || a === null || it(a, a.return)), a !== null && n & 4 && Qs(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = el, el = !1, ft(t, e, l), el = i, dt(e), n & 512 && (De || a === null || it(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ua(t, ""), ze = !0;
          } catch (O) {
            _e(e, e.return, O);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Qs(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Ws = !0);
        break;
      case 6:
        if (ft(t, e, l), dt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, ze = !0;
          } catch (O) {
            _e(e, e.return, O);
          }
        }
        break;
      case 3:
        if (ze = !1, Zu = null, i = Qt, Qt = ri(t.containerInfo), ft(t, e, l), Qt = i, dt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(t.containerInfo);
          } catch (O) {
            _e(e, e.return, O);
          }
        Ws && (Ws = !1, cm(e)), ze = !1;
        break;
      case 4:
        n = el, el = Ie, a = Oo(), i = Qt, Qt = ri(
          e.stateNode.containerInfo
        ), ft(t, e, l), dt(e), Qt = i, ze && ei && (Au = !0), ze = a, el = n;
        break;
      case 12:
        ft(t, e, l), dt(e);
        break;
      case 31:
        ft(t, e, l), dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cu(e, t)));
        break;
      case 13:
        ft(t, e, l), dt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (_u = bt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cu(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var r = Ie, d = De, j = el;
        Ie = r || i, el = j || i, De = d || c, ft(t, e, l), De = d, el = j, Ie = r, dt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || c || Ie || De || (t = c || De, l = Ie, a = De, Ie = i || Ie, De = t, Gl(e, 2), Ie = l, De = a), !i && el || Is(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Cu(e, l))));
        break;
      case 19:
        ft(t, e, l), dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cu(e, t)));
        break;
      case 30:
        n & 512 && (De || a === null || it(a, a.return)), n = Oo(), i = ei, c = (l & 335544064) === l, r = e.memoizedProps, ei = c && fl(
          r.default,
          r.update
        ) !== "none", ft(t, e, l), dt(e), c && a !== null && ze && (e.flags |= 4), ei = i, ze = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (De || a === null || it(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        ft(t, e, l), dt(e);
    }
  }
  function dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Zd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (qs(n)) {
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
            var r = l.stateNode, d = Xs(e);
            Eu(
              e,
              d,
              r,
              c
            );
            break;
          case 5:
            var j = l.stateNode;
            l.flags & 32 && (Ua(j, ""), l.flags &= -33);
            var O = Xs(e);
            Eu(
              e,
              O,
              j,
              c
            );
            break;
          case 3:
          case 4:
            var H = l.stateNode.containerInfo, x = Xs(e);
            Vs(
              e,
              x,
              H,
              c
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (T) {
        _e(e, e.return, T);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function cm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        cm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, pn = !0, t.reset(), pn = !1), e = e.sibling;
      }
  }
  function en(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        sm(t, e), t = t.sibling;
    else Id(t);
  }
  function sm(e, t) {
    var l = e.alternate;
    if (l === null) Zs(e, !1);
    else
      switch (e.tag) {
        case 3:
          if ($s = tl = !1, kd(), en(t, e), !tl && !Au) {
            if (e = It, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                Fm(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
          It = null;
          break;
        case 5:
          en(t, e);
          break;
        case 4:
          a = tl, tl = !1, en(t, e), tl && (Au = !0), tl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Zs(e, !1) : en(t, e));
          break;
        case 30:
          a = tl, n = kd(), tl = !1, en(t, e), tl && (e.flags |= 4);
          var i = e.memoizedProps, c = e.stateNode;
          t = ol(i, c), c = ol(l.memoizedProps, c);
          var r = fl(i.default, i.update);
          r === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, vt = 0, t = Fs(
            e,
            l,
            t,
            c,
            r,
            i,
            !0
          ), vt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (sn(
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
        em(e, t.alternate, t), t = t.sibling;
  }
  function Gl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ql(4, l, l.return), Gl(
            l,
            a
          );
          break;
        case 1:
          it(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Xd(
            l,
            l.return,
            n
          ), Gl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ch(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          it(l, l.return), l.tag !== 5 && l.tag !== 27 || Pn(l), Gl(
            l,
            a
          );
          break;
        case 6:
          Pn(l);
          break;
        case 26:
          it(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || De || n.parentNode.removeChild(n), Gl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Gl(
            l,
            a
          );
          break;
        case 30:
          it(l, l.return), Gl(
            l,
            a
          );
          break;
        case 7:
          it(l, l.return);
        default:
          Gl(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Xt(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, c = i.flags, r = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Xt(
            n,
            i,
            l
          ), In(4, i);
          break;
        case 1:
          if (Xt(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              _e(a, a.return, O);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var d = a.stateNode;
            try {
              var j = n.shared.hiddenCallbacks;
              if (j !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < j.length; n++)
                  Cf(j[n], d);
            } catch (O) {
              _e(a, a.return, O);
            }
          }
          r && c & 64 && Qd(i), $t(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Kd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Vd(i), Xt(
            n,
            i,
            l
          ), r && a === null && c & 4 && Gs(i), $t(i, i.return);
          break;
        case 6:
          Vd(i);
          break;
        case 26:
          d = i.stateNode, i.memoizedState !== null || d === null || Ie || Br(
            ri(d.ownerDocument),
            i.type,
            d
          ), Xt(
            n,
            i,
            l
          ), r && a === null && c & 4 && Gs(i), $t(i, i.return);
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
          ), r && c & 4 && nm(n, i);
          break;
        case 13:
          Xt(
            n,
            i,
            l
          ), r && c & 4 && im(n, i);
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
  function er(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Yn(l));
  }
  function tr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Yn(e));
  }
  function Ht(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        rm(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && $d(t);
  }
  function rm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Mu(t);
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
        ), i & 2048 && In(9, t);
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
        ), n && $s && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Yn(i)));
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
            var c = t.memoizedProps, r = c.id, d = c.onPostCommit;
            typeof d == "function" && d(
              r,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (j) {
            _e(t, t.return, j);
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
        c = t.stateNode, r = t.alternate, t.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Mu(r), c._visibility & 2 ? Ht(
          e,
          t,
          l,
          a
        ) : ti(
          e,
          t
        )) : (n && r !== null && r.memoizedState !== null && Mu(t), c._visibility & 2 ? Ht(
          e,
          t,
          l,
          a
        ) : (c._visibility |= 2, tn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && er(r, t);
        break;
      case 24:
        Ht(
          e,
          t,
          l,
          a
        ), i & 2048 && tr(t.alternate, t);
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
      var i = e, c = t, r = l, d = a, j = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          tn(
            i,
            c,
            r,
            d,
            n
          ), In(8, c);
          break;
        case 23:
          break;
        case 22:
          var O = c.stateNode;
          c.memoizedState !== null ? O._visibility & 2 ? tn(
            i,
            c,
            r,
            d,
            n
          ) : ti(
            i,
            c
          ) : (O._visibility |= 2, tn(
            i,
            c,
            r,
            d,
            n
          )), n && j & 2048 && er(
            c.alternate,
            c
          );
          break;
        case 24:
          tn(
            i,
            c,
            r,
            d,
            n
          ), n && j & 2048 && tr(c.alternate, c);
          break;
        default:
          tn(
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
  function ti(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            ti(l, a), n & 2048 && er(
              a.alternate,
              a
            );
            break;
          case 24:
            ti(l, a), n & 2048 && tr(a.alternate, a);
            break;
          default:
            ti(l, a);
        }
        t = t.sibling;
      }
  }
  var ba = 8192;
  function xa(e, t, l) {
    if (e.subtreeFlags & ba)
      for (e = e.child; e !== null; )
        om(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function om(e, t, l) {
    switch (e.tag) {
      case 26:
        xa(
          e,
          t,
          l
        ), e.flags & ba && (e.memoizedState !== null ? oy(
          l,
          Qt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && yh(l, e)));
        break;
      case 5:
        xa(
          e,
          t,
          l
        ), e.flags & ba && (e = e.stateNode, (t & 335544128) === t && yh(l, e));
        break;
      case 3:
      case 4:
        var a = Qt;
        Qt = ri(e.stateNode.containerInfo), xa(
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
  function fm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function li(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Pe = a, mm(
            a,
            e
          );
        }
      fm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        dm(e), e = e.sibling;
  }
  function dm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        li(e), e.flags & 2048 && ql(9, e, e.return);
        break;
      case 3:
        li(e);
        break;
      case 12:
        li(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Du(e)) : li(e);
        break;
      default:
        li(e);
    }
  }
  function Du(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Pe = a, mm(
            a,
            e
          );
        }
      fm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ql(8, t, t.return), Du(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Du(t));
          break;
        default:
          Du(t);
      }
      e = e.sibling;
    }
  }
  function mm(e, t) {
    for (; Pe !== null; ) {
      var l = Pe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ql(8, l, t);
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
      if (a = l.child, a !== null) a.return = l, Pe = a;
      else
        e: for (l = e; Pe !== null; ) {
          a = Pe;
          var n = a.sibling, i = a.return;
          if (lm(a), a === l) {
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
  var ig = {
    getCacheForType: function(e) {
      var t = lt(Ze), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return lt(Ze).controller.signal;
    }
  }, ug = typeof WeakMap == "function" ? WeakMap : Map, Ce = 0, He = null, Ee = null, Oe = 0, we = 0, Ot = null, Ql = !1, ln = !1, lr = !1, xl = 0, Xe = 0, Xl = 0, Sa = 0, wu = 0, Mt = 0, an = 0, ai = null, yt = null, ar = !1, _u = 0, hm = 0, Ru = 1 / 0, Uu = null, Vl = null, Ge = 0, Vt = null, ja = null, al = 0, nr = 0, ir = null, vm = null, nn = null, un = null, cn = null, ni = 0, Hu = null;
  function At() {
    return (Ce & 2) !== 0 && Oe !== 0 ? Oe & -Oe : $.T !== null ? vr() : yo();
  }
  function gm() {
    if (Mt === 0)
      if ((Oe & 536870912) === 0 || Se) {
        var e = Ci;
        Ci <<= 1, (Ci & 3932160) === 0 && (Ci = 262144), Mt = e;
      } else Mt = 536870912;
    return e = at.current, e !== null && (e.flags |= 32), Mt;
  }
  function sn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Wm(
        ol(e.memoizedProps, l)
      )), un === null && (un = []), un.push(t.bind(null, a));
    }
  }
  function pt(e, t, l) {
    (e === He && (we === 2 || we === 9) || e.cancelPendingCommit !== null) && (rn(e, 0), Zl(
      e,
      Oe,
      Mt,
      !1
    )), Tn(e, l), ((Ce & 2) === 0 || e !== He) && (e === He && ((Ce & 2) === 0 && (Sa |= l), Xe === 4 && Zl(
      e,
      Oe,
      Mt,
      !1
    )), nl(e));
  }
  function ym(e, t, l) {
    if ((Ce & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || En(e, t), n = a ? rg(e, t) : cr(e, t, !0), i = a;
    do {
      if (n === 0) {
        ln && !a && Zl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !cg(l)) {
          n = cr(e, t, !1), i = !1;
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
              n = ai;
              var d = r.current.memoizedState.isDehydrated;
              if (d && (rn(r, c).flags |= 256), c = cr(
                r,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (lr && !d) {
                  r.errorRecoveryDisabledLanes |= i, Sa |= i, n = 4;
                  break e;
                }
                i = yt, yt = n, i !== null && (yt === null ? yt = i : yt.push.apply(
                  yt,
                  i
                ));
              }
              n = c;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          rn(e, 0), Zl(e, t, 0, !0);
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
              Zl(
                a,
                t,
                Mt,
                !Ql
              );
              break e;
            case 2:
              yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = _u + 300 - bt(), 10 < n)) {
            if (Zl(
              a,
              t,
              Mt,
              !Ql
            ), wi(a, 0, !0) !== 0) break e;
            al = t, a.timeoutHandle = Or(
              pm.bind(
                null,
                a,
                l,
                yt,
                Uu,
                ar,
                t,
                Mt,
                Sa,
                an,
                Ql,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          pm(
            a,
            l,
            yt,
            Uu,
            ar,
            t,
            Mt,
            Sa,
            an,
            Ql,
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
  function pm(e, t, l, a, n, i, c, r, d, j, O, H, x, T) {
    e.timeoutHandle = -1;
    var W = t.subtreeFlags, fe = (i & 335544064) === i;
    if (H = null, (fe || W & 8192 || (W & 16785408) === 16785408) && (H = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: kt
    }, Tt = null, om(
      t,
      i,
      H
    ), fe && (W = H, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (W.count++, W.waitingForViewTransition = !0, W = di.bind(W), fe.finished.then(W, W))), W = (i & 62914560) === i ? _u - bt() : (i & 4194048) === i ? hm - bt() : 0, W = fy(
      H,
      W
    ), W !== null)) {
      al = i, e.cancelPendingCommit = W(
        Om.bind(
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
          j,
          O,
          H,
          null,
          x,
          T
        )
      ), Zl(e, i, c, !j);
      return;
    }
    Om(
      e,
      t,
      i,
      l,
      a,
      n,
      c,
      r,
      d,
      j,
      O,
      H
    );
  }
  function cg(e) {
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
  function Zl(e, t, l, a) {
    t = fo(e, t), t &= ~wu, t &= ~Sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - St(n), c = 1 << i;
      a[i] = -1, n &= ~c;
    }
    l !== 0 && ho(e, l, t);
  }
  function Bu() {
    return (Ce & 6) === 0 ? (ii(0), !1) : !0;
  }
  function ur() {
    if (Ee !== null) {
      if (we === 0)
        var e = Ee.return;
      else
        e = Ee, hl = ra = null, hs(e), ka = null, Qn = 0, e = Ee;
      for (; e !== null; )
        Gd(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function rn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Dg(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), al = 0, ur(), He = e, Ee = l = dl(e.current, null), Oe = t, we = 0, Ot = null, Ql = !1, ln = En(e, t), lr = !1, an = Mt = wu = Sa = Xl = Xe = 0, yt = ai = null, ar = !1, xl = fo(e, t), Zi(), l;
  }
  function bm(e, t) {
    be = null, $.H = gu, t === Ja || t === lu ? (t = Of(), we = 3) : t === ts ? (t = Of(), we = 4) : we = t === zs ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ot = t, Ee === null && (Xe = 1, yu(
      e,
      wt(t, e.current)
    ));
  }
  function xm() {
    var e = at.current;
    return e === null ? !0 : (Oe & 4194048) === Oe ? st === null : (Oe & 62914560) === Oe || (Oe & 536870912) !== 0 ? e === st : !1;
  }
  function Sm() {
    var e = $.H;
    return $.H = gu, e === null ? gu : e;
  }
  function jm() {
    var e = $.A;
    return $.A = ig, e;
  }
  function Lu() {
    Xe = 4, Ql || (Oe & 4194048) !== Oe && at.current !== null || (ln = !0), (Xl & 134217727) === 0 && (Sa & 134217727) === 0 || He === null || Zl(
      He,
      Oe,
      Mt,
      !1
    );
  }
  function cr(e, t, l) {
    var a = Ce;
    Ce |= 2;
    var n = Sm(), i = jm();
    (He !== e || Oe !== t) && (Uu = null, rn(e, t)), t = !1;
    var c = Xe;
    e: do
      try {
        if (we !== 0 && Ee !== null) {
          var r = Ee, d = Ot;
          switch (we) {
            case 8:
              ur(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              at.current === null && (t = !0);
              var j = we;
              if (we = 0, Ot = null, on(e, r, d, j), l && ln) {
                c = 0;
                break e;
              }
              break;
            default:
              j = we, we = 0, Ot = null, on(e, r, d, j);
          }
        }
        sg(), c = Xe;
        break;
      } catch (O) {
        bm(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, hl = ra = null, Ce = a, $.H = n, $.A = i, Ee === null && (He = null, Oe = 0, Zi()), c;
  }
  function sg() {
    for (; Ee !== null; ) Nm(Ee);
  }
  function rg(e, t) {
    var l = Ce;
    Ce |= 2;
    var a = Sm(), n = jm();
    He !== e || Oe !== t ? (Uu = null, Ru = bt() + 500, rn(e, t)) : ln = En(
      e,
      t
    );
    e: do
      try {
        if (we !== 0 && Ee !== null) {
          t = Ee;
          var i = Ot;
          t: switch (we) {
            case 1:
              we = 0, Ot = null, on(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Ef(i)) {
                we = 0, Ot = null, Em(t);
                break;
              }
              t = function() {
                we !== 2 && we !== 9 || He !== e || (we = 7), nl(e);
              }, i.then(t, t);
              break e;
            case 3:
              we = 7;
              break e;
            case 4:
              we = 5;
              break e;
            case 7:
              Ef(i) ? (we = 0, Ot = null, Em(t)) : (we = 0, Ot = null, on(e, t, i, 7));
              break;
            case 5:
              var c = null;
              switch (Ee.tag) {
                case 26:
                  c = Ee.memoizedState;
                case 5:
                case 27:
                  var r = Ee;
                  if (c ? vh(c) : r.stateNode.complete) {
                    we = 0, Ot = null;
                    var d = r.sibling;
                    if (d !== null) Ee = d;
                    else {
                      var j = r.return;
                      j !== null ? (Ee = j, Yu(j)) : Ee = null;
                    }
                    break t;
                  }
              }
              we = 0, Ot = null, on(e, t, i, 5);
              break;
            case 6:
              we = 0, Ot = null, on(e, t, i, 6);
              break;
            case 8:
              ur(), Xe = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        og();
        break;
      } catch (O) {
        bm(e, O);
      }
    while (!0);
    return hl = ra = null, $.H = a, $.A = n, Ce = l, Ee !== null ? 0 : (He = null, Oe = 0, Zi(), Xe);
  }
  function og() {
    for (; Ee !== null && !Mv(); )
      Nm(Ee);
  }
  function Nm(e) {
    var t = Yd(e.alternate, e, xl);
    e.memoizedProps = e.pendingProps, t === null ? Yu(e) : Ee = t;
  }
  function Em(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = wd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Oe
        );
        break;
      case 11:
        t = wd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Oe
        );
        break;
      case 5:
        hs(t);
        var a = t;
        a === $e && (Se ? ($i(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : ($i(a), Se = !0));
      default:
        Gd(l, t), t = Ee = mf(t, xl), t = Yd(l, t, xl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Yu(e) : Ee = t;
  }
  function on(e, t, l, a) {
    hl = ra = null, hs(t), ka = null, Qn = 0;
    var n = t.return;
    try {
      if ($0(
        e,
        n,
        t,
        l,
        Oe
      )) {
        Xe = 1, yu(
          e,
          wt(l, e.current)
        ), Ee = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Ee = n, i;
      Xe = 1, yu(
        e,
        wt(l, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Se || a === 1 ? e = !0 : ln || (Oe & 536870912) !== 0 ? e = !1 : (Ql = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = at.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Tm(t, e)) : Yu(t);
  }
  function Yu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Tm(
          t,
          Ql
        );
        return;
      }
      e = t.return;
      var l = tg(
        t.alternate,
        t,
        xl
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
  function Tm(e, t) {
    do {
      var l = lg(e.alternate, e);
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
  function Om(e, t, l, a, n, i, c, r, d, j, O, H) {
    e.cancelPendingCommit = null;
    do
      qu();
    while (Ge !== 0);
    if ((Ce & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === He && (Ee = He = null, Oe = 0), ja = t, Vt = e, al = l, ir = n, vm = a, fg(
        e,
        t,
        l,
        c,
        r,
        d,
        H
      );
    }
  }
  function fg(e, t, l, a, n, i, c) {
    var r = t.lanes | t.childLanes;
    if (nr = r, r |= Qc, Bv(
      e,
      l,
      r,
      a,
      n,
      i
    ), un = null, (l & 335544064) === l ? (cn = Y0(e), a = 10262) : (cn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yg(Ai, function() {
      return fr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Tu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, n = he.p, he.p = 2, i = Ce, Ce |= 4;
      try {
        ag(e, t, l);
      } finally {
        Ce = i, he.p = n, $.T = a;
      }
    }
    Ge = 1, Tu ? nn = Bg(
      c,
      e.containerInfo,
      cn,
      sr,
      rr,
      mg,
      or,
      fr,
      dg
    ) : (sr(), rr(), or());
  }
  function dg(e) {
    if (Ge !== 0) {
      var t = Vt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function mg() {
    Ge === 3 && (Ge = 0, sm(ja, Vt), Ge = 4);
  }
  function sr() {
    if (Ge === 1) {
      Ge = 0;
      var e = Vt, t = ja, l = al, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var n = he.p;
        he.p = 2;
        var i = Ce;
        Ce |= 4;
        try {
          ei = Au = !1, um(t, e, l), l = Nr;
          var c = lf(e.containerInfo), r = l.focusedElem, d = l.selectionRange;
          if (c !== r && r && r.ownerDocument && tf(
            r.ownerDocument.documentElement,
            r
          )) {
            if (d !== null && Bc(r)) {
              var j = d.start, O = d.end;
              if (O === void 0 && (O = j), "selectionStart" in r)
                r.selectionStart = j, r.selectionEnd = Math.min(
                  O,
                  r.value.length
                );
              else {
                var H = r.ownerDocument || document, x = H && H.defaultView || window;
                if (x.getSelection) {
                  var T = x.getSelection(), W = r.textContent.length, fe = Math.min(d.start, W), xe = d.end === void 0 ? fe : Math.min(d.end, W);
                  !T.extend && fe > xe && (c = xe, xe = fe, fe = c);
                  var S = ef(
                    r,
                    fe
                  ), g = ef(
                    r,
                    xe
                  );
                  if (S && g && (T.rangeCount !== 1 || T.anchorNode !== S.node || T.anchorOffset !== S.offset || T.focusNode !== g.node || T.focusOffset !== g.offset)) {
                    var E = H.createRange();
                    E.setStart(S.node, S.offset), T.removeAllRanges(), fe > xe ? (T.addRange(E), T.extend(g.node, g.offset)) : (E.setEnd(g.node, g.offset), T.addRange(E));
                  }
                }
              }
            }
            for (H = [], T = r; T = T.parentNode; )
              T.nodeType === 1 && H.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < H.length; r++) {
              var U = H[r];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          pn = !!jr, Nr = jr = null;
        } finally {
          Ce = i, he.p = n, $.T = a;
        }
      }
      e.current = t, Ge = 2;
    }
  }
  function rr() {
    if (Ge === 2) {
      Ge = 0;
      var e = Vt, t = ja, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = $.T, $.T = null;
        var a = he.p;
        he.p = 2;
        var n = Ce;
        Ce |= 4;
        try {
          em(e, t.alternate, t);
        } finally {
          Ce = n, he.p = a, $.T = l;
        }
      }
      Ge = 3;
    }
  }
  function or() {
    if (Ge === 4 || Ge === 3) {
      Ge = 0;
      var e = nn;
      nn = null, Av();
      var t = Vt, l = ja, a = al, n = vm, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ge = 5 : (Ge = 0, ja = Vt = null, Mm(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Vl = null), bc(a), l = l.stateNode, xt && typeof xt.onCommitFiberRoot == "function")
        try {
          xt.onCommitFiberRoot(
            Nn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = $.T, i = he.p, he.p = 2, $.T = null;
        try {
          for (var c = t.onRecoverableError, r = 0; r < n.length; r++) {
            var d = n[r];
            c(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          $.T = l, he.p = i;
        }
      }
      if (n = un, c = cn, cn = null, n !== null && (un = null, c === null && (c = []), e !== null))
        for (d = 0; d < n.length; d++)
          l = (0, n[d])(
            c
          ), l !== void 0 && e.finished.finally(l);
      (al & 3) !== 0 && qu(), nl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Hu ? ni++ : (ni = 0, Hu = t) : (ni = 0, Hu = null), ii(0);
    }
  }
  function Mm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Yn(t)));
  }
  function qu() {
    return nn !== null && (nn.skipTransition(), nn = null), sr(), rr(), or(), fr();
  }
  function fr() {
    if (Ge !== 5) return !1;
    var e = Vt, t = nr;
    nr = 0;
    var l = bc(al), a = $.T, n = he.p;
    try {
      he.p = 32 > l ? 32 : l, $.T = null, l = ir, ir = null;
      var i = Vt, c = al;
      if (Ge = 0, ja = Vt = null, al = 0, (Ce & 6) !== 0) throw Error(o(331));
      var r = Ce;
      if (Ce |= 4, dm(i.current), rm(
        i,
        i.current,
        c,
        l
      ), Ce = r, ii(0, !1), xt && typeof xt.onPostCommitFiberRoot == "function")
        try {
          xt.onPostCommitFiberRoot(Nn, i);
        } catch {
        }
      return !0;
    } finally {
      he.p = n, $.T = a, Mm(e, t);
    }
  }
  function Am(e, t, l) {
    t = wt(l, t), t = As(e.stateNode, t, 2), e = Hl(e, t, 2), e !== null && (Tn(e, 2), nl(e));
  }
  function _e(e, t, l) {
    if (e.tag === 3)
      Am(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Am(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Vl === null || !Vl.has(a))) {
            e = wt(l, e), l = Ed(2), a = Hl(t, l, 2), a !== null && (Td(
              l,
              a,
              t,
              e
            ), Tn(a, 2), nl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function dr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new ug();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (lr = !0, n.add(l), e = hg.bind(null, e, t, l), t.then(e, e));
  }
  function hg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, He === e && (Oe & l) === l && ((Xe === 4 || Xe === 3 && (Oe & 62914560) === Oe && 300 > bt() - _u) && (Ce & 2) === 0 ? rn(e, 0) : wu |= l, an === Oe && (an = 0)), nl(e);
  }
  function zm(e, t) {
    t === 0 && (t = mo()), e = ua(e, t), e !== null && (Tn(e, t), nl(e));
  }
  function vg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), zm(e, l);
  }
  function gg(e, t) {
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
    a !== null && a.delete(t), zm(e, l);
  }
  function yg(e, t) {
    return vc(e, t);
  }
  var fn = null, dn = null, mr = !1, Gu = !1, hr = !1, Kl = 0;
  function nl(e) {
    e !== dn && e.next === null && (dn === null ? fn = dn = e : dn = dn.next = e), Gu = !0, mr || (mr = !0, bg());
  }
  function ii(e, t) {
    if (!hr && Gu) {
      hr = !0;
      do
        for (var l = !1, a = fn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var c = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - St(42 | e) + 1) - 1, i &= n & ~(c & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, _m(a, i));
          } else
            i = Oe, i = wi(
              a,
              a === He ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || En(a, i) || (l = !0, _m(a, i));
          a = a.next;
        }
      while (l);
      hr = !1;
    }
  }
  function pg() {
    Cm();
  }
  function Cm() {
    Gu = mr = !1;
    var e = 0;
    Kl !== 0 && Cg() && (e = Kl);
    for (var t = bt(), l = null, a = fn; a !== null; ) {
      var n = a.next, i = Dm(a, t);
      i === 0 ? (a.next = null, l === null ? fn = n : l.next = n, n === null && (dn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Gu = !0)), a = n;
    }
    Ge !== 0 && Ge !== 5 || ii(e), Kl !== 0 && (Kl = 0);
  }
  function Dm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var c = 31 - St(i), r = 1 << c, d = n[c];
      d === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[c] = Hv(r, t)) : d <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = He, l = Oe, l = wi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (we === 2 || we === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && gc(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || En(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && gc(a), bc(l)) {
        case 2:
        case 8:
          l = ro;
          break;
        case 32:
          l = Ai;
          break;
        case 268435456:
          l = oo;
          break;
        default:
          l = Ai;
      }
      return a = wm.bind(null, e), l = vc(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && gc(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function wm(e, t) {
    if (Ge !== 0 && Ge !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (qu() && e.callbackNode !== l)
      return null;
    var a = Oe;
    return a = wi(
      e,
      e === He ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (ym(e, a, t), Dm(e, bt()), e.callbackNode != null && e.callbackNode === l ? wm.bind(null, e) : null);
  }
  function _m(e, t) {
    if (qu()) return null;
    ym(e, t, !0);
  }
  function bg() {
    wg(function() {
      (Ce & 6) !== 0 ? vc(
        so,
        pg
      ) : Cm();
    });
  }
  function vr() {
    if (Kl === 0) {
      var e = da;
      e === 0 && (e = zi, zi <<= 1, (zi & 261888) === 0 && (zi = 256)), Kl = e;
    }
    return Kl;
  }
  function Rm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Bi(e);
  }
  function xg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Rm(
        (n[mt] || null).action
      ), c = a.submitter;
      c && (t = (t = c[mt] || null) ? Rm(t.formAction) : c.getAttribute("formAction"), t !== null && (i = t, c = null));
      var r = new Gi(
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
                if (Kl !== 0) {
                  var d = new FormData(n, c);
                  Ns(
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
                typeof i == "function" && (r.preventDefault(), d = new FormData(n, c), Ns(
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
  for (var gr = 0; gr < Gc.length; gr++) {
    var yr = Gc[gr], Sg = yr.toLowerCase(), jg = yr[0].toUpperCase() + yr.slice(1);
    qt(
      Sg,
      "on" + jg
    );
  }
  qt(uf, "onAnimationEnd"), qt(cf, "onAnimationIteration"), qt(sf, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(D0, "onTransitionRun"), qt(w0, "onTransitionStart"), qt(_0, "onTransitionCancel"), qt(rf, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), aa(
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
  var ui = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ng = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ui)
  );
  function Um(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var r = a[c], d = r.instance, j = r.currentTarget;
            if (r = r.listener, d !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = j;
            try {
              i(n);
            } catch (O) {
              Vi(O);
            }
            n.currentTarget = null, i = d;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (r = a[c], d = r.instance, j = r.currentTarget, r = r.listener, d !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = j;
            try {
              i(n);
            } catch (O) {
              Vi(O);
            }
            n.currentTarget = null, i = d;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[bo];
    l === void 0 && (l = t[bo] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Hm(t, e, 2, !1), l.add(a));
  }
  function pr(e, t, l) {
    var a = 0;
    t && (a |= 4), Hm(
      l,
      e,
      a,
      t
    );
  }
  var Qu = "_reactListening" + Math.random().toString(36).slice(2);
  function br(e) {
    if (!e[Qu]) {
      e[Qu] = !0, jo.forEach(function(l) {
        l !== "selectionchange" && (Ng.has(l) || pr(l, !1, e), pr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Qu] || (t[Qu] = !0, pr("selectionchange", !1, t));
    }
  }
  function Hm(e, t, l, a) {
    switch (Th(t)) {
      case 2:
        var n = vy;
        break;
      case 8:
        n = gy;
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
  function xr(e, t, l, a, n) {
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
            if (c = la(r), c === null) return;
            if (d = c.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              a = i = c;
              continue e;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Uo(function() {
      var j = i, O = Tc(l), H = [];
      e: {
        var x = of.get(e);
        if (x !== void 0) {
          var T = Gi, W = e;
          switch (e) {
            case "keypress":
              if (Yi(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = c0;
              break;
            case "focusin":
              W = "focus", T = Dc;
              break;
            case "focusout":
              W = "blur", T = Dc;
              break;
            case "beforeblur":
            case "afterblur":
              T = Dc;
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
              T = Lo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = Fv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = d0;
              break;
            case uf:
            case cf:
            case sf:
              T = Iv;
              break;
            case rf:
              T = h0;
              break;
            case "scroll":
            case "scrollend":
              T = Jv;
              break;
            case "wheel":
              T = g0;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = e0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = qo;
              break;
            case "submit":
              T = o0;
              break;
            case "toggle":
            case "beforetoggle":
              T = p0;
          }
          var fe = (t & 4) !== 0, xe = !fe && (e === "scroll" || e === "scrollend"), S = fe ? x !== null ? x + "Capture" : null : x;
          fe = [];
          for (var g = j, E; g !== null; ) {
            var U = g;
            if (E = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || E === null || S === null || (U = An(g, S), U != null && fe.push(
              ci(g, U, E)
            )), xe) break;
            g = g.return;
          }
          0 < fe.length && (x = new T(
            x,
            W,
            null,
            l,
            O
          ), H.push({ event: x, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (T = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", T && l !== Ec && (W = l.relatedTarget || l.fromElement) && (la(W) || W[Ca]))
            break e;
          (x || T) && (W = O.window === O ? O : (T = O.ownerDocument) ? T.defaultView || T.parentWindow : window, x ? (T = l.relatedTarget || l.toElement, x = j, T = T ? la(T) : null, T !== null && (xe = N(T), fe = T.tag, T !== xe || fe !== 5 && fe !== 27 && fe !== 6) && (T = null)) : (x = null, T = j), x !== T && (fe = Lo, U = "onMouseLeave", S = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (fe = qo, U = "onPointerLeave", S = "onPointerEnter", g = "pointer"), xe = x == null ? W : Mn(x), E = T == null ? W : Mn(T), W = new fe(
            U,
            g + "leave",
            x,
            l,
            O
          ), W.target = xe, W.relatedTarget = E, U = null, la(O) === j && (fe = new fe(
            S,
            g + "enter",
            T,
            l,
            O
          ), fe.target = E, fe.relatedTarget = xe, U = fe), xe = U, fe = x && T ? F(
            x,
            T,
            Eg
          ) : null, x !== null && Bm(
            H,
            W,
            x,
            fe,
            !1
          ), T !== null && xe !== null && Bm(
            H,
            xe,
            T,
            fe,
            !0
          )));
        }
        e: {
          if (x = j ? Mn(j) : window, T = x.nodeName && x.nodeName.toLowerCase(), T === "select" || T === "input" && x.type === "file")
            var ne = ko;
          else if (Ko(x))
            if (Fo)
              ne = A0;
            else {
              ne = O0;
              var Me = T0;
            }
          else
            T = x.nodeName, !T || T.toLowerCase() !== "input" || x.type !== "checkbox" && x.type !== "radio" ? j && Nc(j.elementType) && (ne = ko) : ne = M0;
          if (ne && (ne = ne(e, j))) {
            Jo(
              H,
              ne,
              l,
              O
            );
            break e;
          }
          Me && Me(e, x, j);
        }
        switch (Me = j ? Mn(j) : window, e) {
          case "focusin":
            (Ko(Me) || Me.contentEditable === "true") && (Ya = Me, Lc = j, Hn = null);
            break;
          case "focusout":
            Hn = Lc = Ya = null;
            break;
          case "mousedown":
            Yc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Yc = !1, af(H, l, O);
            break;
          case "selectionchange":
            if (C0) break;
          case "keydown":
          case "keyup":
            af(H, l, O);
        }
        var me;
        if (_c)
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
          La ? Vo(e, l) && (ge = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ge = "onCompositionStart");
        ge && (Go && l.locale !== "ko" && (La || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && La && (me = Ho()) : (Ml = O, Ac = "value" in Ml ? Ml.value : Ml.textContent, La = !0)), Me = Xu(j, ge), 0 < Me.length && (ge = new Yo(
          ge,
          e,
          null,
          l,
          O
        ), H.push({ event: ge, listeners: Me }), me ? ge.data = me : (me = Zo(l), me !== null && (ge.data = me)))), (me = x0 ? S0(e, l) : j0(e, l)) && (ge = Xu(j, "onBeforeInput"), 0 < ge.length && (Me = new Yo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), H.push({
          event: Me,
          listeners: ge
        }), Me.data = me)), xg(
          H,
          e,
          j,
          l,
          O
        );
      }
      Um(H, t);
    });
  }
  function ci(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Xu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = An(e, l), n != null && a.unshift(
        ci(e, n, i)
      ), n = An(e, t), n != null && a.push(
        ci(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Eg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Bm(e, t, l, a, n) {
    for (var i = t._reactName, c = []; l !== null && l !== a; ) {
      var r = l, d = r.alternate, j = r.stateNode;
      if (r = r.tag, d !== null && d === a) break;
      r !== 5 && r !== 26 && r !== 27 || j === null || (d = j, n ? (j = An(l, i), j != null && c.unshift(
        ci(l, j, d)
      )) : n || (j = An(l, i), j != null && c.push(
        ci(l, j, d)
      ))), l = l.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var Tg = /\r\n?/g, Og = /\u0000|\uFFFD/g;
  function Lm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Tg, `
`).replace(Og, "");
  }
  function Ym(e, t) {
    return t = Lm(t), Lm(e) === t;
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
        Hi(e, "class", a);
        break;
      case "tabIndex":
        Hi(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hi(e, l, a);
        break;
      case "style":
        _o(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Hi(e, "data", a);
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
        a = Bi(a), e.setAttribute(l, a);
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
        a = Bi(a), e.setAttribute(l, a);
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
        l = Bi(a), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), Ui(e, "popover", a);
        break;
      case "xlinkActuate":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        sl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        sl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        sl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ui(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Zv.get(l) || l, Ui(e, l, a);
        else return;
    }
    ze = !0;
  }
  function Sr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        _o(e, a, i);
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
        if (!No.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[mt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            ze = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Ui(e, l, a);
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
                  Re(e, t, i, c, l, null);
              }
          }
        n && Re(e, t, "srcSet", l.srcSet, l, null), a && Re(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var r = i = c = n = null, d = null, j = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var O = l[a];
            if (O != null)
              switch (a) {
                case "name":
                  n = O;
                  break;
                case "type":
                  c = O;
                  break;
                case "checked":
                  d = O;
                  break;
                case "defaultChecked":
                  j = O;
                  break;
                case "value":
                  i = O;
                  break;
                case "defaultValue":
                  r = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Re(e, t, a, O, l, null);
              }
          }
        zo(
          e,
          i,
          r,
          d,
          j,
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
                Re(e, t, n, r, l, null);
            }
        t = i, l = c, e.multiple = !!a, t != null ? Ra(e, !!a, t, !1) : l != null && Ra(e, !!a, l, !0);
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
                Re(e, t, c, r, l, null);
            }
        Do(e, a, n, i);
        return;
      case "option":
        for (d in l)
          l.hasOwnProperty(d) && (a = l[d], a != null) && (d === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Re(e, t, d, a, l, null));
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
        for (a = 0; a < ui.length; a++)
          Te(ui[a], e);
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
        for (j in l)
          if (l.hasOwnProperty(j) && (a = l[j], a != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Re(e, t, j, a, l, null);
            }
        return;
      default:
        if (Nc(t)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && Sr(
              e,
              t,
              O,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && Re(e, t, r, a, l, null));
  }
  var Mg = {};
  function Ag(e, t, l, a) {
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
        var n = null, i = null, c = null, r = null, d = null, j = null, O = null;
        for (T in l) {
          var H = l[T];
          if (l.hasOwnProperty(T) && H != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = H;
              default:
                a.hasOwnProperty(T) || Re(e, t, T, null, a, H);
            }
        }
        for (var x in a) {
          var T = a[x];
          if (H = l[x], a.hasOwnProperty(x) && (T != null || H != null))
            switch (x) {
              case "type":
                T !== H && (ze = !0), i = T;
                break;
              case "name":
                T !== H && (ze = !0), n = T;
                break;
              case "checked":
                T !== H && (ze = !0), j = T;
                break;
              case "defaultChecked":
                T !== H && (ze = !0), O = T;
                break;
              case "value":
                T !== H && (ze = !0), c = T;
                break;
              case "defaultValue":
                T !== H && (ze = !0), r = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(o(137, t));
                break;
              default:
                T !== H && Re(
                  e,
                  t,
                  x,
                  T,
                  a,
                  H
                );
            }
        }
        Sc(
          e,
          c,
          r,
          d,
          j,
          O,
          i,
          n
        );
        return;
      case "select":
        T = c = r = x = null;
        for (i in l)
          if (d = l[i], l.hasOwnProperty(i) && d != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                T = d;
              default:
                a.hasOwnProperty(i) || Re(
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
                i !== d && (ze = !0), x = i;
                break;
              case "defaultValue":
                i !== d && (ze = !0), r = i;
                break;
              case "multiple":
                i !== d && (ze = !0), c = i;
              default:
                i !== d && Re(
                  e,
                  t,
                  n,
                  i,
                  a,
                  d
                );
            }
        t = r, l = c, a = T, x != null ? Ra(e, !!l, x, !1) : !!a != !!l && (t != null ? Ra(e, !!l, t, !0) : Ra(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = x = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Re(e, t, r, null, a, n);
            }
        for (c in a)
          if (n = a[c], i = l[c], a.hasOwnProperty(c) && (n != null || i != null))
            switch (c) {
              case "value":
                n !== i && (ze = !0), x = n;
                break;
              case "defaultValue":
                n !== i && (ze = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Re(e, t, c, n, a, i);
            }
        Co(e, x, T);
        return;
      case "option":
        for (var W in l)
          x = l[W], l.hasOwnProperty(W) && x != null && !a.hasOwnProperty(W) && (W === "selected" ? e.selected = !1 : Re(
            e,
            t,
            W,
            null,
            a,
            x
          ));
        for (d in a)
          x = a[d], T = l[d], a.hasOwnProperty(d) && x !== T && (x != null || T != null) && (d === "selected" ? (x !== T && (ze = !0), e.selected = x && typeof x != "function" && typeof x != "symbol") : Re(
            e,
            t,
            d,
            x,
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
          x = l[fe], l.hasOwnProperty(fe) && x != null && !a.hasOwnProperty(fe) && Re(e, t, fe, null, a, x);
        for (j in a)
          if (x = a[j], T = l[j], a.hasOwnProperty(j) && x !== T && (x != null || T != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(o(137, t));
                break;
              default:
                Re(
                  e,
                  t,
                  j,
                  x,
                  a,
                  T
                );
            }
        return;
      default:
        if (Nc(t)) {
          for (var xe in l)
            x = l[xe], l.hasOwnProperty(xe) && x !== void 0 && !a.hasOwnProperty(xe) && Sr(
              e,
              t,
              xe,
              void 0,
              a,
              x
            );
          for (O in a)
            x = a[O], T = l[O], !a.hasOwnProperty(O) || x === T || x === void 0 && T === void 0 || Sr(
              e,
              t,
              O,
              x,
              a,
              T
            );
          return;
        }
    }
    for (var S in l)
      x = l[S], l.hasOwnProperty(S) && x != null && !a.hasOwnProperty(S) && Re(e, t, S, null, a, x);
    for (H in a)
      x = a[H], T = l[H], !a.hasOwnProperty(H) || x === T || x == null && T == null || Re(e, t, H, x, a, T);
  }
  function qm(e) {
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
  function zg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, c = n.initiatorType, r = n.duration;
        if (i && r && qm(c)) {
          for (c = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var d = l[a], j = d.startTime;
            if (j > r) break;
            var O = d.transferSize, H = d.initiatorType;
            O && qm(H) && (d = d.responseEnd, c += O * (d < r ? 1 : (r - j) / (d - j)));
          }
          if (--a, t += 8 * (i + c) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var jr = null, Nr = null;
  function si(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Gm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Qm(e, t) {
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
  function Xm(e, t, l, a) {
    return l = si(
      l
    ).createElement(e), l[tt] = a, l[mt] = t, ut(l, e, t), We(l), l;
  }
  function Er(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Tr = null;
  function Cg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Tr ? !1 : (Tr = e, !0) : (Tr = null, !1);
  }
  var Or = typeof setTimeout == "function" ? setTimeout : void 0, Dg = typeof clearTimeout == "function" ? clearTimeout : void 0, Vm = typeof Promise == "function" ? Promise : void 0, Zm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Or, wg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Vm < "u" ? function(e) {
    return Vm.resolve(null).then(e).catch(_g);
  } : Or;
  function _g(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Jl(e) {
    return e === "head";
  }
  function Km(e, t) {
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
          Rr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Rr(l);
          for (var i = l.firstChild; i; ) {
            var c = i.nextSibling, r = i.nodeName;
            i[On] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = c;
          }
        } else
          l === "body" && Rr(e.ownerDocument.body);
      l = n;
    } while (l);
    bn(t);
  }
  function Jm(e, t) {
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
  function km(e, t, l) {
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
  function Fm(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Rg(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Mr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Rg(t, l, e);
  }
  function Ug(e) {
    return e.documentElement.clientHeight;
  }
  function Hg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Bg(e, t, l, a, n, i, c, r, d) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = j.startViewTransition({
        update: function() {
          var x = j.defaultView, T = x.navigation && x.navigation.transition, W = j.fonts.status;
          a();
          var fe = [];
          if (W === "loaded" && (Ug(j), j.fonts.status === "loading" && fe.push(j.fonts.ready)), W = fe.length, e !== null)
            for (var xe = e.suspenseyImages, S = 0, g = 0; g < xe.length; g++) {
              var E = xe[g];
              if (!E.complete) {
                var U = E.getBoundingClientRect();
                if (0 < U.bottom && 0 < U.right && U.top < x.innerHeight && U.left < x.innerWidth) {
                  if (S += gh(E), S > Ku) {
                    fe.length = W;
                    break;
                  }
                  E = new Promise(
                    Hg.bind(E)
                  ), fe.push(E);
                }
              }
            }
          if (0 < fe.length)
            return x = Promise.race([
              Promise.all(fe),
              new Promise(function(ne) {
                return setTimeout(ne, 500);
              })
            ]).then(n, n), (T ? Promise.allSettled([T.finished, x]) : x).then(i, i);
          if (n(), T)
            return T.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      j.__reactViewTransition = O;
      var H = [];
      return O.ready.then(
        function() {
          for (var x = j.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < x.length; T++) {
            var W = x[T], fe = W.effect, xe = fe.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              H.push(W), W = fe.getKeyframes();
              for (var S = xe = void 0, g = !0, E = 0; E < W.length; E++) {
                var U = W[E], ne = U.width;
                if (xe === void 0) xe = ne;
                else if (xe !== ne) {
                  g = !1;
                  break;
                }
                if (ne = U.height, S === void 0) S = ne;
                else if (S !== ne) {
                  g = !1;
                  break;
                }
                delete U.width, delete U.height, U.transform === "none" && delete U.transform;
              }
              g && xe !== void 0 && S !== void 0 && (fe.setKeyframes(W), g = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), g.width !== xe || g.height !== S) && (g = W[0], g.width = xe, g.height = S, g = W[W.length - 1], g.width = xe, g.height = S, fe.setKeyframes(W));
            }
          }
          c();
        },
        function(x) {
          j.__reactViewTransition === O && (j.__reactViewTransition = null);
          try {
            typeof x == "object" && x !== null && x.name === "InvalidStateError" && (x.message === "View transition was skipped because document visibility state is hidden." || x.message === "Skipping view transition because document visibility state has become hidden." || x.message === "Skipping view transition because viewport size changed." || x.message === "Transition was aborted because of invalid state") && (x = null), x !== null && d(x);
          } finally {
            a(), n(), c();
          }
        }
      ), O.finished.finally(function() {
        for (var x = 0; x < H.length; x++)
          H[x].cancel();
        j.__reactViewTransition === O && (j.__reactViewTransition = null), r();
      }), O;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function Na(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Na.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : K({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Na.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Wm(e) {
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
      if (Im(i, e, t, l) === -1) {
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
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = mn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), p(
          this._fragmentFiber.child,
          !1,
          Lg,
          e,
          r,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Lg(e, t, l, a) {
    return I(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  zt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = Im(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = mn(n.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        Yg,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Yg(e, t, l, a) {
    return I(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function mn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function $m(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Im(e, t, l, a) {
    if (e.length === 0) return -1;
    a = $m(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && $m(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  zt.prototype.dispatchEvent = function(e) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = I(t);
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
    p(
      this._fragmentFiber.child,
      !0,
      Pm,
      e,
      void 0,
      void 0
    );
  };
  function Pm(e, t) {
    return e.tag === 6 ? !1 : (e = I(e), $g(e, t));
  }
  zt.prototype.focusLast = function(e) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      Ar,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !Pm(t[l], e); l--) ;
  };
  function Ar(e, t) {
    return t.push(e), !1;
  }
  zt.prototype.blur = function() {
    var e = A(
      this._fragmentFiber
    );
    e !== null && (e = I(e), e = si(e).activeElement, e !== null && p(
      this._fragmentFiber.child,
      !1,
      qg,
      e,
      void 0,
      void 0
    ));
  };
  function qg(e, t) {
    return e.tag === 6 ? !1 : (e = I(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(
      this._fragmentFiber.child,
      !1,
      Gg,
      e,
      void 0,
      void 0
    );
  };
  function Gg(e, t) {
    return e.tag === 6 || (e = I(e), t.observe(e)), !1;
  }
  zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), p(
        this._fragmentFiber.child,
        !1,
        Qg,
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
  function Qg(e, t) {
    return e.tag === 6 || (e = I(e), t.unobserve(e)), !1;
  }
  var Zt = [], zr = !1;
  function Xg(e, t, l) {
    Zt.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), zr || (zr = !0, Ig(function() {
      zr = !1;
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
    return p(
      this._fragmentFiber.child,
      !1,
      Vg,
      e,
      void 0,
      void 0
    ), e;
  };
  function Vg(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = I(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  zt.prototype.getRootNode = function(e) {
    var t = A(
      this._fragmentFiber
    );
    return t === null ? this : I(t).getRootNode(e);
  }, zt.prototype.compareDocumentPosition = function(e) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      Ar,
      l,
      void 0,
      void 0
    );
    var a = I(t);
    if (l.length === 0) {
      if (l = a, B(this._fragmentFiber)) {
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
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = Q(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = I(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = I(l[0]), n = I(l[l.length - 1]);
    var i = B(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(e), r = n.compareDocumentPosition(e), d = c & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && i && c & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || d || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zg(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Zg(e, t, l, a, n) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = F(
      l,
      i,
      re
    ), t === null ? t = !1 : (p(
      t,
      !0,
      te,
      i,
      l
    ), i = b, b = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = F(
      a,
      i,
      re
    ), t === null ? t = !1 : (p(
      t,
      !0,
      se,
      i,
      a
    ), i = b, le = b = null, t = i !== null)), t) : !1;
  }
  function eh(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  zt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      Ar,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = Q(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || A(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = I(a), eh(e, l);
        return;
      }
      if (a = I(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = I(n), eh(n, l)) : I(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function Kg(e, t) {
    return e = I(e), th(e, t), !1;
  }
  function th(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function lh(e, t) {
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
      for (var c = 0, r = 0; r < Zt.length; r++) {
        var d = Zt[r];
        (d.fragmentInstance !== t || d.observer !== i || d.instance !== e) && (Zt[c++] = d);
      }
      Zt.length = c, i.observe(e);
    }), th(e, t));
  }
  function Jg(e, t) {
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
      typeof i.rootMargin == "string" ? Xg(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Cr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Cr(l), Ri(l);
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
  function kg(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[On])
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
  function Fg(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Bt(e.nextSibling), e === null)) return null;
    return e;
  }
  function ah(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Bt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Dr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function wr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Wg(e, t) {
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
  var _r = null;
  function nh(e) {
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
  function ih(e) {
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
  function $g(e, t) {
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
  function Ig(e) {
    Zm(function() {
      Zm(function(t) {
        return e(t);
      });
    });
  }
  function uh(e, t, l) {
    switch (t = si(l), e) {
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
  function ch(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Re(e, t, a, null, Mg, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === kt && (e.onclick = null), Ri(e);
  }
  function Rr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Ri(e);
  }
  var Lt = /* @__PURE__ */ new Map(), sh = /* @__PURE__ */ new Set();
  function ri(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Sl = he.d;
  he.d = {
    f: Pg,
    r: ey,
    D: ty,
    C: ly,
    L: ay,
    m: ny,
    X: uy,
    S: iy,
    M: cy
  };
  function Pg() {
    var e = Sl.f(), t = Bu();
    return e || t;
  }
  function ey(e) {
    var t = Da(e);
    t !== null && t.tag === 5 && t.type === "form" ? od(t) : Sl.r(e);
  }
  var hn = typeof document > "u" ? null : document;
  function rh(e, t, l) {
    var a = hn;
    if (a && typeof t == "string" && t) {
      var n = Ct(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), sh.has(n) || (sh.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ut(t, "link", e), We(t), a.head.appendChild(t)));
    }
  }
  function ty(e) {
    Sl.D(e), rh("dns-prefetch", e, null);
  }
  function ly(e, t) {
    Sl.C(e, t), rh("preconnect", e, t);
  }
  function ay(e, t, l) {
    Sl.L(e, t, l);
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
      if (!(Lt.has(i) || (e = K(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Lt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(oi(i)) || t === "script" && a.querySelector(fi(i))))) {
        var c = a.createElement("link");
        ut(c, "link", e), t === "style" && (c[_i] = !0, c.onload = c.onerror = function() {
          So(c);
        }), We(c), a.head.appendChild(c);
      }
    }
  }
  function ny(e, t) {
    Sl.m(e, t);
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
      if (!Lt.has(i) && (e = K({ rel: "modulepreload", href: e }, t), Lt.set(i, e), l.querySelector(n) === null)) {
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
        a = l.createElement("link"), ut(a, "link", e), We(a), l.head.appendChild(a);
      }
    }
  }
  function iy(e, t, l) {
    Sl.S(e, t, l);
    var a = hn;
    if (a && e) {
      var n = wa(a).hoistableStyles, i = vn(e);
      t = t || "default";
      var c = n.get(i);
      if (!c) {
        var r = { loading: 0, preload: null };
        if (c = a.querySelector(
          oi(i)
        ))
          r.loading = 5;
        else {
          e = K(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Lt.get(i)) && Ur(e, l);
          var d = c = a.createElement("link");
          We(d), ut(d, "link", e), d._p = new Promise(function(j, O) {
            d.onload = j, d.onerror = O;
          }), d.addEventListener("load", function() {
            r.loading |= 1;
          }), d.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, Vu(c, t, a);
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
  function uy(e, t) {
    Sl.X(e, t);
    var l = hn;
    if (l && e) {
      var a = wa(l).hoistableScripts, n = gn(e), i = a.get(n);
      i || (i = l.querySelector(fi(n)), i || (e = K({ src: e, async: !0 }, t), (t = Lt.get(n)) && Hr(e, t), i = l.createElement("script"), We(i), ut(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function cy(e, t) {
    Sl.M(e, t);
    var l = hn;
    if (l && e) {
      var a = wa(l).hoistableScripts, n = gn(e), i = a.get(n);
      i || (i = l.querySelector(fi(n)), i || (e = K({ src: e, async: !0, type: "module" }, t), (t = Lt.get(n)) && Hr(e, t), i = l.createElement("script"), We(i), ut(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function oh(e, t, l, a) {
    var n = (n = El.current) ? ri(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = vn(l.href), t = wa(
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
          var i = wa(
            n
          ).hoistableStyles, c = i.get(e);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, c), (i = n.querySelector(
            oi(e)
          )) ? i._p || (c.instance = i, c.state.loading = 5) : (i = Lt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Lt.set(e, i)), sy(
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = gn(l), t = wa(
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
  function vn(e) {
    return 'href="' + Ct(e) + '"';
  }
  function oi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function fh(e) {
    return K({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function sy(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[_i] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[_i] = !0, t.onload = t.onerror = So.bind(null, t), ut(t, "link", l), We(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function gn(e) {
    return '[src="' + Ct(e) + '"]';
  }
  function fi(e) {
    return "script[async]" + e;
  }
  function dh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Ct(l.href) + '"]'
          );
          if (a)
            return t.instance = a, We(a), a;
          var n = K({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), We(a), ut(a, "style", n), Vu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = vn(l.href);
          var i = e.querySelector(
            oi(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, We(i), i;
          a = fh(l), (n = Lt.get(n)) && Ur(a, n), i = (e.ownerDocument || e).createElement("link"), We(i);
          var c = i;
          return c._p = new Promise(function(r, d) {
            c.onload = r, c.onerror = d;
          }), ut(i, "link", a), t.state.loading |= 4, Vu(i, l.precedence, e), t.instance = i;
        case "script":
          return i = gn(l.src), (n = e.querySelector(
            fi(i)
          )) ? (t.instance = n, We(n), n) : (a = l, (n = Lt.get(i)) && (a = K({}, l), Hr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), We(n), ut(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Vu(a, l.precedence, e));
    return t.instance;
  }
  function Vu(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, c = 0; c < a.length; c++) {
      var r = a[c];
      if (r.dataset.precedence === t) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Ur(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Hr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Zu = null;
  function mh(e, t, l) {
    if (Zu === null) {
      var a = /* @__PURE__ */ new Map(), n = Zu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Zu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[On] || i[tt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = i.getAttribute(t) || "";
        c = e + c;
        var r = a.get(c);
        r ? r.push(i) : a.set(c, [i]);
      }
    }
    return a;
  }
  function Br(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ry(e, t, l) {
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
  function hh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function vh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function gh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function yh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += gh(t), e.suspenseyImages.push(t)), e = dy.bind(e), t.decode().then(e, e));
  }
  function oy(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = vn(a.href), i = t.querySelector(
          oi(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = di.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, We(i);
          return;
        }
        i = t.ownerDocument || t, a = fh(a), (n = Lt.get(n)) && Ur(a, n), i = i.createElement("link"), We(i);
        var c = i;
        c._p = new Promise(function(r, d) {
          c.onload = r, c.onerror = d;
        }), ut(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = di.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ku = 0;
  function fy(e, t) {
    return e.stylesheets && e.count === 0 && ku(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ku(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ku === 0 && (Ku = 62500 * zg());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ku(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Ku ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function ph(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ku(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function di() {
    this.count--, ph(this);
  }
  function dy() {
    this.imgCount--, ph(this);
  }
  var Ju = null;
  function ku(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ju = /* @__PURE__ */ new Map(), t.forEach(my, e), Ju = null, di.call(e));
  }
  function my(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ju.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ju.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var c = n[i];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = t.instance, c = n.getAttribute("data-precedence"), i = l.get(c) || a, i === a && l.set(null, n), l.set(c, n), this.count++, a = di.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var yn = {
    $$typeof: G,
    Provider: null,
    Consumer: null,
    _currentValue: Yt,
    _currentValue2: Yt,
    _threadCount: 0
  };
  function hy(e, t, l, a, n, i, c, r, d) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = yc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = yc(0), this.hiddenUpdates = yc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function bh(e, t, l, a, n, i, c, r, d, j, O, H) {
    return e = new hy(
      e,
      t,
      l,
      c,
      d,
      j,
      O,
      H,
      r
    ), t = 1, i === !0 && (t |= 24), i = ht(3, null, null, t), e.current = i, i.stateNode = e, t = Ic(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ls(i), e;
  }
  function xh(e) {
    return e ? (e = Qa, e) : Qa;
  }
  function Sh(e, t, l, a, n, i) {
    n = xh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Ul(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Hl(e, a, t), l !== null && (pt(l, e, t), Xn(l, e, t));
  }
  function jh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Lr(e, t) {
    jh(e, t), (e = e.alternate) && jh(e, t);
  }
  function Nh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ua(e, 67108864);
      t !== null && pt(t, e, 67108864), Lr(e, 67108864);
    }
  }
  function Eh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = At();
      t = pc(t);
      var l = ua(e, t);
      l !== null && pt(l, e, t), Lr(e, t);
    }
  }
  var pn = !0;
  function vy(e, t, l, a) {
    var n = $.T;
    $.T = null;
    var i = he.p;
    try {
      he.p = 2, Yr(e, t, l, a);
    } finally {
      he.p = i, $.T = n;
    }
  }
  function gy(e, t, l, a) {
    var n = $.T;
    $.T = null;
    var i = he.p;
    try {
      he.p = 8, Yr(e, t, l, a);
    } finally {
      he.p = i, $.T = n;
    }
  }
  function Yr(e, t, l, a) {
    if (pn) {
      var n = qr(a);
      if (n === null)
        xr(
          e,
          t,
          a,
          Fu,
          l
        ), Oh(e, a);
      else if (py(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Oh(e, a), t & 4 && -1 < yy.indexOf(e)) {
        for (; n !== null; ) {
          var i = Da(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var c = ta(i.pendingLanes);
                  if (c !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; c; ) {
                      var d = 1 << 31 - St(c);
                      r.entanglements[1] |= d, c &= ~d;
                    }
                    nl(i), (Ce & 6) === 0 && (Ru = bt() + 500, ii(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = ua(i, 2), r !== null && pt(r, i, 2), Bu(), Lr(i, 2);
            }
          if (i = qr(a), i === null && xr(
            e,
            t,
            a,
            Fu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        xr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function qr(e) {
    return e = Tc(e), Gr(e);
  }
  var Fu = null;
  function Gr(e) {
    if (Fu = null, e = la(e), e !== null) {
      var t = N(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = z(t), e !== null) return e;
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
    return Fu = e, null;
  }
  function Th(e) {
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
        switch (zv()) {
          case so:
            return 2;
          case ro:
            return 8;
          case Ai:
          case Cv:
            return 32;
          case oo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Qr = !1, kl = null, Fl = null, Wl = null, mi = /* @__PURE__ */ new Map(), hi = /* @__PURE__ */ new Map(), $l = [], yy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Oh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        kl = null;
        break;
      case "dragenter":
      case "dragleave":
        Fl = null;
        break;
      case "mouseover":
      case "mouseout":
        Wl = null;
        break;
      case "pointerover":
      case "pointerout":
        mi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        hi.delete(t.pointerId);
    }
  }
  function vi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = Da(t), t !== null && Nh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function py(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return kl = vi(
          kl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Fl = vi(
          Fl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Wl = vi(
          Wl,
          e,
          t,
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
            e,
            t,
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
  function Mh(e) {
    var t = la(e.target);
    if (t !== null) {
      var l = N(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = z(l), t !== null) {
            e.blockedOn = t, po(e.priority, function() {
              Eh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = D(l), t !== null) {
            e.blockedOn = t, po(e.priority, function() {
              Eh(l);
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
  function Wu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = qr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ec = a, l.target.dispatchEvent(a), Ec = null;
      } else
        return t = Da(l), t !== null && Nh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Ah(e, t, l) {
    Wu(e) && l.delete(t);
  }
  function by() {
    Qr = !1, kl !== null && Wu(kl) && (kl = null), Fl !== null && Wu(Fl) && (Fl = null), Wl !== null && Wu(Wl) && (Wl = null), mi.forEach(Ah), hi.forEach(Ah);
  }
  function $u(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Qr || (Qr = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      by
    )));
  }
  var Iu = null;
  function zh(e) {
    Iu !== e && (Iu = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Iu === e && (Iu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Gr(a || l) === null)
              continue;
            break;
          }
          var i = Da(l);
          i !== null && (e.splice(t, 3), t -= 3, Ns(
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
    function t(d) {
      return $u(d, e);
    }
    kl !== null && $u(kl, e), Fl !== null && $u(Fl, e), Wl !== null && $u(Wl, e), mi.forEach(t), hi.forEach(t);
    for (var l = 0; l < $l.length; l++) {
      var a = $l[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < $l.length && (l = $l[0], l.blockedOn === null); )
      Mh(l), l.blockedOn === null && $l.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], c = n[mt] || null;
        if (typeof i == "function")
          c || zh(l);
        else if (c) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, c = i[mt] || null)
              r = c.formAction;
            else if (Gr(n) !== null) continue;
          } else r = c.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), zh(l);
        }
      }
  }
  function Ch() {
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
  function Xr(e) {
    this._internalRoot = e;
  }
  Pu.prototype.render = Xr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = At();
    Sh(l, a, e, t, null, null);
  }, Pu.prototype.unmount = Xr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Sh(e.current, 2, null, e, null, null), Bu(), t[Ca] = null;
    }
  };
  function Pu(e) {
    this._internalRoot = e;
  }
  Pu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = yo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < $l.length && t !== 0 && t < $l[l].priority; l++) ;
      $l.splice(l, 0, e), l === 0 && Mh(e);
    }
  };
  var Dh = f.version;
  if (Dh !== "19.3.1")
    throw Error(
      o(
        527,
        Dh,
        "19.3.1"
      )
    );
  he.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = L(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var xy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ec = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ec.isDisabled && ec.supportsFiber)
      try {
        Nn = ec.inject(
          xy
        ), xt = ec;
      } catch {
      }
  }
  return yi.createRoot = function(e, t) {
    if (!v(e)) throw Error(o(299));
    var l = !1, a = "", n = xd, i = Sd, c = jd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = bh(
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
      Ch
    ), e[Ca] = t.current, br(e), new Xr(t);
  }, yi.hydrateRoot = function(e, t, l) {
    if (!v(e)) throw Error(o(299));
    var a = !1, n = "", i = xd, c = Sd, r = jd, d = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (d = l.formState)), t = bh(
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
      Ch
    ), t.context = xh(null), l = t.current, a = At(), a = pc(a), n = Ul(a), n.callback = null, Hl(l, n, a), l = a, t.current.lanes = l, Tn(t, l), nl(t), e[Ca] = t.current, br(e), new Pu(t);
  }, yi.version = "19.3.1", yi;
}
var Qh;
function _y() {
  if (Qh) return Jr.exports;
  Qh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), Jr.exports = wy(), Jr.exports;
}
var Ry = _y();
const pi = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Xh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function Uy({ paused: s }) {
  const f = w.useRef(null), h = w.useRef(null), [o, v] = w.useState(!1), [N, z] = w.useState(0);
  w.useEffect(() => {
    const _ = new IntersectionObserver(
      (L) => {
        for (const C of L)
          C.isIntersecting && (C.target.classList.add("seen"), C.target === h.current && v(!0), _.unobserve(C.target));
      },
      { threshold: 0.15 }
    );
    return f.current?.querySelectorAll("section").forEach((L) => _.observe(L)), () => _.disconnect();
  }, []), w.useEffect(() => {
    const _ = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (s || _) {
      z(pi.length);
      return;
    }
    if (!o) return;
    let L = 0;
    const C = window.setInterval(() => {
      L = Math.min(pi.length, L + 4), z(L), L >= pi.length && clearInterval(C);
    }, 32);
    return () => clearInterval(C);
  }, [o, s]);
  const D = N >= pi.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: f, "data-paused": s, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((_) => /* @__PURE__ */ u.jsx("li", { children: _ }, _)) }),
    /* @__PURE__ */ u.jsxs("section", { ref: h, className: "story-section", children: [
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
          "data-done": D,
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ u.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                pi.slice(0, N),
                !D && !s && /* @__PURE__ */ u.jsx("span", { className: "caret-block" })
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
            Xh.map((_) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: _.x,
                  cy: _.y,
                  r: "10",
                  className: "station-dot " + _.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: _.x,
                  y: _.y + (_.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: _.name
                }
              )
            ] }, _.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Xh.map((_) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#problems", children: _.name }) }, _.name)) })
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
      ].map(([_, L]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: _ }),
        /* @__PURE__ */ u.jsx("p", { children: L })
      ] }, _))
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
function Hy(s, f, h) {
  const o = s.getContext("2d"), v = matchMedia("(prefers-reduced-motion: reduce)");
  let N = !1, z = !1, D, _, L = 0;
  const C = [0, 1].map((Y) => Array.from({ length: Y ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function p(Y, ae) {
    const Z = ae === 1;
    o.strokeStyle = Z ? "#aadfff55" : "#86bfff33", o.lineWidth = Z ? 1.7 : 1, o.beginPath();
    for (const [ee, ie, ve] of C[ae]) {
      const P = (ie + Y * ((Z ? 750 : 330) + ve * 130)) % 1e3, G = ee - P * 0.21, M = (Z ? 25 : 10) + ve * 9;
      o.moveTo(G, P), o.lineTo(G - M * 0.21, P + M);
    }
    if (o.stroke(), o.lineWidth = 1, !!Z)
      for (let ee = 0; ee < 16; ee++) {
        const ie = (Y * 2.8 + ee * 0.731) % 1;
        if (ie > 0.56) continue;
        const ve = 154 + ee * 67 % 352, P = 854 - (ve - 154) * 0.035;
        for (const G of [-1, 1]) Q(ve + G * ie * 12, P - 65 * ie * (0.56 - ie), 3, 2, "#c1eaff99");
      }
  }
  function A(Y) {
    for (let ae = 0; ae < 26; ae++) {
      const Z = 26 + ae % 5 * 7, ee = Y * 1.6 + ae * 3, ie = (ae * 173 + Y * Z) % 980, ve = (ae * 719 + Y * Z * 1.5) % 1760 + Math.sin(ee) * 13 - 44, P = 2 + Math.abs(Math.cos(ee)) * 6;
      Q(ve, ie, P, 4, "#ea7586bb"), Q(ve + 2, ie - 2, P * 0.6, 3, "#ffced3");
    }
  }
  let B = -1;
  function Q(Y, ae, Z, ee, ie) {
    o.fillStyle = ie, o.fillRect(Math.round(Y), Math.round(ae), Math.round(Z), Math.round(ee));
  }
  function k(Y, ae, Z, ee) {
    const ie = o.createRadialGradient(Y, ae, 0, Y, ae, Z);
    ie.addColorStop(0, ee), ie.addColorStop(1, "transparent"), o.fillStyle = ie, o.fillRect(Y - Z, ae - Z, Z * 2, Z * 2);
  }
  function I(Y, ae, Z, ee, ie) {
    const ve = Math.floor(Y * 12) % 6, P = Math.max(0, 1 - Math.abs(ie - Math.round(ie)) * 6), G = P * (2 - P) * 6, M = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][ve], R = "#080e21", V = "#8296b9", y = "#253755";
    o.save(), o.translate(ae, Z), o.scale(ee / 34, ee / 34), Q(-6, -1, 12, 1, "#0008"), o.translate(0, -G - (ve % 3 === 0 ? 1 : 0));
    function X(oe, ue, ye, m, q) {
      const de = Math.max(Math.abs(ye - oe), Math.abs(m - ue));
      for (let ce = 0; ce <= de; ce++) Q(oe + (ye - oe) * ce / de, ue + (m - ue) * ce / de, 3, 3, q);
    }
    for (const oe of [0, 2]) {
      const ue = M[oe], ye = Math.round(ue / 2) + 1, m = oe ? R : y;
      X(-2, -8, ye, -6, m), X(ye, -6, ue, M[oe + 1] - 3, m), Q(ue, M[oe + 1] - 1, 4, 1, V);
    }
    X(-2, -9, 1, -13, R), X(1, -12, -6, -10, y), Q(-3, -9, 6, 2, "#c23322"), Q(0, -18, 7, 6, R), Q(1, -19, 5, 1, V), Q(1, -16, 6, 2, "#f4a55c"), Q(4, -16, 2, 1, "white"), Q(-1, -13, 6, 2, "#ff492a");
    for (let oe = 0; oe < 13; oe++) {
      const ue = -13 - oe * 0.21 + Math.sin(Y * 10 - oe * 0.6) * oe * 0.11;
      Q(-oe, ue, 1, 2, oe < 7 ? "#ff5531" : "#dc2814");
    }
    X(2, -11, 5, -9, y), Q(6, -11, 2, 3, R), o.restore();
  }
  function b(Y, ae) {
    const Z = (Y + 8) % 24, ee = Math.floor((Y + 8) / 24);
    f && Z >= 6 && B !== ee && (B = ee, h(ee));
    const ie = 3.04 - Z * 0.19;
    if (ie < -1.65) return;
    const ve = (R) => 590 + 940 / Math.max(0.77, R), P = (R) => 710 + (R - 590) * 0.051, G = (R) => (R - 590) * 0.205;
    function M(R, V, y, X, oe) {
      o.fillStyle = oe, o.beginPath(), o.moveTo(R, P(R) - G(R) * y), o.lineTo(V, P(V) - G(V) * y), o.lineTo(V, P(V) - G(V) * X), o.lineTo(R, P(R) - G(R) * X), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, Z / 2);
    for (let R = 8; R >= 0; R--) {
      const V = ie + R * 0.31, y = ve(V), X = ve(V + 0.305);
      if (X >= 1493) continue;
      const oe = (ue) => X + (y - X) * ue;
      M(X, y, 1, 0, ae ? "#acb9be" : "#475568"), M(X, y, 1, 0.97, "#bec7ce"), M(X, y, 0.94, 0.88, "#253040"), M(X, y, 0.25, 0.18, "#ec4931"), M(X, y, 0.1, 0, "#142331");
      for (let ue = 0; ue < 9; ue++) {
        const ye = oe((ue + 0.14) / 9), m = oe((ue + 0.92) / 9);
        ue % 3 === 0 && M(ye, m, 0.86, 0.12, "#273648"), M(ye, m, 0.78, 0.41, "#0c1625"), M(ye + 1, m - 1, 0.75, 0.44, ae ? "#485c74" : ue % 2 ? "#ffda98" : "#ffba77"), M(ye, m, 0.56, 0.53, "#533c4477"), M((ye + m) / 2, (ye + m) / 2 + 1, 0.77, 0.42, "#242733"), !ae && ue % 3 === 1 && M(ye + 2, m - 2, 0.53, 0.44, "#6c4540");
      }
      if (R === 0) {
        const ue = G(y), ye = ue * 0.72, m = P(y) - ue;
        Q(y, m, ye, ue, "#253340"), Q(y + 2, m + 3, ye - 4, ue * 0.69, "#080f1c"), Q(y + ye * 0.21, m + ue * 0.065, ye * 0.58, ue * 0.067, "#fa603f"), Q(y, m + ue * 0.73, ye, ue * 0.09, "#fa4425");
        for (const q of [0.07, 0.57])
          Q(y + q * ye, m + ue * 0.2, ye * 0.36, ue * 0.37, "#18283b"), Q(y + q * ye, m + ue * 0.7, ye * 0.24, ue * 0.09, "#fff1cf"), k(y + (q + 0.12) * ye, m + ue * 0.75, ye * 0.38, "#ff9556cc");
      }
    }
    if (f) {
      const R = 4.25 - Z * 0.31, V = ve(ie + R * 0.31);
      R > 0 && V < 1470 && I(Y, V, P(V) - G(V), G(V), R);
    }
    o.restore();
  }
  function le(Y, ae) {
    if (ae) return;
    const Z = 520 + (Y + 6) % 27 * 34, ee = 205 - (Z - 520) * 0.157;
    if (!(Z >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (Z - 520) / 130, (1220 - Z) / 80));
      for (let ie = 0; ie < 12; ie++) Q(Z - 9 - ie * 5, ee + 2 + ie * 0.8, 5, 1, "#d2e5ff" + (85 - ie * 6).toString(16).padStart(2, "0"));
      Q(Z - 10, ee, 21, 3, "#111e32"), Q(Z - 9, ee - 4, 3, 5, "#111e32"), Q(Z - 3, ee - 3, 5, 9, "#111e32"), Q(Z + 9, ee, 3, 2, "#ffeed5"), Y % 1.8 < 0.24 && (Q(Z - 10, ee - 5, 3, 3, "#ff5037"), k(Z - 9, ee - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function te(Y) {
    const ae = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), f && le(Y, ae), ae || p(Y, 0), b(Y, ae);
    for (let Z = 0; Z < 17; Z++) {
      const ee = 739 + Math.sin(Z * 0.27 - Y * 3) * Z * 0.42;
      Q(208 - Z * 2, ee, 2, 12 - Z * 0.6, ae ? "#cc2716" : "#b92114"), Q(208 - Z * 2, ee, 2, 2, "#ff4627");
    }
    if (ae) {
      A(Y);
      for (let Z = 0; Z < 5; Z++) {
        const ee = (Y * 38 + 710 + Z * 25) % 1800, ie = 145 + Math.abs(Z - 2) * 12, ve = Math.sin(Y * 6 + Z) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(ee - 8, ie + ve), o.lineTo(ee, ie), o.lineTo(ee + 8, ie + ve), o.stroke(), o.lineWidth = 1;
      }
    } else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(Y * 2.4) + 0.08 * Math.sin(Y * 13), k(1474, 350, 124, "#ff301642");
      for (let Z = 0; Z < 10; Z++) {
        const ee = 745 + Z * 76, ie = 741 + (ee - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(Y * 3 + Z * 1.7), Q(ee, ie, 7, 5, "#ffc496"), Q(ee - 2, ie + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(Y * 2.3), k(307, 627, 32, "#ff472f"), k(1233, 29, 18, "#ff4828"), o.globalAlpha = 1, p(Y, 1);
    }
  }
  function se(Y) {
    Y - _ >= 30 && (L += Math.min(Y - _, 90) / 1e3 * (f ? 1 : 0.5), _ = Y, te(L)), D = requestAnimationFrame(se);
  }
  function re() {
    cancelAnimationFrame(D);
    const Y = N || v.matches || !z || document.hidden;
    te(L), _ = performance.now(), Y || (D = requestAnimationFrame(se));
  }
  const F = new IntersectionObserver(([Y]) => {
    z = Y.isIntersecting, re();
  });
  F.observe(s);
  const K = new MutationObserver(re);
  return K.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", re), v.addEventListener("change", re), re(), { pause(Y) {
    N = Y, re();
  }, dispose() {
    cancelAnimationFrame(D), F.disconnect(), K.disconnect(), document.removeEventListener("visibilitychange", re), v.removeEventListener("change", re);
  } };
}
var By = nv();
function Pr(s) {
  const f = (s % 24 + 24) % 24;
  return f >= 5 && f < 8 ? "sunrise" : f >= 8 && f < 17 ? "day" : f >= 17 && f < 19 ? "sunset" : "night";
}
function iv(s) {
  try {
    return localStorage.getItem("codekar:" + s);
  } catch {
    return null;
  }
}
const lc = Pr((/* @__PURE__ */ new Date()).getHours()), ic = iv("theme");
let Si = ic === "light" ? "light" : ic === "dark" || lc === "night" ? "dark" : "light", uv = ic === "light" ? lc === "night" ? "day" : lc : ic === "dark" ? "night" : lc;
const eo = /* @__PURE__ */ new Set();
function cv(s) {
  return eo.add(s), () => eo.delete(s);
}
function sv() {
  return w.useSyncExternalStore(cv, () => Si);
}
function Ly() {
  return w.useSyncExternalStore(cv, () => uv);
}
function Yy() {
  const s = sv(), f = Ly(), [h, o] = w.useState(() => iv("dissolve") !== "false"), v = w.useRef(!1);
  w.useLayoutEffect(() => {
    document.documentElement.dataset.theme = s, document.documentElement.dataset.phase = f;
    try {
      localStorage.setItem("codekar:dissolve", String(h));
    } catch {
    }
  }, [s, f, h]);
  async function N(z) {
    if (v.current) return;
    const D = () => {
      Si = Si === "light" ? "dark" : "light", uv = Si === "dark" ? "night" : Pr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : Pr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", Si);
      } catch {
      }
      eo.forEach((C) => C());
    };
    if (!h || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      D();
      return;
    }
    v.current = !0;
    const _ = qy(z.getBoundingClientRect()), L = document.startViewTransition(() => By.flushSync(D));
    try {
      await L.ready, document.documentElement.animate(_, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await L.finished;
      } finally {
        v.current = !1;
      }
    }
  }
  return [s, N, h, o];
}
function qy(s) {
  const f = innerWidth, h = innerHeight, o = Math.max(18, Math.ceil(Math.max(f, h) / 52)), v = s.left + s.width / 2, N = s.top + s.height / 2, z = Math.hypot(Math.max(v, f - v), Math.max(N, h - N)), D = 26, _ = Array.from(
    { length: Math.ceil(h / o) },
    (L, C) => Array.from({ length: Math.ceil(f / o) }, (p, A) => {
      const B = Math.hypot(
        (A + 0.5) * o - v,
        (C + 0.5) * o - N
      );
      return Math.min(1, 0.74 * B / z + 0.26 * Math.random());
    })
  );
  return Array.from({ length: D + 1 }, (L, C) => {
    let p = "M0 0Z";
    return _.forEach((A, B) => {
      let Q = -1;
      for (let k = 0; k <= A.length; k++)
        k < A.length && A[k] <= C / D ? Q < 0 && (Q = k) : Q >= 0 && (p += "M" + Q * o + " " + B * o + "H" + k * o + "v" + o + "H" + Q * o + "Z", Q = -1);
    }), { clipPath: 'path("' + p + '")', easing: "steps(1, end)" };
  });
}
const Vh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function rv({
  home: s,
  paused: f,
  toggle: h
}) {
  const o = sv(), v = w.useRef(null), N = w.useRef(null), [z, D] = w.useState(0), [_, L, C] = Vh[z % Vh.length];
  w.useEffect(() => {
    const A = Hy(v.current, s, D);
    return N.current = A, () => {
      A.dispose(), N.current = null;
    };
  }, [s]), w.useEffect(() => N.current?.pause(f), [f]);
  const p = f ? "Play animation" : "Pause animation";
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
      /* @__PURE__ */ u.jsx("canvas", { ref: v, id: "world", width: "1672", height: "941" })
    ] }),
    s && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + _, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      L,
      " · ",
      C
    ] }, z) }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": p,
        title: p,
        onClick: h,
        children: f ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Zh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Gy({ paused: s }) {
  const [f, h] = w.useState(0), [o, v] = w.useState(!1);
  return w.useEffect(() => {
    if (s) return;
    const N = matchMedia("(prefers-reduced-motion: reduce)");
    let z;
    const D = window.setInterval(() => {
      document.hidden || N.matches || (v(!0), z = window.setTimeout(() => {
        N.matches || h((_) => (_ + 1) % Zh.length), v(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(D), clearTimeout(z), v(!1);
    };
  }, [s]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: Zh[f] });
}
let Ta = "", ji = "", no = 0, ov, fv;
function dv() {
  Ta && (cc(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= no && dv();
}
function Qy(s) {
  try {
    const f = s.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: h } = JSON.parse(atob(f));
    if (Number.isSafeInteger(h) && h * 1e3 > Date.now()) return h * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function cc() {
  clearTimeout(ov), clearTimeout(fv), no = 0, Ta = "", ji = "";
}
async function Nl(s, f, h = !0, o = "") {
  h && Ea();
  const v = Ta, N = { Accept: "application/json, text/plain" };
  if (h) {
    if (!v) throw Error("Log in to continue.");
    N.Authorization = "Bearer " + v;
  }
  o && (N["X-Demo"] = o), f && (N["Content-Type"] = "application/json");
  let z;
  try {
    z = await fetch("/api/" + s, {
      method: f ? "POST" : "GET",
      body: JSON.stringify(f),
      headers: N,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(s === "arena" && f?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(s === "arena" ? "Local arena unavailable." : f && h ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (h && v !== Ta) throw Error("Session changed.");
  if (!z.ok)
    throw h && z.status === 401 && dv(), Error({
      400: "Check the fields and try again.",
      401: h ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[z.status] || "The server could not complete this request.");
  if (s === "auth/logout") return;
  if (f && s !== "auth/login" && s !== "arena") {
    if (z.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!z.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let D;
  try {
    D = await z.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (h && v !== Ta) throw Error("Session changed.");
  return D;
}
async function Xy(s, f) {
  const h = await Nl("arena", s, !f, f);
  if (h.error) throw Error(h.error);
  return h;
}
async function mv(s, f, h = () => !0) {
  const o = await Nl("auth/login", { username: s, password: f }, !1);
  if (typeof o?.token != "string" || typeof o.username != "string" || !o.username)
    throw Error("Incomplete login response.");
  if (!h()) return;
  const v = Qy(o.token);
  cc(), no = v;
  const N = v - Date.now();
  ov = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, N - 12e4)), fv = setTimeout(Ea, N + 10), Ta = o.token, ji = o.username;
}
const hv = (s) => Nl("auth/register", s, !1), vv = () => Nl("auth/logout", {});
function sc(s) {
  if (!s) throw Error("Unexpected data from CodeKar. Try again.");
}
const gv = (s) => Number.isSafeInteger(s) && s > 0, yv = (s) => Ei(s?.slug) && typeof s.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(s.difficulty);
async function Vy() {
  const s = await Nl("problems");
  return sc(Array.isArray(s) && s.every(yv)), s;
}
async function Zy() {
  const s = await Nl("users/me/submissions");
  return sc(Array.isArray(s) && s.every((f) => gv(f?.id) && typeof f.language == "string" && typeof f.verdict == "string")), s;
}
async function Ky(s) {
  if (!gv(s)) throw Error("Invalid submission.");
  const f = await Nl("submissions/" + s);
  return sc(f?.id === s && Ei(f.problemSlug) && typeof f.code == "string"), f;
}
function Ei(s) {
  return typeof s == "string" && /^[a-z0-9-]{1,220}$/i.test(s);
}
async function Jy(s) {
  if (!Ei(s)) throw Error("Invalid problem link.");
  const f = await Nl("problems/" + s);
  return sc(yv(f) && f.slug === s && typeof f.statement == "string"), f;
}
async function ky(s, f, h) {
  if (!Ei(s)) throw Error("Invalid problem.");
  await Nl("problems/" + s + "/submissions", { language: f, code: h });
}
const Fy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Xy,
  checkExpiry: Ea,
  clearSession: cc,
  history: Zy,
  listProblems: Vy,
  login: mv,
  logout: vv,
  problem: Jy,
  register: hv,
  submission: Ky,
  submit: ky,
  get username() {
    return ji;
  },
  validSlug: Ei
}, Symbol.toStringTag, { value: "Module" })), ac = document.documentElement.dataset.preview === "true";
function Wy({ motion: s }) {
  return /* @__PURE__ */ u.jsxs("section", { className: s.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(rv, { home: !0, ...s }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Gy, { paused: s.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: ac ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function $y({
  signup: s,
  motion: f,
  notice: h,
  done: o
}) {
  const [v, N] = w.useState(!1), [z, D] = w.useState(!1), [_, L] = w.useState(h), C = w.useRef(!0);
  w.useEffect(
    () => () => {
      C.current = !1;
    },
    []
  );
  async function p(A) {
    if (A.preventDefault(), v || ac) return;
    const B = Object.fromEntries(new FormData(A.currentTarget)), Q = String(B.password);
    if (!Q.trim() || Q.length < 8 || Q.length > 24 || new TextEncoder().encode(Q).length > 72) {
      L(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), A.currentTarget.querySelector("#password")?.focus();
      return;
    }
    N(!0), L("");
    try {
      s ? await hv(B) : await mv(B.username, Q, () => C.current), C.current && o(s);
    } catch (k) {
      C.current && L(String(k));
    } finally {
      C.current && N(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(rv, { home: !1, ...f }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: s ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: ac ? "Sign-in is unavailable on this preview. Continue as a guest." : s ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: p, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: ac || v, children: [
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
                type: z ? "text" : "password",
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
                onClick: () => D(!z),
                "aria-label": z ? "Hide password" : "Show password",
                children: z ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: v ? "Please wait…" : s ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: _ })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: s ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: s ? "#login" : "#signup", children: s ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Iy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Py({
  page: s,
  session: f
}) {
  const [h, o] = w.useState(!1);
  w.useEffect(() => o(!1), [f.username, f.guest]);
  const [v, N] = w.useState(
    null
  ), [z, D, _, L] = Yy(), C = w.useRef(null), p = w.useRef(null), A = w.useRef(null), B = w.useRef(null), [Q, k] = w.useState({
    x: 0,
    visible: !1
  }), { username: I, guest: b, onLogout: le } = f, te = v === "profile" || v === "settings", se = s === "studio" ? "problems" : s, re = () => N(null);
  return w.useEffect(re, [s, I]), w.useLayoutEffect(() => {
    const F = p.current;
    if (!F) return;
    const K = () => {
      const ae = F.querySelector(
        'a[aria-current="page"]'
      );
      if (!ae || F.offsetParent === null) {
        k((ee) => ee.visible ? { x: 0, visible: !1 } : ee);
        return;
      }
      const Z = Math.round(ae.offsetLeft + ae.offsetWidth / 2);
      k({ x: Z, visible: !0 });
    };
    K();
    const Y = new ResizeObserver(K);
    return Y.observe(F), () => Y.disconnect();
  }, [se]), w.useEffect(() => {
    if (!v) return;
    function F(ae) {
      C.current?.contains(ae.target) || re();
    }
    function K(ae) {
      ae.key === "Escape" && (re(), (v === "mobile" ? A : B).current?.focus());
    }
    const Y = matchMedia("(max-width: 1020px)");
    return Y.addEventListener("change", re), document.addEventListener("pointerdown", F), document.addEventListener("focusin", F), document.addEventListener("keydown", K), () => {
      Y.removeEventListener("change", re), document.removeEventListener("pointerdown", F), document.removeEventListener("focusin", F), document.removeEventListener("keydown", K);
    };
  }, [v]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: C,
      "aria-label": "Main",
      onClick: (F) => {
        F.target instanceof Element && F.target.closest("a") && re();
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
            "aria-expanded": v === "mobile",
            onClick: () => N(v === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx(
              "path",
              {
                d: v === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            id: "destinations",
            ref: p,
            className: "links",
            "data-open": v === "mobile",
            children: [
              Iy.map(([F, K]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + F,
                  "aria-current": se === F ? "page" : void 0,
                  children: K
                },
                F
              )),
              /* @__PURE__ */ u.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": Q.visible,
                  style: { transform: `translateX(${Q.x}px)` },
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
              "aria-label": "Switch to " + (z === "dark" ? "light" : "dark") + " mode",
              onClick: (F) => {
                re(), D(F.currentTarget);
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
              ref: B,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (I || "signed out"),
              "aria-expanded": te,
              "aria-controls": "profile-panel",
              onClick: () => N(te ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: b ? "Guest" : I || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !te, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": s === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !I && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": v === "settings",
                onClick: () => N(v === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true", children: v === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ u.jsxs("div", { id: "preferences", hidden: v !== "settings", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: _,
                    onChange: (F) => L(F.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              I && /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: h,
                    onChange: (F) => o(F.target.checked)
                  }
                ),
                " ",
                "Clear my drafts, bookmarks and revision queue on explicit logout"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!I || b) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !I && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            I && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  re(), le(h);
                },
                children: b ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Kh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function ep({
  trigger: s,
  paused: f
}) {
  const h = w.useRef(null);
  return w.useEffect(() => {
    if (!s || f) return;
    const o = matchMedia("(prefers-reduced-motion: reduce)");
    if (o.matches) return;
    const v = h.current;
    if (!v) return;
    const N = v.getContext("2d");
    if (!N) return;
    const z = () => {
      v.width = window.innerWidth, v.height = window.innerHeight;
    };
    z(), window.addEventListener("resize", z);
    const D = [], _ = 5;
    for (let A = 0; A < _; A++) {
      const B = v.width * (0.2 + 0.6 * Math.random()), Q = v.height * (0.18 + 0.35 * Math.random()), k = Kh[A % Kh.length];
      for (let I = 0; I < 24; I++) {
        const b = Math.PI * 2 * I / 24 + (Math.random() - 0.5) * 0.2, le = 2.2 + Math.random() * 4.2;
        D.push({
          x: B,
          y: Q,
          vx: Math.cos(b) * le,
          vy: Math.sin(b) * le - 1,
          color: k,
          life: 1 + A * 0.14
        });
      }
    }
    let L = 0, C = performance.now();
    function p(A) {
      if (f || o.matches) {
        N.clearRect(0, 0, v.width, v.height);
        return;
      }
      const B = Math.min(0.05, (A - C) / 1e3);
      C = A, N.clearRect(0, 0, v.width, v.height);
      let Q = !1;
      for (const k of D) {
        if (k.life > 1) {
          k.life -= B, Q = !0;
          continue;
        }
        k.life <= 0 || (Q = !0, k.x += k.vx * 60 * B, k.y += k.vy * 60 * B, k.vy += 4.5 * B, k.life -= B * 0.72, N.globalAlpha = Math.max(0, Math.min(1, k.life)), N.fillStyle = k.color, N.fillRect(Math.round(k.x / 3) * 3, Math.round(k.y / 3) * 3, 4, 4));
      }
      N.globalAlpha = 1, Q ? L = requestAnimationFrame(p) : N.clearRect(0, 0, v.width, v.height);
    }
    return L = requestAnimationFrame(p), () => {
      cancelAnimationFrame(L), window.removeEventListener("resize", z), N.clearRect(0, 0, v.width, v.height);
    };
  }, [s, f]), !s || f ? null : /* @__PURE__ */ u.jsx(
    "canvas",
    {
      ref: h,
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
function tp({ route: s, label: f }) {
  const h = w.useRef(s), [o, v] = w.useState(!1);
  return w.useEffect(() => {
    if (h.current === s || (h.current = s, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    v(!0);
    const N = window.setTimeout(() => v(!1), 420);
    return () => clearTimeout(N);
  }, [s]), o ? /* @__PURE__ */ u.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("div", { className: "door left" }),
    /* @__PURE__ */ u.jsx("div", { className: "door right" }),
    /* @__PURE__ */ u.jsx("span", { className: "door-sign", children: f })
  ] }) : null;
}
function Ni({ label: s, title: f }) {
  return /* @__PURE__ */ u.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: s }),
    /* @__PURE__ */ u.jsx("h1", { children: f })
  ] });
}
const Jh = /* @__PURE__ */ new Set([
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
]), pv = {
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
}, bi = [3, 7, 30];
function io(s = /* @__PURE__ */ new Date()) {
  const f = s.getFullYear(), h = String(s.getMonth() + 1).padStart(2, "0"), o = String(s.getDate()).padStart(2, "0");
  return `${f}-${h}-${o}`;
}
function il(s, f) {
  const [h, o, v] = s.split("-").map(Number), N = new Date(Date.UTC(h, o - 1, v + f)), z = N.getUTCFullYear(), D = String(N.getUTCMonth() + 1).padStart(2, "0"), _ = String(N.getUTCDate()).padStart(2, "0");
  return `${z}-${D}-${_}`;
}
function bv(s) {
  return "codekar:revision:" + s;
}
function xv(s) {
  try {
    const f = localStorage.getItem(bv(s));
    if (!f) return {};
    const h = JSON.parse(f);
    if (!h || typeof h != "object" || Array.isArray(h))
      return {};
    const o = {};
    for (const [v, N] of Object.entries(h)) {
      if (!N || typeof N != "object") continue;
      const z = N;
      (z.stage === 0 || z.stage === 1 || z.stage === 2 || z.stage === 3) && typeof z.dueDate == "string" && /^\d{4}-\d{2}-\d{2}$/.test(z.dueDate) && typeof z.lastReviewed == "string" && (o[v] = {
        slug: v,
        stage: z.stage,
        dueDate: z.dueDate,
        lastReviewed: z.lastReviewed
      });
    }
    return o;
  } catch {
    return {};
  }
}
function lp(s, f) {
  try {
    return localStorage.setItem(bv(s), JSON.stringify(f)), !0;
  } catch {
    return !1;
  }
}
function ap(s, f, h, o = io()) {
  const v = s[f];
  return v ? v.stage === 3 ? h ? s : {
    ...s,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: il(o, bi[0]),
      lastReviewed: o
    }
  } : h && o < v.dueDate ? s : h ? v.stage === 0 ? {
    ...s,
    [f]: {
      slug: f,
      stage: 1,
      dueDate: il(o, bi[1]),
      lastReviewed: o
    }
  } : v.stage === 1 ? {
    ...s,
    [f]: {
      slug: f,
      stage: 2,
      dueDate: il(o, bi[2]),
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
      dueDate: il(o, bi[0]),
      lastReviewed: o
    }
  } : h ? {
    ...s,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: il(o, bi[0]),
      lastReviewed: o
    }
  } : s;
}
function np(s = io()) {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: s,
      lastReviewed: il(s, -3)
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: il(s, 2),
      lastReviewed: il(s, -5)
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: il(s, 12),
      lastReviewed: il(s, -18)
    }
  };
}
const xi = (s) => s && s[0].toUpperCase() + s.slice(1).toLowerCase();
function ip(s) {
  try {
    const f = localStorage.getItem(s);
    return new Set(f ? JSON.parse(f) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function kh(s, f) {
  try {
    localStorage.setItem(Pl(f, "last"), s);
  } catch {
  }
}
function up(s) {
  try {
    return localStorage.getItem(Pl(s, "last"));
  } catch {
    return null;
  }
}
function cp({
  rows: s,
  guest: f,
  ready: h,
  user: o = ""
}) {
  const v = f ? "guest" : "account:" + o, [N, z] = w.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [D, _] = w.useState(""), [L, C] = w.useState("Number"), [p, A] = w.useState(
    () => ip(Pl(v, "bookmarks"))
  ), [B, Q] = w.useState(null), [k, I] = w.useState({}), b = (y) => {
    A((X) => {
      const oe = new Set(X);
      oe.has(y) ? oe.delete(y) : oe.add(y);
      try {
        localStorage.setItem(
          Pl(v, "bookmarks"),
          JSON.stringify([...oe])
        );
      } catch {
      }
      return oe;
    });
  }, le = (y, X = !1) => {
    kh(y, v);
    try {
      X ? sessionStorage.setItem(Pl(v, "review"), y) : sessionStorage.removeItem(Pl(v, "review"));
    } catch {
    }
    location.hash = "problem/" + y;
  }, te = io(), se = w.useMemo(
    () => f ? np(te) : xv("account:" + o),
    [f, o, te]
  ), re = Object.values(se).filter((y) => y.stage < 3 && y.dueDate <= te).map((y) => ({
    ...y,
    title: s.find((X) => X.slug === y.slug)?.title || y.slug
  })), F = Object.values(se).filter((y) => y.stage < 3 && y.dueDate > te).sort((y, X) => y.dueDate.localeCompare(X.dueDate)).slice(0, 4).map((y) => ({
    ...y,
    title: s.find((X) => X.slug === y.slug)?.title || y.slug
  })), K = Object.values(se).filter(
    (y) => y.stage === 3
  ).length, Y = w.useMemo(() => [...new Set(s.map((y) => y.topic))], [s]), ae = w.useMemo(
    () => [...new Set(s.map((y) => y.status))],
    [s]
  ), Z = ["EASY", "MEDIUM", "HARD"], ee = s.map((y, X) => ({ ...y, n: X + 1 })).filter((y) => D === "start" && !Jh.has(y.slug) ? !1 : y.title.toLowerCase().includes(N.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (X) => !N[X] || y[X] === N[X]
  ));
  L === "Title" && ee.sort((y, X) => y.title.localeCompare(X.title)), L === "Difficulty" && ee.sort(
    (y, X) => Z.indexOf(y.difficulty) - Z.indexOf(X.difficulty)
  ), L === "Bookmarked" && ee.sort(
    (y, X) => Number(p.has(X.slug)) - Number(p.has(y.slug))
  );
  const ie = (y) => y.filter((X) => X.status === "Solved").length, ve = s.filter((y) => Jh.has(y.slug)), P = s.length ? Math.floor(Date.now() / 864e5) % s.length : 0, G = s[P], M = up(v), R = s.find((y) => y.slug === M) || s[0], V = Object.entries(N).filter(([, y]) => !!y);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: f ? "Guest mode · Sample progress (not graded)" : h ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "quick-card revision-card", children: [
          /* @__PURE__ */ u.jsxs("small", { children: [
            f ? "Revision queue · Sample" : "Revision queue",
            K > 0 ? ` · ${K} mastered` : ""
          ] }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            "Due today (",
            re.length,
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "revision-links", children: [
            re.length > 0 ? re.slice(0, 2).map((y) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: "revision-btn",
                onClick: () => le(y.slug, !0),
                children: [
                  "Review ",
                  y.title,
                  " →"
                ]
              },
              y.slug
            )) : /* @__PURE__ */ u.jsx("span", { className: "quick-muted", children: "Nothing due today" }),
            F.length > 0 && /* @__PURE__ */ u.jsxs("span", { className: "quick-muted", children: [
              "Next:",
              " ",
              F.slice(0, 2).map((y) => `${y.title} (${y.dueDate.slice(5)})`).join(", ")
            ] })
          ] })
        ] }),
        G && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => le(G.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: G.title }),
              /* @__PURE__ */ u.jsx("span", { className: G.difficulty, children: xi(G.difficulty) })
            ]
          }
        ),
        R && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => le(R.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Continue where you left off" }),
              /* @__PURE__ */ u.jsx("strong", { children: R.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: "Resume →" })
            ]
          }
        ),
        s.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => le(s[Math.floor(Math.random() * s.length)].slug),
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
              onClick: () => _(D === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    ve.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ie(ve),
                    "/",
                    ve.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, ve.length),
                    value: ie(ve)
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
              onClick: () => _(D === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    s.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ie(s),
                    "/",
                    s.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, s.length),
                    value: ie(s)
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
              className: N.topic === "" ? "topic-btn active" : "topic-btn",
              onClick: () => z({ ...N, topic: "" }),
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "All topics" }),
                /* @__PURE__ */ u.jsx("small", { children: s.length })
              ]
            }
          ) }),
          Y.map((y) => {
            const X = s.filter((oe) => oe.topic === y).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: N.topic === y ? "topic-btn active" : "topic-btn",
                onClick: () => z({ ...N, topic: N.topic === y ? "" : y }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: y }),
                  /* @__PURE__ */ u.jsx("small", { children: X })
                ]
              }
            ) }, y);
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
              value: N.query,
              onChange: (y) => z({ ...N, query: y.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: N.topic,
              onChange: (y) => z({ ...N, topic: y.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                Y.map((y) => /* @__PURE__ */ u.jsx("option", { value: y, children: y }, y))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: N.difficulty,
              onChange: (y) => z({ ...N, difficulty: y.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                Z.map((y) => /* @__PURE__ */ u.jsx("option", { value: y, children: xi(y) }, y))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !h,
              value: N.status,
              onChange: (y) => z({ ...N, status: y.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                ae.map((y) => /* @__PURE__ */ u.jsx("option", { value: y, children: y }, y))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: L,
              onChange: (y) => C(y.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((y) => /* @__PURE__ */ u.jsx("option", { children: y }, y))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            ee.length,
            " of ",
            s.length,
            " problems"
          ] }),
          D && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => _(""),
              children: [
                D === "start" ? "Start here (10)" : "Interview basics (25)",
                " ",
                "×"
              ]
            }
          ),
          V.map(([y, X]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => z({ ...N, [y]: "" }),
              children: [
                y === "difficulty" ? xi(X) : X,
                " ×"
              ]
            },
            y
          )),
          (V.length > 0 || D) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                z({ query: "", topic: "", difficulty: "", status: "" }), _("");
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
          /* @__PURE__ */ u.jsx("tbody", { children: ee.map((y) => {
            const X = B === y.slug, oe = pv[y.slug], ue = k[y.slug] ?? 0, ye = p.has(y.slug);
            return /* @__PURE__ */ u.jsxs(w.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: X ? "practice-row selected" : "practice-row",
                  onClick: () => le(y.slug),
                  children: [
                    /* @__PURE__ */ u.jsx(
                      "td",
                      {
                        className: "col-status",
                        "aria-label": y.status,
                        title: y.status,
                        children: /* @__PURE__ */ u.jsx(
                          "span",
                          {
                            className: y.status === "Solved" ? "status-dot solved" : y.status === "Attempted" ? "status-dot tried" : "status-dot",
                            children: y.status === "Solved" ? "✓" : y.status === "Attempted" ? "◐" : "○"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ u.jsx("td", { className: "col-title", children: /* @__PURE__ */ u.jsxs("div", { className: "row-title-cell", children: [
                      /* @__PURE__ */ u.jsxs("span", { className: "row-num", children: [
                        y.n,
                        "."
                      ] }),
                      /* @__PURE__ */ u.jsx(
                        "a",
                        {
                          href: "#problem/" + y.slug,
                          onClick: (m) => {
                            m.stopPropagation(), kh(y.slug, v);
                            try {
                              sessionStorage.removeItem(
                                Pl(v, "review")
                              );
                            } catch {
                            }
                          },
                          children: y.title
                        }
                      ),
                      oe && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": X,
                          onClick: (m) => {
                            m.stopPropagation(), Q(X ? null : y.slug);
                          },
                          children: X ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: y.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: y.difficulty, children: xi(y.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: ye ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": ye ? `Remove bookmark for ${y.title}` : `Bookmark ${y.title}`,
                        "aria-pressed": ye,
                        onClick: (m) => {
                          m.stopPropagation(), b(y.slug);
                        },
                        children: ye ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              X && oe && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => I((m) => ({
                        ...m,
                        [y.slug]: Math.max(1, ue)
                      })),
                      children: ue >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => I((m) => ({
                        ...m,
                        [y.slug]: Math.max(2, ue)
                      })),
                      children: ue >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => I((m) => ({
                        ...m,
                        [y.slug]: 3
                      })),
                      children: ue >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                ue >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  oe.hint1
                ] }),
                ue >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  oe.hint2
                ] }),
                ue >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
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
            ] }, y.slug);
          }) })
        ] }) }),
        !ee.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: s.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: f ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            ie(s),
            " / ",
            s.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          Z.map((y) => {
            const X = s.filter((ue) => ue.difficulty === y), oe = ie(X);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: y, children: xi(y) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, X.length), value: oe }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                oe,
                "/",
                X.length
              ] })
            ] }, y);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          Y.map((y) => {
            const X = s.filter((ue) => ue.topic === y), oe = ie(X);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: y }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, X.length), value: oe }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                oe,
                "/",
                X.length
              ] })
            ] }, y);
          })
        ] })
      ] })
    ] })
  ] });
}
function Sv({ api: s, slug: f }) {
  const [h, o] = w.useState(""), [v, N] = w.useState(""), [z, D] = w.useState(""), [_, L] = w.useState(), [C, p] = w.useState(), [A, B] = w.useState(""), [Q, k] = w.useState(0);
  if (w.useEffect(() => {
    let b = !0;
    async function le() {
      const te = (await s.history()).slice().sort((re, F) => F.id - re.id), se = [];
      for (let re = 0; re < te.length; re += 4) {
        if (!b) return;
        const F = await Promise.all(
          te.slice(re, re + 4).map(async (K) => K.problemSlug && K.code !== void 0 ? K : { ...K, ...await s.submission(K.id) })
        );
        se.push(...F.filter((K) => !f || K.problemSlug === f)), b && se.length && p([...se]);
      }
      b && p(se);
    }
    return le().catch((te) => {
      b && B(te.message);
    }), () => {
      b = !1;
    };
  }, [s, f, Q]), A)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      A,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            B(""), k(Q + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!C) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const I = C.filter(
    (b) => (!h || b.language === h) && (!v || b.verdict === v) && b.problemSlug?.replaceAll("-", " ").toLowerCase().includes(z.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !f && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: z,
          onChange: (b) => D(b.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: h,
          onChange: (b) => o(b.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(C.map((b) => b.language))].map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: nc[b]?.[0] || b }, b))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: v,
          onChange: (b) => N(b.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(C.map((b) => b.verdict))].map((b) => /* @__PURE__ */ u.jsx("option", { children: b }, b))
          ]
        }
      )
    ] }),
    I.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: I.map((b) => /* @__PURE__ */ u.jsxs(w.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": b.id === _,
              onClick: () => L(_ === b.id ? void 0 : b.id),
              children: [
                "#",
                b.id,
                " ",
                b.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: nc[b.language]?.[0] || b.language }),
          /* @__PURE__ */ u.jsx("td", { children: b.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: b.createdAt ? new Date(b.createdAt).toLocaleString() : "—" })
        ] }),
        b.id === _ && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + b.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: b.code })
        ] }) })
      ] }, b.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      C.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
let Fh;
function sp() {
  return Fh ??= new Promise((s, f) => {
    const h = document.createElement("link");
    h.rel = "stylesheet", h.href = "assets/monaco.css", h.onload = () => s(), h.onerror = () => {
      Fh = void 0, h.remove(), f(Error("Styles unavailable"));
    }, document.head.append(h);
  });
}
function rp({
  lang: s,
  language: f,
  slug: h,
  full: o,
  expand: v,
  busy: N,
  code: z,
  edit: D,
  initial: _,
  current: L,
  reviewCopy: C,
  switchDraft: p,
  notify: A
}) {
  const B = w.useRef(null), Q = w.useRef(D);
  Q.current = D;
  const [k, I] = w.useState(!1), b = w.useRef(null), le = w.useRef(null);
  w.useEffect(() => {
    let se = !0, re;
    const F = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        F
      ),
      sp(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([K]) => {
      if (!se) return;
      const Y = K.mount(
        b.current,
        L.current,
        s,
        (ae) => Q.current(ae),
        () => le.current?.click()
      );
      B.current = Y.set, re = Y.dispose, I(!0);
    }).catch(() => {
      se && A("Basic editor active. Download and submit still work.");
    }), () => {
      se = !1, B.current = null, re?.();
    };
  }, []);
  const te = nc[s][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: N,
          "aria-label": "Programming language",
          value: s,
          onChange: (se) => f(se.target.value),
          children: Object.entries(nc).map(([se, re]) => /* @__PURE__ */ u.jsx("option", { value: se, children: re[0] }, se))
        }
      ),
      p && /* @__PURE__ */ u.jsx("button", { className: "action", disabled: N, onClick: p, children: C ? "Restore original draft" : "Open review draft" }),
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
                await navigator.clipboard.writeText(z), A("Code copied.");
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
              confirm("Replace this draft with starter code?") && (D(_()), B.current?.(_()));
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
              se.download = h + "." + te, se.href = URL.createObjectURL(
                new Blob([z], { type: "text/plain" })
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
            "aria-label": o ? "Exit fullscreen" : "Fullscreen editor",
            title: o ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": o,
            onClick: () => v(!o),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: o ? /* @__PURE__ */ u.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ u.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { ref: b, id: "monaco", hidden: !k }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: k,
        "aria-label": "Solution",
        spellCheck: !1,
        value: z,
        maxLength: 5e4,
        onChange: (se) => D(se.target.value)
      }
    )
  ] });
}
function op({
  outcome: s,
  message: f,
  guest: h
}) {
  return /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
    s?.verdict && /* @__PURE__ */ u.jsx(
      "span",
      {
        className: "verdict-pill " + (s.verdict === "ACCEPTED" ? "pass" : "fail"),
        children: s.verdict.replaceAll("_", " ")
      }
    ),
    /* @__PURE__ */ u.jsx("p", { role: "status", id: "result", children: f }),
    s?.ms !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "runtime-pill", children: [
      "Local JS evaluation · ",
      s.ms.toFixed(2),
      " ms"
    ] }),
    s?.output !== void 0 && /* @__PURE__ */ u.jsx("div", { className: "case-grid", children: [
      ["Input", s.input],
      ["Your output", s.output],
      ["Expected", s.expected]
    ].map(
      ([o, v]) => v !== void 0 && /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "kicker", children: o }),
        /* @__PURE__ */ u.jsx("pre", { children: v })
      ] }, o)
    ) }),
    h && /* @__PURE__ */ u.jsxs("div", { className: "signal-track guest", "aria-label": "Ungraded preview", children: [
      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((o) => /* @__PURE__ */ u.jsx("span", { className: "signal-lamp grey" }, o)) }),
      /* @__PURE__ */ u.jsx("span", { children: "Guest attempts are ungraded." })
    ] }),
    s?.total !== void 0 && s.passed !== void 0 && s.total > 0 && /* @__PURE__ */ u.jsxs("div", { className: "signal-track", children: [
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
          max: s.total,
          value: s.passed
        }
      ),
      /* @__PURE__ */ u.jsxs("span", { children: [
        s.passed,
        " passed · ",
        s.total - s.passed,
        " ",
        "remaining. Individual results unavailable."
      ] })
    ] })
  ] });
}
const fp = [
  "two-sum",
  "peak-profit",
  "max-streak",
  "binary-locate",
  "bracket-balance"
];
function dp(s, f) {
  if (s.length > 5e4) throw Error("Use at most 50,000 characters.");
  let h;
  try {
    h = JSON.parse(s);
  } catch {
    throw Error("Enter a JSON array of arguments.");
  }
  if (!Array.isArray(h) || h.length !== f)
    throw Error("Expected " + f + " arguments in a JSON array.");
  return h;
}
function mp(s, f) {
  return new Promise((h, o) => {
    const v = new Worker("assets/localRun.js", { type: "module" }), N = () => D(() => o(Error("Run cancelled."))), z = window.setTimeout(
      () => D(() => o(Error("Local run timed out."))),
      s.benchmark ? 12e3 : 5e3
    );
    function D(_) {
      clearTimeout(z), f.removeEventListener("abort", N), v.terminate(), _();
    }
    if (v.onerror = () => D(() => o(Error("Could not load the local runner."))), v.onmessage = ({ data: _ }) => D(() => _.error ? o(Error(_.error)) : h(_)), f.aborted) return N();
    f.addEventListener("abort", N), v.postMessage(s);
  });
}
function hp({
  job: s,
  slug: f,
  guest: h,
  lang: o
}) {
  const v = s.measurement, N = s.action === "speed", z = s.outcome?.verdict === "ACCEPTED";
  return /* @__PURE__ */ u.jsx("div", { className: "case-box speed-box", children: h || document.documentElement.dataset.preview === "true" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check requires a signed-in local account." }) : o !== "JS" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check supports JavaScript only." }) : fp.includes(f) ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "speed-head", children: [
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "action",
          disabled: !!s.action || !z,
          onClick: () => s.execute("speed"),
          children: N ? "Measuring…" : "Run speed check"
        }
      ),
      !z && /* @__PURE__ */ u.jsx("small", { children: "Submit this version and pass all tests first." }),
      v?.estimate && /* @__PURE__ */ u.jsx("span", { className: "runtime-pill", children: v.estimate })
    ] }),
    /* @__PURE__ */ u.jsx("p", { children: "Median of three local JavaScript evaluations after warm-up. Includes parsing, excludes network time." }),
    s.error && /* @__PURE__ */ u.jsx("p", { role: "alert", children: s.error }),
    v?.points && v.points.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "speed-grid", children: [
      /* @__PURE__ */ u.jsx(vp, { points: v.points }),
      /* @__PURE__ */ u.jsxs("table", { className: "speed-table", children: [
        /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { children: "Size" }),
          /* @__PURE__ */ u.jsx("th", { children: "Median (ms)" }),
          /* @__PURE__ */ u.jsx("th", { children: "Status" })
        ] }) }),
        /* @__PURE__ */ u.jsx("tbody", { children: v.points.map((D) => /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: D.size.toLocaleString() }),
          /* @__PURE__ */ u.jsx("td", { children: D.ms === null ? "—" : D.ms }),
          /* @__PURE__ */ u.jsx("td", { children: D.status })
        ] }, D.size)) })
      ] })
    ] })
  ] }) : /* @__PURE__ */ u.jsx("p", { children: "No speed check is available for this problem." }) });
}
function vp({
  points: s
}) {
  const f = s.filter((L) => L.ms !== null);
  if (!f.length) return null;
  const h = Math.max(1, ...f.map((L) => L.ms)), o = Math.max(1, ...s.map((L) => L.size)), v = 280, N = 120, z = 18, D = (L, C) => [
    z + L / o * (v - z * 2),
    N - z - C / h * (N - z * 2)
  ], _ = f.map((L) => D(L.size, L.ms).join(",")).join(" ");
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      className: "speed-chart",
      viewBox: `0 0 ${v} ${N}`,
      role: "img",
      "aria-label": "Input size vs median runtime in milliseconds",
      children: [
        /* @__PURE__ */ u.jsx("line", { x1: z, y1: N - z, x2: v - z, y2: N - z, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx("line", { x1: z, y1: z, x2: z, y2: N - z, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx(
          "polyline",
          {
            fill: "none",
            stroke: "var(--signal)",
            strokeWidth: "2.5",
            points: _
          }
        ),
        f.map((L) => {
          const [C, p] = D(L.size, L.ms);
          return /* @__PURE__ */ u.jsx("circle", { cx: C, cy: p, r: "3.5", fill: "var(--peach)" }, L.size);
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
}, gp = {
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
}, yp = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function pp(s, f) {
  const { args: h } = ea[s];
  if (f === "JS") return "function solve(" + h + `) {
    
}`;
  if (f === "PYTHON") return "def solve(" + h + `):
    pass`;
  const [o, ...v] = gp[s], N = f === "JAVA", z = f === "C", D = yp[f], _ = h.split(", ").map((L, C) => {
    const p = v[C];
    return z && p === "array" ? "int *" + L + ", int length" : (D[p] || p) + " " + L;
  }).join(", ");
  return (N ? "public static " : "") + (D[o] || o) + " solve(" + _ + `) {
    
}`;
}
function bp(s, f) {
  const h = Pl(s, "review"), [o, v] = w.useState(() => {
    try {
      return sessionStorage.getItem(h) === f;
    } catch {
      return !1;
    }
  }), [N, z] = w.useState(o), [D, _] = w.useState("JS"), L = (F = D) => Object.hasOwn(ea, f) ? pp(f, F) : "", C = (F, K) => Ey(Zr(s, f, F, K), L(F)), [p, A] = w.useState(() => C(D, N)), [B, Q] = w.useState("Drafts stay in this browser."), k = w.useRef(p), I = w.useRef(0);
  function b(F) {
    I.current++, k.current = F, A(F);
  }
  function le(F) {
    b(F);
    const K = Ty(Zr(s, f, D, N), F);
    Q(
      K ? N ? "Review draft saved separately." : "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  function te(F) {
    _(F), b(C(F, N)), Q("Drafts stay in this browser.");
  }
  function se() {
    v(!1);
    try {
      sessionStorage.removeItem(h);
    } catch {
    }
  }
  function re() {
    const F = !N;
    z(F), b(C(D, F)), Q(F ? "Review draft" : "Original draft");
  }
  return {
    lang: D,
    code: p,
    current: k,
    revision: I,
    edit: le,
    language: te,
    initial: L,
    message: B,
    notify: Q,
    reviewMode: o,
    reviewed: se,
    reviewCopy: N,
    canSwitch: !o && (N || My(Zr(s, f, D, !0))),
    switchDraft: re
  };
}
function xp(s, f, h, o, v, N) {
  const [z, D] = w.useState("cases"), [_, L] = w.useState(""), [C, p] = w.useState(!1), [A, B] = w.useState(), [Q, k] = w.useState(), [I, b] = w.useState(""), le = w.useRef(null), [te, se] = w.useState(""), { code: re, lang: F, notify: K, revision: Y } = f, ae = w.useRef(0);
  function Z() {
    B(void 0), k(void 0), se(""), le.current && le.current.abort();
  }
  function ee(ve) {
    D(ve), (ve === "custom" || ve === "cases") && p(ve === "custom");
  }
  w.useEffect(() => () => le.current?.abort(), []);
  async function ie(ve) {
    if (le.current) return;
    const P = ve === "speed", G = Y.current, M = new AbortController();
    le.current = M;
    const R = () => M.signal.aborted || G !== Y.current;
    b(ve), se(""), k(void 0), P || (B(void 0), D("results"), N());
    try {
      if (!re.trim() || re.length > 5e4)
        throw Error("Enter 1–50,000 characters.");
      if (ve === "submit") {
        K("Submitting…");
        const ue = await o(re, F, v.current);
        if (v.current = 0, R()) {
          K("Submitted the previous draft. Submit your edits separately.");
          return;
        }
        f.reviewMode && f.reviewed(), B(ue), K(ue.message);
        return;
      }
      if (F !== "JS")
        throw Error(
          "Local runs support JavaScript only. Submit to grade other languages."
        );
      if (!h) throw Error("No sample is available for this problem.");
      if (P) {
        if (A?.verdict !== "ACCEPTED")
          throw Error("Submit this version successfully first.");
        if (Date.now() - ae.current < 5e3)
          throw Error("Wait five seconds between speed checks.");
        ae.current = Date.now();
      }
      const V = C && !P, y = V ? dp(_, h.input.length) : h.input, X = await mp(
        { code: re, args: y, benchmark: P ? s : void 0 },
        M.signal
      );
      if (R()) return;
      if (P) {
        k(X);
        return;
      }
      const oe = V ? "Custom run · ungraded" : "Sample run · ungraded";
      B({
        message: oe,
        input: JSON.stringify(y),
        expected: V ? void 0 : JSON.stringify(h.expected),
        output: X.output,
        ms: X.ms
      }), K(oe);
    } catch (V) {
      if (!R()) {
        const y = V instanceof Error ? V.message : String(V);
        se(y), K(y);
      }
    } finally {
      le.current = null, b("");
    }
  }
  return {
    panel: z,
    tab: ee,
    custom: _,
    useCustom: C,
    change: (ve) => {
      Z(), L(ve), K("Custom input changed. Run to check it.");
    },
    invalidate: Z,
    action: I,
    error: te,
    outcome: A,
    measurement: Q,
    execute: ie
  };
}
function Sp(s) {
  const f = Math.floor(s / 60), h = s % 60;
  return String(f).padStart(2, "0") + ":" + String(h).padStart(2, "0");
}
function jp({
  item: s,
  catalog: f = [],
  user: h,
  guest: o,
  api: v,
  children: N,
  submit: z
}) {
  const { slug: D } = s, [_, L] = w.useState(!1), C = bp(o ? "guest" : "account:" + h, D), { lang: p, code: A, current: B, reviewMode: Q, initial: k, notify: I, message: b } = C, [le, te] = w.useState(
    "code"
  ), [se, re] = w.useState(44), [F, K] = w.useState(62), [Y, ae] = w.useState(!1), [Z, ee] = w.useState(0), ie = w.useRef(null), ve = w.useRef(0);
  w.useEffect(() => {
    ie.current?.focus({ preventScroll: !0 });
    let J = Date.now();
    const $ = () => {
      J = Date.now();
    }, he = ["keydown", "pointerdown", "wheel", "input"];
    he.forEach((ul) => document.addEventListener(ul, $));
    const Yt = setInterval(() => {
      !document.hidden && Date.now() - J < 6e4 && (ve.current++, ee((ul) => ul + 1));
    }, 1e3);
    return () => {
      clearInterval(Yt), he.forEach((ul) => document.removeEventListener(ul, $));
    };
  }, []), w.useEffect(() => {
    if (!Y) return;
    const J = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    J.forEach((he) => he.inert = !0);
    const $ = (he) => {
      he.key === "Escape" && !he.defaultPrevented && ae(!1);
    };
    return document.addEventListener("keydown", $), () => {
      document.removeEventListener("keydown", $), J.forEach((he) => he.inert = !1);
    };
  }, [Y]);
  const P = (J) => re(Math.max(26, Math.min(62, Math.round(J)))), G = (J) => K(Math.max(32, Math.min(78, Math.round(J)))), M = ea[D], R = xp(
    D,
    C,
    M,
    z,
    ve,
    () => te("result")
  ), { panel: V, tab: y, custom: X } = R, oe = !!R.action, ue = M?.example || "", ye = M ? JSON.stringify(M.input) : "", m = M ? JSON.stringify(M.expected) : "";
  function q(J) {
    R.invalidate(), C.edit(J);
  }
  function de(J) {
    R.invalidate(), C.language(J);
  }
  const ce = f.findIndex((J) => J.slug === D), je = ce > 0 ? f[ce - 1] : null, Ne = ce >= 0 && ce < f.length - 1 ? f[ce + 1] : null;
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
            title: p === "JS" ? "Run without submitting" : "Local Run is available for JavaScript only",
            onClick: () => R.execute("run"),
            children: R.action === "run" ? "Running…" : R.useCustom ? "Run custom" : "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: oe,
            onClick: (J) => {
              J.detail < 2 && (L(!1), R.execute("submit"));
            },
            children: o ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: Sp(Z) }) })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([J, $]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": le === J,
        onClick: () => te(J),
        children: $
      },
      J
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": le,
        style: {
          "--left": se + "%",
          "--editor-h": F + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
              ["Description", ...Q ? [] : ["Submissions"]].map(
                (J, $) => /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": _ === !!$,
                    onClick: () => L(!!$),
                    children: J
                  },
                  J
                )
              ),
              Q && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Review mode · Your original draft is saved separately." })
            ] }),
            /* @__PURE__ */ u.jsx("h1", { ref: ie, tabIndex: -1, id: "title", children: s.title }),
            _ ? /* @__PURE__ */ u.jsx(Sv, { api: v, slug: D }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: s.difficulty, children: s.difficulty }),
                M?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: M.topic }),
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
              ue && !s.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                ue
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "match", children: N })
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
              onPointerDown: (J) => J.currentTarget.setPointerCapture(J.pointerId),
              onPointerMove: (J) => {
                if (!J.currentTarget.hasPointerCapture(J.pointerId)) return;
                const $ = J.currentTarget.parentElement.getBoundingClientRect();
                P(100 * (J.clientX - $.left) / $.width);
              },
              onKeyDown: (J) => {
                ["ArrowLeft", "ArrowRight"].includes(J.key) && (J.preventDefault(), P(se + (J.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsxs("section", { id: "editor", className: "panel" + (Y ? " full" : ""), children: [
              V !== "results" && /* @__PURE__ */ u.jsx("span", { className: "draft-notice", role: "status", children: b }),
              /* @__PURE__ */ u.jsx(
                rp,
                {
                  lang: p,
                  language: de,
                  slug: D,
                  full: Y,
                  expand: ae,
                  busy: oe,
                  code: A,
                  edit: q,
                  initial: k,
                  current: B,
                  notify: I,
                  reviewCopy: C.reviewCopy,
                  switchDraft: C.canSwitch ? () => {
                    R.invalidate(), C.switchDraft();
                  } : void 0
                },
                p + String(C.reviewCopy)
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
                "aria-valuenow": F,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (J) => J.currentTarget.setPointerCapture(J.pointerId),
                onPointerMove: (J) => {
                  if (!J.currentTarget.hasPointerCapture(J.pointerId)) return;
                  const $ = J.currentTarget.parentElement.getBoundingClientRect();
                  G(100 * (J.clientY - $.top) / $.height);
                },
                onKeyDown: (J) => {
                  ["ArrowUp", "ArrowDown"].includes(J.key) && (J.preventDefault(), G(F + (J.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": V === "cases",
                    onClick: () => y("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": V === "custom",
                    onClick: () => y("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": V === "results",
                    onClick: () => y("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": V === "speed",
                    onClick: () => y("speed"),
                    children: "Speed check"
                  }
                ),
                o && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Guest · Local JS runs are ungraded" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              V === "cases" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": !0,
                    onClick: () => y("cases"),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: ye || "—" })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: m || "—" })
                  ] })
                ] })
              ] }) : V === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  M?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx("p", { className: "quick-muted", children: p === "JS" ? "Enter a JSON array with one entry per argument. Run checks this input locally. Submit uses the official cases." : "Custom runs require JavaScript. Submit grades this language against the official cases." }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    maxLength: 5e4,
                    placeholder: ye || "Enter JSON arguments...",
                    value: X,
                    onChange: (J) => R.change(J.target.value)
                  }
                )
              ] }) : V === "speed" ? /* @__PURE__ */ u.jsx(hp, { job: R, guest: o, slug: D, lang: p }) : /* @__PURE__ */ u.jsx(op, { outcome: R.outcome, message: b, guest: o })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function Wh({
  name: s,
  self: f,
  winner: h,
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
        h ? "Round winner" : "Contender"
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
function Ih({
  seconds: s,
  overtime: f
}) {
  const h = String(Math.floor(s / 60)).padStart(2, "0"), o = String(s % 60).padStart(2, "0");
  return /* @__PURE__ */ u.jsxs("div", { className: "flip-board", "aria-label": `Time left ${h}:${o}`, children: [
    f && /* @__PURE__ */ u.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ u.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: h[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: h[1] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[1] })
    ] })
  ] });
}
function Ph({ accent: s }) {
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
function ev({
  room: s,
  request: f,
  update: h,
  compact: o
}) {
  const [v, N] = w.useState(""), [z, D] = w.useState(""), [_, L] = w.useState(!1), [C, p] = w.useState(!1), A = s.rounds.length - 1, B = s.rounds.findLastIndex(
    (G) => G.some((M) => M.seat >= 0)
  ), [Q, k] = w.useState(null);
  w.useEffect(() => k(null), [A, s.code]);
  const I = Q ?? B, b = s.rounds[I]?.find((G) => G.seat >= 0), le = Math.max(0, Math.ceil(((b?.end || 0) - s.now) / 1e3)), te = b && !b.finished && A === I, se = b?.tickets ?? [3, 3], re = b && b.seat >= 0 ? b.seat : 0, F = se[re] ?? 3, K = !!b?.pendingHint?.[re], Y = !!b?.pendingHint?.[1 - re], [ae, Z] = w.useState(!1);
  w.useEffect(() => Z(!1), [Y, I, s.code]);
  async function ee(G) {
    if (!(G && (!te || K || F <= 0)) && !(!G && Y && !ae) && !_) {
      L(!0);
      try {
        h(
          await f({
            action: "chat",
            room: s.code,
            round: I,
            help: G,
            text: G ? "Could I get a hint?" : v
          })
        ), G || N((M) => M === v ? "" : M), D("");
      } catch (M) {
        D(String(M));
      } finally {
        L(!1);
      }
    }
  }
  const ie = b ? Math.max(4, ...b.scores) : 4, ve = (G) => b ? b.winner === b.players[G] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(b.scores[G] / ie * 84) + 8)
  ) : 8, P = b && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: te ? "Hint chat" : "Post-match discussion" }),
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
      te ? "Ask for a nudge without leaving your code. One pending request at a time. An opponent reply costs one ticket." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      b.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      b.messages.map((G, M) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: G.from }),
        " ",
        G.help ? " · Hint request · " : " · ",
        G.text
      ] }, M))
    ] }),
    K && /* @__PURE__ */ u.jsx("p", { role: "status", children: "Hint requested · Waiting for a reply" }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (G) => {
          G.preventDefault(), v.trim() && ee(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: te ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: v,
              onChange: (G) => N(G.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            Y && /* @__PURE__ */ u.jsxs("label", { children: [
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: ae,
                  onChange: (G) => Z(G.target.checked)
                }
              ),
              " ",
              "Send as a hint and use one opponent ticket"
            ] }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "action",
                disabled: _ || !v.trim() || Y && !ae,
                children: "Send"
              }
            ),
            te && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: _ || K || F <= 0,
                onClick: (G) => {
                  G.detail < 2 && ee(!0);
                },
                children: F <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    z && /* @__PURE__ */ u.jsx("p", { role: "alert", children: z })
  ] });
  return o && b ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: b.players.map((G, M) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        G,
        b.seat === M ? " (you)" : "",
        " · ",
        b.scores[M],
        " ·",
        " ",
        se[M] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ve(M) + "%" },
          children: /* @__PURE__ */ u.jsx(Ph, { accent: b.seat === M })
        }
      ) })
    ] }, G)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      te && /* @__PURE__ */ u.jsx(Ih, { seconds: le, overtime: b.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": C,
          onClick: () => p((G) => !G),
          children: [
            te ? "Hint chat" : "Discussion",
            " (",
            b.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: s.size > 2 ? "#tournaments" : "#battles", children: s.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    C && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: P })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "match", children: [
    !o && /* @__PURE__ */ u.jsx(
      Ni,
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
        b && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": C,
            onClick: () => p((G) => !G),
            children: [
              te ? "Hint chat" : "Discussion",
              " (",
              b.messages.length,
              ")"
            ]
          }
        ),
        !o && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => h(null), children: "Leave view" })
      ] })
    ] }),
    b ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      s.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: s.champion ? s.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            Wh,
            {
              name: b.players[0],
              sample: !!s.sample,
              self: b.seat === 0,
              winner: b.winner === b.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx($h, { count: se[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            b.scores[0],
            " ",
            s.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            b.tries[0],
            " ",
            b.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            Ih,
            {
              seconds: te ? le : 0,
              overtime: b.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: te ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            Wh,
            {
              name: b.players[1],
              sample: !!s.sample,
              self: b.seat === 1,
              winner: b.winner === b.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx($h, { count: se[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            b.scores[1],
            " ",
            s.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            b.tries[1],
            " ",
            b.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: b.players.map((G, M) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          G,
          b.seat === M ? " (you)" : "",
          " · ",
          b.scores[M],
          " ",
          s.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ve(M) + "%" },
            children: /* @__PURE__ */ u.jsx(Ph, { accent: b.seat === M })
          }
        ) })
      ] }, G)) }),
      s.size > 2 && !o && s.rounds.map((G, M) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          M + 1,
          " / ",
          Math.log2(s.size),
          " ·",
          " ",
          G.length === 1 ? "Final" : G.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        G.map((R, V) => /* @__PURE__ */ u.jsxs("p", { children: [
          R.players.join(" vs "),
          " ·",
          " ",
          R.winner ? R.winner + (G.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          R.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => k(M),
              "aria-pressed": I === M,
              children: "View round"
            }
          )
        ] }, V))
      ] }, M)),
      te && !o && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + b.slug, children: "Solve problem →" }),
      C ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: P }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: P })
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
function Np({
  tournament: s,
  request: f,
  catalog: h,
  stats: o,
  join: v,
  recent: N
}) {
  const [z, D] = w.useState(""), [_, L] = w.useState(!1);
  async function C(A) {
    L(!0), D("");
    try {
      v(await f({ action: "event", series: A }));
    } catch (B) {
      D(String(B));
    } finally {
      L(!1);
    }
  }
  async function p(A) {
    A.preventDefault();
    const B = Object.fromEntries(new FormData(A.currentTarget));
    L(!0), D("");
    try {
      v(
        await f(
          B.room ? { action: "join", room: String(B.room).trim().toUpperCase() } : {
            ...B,
            action: "create",
            size: Number(B.size),
            minutes: Number(B.minutes)
          }
        )
      );
    } catch (Q) {
      D(String(Q));
    } finally {
      L(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      Ni,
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
        disabled: _,
        onClick: () => C("quick"),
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
            disabled: _,
            onClick: () => C("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: _,
            onClick: () => C("monthly"),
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
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: h.filter((A) => Object.hasOwn(ea, A.slug)).map((A) => /* @__PURE__ */ u.jsxs("option", { value: A.slug, children: [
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
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: _, children: "Create room →" })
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: _, children: "Join room →" }),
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
    z && /* @__PURE__ */ u.jsx("p", { role: "alert", children: z }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    N.some((A) => A.size > 2 === s) ? N.filter((A) => A.size > 2 === s).map((A) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: _,
        onClick: async () => {
          L(!0);
          try {
            v(await f({ action: "state", room: A.code }));
          } catch (B) {
            D(String(B));
          } finally {
            L(!1);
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
    /* @__PURE__ */ u.jsx("h2", { children: o.sample ? "Sample standings" : "Standings" }),
    o.ranking.length ? o.ranking.map((A, B) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      B + 1,
      " ",
      A.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        A.wins,
        " wins"
      ] }),
      B === 0 ? "Champion" : ""
    ] }, B)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const $r = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s", xn = (s) => new Date(s).toLocaleDateString("sv-SE"), Ep = (s, f) => f ? Math.round(100 * s / f) + "%" : "—", Ir = (s) => s.verdict === "ACCEPTED";
function Tp({ stats: s, catalog: f }) {
  const h = s.attempts.filter((b) => b.verdict !== "SAVED"), o = new Set(h.filter(Ir).map((b) => b.slug)), v = new Set(h.map((b) => b.slug)), N = (b) => b.reduce((le, te) => le + te.seconds, 0), z = /* @__PURE__ */ new Date(), D = /* @__PURE__ */ new Map();
  for (const b of h) D.set(xn(b.at), (D.get(xn(b.at)) || 0) + 1);
  let _ = 0;
  for (D.has(xn(z)) || z.setDate(z.getDate() - 1); D.has(xn(z)); )
    _++, z.setDate(z.getDate() - 1);
  const L = f.reduce((b, le) => {
    const te = ea[le.slug]?.topic || "Other";
    return (b[te] ??= []).push(le), b;
  }, {}), C = Object.entries(L).map(([b, le]) => {
    const te = h.filter((se) => le.some((re) => re.slug === se.slug));
    return {
      name: b,
      items: le,
      attempts: te,
      rate: te.filter(Ir).length / (te.length || 1)
    };
  }), p = C.filter((b) => b.attempts.length && b.rate < 1).sort((b, le) => b.rate - le.rate)[0], A = /* @__PURE__ */ new Date(), B = Array.from(
    { length: 14 },
    (b, le) => xn(
      new Date(A.getFullYear(), A.getMonth(), A.getDate() - 13 + le)
    )
  ), Q = (b) => Ep(b.filter(Ir).length, b.length), k = (b) => Q(
    h.filter((le) => B.slice(b, b + 7).includes(xn(le.at)))
  ), I = [
    ["Solved", o.size + " / " + f.length],
    ["Success rate", Q(h)],
    [
      "Avg. per problem",
      v.size ? $r(N(h) / v.size) : "—"
    ],
    ["Active streak", _ + (_ === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(Ni, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      h.length ? h.length + (h.length === 1 ? " graded submission · " : " graded submissions · ") + $r(N(h)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      s.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: I.map(([b, le]) => /* @__PURE__ */ u.jsxs("div", { children: [
      b,
      /* @__PURE__ */ u.jsx("strong", { children: le })
    ] }, b)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: B.map((b) => /* @__PURE__ */ u.jsxs("div", { title: b + " · " + (D.get(b) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: D.get(b) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (D.get(b) || 0) / Math.max(1, ...D.values())
                )
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: b.slice(-2) })
        ] }, b)) }),
        /* @__PURE__ */ u.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          k(0),
          " → latest 7 days",
          " ",
          k(7)
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Topic accuracy" }),
        C.map((b) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: b.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: b.rate }),
          Q(b.attempts)
        ] }, b.name)),
        p && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (p.items.find((b) => !o.has(b.slug)) || p.items[0]).slug,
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
      _ >= 3 && "Three-day streak",
      s.wins && "Match winner",
      s.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    f.map((b) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + b.slug, children: [
      b.title,
      /* @__PURE__ */ u.jsx("span", { children: o.has(b.slug) ? "Solved" : v.has(b.slug) ? "Attempted" : "Unsolved" }),
      $r(N(h.filter((le) => le.slug === b.slug)))
    ] }, b.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Op = (s) => s.verdict === "ACCEPTED";
function Mp(s, f, h = ea) {
  const o = /* @__PURE__ */ new Map();
  for (const v of s) {
    const N = h[v.slug]?.topic || "Other", z = o.get(N) ?? [];
    z.push(v.slug), o.set(N, z);
  }
  return Array.from(o.entries()).map(([v, N]) => ({
    topic: v,
    total: N.length,
    done: N.filter((z) => f.has(z)).length,
    earned: N.length > 0 && N.every((z) => f.has(z))
  }));
}
function Ap(s, f, h) {
  const o = document.createElement("canvas");
  o.width = 640, o.height = 360;
  const v = o.getContext("2d");
  if (!v) return;
  v.fillStyle = "#090f18", v.fillRect(0, 0, 640, 360), v.strokeStyle = "#ff452d", v.lineWidth = 4, v.strokeRect(14, 14, 612, 332), v.fillStyle = "#ff715c", v.font = "bold 16px monospace", v.fillText("CODEKAR · TRAIN PASS", 38, 56), v.fillStyle = "#fff5e5", v.font = "bold 36px sans-serif", v.fillText(s, 38, 112), v.fillStyle = "#ffae77", v.font = "18px monospace", v.fillText(f, 38, 148), v.fillStyle = "#b3becc", v.font = "14px monospace", v.fillText("TOPIC STAMPS", 38, 198), h.forEach((z, D) => {
    const _ = D % 4, L = Math.floor(D / 4), C = 38 + _ * 144, p = 216 + L * 56;
    v.strokeStyle = z.earned ? "#ff452d" : "#304054", v.lineWidth = 2, v.strokeRect(C, p, 134, 42), v.fillStyle = z.earned ? "#ffae77" : "#6c7a8d", v.font = "bold 12px monospace", v.fillText(z.topic.slice(0, 14), C + 10, p + 25);
  });
  const N = document.createElement("a");
  N.download = "codekar-train-pass.png", N.href = o.toDataURL("image/png"), N.click();
}
function zp({ stats: s, catalog: f }) {
  const h = s.custom || {}, [o, v] = w.useState(s.sample && h.name || s.name), [N, z] = w.useState(s.sample && h.icon || "byte"), D = new Set(s.attempts.filter(Op).map((B) => B.slug)), _ = Mp(f, D), L = s.ranking.findIndex((B) => B.name === s.name), C = s.sample ? `Sample rank: #${L >= 0 ? L + 1 : "—"}` : L >= 0 ? `Rank #${L + 1}` : "Sample rank: Unranked", p = o.trim() || "Guest", A = [
    ["terminal", "First commit", "Submit a solution", s.attempts.length],
    ["mountain", "Summit", "Solve three problems", D.size >= 3],
    ["byte", "Duelist", "Win a match", s.wins],
    ["disk", "Cup holder", "Win a tournament", s.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      f.length && D.size === f.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: s.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + N + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: p }),
        /* @__PURE__ */ u.jsxs("span", { children: [
          D.size,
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
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: C })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => Ap(p, C, _),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: _.map((B) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: B.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ u.jsx("strong", { children: B.topic }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              B.done,
              "/",
              B.total,
              " ",
              B.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        B.topic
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
            onChange: (B) => {
              v(B.target.value), h.name = B.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((B) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + B,
          "aria-pressed": B === N,
          onClick: () => {
            z(B), h.icon = B;
          },
          children: /* @__PURE__ */ u.jsx("img", { alt: "", width: "26", src: "assets/" + B + ".svg" })
        },
        B
      ))
    ] }),
    /* @__PURE__ */ u.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ u.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ u.jsx("img", { src: "assets/" + N + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ u.jsx("strong", { children: p })
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        s.sample ? "Sample badges · " : "",
        A.filter((B) => B[3]).map((B) => B[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      A.filter((B) => B[3]).length,
      "/",
      A.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: A.map(([B, Q, k, I]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + B + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: Q }),
      /* @__PURE__ */ u.jsx("p", { children: k }),
      /* @__PURE__ */ u.jsx("strong", { children: I ? "Unlocked" : "Locked" })
    ] }, Q)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function tv(s, { code: f, title: h, size: o, champion: v, finished: N }) {
  return [
    { code: f, title: h, size: o, champion: v, finished: N },
    ...s.filter((z) => z.code !== f)
  ].slice(0, 12);
}
const Cp = [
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
function Dp(s) {
  const f = s.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(f) ? f : Cp.find((h) => h === f) ?? "home";
}
let rc = "";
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
let Sn = [];
function jv() {
  rc = "Guest", Lp(), to("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), to("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function to(s, f, h, o = !1) {
  Sn.unshift({
    id: Sn.length + 1,
    problemSlug: s,
    language: f,
    code: h,
    verdict: o ? "SAMPLE" : "GUEST",
    createdAt: o ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const wp = async () => Oa, _p = (s) => Oa.some((f) => f.slug === s);
async function Nv(s) {
  const f = Oa.find((h) => h.slug === s);
  if (!f) throw Error("This problem is unavailable in guest mode.");
  return f;
}
async function Ev(s, f, h, o = "GUEST") {
  await Nv(s), to(s, f, h), Sn[0].verdict = o;
}
const Rp = async () => Sn.slice(), Up = async (s) => Sn.find((f) => f.id === s), Hp = () => {
}, Bp = async () => {
};
function lo() {
  rc = "", Sn = [], uc.clear(), jl = null;
}
let jl;
const uc = /* @__PURE__ */ new Map();
function Lp() {
  uc.clear();
  const s = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((f, h) => ({
    slug: Oa[f].slug,
    seconds: 180 + h * 34,
    at: Date.now() - (13 - h) * 864e5,
    verdict: f === 3 || h % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  jl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: s,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function Tv(s, f, h) {
  s.rounds.push(Array.from({ length: f.length / 2 }, (o, v) => {
    const N = f.slice(v * 2, v * 2 + 2);
    return {
      players: N,
      seat: v ? -1 : 0,
      slug: h,
      end: Date.now() + s.duration,
      scores: v ? [4, 2] : [0, 2],
      tries: v ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: v ? N[0] : null,
      finished: !!v,
      messages: v ? [] : [{ from: N[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function lv(s, f) {
  const h = s.rounds.at(-1), o = h[0];
  if (o.finished = !0, o.winner = o.players[f ? 0 : 1], f && h.length > 1) {
    const v = (Oa.findIndex((N) => N.slug === o.slug) + 1) % Oa.length;
    Tv(s, h.map((N) => N.winner), Oa[v].slug);
  } else
    s.finished = !0, s.champion = f ? "Guest" : o.winner, f && (jl.wins++, s.size > 2 && jl.cups++, jl.ranking.find((v) => v.name === "Guest").wins++, jl.ranking.sort((v, N) => N.wins - v.wins));
}
function Yp(s) {
  if (s.action === "stats") return { ...structuredClone(jl), custom: jl.custom };
  let f = uc.get(s.room);
  if (s.action === "join" && !f && s.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(s.action) || s.action === "join" && !f) {
    const h = s.size || (s.series === "monthly" ? 8 : s.series === "weekly" ? 4 : 2), o = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, h), v = s.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    f = {
      sample: !0,
      size: h,
      code: v,
      players: o,
      title: s.title || (h === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (s.minutes || 15) * 6e4
    }, Tv(f, o, s.slug || "mirror-check"), uc.set(v, f);
  }
  if (f && !f.finished && Date.now() >= f.rounds.at(-1)[0].end && lv(f, !1), s.action === "attempt") {
    const h = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (f) {
      const o = f.rounds.at(-1)[0];
      if (f.finished || s.round !== f.rounds.length - 1 || s.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, lv(f, !0);
    }
    return jl.attempts.push({ slug: s.slug, at: Date.now(), seconds: s.seconds, verdict: "SAVED" }), h;
  }
  if (!f) throw Error("Guest room expired.");
  if (s.action === "chat") {
    const h = f.rounds[s.round][0];
    if (h.tickets ??= [3, 3], s.help) {
      if (h.tickets[0] <= 0) throw Error("No hint tickets left.");
      h.tickets[0] = Math.max(0, h.tickets[0] - 1);
    }
    h.messages.push({ from: "Guest", text: s.text, help: s.help }, {
      from: h.players[1],
      text: s.help ? pv[h.slug]?.hint1 ?? "Walk through the example by hand." : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...f, now: Date.now() });
}
const qp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Yp,
  checkExpiry: Hp,
  clearSession: lo,
  history: Rp,
  listProblems: wp,
  logout: Bp,
  problem: Nv,
  startGuest: jv,
  submission: Up,
  submit: Ev,
  get username() {
    return rc;
  },
  validSlug: _p
}, Symbol.toStringTag, { value: "Module" }));
function Gp(s) {
  return window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
}
const tc = () => Dp(location.hash), av = {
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
function Qp() {
  const s = w.useSyncExternalStore(Gp, tc), f = s.startsWith("problem/") ? "studio" : s, [h, o] = w.useState(!1), [v, N] = w.useState(0), z = { paused: h, toggle: () => o((te) => !te) }, [D, _] = w.useState("visitor"), [L, C] = w.useState(""), [p, A] = w.useState(!1), B = w.useRef("problems"), Q = w.useRef(null), k = f === "signup" || f === "login", I = !k && f !== "home";
  w.useEffect(() => {
    D === "visitor" && I && s === tc() && (jv(), _("guest")), (f === "guest" || k && D === "account") && location.replace("#problems"), document.title = (av[f] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), Q.current?.focus({ preventScroll: !0 });
  }, [s, f, I, k, D]), w.useEffect(() => {
    const te = () => {
      B.current = ["login", "signup", "guest", "home"].includes(tc()) ? "problems" : tc(), A(!1), C("Your session expired. Log in again to continue."), _("visitor"), location.replace("#login");
    }, se = () => A(!0);
    return window.addEventListener("signed-out", te), window.addEventListener("session-warning", se), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", te), window.removeEventListener("session-warning", se), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const b = D === "guest";
  function le(te = !1) {
    if (te) {
      if (!confirm(
        "Delete your saved drafts, bookmarks and revision queue in this browser and sign out?"
      ))
        return;
      try {
        Oy(b ? "guest" : "account:" + ji);
      } catch {
        alert(
          "Browser storage could not be cleared. Check the site data on this device."
        );
      }
    }
    !te && b && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (b ? lo() : (vv().catch(() => {
    }), cc()), _("visitor"), C(""), A(!1), B.current = "problems", location.replace(b ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (te) => {
          te.preventDefault(), Q.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      Py,
      {
        page: f,
        session: {
          username: b ? rc : ji,
          guest: b,
          onLogout: le
        }
      }
    ),
    /* @__PURE__ */ u.jsxs("main", { ref: Q, id: "main", tabIndex: -1, children: [
      p && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      f === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(Wy, { motion: z }),
        /* @__PURE__ */ u.jsx(Uy, { paused: h })
      ] }),
      k && /* @__PURE__ */ u.jsx(
        $y,
        {
          motion: z,
          signup: f === "signup",
          notice: L,
          done: (te) => {
            if (te) {
              C("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            lo(), _("account"), C(""), location.hash = B.current, B.current = "problems";
          }
        },
        f
      ),
      D !== "visitor" && /* @__PURE__ */ u.jsx(
        Xp,
        {
          sample: b,
          route: s,
          page: f,
          onCelebrate: () => N((te) => te + 1)
        },
        D
      )
    ] }),
    /* @__PURE__ */ u.jsx(ep, { trigger: v, paused: h }),
    /* @__PURE__ */ u.jsx(tp, { route: s, label: av[f] ?? "Practice" })
  ] });
}
function Xp({
  sample: s,
  route: f,
  page: h,
  onCelebrate: o
}) {
  const v = s ? qp : Fy, [N, z] = w.useState(null), [D, _] = w.useState([]), [L, C] = w.useState(""), [p, A] = w.useState(""), [B, Q] = w.useState(0), [k, I] = w.useState(), b = w.useRef(!0), le = w.useRef(/* @__PURE__ */ new Set()), te = w.useRef(!0), se = w.useRef(null);
  w.useEffect(
    () => () => {
      te.current = !1;
    },
    []
  );
  const re = async (P) => {
    const G = await v.arena(P, "");
    if (!te.current) throw Error("Session ended.");
    return G;
  };
  function F(P) {
    const G = P?.rounds.at(-1)?.find((R) => R.seat >= 0), M = se.current?.rounds.at(-1)?.find((R) => R.seat >= 0);
    P && G?.finished && G.winner === v.username && (se.current?.code !== P.code || !M?.finished) && o(), se.current = P, z(P), C(""), P && _((R) => tv(R, P));
  }
  w.useEffect(() => {
    if (!N) return;
    let P = !0, G;
    async function M() {
      try {
        const R = await re({ action: "state", room: N.code });
        P && F(R);
      } catch (R) {
        P && (C(String(R)), G = window.setTimeout(M, 3e3));
      }
    }
    return G = window.setTimeout(M, N.finished ? 2500 : 1e3), () => {
      P = !1, clearTimeout(G);
    };
  }, [N]), w.useEffect(() => {
    let P = !0;
    A(""), I(void 0);
    async function G() {
      if (h === "studio") {
        const [M, R] = await Promise.all([
          v.problem(f.slice(8)),
          v.listProblems().catch(() => [])
        ]);
        P && I({ route: f, item: M, catalog: R });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        h
      )) {
        const [M, R] = await Promise.all([
          v.listProblems(),
          Promise.resolve().then(() => v.arena({ action: "stats" }, "")).catch((V) => {
            if (h !== "problems") throw V;
          })
        ]);
        P && (b.current = !!R, I({ route: f, catalog: M, stats: R }));
      }
    }
    return G().catch((M) => {
      P && A(String(M));
    }), () => {
      P = !1;
    };
  }, [h, f, B, v]);
  const K = N?.rounds.at(-1)?.find((P) => P.seat >= 0);
  async function Y(P, G, M) {
    const R = f.slice(8), V = N && K && !K.finished && K.slug === R;
    if (Object.hasOwn(ea, R) && (b.current || V)) {
      const y = await v.arena(
        {
          action: "attempt",
          slug: R,
          code: P,
          language: G,
          seconds: M,
          ...V ? { room: N.code, round: N.rounds.length - 1 } : {}
        },
        ""
      );
      if (!te.current) throw Error("Session ended.");
      if (s && await Ev(R, G, P, "UNGRADED"), V)
        try {
          const ue = await re({ action: "state", room: N.code });
          z(
            (ye) => ye?.code === ue.code && ye.now <= ue.now ? ue : ye
          ), _((ye) => tv(ye, ue));
        } catch {
          C("Waiting for a room update…");
        }
      if (s)
        return {
          message: V ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded."
        };
      y.verdict === "ACCEPTED" && o();
      const X = "account:" + v.username, oe = ap(
        xv(X),
        R,
        y.verdict === "ACCEPTED"
      );
      return lp(X, oe), {
        verdict: String(y.verdict),
        passed: Number(y.passed),
        total: Number(y.total),
        message: y.verdict.replaceAll("_", " ") + " · " + y.passed + "/" + y.total + " tests passed."
      };
    }
    return await v.submit(R, G, P), le.current.add(R), { message: "Saved without grading." };
  }
  if (h === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(Ni, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: s ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(Sv, { api: v })
    ] });
  if (["home", "login", "signup", "guest"].includes(h)) return null;
  if (p)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      p,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => Q(B + 1), children: "Retry" })
    ] });
  if (!k || k.route !== f)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ae, stats: Z, item: ee } = k, ie = { request: re, update: F };
  if (ee)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      jp,
      {
        item: ee,
        catalog: ae,
        api: v,
        guest: s,
        user: v.username,
        submit: Y,
        children: N && K?.slug === ee.slug && /* @__PURE__ */ u.jsx(ev, { room: N, compact: !0, ...ie })
      },
      f
    ) });
  if (h === "problems")
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ u.jsx(Ni, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ u.jsx(
        cp,
        {
          guest: s,
          ready: !!Z,
          user: v.username,
          rows: ae.map((P) => {
            const G = Z?.attempts.filter((M) => M.slug === P.slug);
            return {
              ...P,
              topic: ea[P.slug]?.topic || "Other",
              status: G ? G.some((M) => M.verdict === "ACCEPTED") ? "Solved" : G.length || le.current.has(P.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!Z) return null;
  const ve = h === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: L }),
    h === "dashboard" ? /* @__PURE__ */ u.jsx(Tp, { stats: Z, catalog: ae }) : h === "profile" ? /* @__PURE__ */ u.jsx(zp, { stats: Z, catalog: ae }) : N && N.size > 2 === ve ? /* @__PURE__ */ u.jsx(ev, { room: N, ...ie }) : /* @__PURE__ */ u.jsx(
      Np,
      {
        request: re,
        recent: D,
        tournament: ve,
        stats: Z,
        catalog: ae,
        join: (P) => {
          F(P), location.hash = P.size > 2 ? "tournaments" : "battles";
        }
      },
      h
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Ry.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(Qp, {}));
