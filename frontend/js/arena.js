function my(y) {
  return y && y.__esModule && Object.prototype.hasOwnProperty.call(y, "default") ? y.default : y;
}
var Es = { exports: {} }, un = {};
var eh;
function hy() {
  if (eh) return un;
  eh = 1;
  var y = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.fragment");
  function x(m, L, $) {
    var P = null;
    if ($ !== void 0 && (P = "" + $), L.key !== void 0 && (P = "" + L.key), "key" in L) {
      $ = {};
      for (var J in L)
        J !== "key" && ($[J] = L[J]);
    } else $ = L;
    return L = $.ref, {
      $$typeof: y,
      type: m,
      key: P,
      ref: L !== void 0 ? L : null,
      props: $
    };
  }
  return un.Fragment = C, un.jsx = x, un.jsxs = x, un;
}
var ah;
function vy() {
  return ah || (ah = 1, Es.exports = hy()), Es.exports;
}
var f = vy();
const yy = [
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
function Vy(y) {
  const C = y.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(C) ? C : yy.find((x) => x === C) ?? "home";
}
var zs = { exports: {} }, V = {};
var uh;
function gy() {
  if (uh) return V;
  uh = 1;
  var y = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.portal"), x = /* @__PURE__ */ Symbol.for("react.fragment"), m = /* @__PURE__ */ Symbol.for("react.strict_mode"), L = /* @__PURE__ */ Symbol.for("react.profiler"), $ = /* @__PURE__ */ Symbol.for("react.consumer"), P = /* @__PURE__ */ Symbol.for("react.context"), J = /* @__PURE__ */ Symbol.for("react.forward_ref"), K = /* @__PURE__ */ Symbol.for("react.suspense"), q = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), O = /* @__PURE__ */ Symbol.for("react.view_transition"), w = Symbol.iterator;
  function sl(r) {
    return r === null || typeof r != "object" ? null : (r = w && r[w] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var vl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, k = Object.assign, N = {};
  function Y(r, _, H) {
    this.props = r, this.context = _, this.refs = N, this.updater = H || vl;
  }
  Y.prototype.isReactComponent = {}, Y.prototype.setState = function(r, _) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, _, "setState");
  }, Y.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function pl() {
  }
  pl.prototype = Y.prototype;
  function ql(r, _, H) {
    this.props = r, this.context = _, this.refs = N, this.updater = H || vl;
  }
  var Et = ql.prototype = new pl();
  Et.constructor = ql, k(Et, Y.prototype), Et.isPureReactComponent = !0;
  var ft = Array.isArray;
  function ll() {
  }
  var ol = { H: null, A: null, T: null, S: null }, Xt = Object.prototype.hasOwnProperty;
  function zt(r, _, H) {
    var B = H.ref;
    return {
      $$typeof: y,
      type: r,
      key: _,
      ref: B !== void 0 ? B : null,
      props: H
    };
  }
  function Nt(r, _) {
    return zt(r.type, _, r.props);
  }
  function st(r) {
    return typeof r == "object" && r !== null && r.$$typeof === y;
  }
  function ge(r) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(H) {
      return _[H];
    });
  }
  var Je = /\/+/g;
  function Yl(r, _) {
    return typeof r == "object" && r !== null && r.key != null ? ge("" + r.key) : _.toString(36);
  }
  function A(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(ll, ll) : (r.status = "pending", r.then(
          function(_) {
            r.status === "pending" && (r.status = "fulfilled", r.value = _);
          },
          function(_) {
            r.status === "pending" && (r.status = "rejected", r.reason = _);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function X(r, _, H, B, il) {
    var cl = typeof r;
    (cl === "undefined" || cl === "boolean") && (r = null);
    var rl = !1;
    if (r === null) rl = !0;
    else
      switch (cl) {
        case "bigint":
        case "string":
        case "number":
          rl = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case y:
            case C:
              rl = !0;
              break;
            case p:
              return rl = r._init, X(
                rl(r._payload),
                _,
                H,
                B,
                il
              );
          }
      }
    if (rl)
      return il = il(r), rl = B === "" ? "." + Yl(r, 0) : B, ft(il) ? (H = "", rl != null && (H = rl.replace(Je, "$&/") + "/"), X(il, _, H, "", function(te) {
        return te;
      })) : il != null && (st(il) && (il = Nt(
        il,
        H + (il.key == null || r && r.key === il.key ? "" : ("" + il.key).replace(
          Je,
          "$&/"
        ) + "/") + rl
      )), _.push(il)), 1;
    rl = 0;
    var U = B === "" ? "." : B + ":";
    if (ft(r))
      for (var Z = 0; Z < r.length; Z++)
        B = r[Z], cl = U + Yl(B, Z), rl += X(
          B,
          _,
          H,
          cl,
          il
        );
    else if (Z = sl(r), typeof Z == "function")
      for (r = Z.call(r), Z = 0; !(B = r.next()).done; )
        B = B.value, cl = U + Yl(B, Z++), rl += X(
          B,
          _,
          H,
          cl,
          il
        );
    else if (cl === "object") {
      if (typeof r.then == "function")
        return X(
          A(r),
          _,
          H,
          B,
          il
        );
      throw _ = String(r), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return rl;
  }
  function Q(r, _, H) {
    if (r == null) return r;
    var B = [], il = 0;
    return X(r, B, "", "", function(cl) {
      return _.call(H, cl, il++);
    }), B;
  }
  function Tl(r) {
    if (r._status === -1) {
      var _ = r._result, H = _();
      H.then(
        function(B) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = B, H.status === void 0 && (H.status = "fulfilled", H.value = B));
        },
        function(B) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = B, H.status === void 0 && (H.status = "rejected", H.reason = B));
        }
      ), r._status === -1 && (r._status = 0, r._result = H);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var ml = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  };
  function Ut(r) {
    var _ = ol.T, H = {};
    H.types = _ !== null ? _.types : null, ol.T = H;
    try {
      var B = r(), il = ol.S;
      il !== null && il(H, B), typeof B == "object" && B !== null && typeof B.then == "function" && B.then(ll, ml);
    } catch (cl) {
      ml(cl);
    } finally {
      _ !== null && H.types !== null && (_.types = H.types), ol.T = _;
    }
  }
  function le(r) {
    var _ = ol.T;
    if (_ !== null) {
      var H = _.types;
      H === null ? _.types = [r] : H.indexOf(r) === -1 && H.push(r);
    } else Ut(le.bind(null, r));
  }
  var Fe = {
    map: Q,
    forEach: function(r, _, H) {
      Q(
        r,
        function() {
          _.apply(this, arguments);
        },
        H
      );
    },
    count: function(r) {
      var _ = 0;
      return Q(r, function() {
        _++;
      }), _;
    },
    toArray: function(r) {
      return Q(r, function(_) {
        return _;
      }) || [];
    },
    only: function(r) {
      if (!st(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return V.Activity = S, V.Children = Fe, V.Component = Y, V.Fragment = x, V.Profiler = L, V.PureComponent = ql, V.StrictMode = m, V.Suspense = K, V.ViewTransition = O, V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ol, V.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return ol.H.useMemoCache(r);
    }
  }, V.addTransitionType = le, V.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, V.cacheSignal = function() {
    return null;
  }, V.cloneElement = function(r, _, H) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var B = k({}, r.props), il = r.key;
    if (_ != null)
      for (cl in _.key !== void 0 && (il = "" + _.key), _)
        !Xt.call(_, cl) || cl === "key" || cl === "__self" || cl === "__source" || cl === "ref" && _.ref === void 0 || (B[cl] = _[cl]);
    var cl = arguments.length - 2;
    if (cl === 1) B.children = H;
    else if (1 < cl) {
      for (var rl = Array(cl), U = 0; U < cl; U++)
        rl[U] = arguments[U + 2];
      B.children = rl;
    }
    return zt(r.type, il, B);
  }, V.createContext = function(r) {
    return r = {
      $$typeof: P,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: $,
      _context: r
    }, r;
  }, V.createElement = function(r, _, H) {
    var B, il = {}, cl = null;
    if (_ != null)
      for (B in _.key !== void 0 && (cl = "" + _.key), _)
        Xt.call(_, B) && B !== "key" && B !== "__self" && B !== "__source" && (il[B] = _[B]);
    var rl = arguments.length - 2;
    if (rl === 1) il.children = H;
    else if (1 < rl) {
      for (var U = Array(rl), Z = 0; Z < rl; Z++)
        U[Z] = arguments[Z + 2];
      il.children = U;
    }
    if (r && r.defaultProps)
      for (B in rl = r.defaultProps, rl)
        il[B] === void 0 && (il[B] = rl[B]);
    return zt(r, cl, il);
  }, V.createRef = function() {
    return { current: null };
  }, V.forwardRef = function(r) {
    return { $$typeof: J, render: r };
  }, V.isValidElement = st, V.lazy = function(r) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: r },
      _init: Tl
    };
  }, V.memo = function(r, _) {
    return {
      $$typeof: q,
      type: r,
      compare: _ === void 0 ? null : _
    };
  }, V.startTransition = Ut, V.unstable_useCacheRefresh = function() {
    return ol.H.useCacheRefresh();
  }, V.use = function(r) {
    return ol.H.use(r);
  }, V.useActionState = function(r, _, H) {
    return ol.H.useActionState(r, _, H);
  }, V.useCallback = function(r, _) {
    return ol.H.useCallback(r, _);
  }, V.useContext = function(r) {
    return ol.H.useContext(r);
  }, V.useDebugValue = function() {
  }, V.useDeferredValue = function(r, _) {
    return ol.H.useDeferredValue(r, _);
  }, V.useEffect = function(r, _) {
    return ol.H.useEffect(r, _);
  }, V.useEffectEvent = function(r) {
    return ol.H.useEffectEvent(r);
  }, V.useId = function() {
    return ol.H.useId();
  }, V.useImperativeHandle = function(r, _, H) {
    return ol.H.useImperativeHandle(r, _, H);
  }, V.useInsertionEffect = function(r, _) {
    return ol.H.useInsertionEffect(r, _);
  }, V.useLayoutEffect = function(r, _) {
    return ol.H.useLayoutEffect(r, _);
  }, V.useMemo = function(r, _) {
    return ol.H.useMemo(r, _);
  }, V.useOptimistic = function(r, _) {
    return ol.H.useOptimistic(r, _);
  }, V.useReducer = function(r, _, H) {
    return ol.H.useReducer(r, _, H);
  }, V.useRef = function(r) {
    return ol.H.useRef(r);
  }, V.useState = function(r) {
    return ol.H.useState(r);
  }, V.useSyncExternalStore = function(r, _, H) {
    return ol.H.useSyncExternalStore(
      r,
      _,
      H
    );
  }, V.useTransition = function() {
    return ol.H.useTransition();
  }, V.version = "19.3.1", V;
}
var nh;
function Ms() {
  return nh || (nh = 1, zs.exports = gy()), zs.exports;
}
var Hl = Ms();
const Sy = /* @__PURE__ */ my(Hl);
var Ns = { exports: {} }, nn = {}, _s = { exports: {} }, xs = {};
var ih;
function by() {
  return ih || (ih = 1, (function(y) {
    function C(A, X) {
      var Q = A.length;
      A.push(X);
      l: for (; 0 < Q; ) {
        var Tl = Q - 1 >>> 1, ml = A[Tl];
        if (0 < L(ml, X))
          A[Tl] = X, A[Q] = ml, Q = Tl;
        else break l;
      }
    }
    function x(A) {
      return A.length === 0 ? null : A[0];
    }
    function m(A) {
      if (A.length === 0) return null;
      var X = A[0], Q = A.pop();
      if (Q !== X) {
        A[0] = Q;
        l: for (var Tl = 0, ml = A.length, Ut = ml >>> 1; Tl < Ut; ) {
          var le = 2 * (Tl + 1) - 1, Fe = A[le], r = le + 1, _ = A[r];
          if (0 > L(Fe, Q))
            r < ml && 0 > L(_, Fe) ? (A[Tl] = _, A[r] = Q, Tl = r) : (A[Tl] = Fe, A[le] = Q, Tl = le);
          else if (r < ml && 0 > L(_, Q))
            A[Tl] = _, A[r] = Q, Tl = r;
          else break l;
        }
      }
      return X;
    }
    function L(A, X) {
      var Q = A.sortIndex - X.sortIndex;
      return Q !== 0 ? Q : A.id - X.id;
    }
    if (y.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var $ = performance;
      y.unstable_now = function() {
        return $.now();
      };
    } else {
      var P = Date, J = P.now();
      y.unstable_now = function() {
        return P.now() - J;
      };
    }
    var K = [], q = [], p = 1, S = null, O = 3, w = !1, sl = !1, vl = !1, k = !1, N = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, pl = typeof setImmediate < "u" ? setImmediate : null;
    function ql(A) {
      for (var X = x(q); X !== null; ) {
        if (X.callback === null) m(q);
        else if (X.startTime <= A)
          m(q), X.sortIndex = X.expirationTime, C(K, X);
        else break;
        X = x(q);
      }
    }
    function Et(A) {
      if (vl = !1, ql(A), !sl)
        if (x(K) !== null)
          sl = !0, ft || (ft = !0, st());
        else {
          var X = x(q);
          X !== null && Yl(Et, X.startTime - A);
        }
    }
    var ft = !1, ll = -1, ol = 5, Xt = -1;
    function zt() {
      return k ? !0 : !(y.unstable_now() - Xt < ol);
    }
    function Nt() {
      if (k = !1, ft) {
        var A = y.unstable_now();
        Xt = A;
        var X = !0;
        try {
          l: {
            sl = !1, vl && (vl = !1, Y(ll), ll = -1), w = !0;
            var Q = O;
            try {
              t: {
                for (ql(A), S = x(K); S !== null && !(S.expirationTime > A && zt()); ) {
                  var Tl = S.callback;
                  if (typeof Tl == "function") {
                    S.callback = null, O = S.priorityLevel;
                    var ml = Tl(
                      S.expirationTime <= A
                    );
                    if (A = y.unstable_now(), typeof ml == "function") {
                      S.callback = ml, ql(A), X = !0;
                      break t;
                    }
                    S === x(K) && m(K), ql(A);
                  } else m(K);
                  S = x(K);
                }
                if (S !== null) X = !0;
                else {
                  var Ut = x(q);
                  Ut !== null && Yl(
                    Et,
                    Ut.startTime - A
                  ), X = !1;
                }
              }
              break l;
            } finally {
              S = null, O = Q, w = !1;
            }
            X = void 0;
          }
        } finally {
          X ? st() : ft = !1;
        }
      }
    }
    var st;
    if (typeof pl == "function")
      st = function() {
        pl(Nt);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), Je = ge.port2;
      ge.port1.onmessage = Nt, st = function() {
        Je.postMessage(null);
      };
    } else
      st = function() {
        N(Nt, 0);
      };
    function Yl(A, X) {
      ll = N(function() {
        A(y.unstable_now());
      }, X);
    }
    y.unstable_IdlePriority = 5, y.unstable_ImmediatePriority = 1, y.unstable_LowPriority = 4, y.unstable_NormalPriority = 3, y.unstable_Profiling = null, y.unstable_UserBlockingPriority = 2, y.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, y.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ol = 0 < A ? Math.floor(1e3 / A) : 5;
    }, y.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, y.unstable_next = function(A) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = O;
      }
      var Q = O;
      O = X;
      try {
        return A();
      } finally {
        O = Q;
      }
    }, y.unstable_requestPaint = function() {
      k = !0;
    }, y.unstable_runWithPriority = function(A, X) {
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
      var Q = O;
      O = A;
      try {
        return X();
      } finally {
        O = Q;
      }
    }, y.unstable_scheduleCallback = function(A, X, Q) {
      var Tl = y.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? Tl + Q : Tl) : Q = Tl, A) {
        case 1:
          var ml = -1;
          break;
        case 2:
          ml = 250;
          break;
        case 5:
          ml = 1073741823;
          break;
        case 4:
          ml = 1e4;
          break;
        default:
          ml = 5e3;
      }
      return ml = Q + ml, A = {
        id: p++,
        callback: X,
        priorityLevel: A,
        startTime: Q,
        expirationTime: ml,
        sortIndex: -1
      }, Q > Tl ? (A.sortIndex = Q, C(q, A), x(K) === null && A === x(q) && (vl ? (Y(ll), ll = -1) : vl = !0, Yl(Et, Q - Tl))) : (A.sortIndex = ml, C(K, A), sl || w || (sl = !0, ft || (ft = !0, st()))), A;
    }, y.unstable_shouldYield = zt, y.unstable_wrapCallback = function(A) {
      var X = O;
      return function() {
        var Q = O;
        O = X;
        try {
          return A.apply(this, arguments);
        } finally {
          O = Q;
        }
      };
    };
  })(xs)), xs;
}
var ch;
function Ty() {
  return ch || (ch = 1, _s.exports = by()), _s.exports;
}
var Os = { exports: {} }, $l = {};
var fh;
function Ey() {
  if (fh) return $l;
  fh = 1;
  var y = Ms();
  function C(p) {
    var S = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        S += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return "Minified React error #" + p + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x() {
  }
  var m = {
    d: {
      f: x,
      r: function() {
        throw Error(C(522));
      },
      D: x,
      C: x,
      L: x,
      m: x,
      X: x,
      S: x,
      M: x
    },
    p: 0,
    findDOMNode: null
  }, L = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.recoverable"), P = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function J(p, S, O) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: L,
      key: w == null ? null : w === P ? P : "" + w,
      children: p,
      containerInfo: S,
      implementation: O
    };
  }
  var K = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(p, S) {
    if (p === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return $l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = m, $l.browser = function(p) {
    return { $$typeof: $, _reason: p };
  }, $l.createPortal = function(p, S) {
    var O = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(C(299));
    return J(p, S, null, O);
  }, $l.flushSync = function(p) {
    var S = K.T, O = m.p;
    try {
      if (K.T = null, m.p = 2, p) return p();
    } finally {
      K.T = S, m.p = O, m.d.f();
    }
  }, $l.preconnect = function(p, S) {
    typeof p == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, m.d.C(p, S));
  }, $l.prefetchDNS = function(p) {
    typeof p == "string" && m.d.D(p);
  }, $l.preinit = function(p, S) {
    if (typeof p == "string" && S && typeof S.as == "string") {
      var O = S.as, w = q(O, S.crossOrigin), sl = typeof S.integrity == "string" ? S.integrity : void 0, vl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      O === "style" ? m.d.S(
        p,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: w,
          integrity: sl,
          fetchPriority: vl
        }
      ) : O === "script" && m.d.X(p, {
        crossOrigin: w,
        integrity: sl,
        fetchPriority: vl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, $l.preinitModule = function(p, S) {
    if (typeof p == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var O = q(
            S.as,
            S.crossOrigin
          );
          m.d.M(p, {
            crossOrigin: O,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && m.d.M(p);
  }, $l.preload = function(p, S) {
    if (typeof p == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var O = S.as, w = q(O, S.crossOrigin);
      m.d.L(p, O, {
        crossOrigin: w,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, $l.preloadModule = function(p, S) {
    if (typeof p == "string")
      if (S) {
        var O = q(S.as, S.crossOrigin);
        m.d.m(p, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: O,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else m.d.m(p);
  }, $l.requestFormReset = function(p) {
    m.d.r(p);
  }, $l.unstable_batchedUpdates = function(p, S) {
    return p(S);
  }, $l.useFormState = function(p, S, O) {
    return K.H.useFormState(p, S, O);
  }, $l.useFormStatus = function() {
    return K.H.useHostTransitionStatus();
  }, $l.version = "19.3.1", $l;
}
var sh;
function mh() {
  if (sh) return Os.exports;
  sh = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (C) {
        console.error(C);
      }
  }
  return y(), Os.exports = Ey(), Os.exports;
}
var oh;
function zy() {
  if (oh) return nn;
  oh = 1;
  var y = Ty(), C = Ms(), x = mh();
  function m(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function L(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function $(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function P(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function J(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function K(l) {
    if ($(l) !== l)
      throw Error(m(188));
  }
  function q(l) {
    var t = l.alternate;
    if (!t) {
      if (t = $(l), t === null) throw Error(m(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return K(u), l;
          if (n === a) return K(u), t;
          n = n.sibling;
        }
        throw Error(m(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(m(189));
        }
      }
      if (e.alternate !== a) throw Error(m(190));
    }
    if (e.tag !== 3) throw Error(m(188));
    return e.stateNode.current === e ? l : t;
  }
  function p(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = p(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function O(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function w(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function sl(l) {
    var t = [null, null], e = O(l);
    return e === null || vl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function vl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && vl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function k(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(m(559));
    }
  }
  var N = null, Y = null;
  function pl(l, t, e) {
    return l === e ? !0 : l === t ? (N = l, !0) : !1;
  }
  function ql(l, t, e) {
    return l === e ? (Y = l, !1) : l === t ? (Y !== null && (N = l), !0) : !1;
  }
  function Et(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ft(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var ll = Object.assign, ol = /* @__PURE__ */ Symbol.for("react.element"), Xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), zt = /* @__PURE__ */ Symbol.for("react.portal"), Nt = /* @__PURE__ */ Symbol.for("react.fragment"), st = /* @__PURE__ */ Symbol.for("react.strict_mode"), ge = /* @__PURE__ */ Symbol.for("react.profiler"), Je = /* @__PURE__ */ Symbol.for("react.consumer"), Yl = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.suspense_list"), Tl = /* @__PURE__ */ Symbol.for("react.memo"), ml = /* @__PURE__ */ Symbol.for("react.lazy"), Ut = /* @__PURE__ */ Symbol.for("react.activity"), le = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Fe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), r = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), H = Symbol.iterator;
  function B(l) {
    return l === null || typeof l != "object" ? null : (l = H && l[H] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var il = /* @__PURE__ */ Symbol.for("react.client.reference");
  function cl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === il ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Nt:
        return "Fragment";
      case ge:
        return "Profiler";
      case st:
        return "StrictMode";
      case X:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case Ut:
        return "Activity";
      case r:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case zt:
          return "Portal";
        case Yl:
          return l.displayName || "Context";
        case Je:
          return (l._context.displayName || "Context") + ".Consumer";
        case A:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case Tl:
          return t = l.displayName || null, t !== null ? t : cl(l.type) || "Memo";
        case ml:
          t = l._payload, l = l._init;
          try {
            return cl(l(t));
          } catch {
          }
      }
    return null;
  }
  var rl = Array.isArray, U = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = x.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, te = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Gi = [], Sa = -1;
  function Qt(l) {
    return { current: l };
  }
  function Vl(l) {
    0 > Sa || (l.current = Gi[Sa], Gi[Sa] = null, Sa--);
  }
  function zl(l, t) {
    Sa++, Gi[Sa] = l.current, l.current = t;
  }
  var Zt = Qt(null), ou = Qt(null), Se = Qt(null), fn = Qt(null);
  function sn(l, t) {
    switch (zl(Se, t), zl(ou, l), zl(Zt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? rm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = rm(t), l = dm(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Vl(Zt), zl(Zt, l);
  }
  function ba() {
    Vl(Zt), Vl(ou), Vl(Se);
  }
  function Xi(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, zl(fn, l)), t = Zt.current;
    var e = dm(t, l.type);
    t !== e && (zl(ou, l), zl(Zt, e));
  }
  function on(l) {
    ou.current === l && (Vl(Zt), Vl(ou)), fn.current === l && (Vl(fn), iu._currentValue = te);
  }
  var Qi, Ds;
  function be(l) {
    if (Qi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Qi = t && t[1] || "", Ds = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qi + l + Ds;
  }
  var Zi = !1;
  function Vi(l, t) {
    if (!l || Zi) return "";
    Zi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var z = function() {
                throw Error();
              };
              if (Object.defineProperty(z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(z, []);
                } catch (j) {
                  var d = j;
                }
                Reflect.construct(l, [], z);
              } else {
                try {
                  z.call();
                } catch (j) {
                  d = j;
                }
                z = !1;
                try {
                  var b = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), z = !0, new l();
                } finally {
                  z && (b !== void 0 ? Object.defineProperty(l.prototype, "props", b) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (j) {
                d = j;
              }
              (z = l()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (j) {
            if (j && d && typeof j.stack == "string")
              return [j.stack, d.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var s = i.split(`
`), v = c.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < v.length && !v[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === v.length)
          for (a = s.length - 1, u = v.length - 1; 1 <= a && 0 <= u && s[a] !== v[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== v[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== v[u]) {
                  var T = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", l.displayName)), T;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Zi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? be(e) : "";
  }
  function gh(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return be(l.type);
      case 16:
        return be("Lazy");
      case 13:
        return l.child !== t && t !== null ? be("Suspense Fallback") : be("Suspense");
      case 19:
        return be("SuspenseList");
      case 0:
      case 15:
        return Vi(l.type, !1);
      case 11:
        return Vi(l.type.render, !1);
      case 1:
        return Vi(l.type, !0);
      case 31:
        return be("Activity");
      case 30:
        return be("ViewTransition");
      default:
        return "";
    }
  }
  function Cs(l) {
    try {
      var t = "", e = null;
      do
        t += gh(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Li = Object.prototype.hasOwnProperty, Ki = y.unstable_scheduleCallback, wi = y.unstable_cancelCallback, Sh = y.unstable_shouldYield, bh = y.unstable_requestPaint, ot = y.unstable_now, Th = y.unstable_getCurrentPriorityLevel, Us = y.unstable_ImmediatePriority, Rs = y.unstable_UserBlockingPriority, rn = y.unstable_NormalPriority, Eh = y.unstable_LowPriority, Hs = y.unstable_IdlePriority, zh = y.log, Nh = y.unstable_setDisableYieldValue, ru = null, rt = null;
  function Te(l) {
    if (typeof zh == "function" && Nh(l), rt && typeof rt.setStrictMode == "function")
      try {
        rt.setStrictMode(ru, l);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : Oh, _h = Math.log, xh = Math.LN2;
  function Oh(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (_h(l) / xh | 0) | 0;
  }
  var dn = 256, mn = 262144, hn = 4194304;
  function We(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function vn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = We(a) : (i &= c, i !== 0 ? u = We(i) : e || (e = c & ~l, e !== 0 && (u = We(e))))) : (c = a & ~n, c !== 0 ? u = We(c) : i !== 0 ? u = We(i) : e || (e = a & ~l, e !== 0 && (u = We(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function du(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Bs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - dt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function jh(l, t) {
    switch (l) {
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
  function qs() {
    var l = hn;
    return hn <<= 1, (hn & 62914560) === 0 && (hn = 4194304), l;
  }
  function Ji(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function mu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Ah(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, s = l.expirationTimes, v = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var T = 31 - dt(e), z = 1 << T;
      c[T] = 0, s[T] = -1;
      var d = v[T];
      if (d !== null)
        for (v[T] = null, T = 0; T < d.length; T++) {
          var b = d[T];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~z;
    }
    a !== 0 && Ys(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ys(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - dt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Gs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - dt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Xs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Fi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Fi(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Wi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Qs() {
    var l = Z.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Wm(l.type));
  }
  function Zs(l, t) {
    var e = Z.p;
    try {
      return Z.p = l, t();
    } finally {
      Z.p = e;
    }
  }
  var ee = Math.random().toString(36).slice(2), Ll = "__reactFiber$" + ee, et = "__reactProps$" + ee, Ta = "__reactContainer$" + ee, Vs = "__reactEvents$" + ee, ph = "__reactListeners$" + ee, Mh = "__reactHandles$" + ee, Ls = "__reactResources$" + ee, hu = "__reactMarker$" + ee, yn = "__reactLoad$" + ee;
  function gn(l) {
    delete l[Ll], delete l[et], delete l[ph], delete l[Mh];
  }
  function $e(l) {
    var t;
    if (t = l[Ll]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Ll]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = pm(l); l !== null; ) {
            if (e = l[Ll]) return e;
            l = pm(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Ea(l) {
    if (l = l[Ll] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function vu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(m(33));
  }
  function za(l) {
    var t = l[Ls];
    return t || (t = l[Ls] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Gl(l) {
    l[hu] = !0;
  }
  function Ks(l) {
    l[yn] = void 0;
  }
  var ws = /* @__PURE__ */ new Set(), Js = {};
  function ke(l, t) {
    Na(l, t), Na(l + "Capture", t);
  }
  function Na(l, t) {
    for (Js[l] = t, l = 0; l < t.length; l++)
      ws.add(t[l]);
  }
  var Dh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Fs = {}, Ws = {};
  function Ch(l) {
    return Li.call(Ws, l) ? !0 : Li.call(Fs, l) ? !1 : Dh.test(l) ? Ws[l] = !0 : (Fs[l] = !0, !1);
  }
  var fl = !1;
  function $s() {
    var l = fl;
    return fl = !1, l;
  }
  function Sn(l, t, e) {
    if (Ch(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function bn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ae(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function mt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function ks(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Uh(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function $i(l) {
    if (!l._valueTracker) {
      var t = ks(l) ? "checked" : "value";
      l._valueTracker = Uh(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Is(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = ks(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var Rh = /[\n"\\]/g;
  function _t(l) {
    return l.replace(
      Rh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ki(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + mt(t)) : l.value !== "" + mt(t) && (l.value = "" + mt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Ii(l, mt(l.value)) : Ii(l, mt(t)) : e != null ? Ii(l, mt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + mt(c) : l.removeAttribute("name");
  }
  function Ps(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        $i(l);
        return;
      }
      e = e != null ? "" + mt(e) : "", t = t != null ? "" + mt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), $i(l);
  }
  function Ii(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function _a(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + mt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function lo(l, t, e) {
    if (t != null && (t = "" + mt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + mt(e) : "";
  }
  function to(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(m(92));
        if (rl(a)) {
          if (1 < a.length) throw Error(m(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = mt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), $i(l);
  }
  function xa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Hh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function eo(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Hh.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function ao(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(m(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", fl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (eo(l, u, a), fl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && eo(l, n, t[n]);
  }
  function Pi(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var Bh = /* @__PURE__ */ new Map([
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
  ]), qh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Tn(l) {
    return qh.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var lc = null;
  function tc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Oa = null, ja = null;
  function uo(l) {
    var t = Ea(l);
    if (t && (l = t.stateNode)) {
      var e = l[et] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (ki(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + _t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[et] || null;
                if (!u) throw Error(m(90));
                ki(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && Is(a);
          }
          break l;
        case "textarea":
          lo(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && _a(l, !!e.multiple, t, !1);
      }
    }
  }
  var ec = !1;
  function no(l, t, e) {
    if (ec) return l(t, e);
    ec = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ec = !1, (Oa !== null || ja !== null) && (Ti(), Oa && (t = Oa, l = ja, ja = Oa = null, uo(t), l)))
        for (t = 0; t < l.length; t++) uo(l[t]);
    }
  }
  function yu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[et] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        m(231, t, typeof e)
      );
    return e;
  }
  var ue = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ac = !1;
  if (ue)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          ac = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      ac = !1;
    }
  var Ee = null, uc = null, En = null;
  function io() {
    if (En) return En;
    var l, t = uc, e = t.length, a, u = "value" in Ee ? Ee.value : Ee.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return En = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function zn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Nn() {
    return !0;
  }
  function co() {
    return !1;
  }
  function Il(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Nn : co, this.isPropagationStopped = co, this;
    }
    return ll(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Nn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Nn);
      },
      persist: function() {
      },
      isPersistent: Nn
    }), t;
  }
  var ze = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _n = Il(ze), Su = ll({}, ze, { view: 0, detail: 0 }), Yh = Il(Su), nc, ic, bu, xn = ll({}, Su, {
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
    getModifierState: fc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (nc = l.screenX - bu.screenX, ic = l.screenY - bu.screenY) : ic = nc = 0, bu = l), nc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ic;
    }
  }), fo = Il(xn), Gh = ll({}, xn, { dataTransfer: 0 }), Xh = Il(Gh), Qh = ll({}, Su, { relatedTarget: 0 }), cc = Il(Qh), Zh = ll({}, ze, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Vh = Il(Zh), Lh = ll({}, ze, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Kh = Il(Lh), wh = ll({}, ze, { data: 0 }), so = Il(wh), Jh = {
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
  }, Fh = {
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
  }, Wh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function $h(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Wh[l]) ? !!t[l] : !1;
  }
  function fc() {
    return $h;
  }
  var kh = ll({}, Su, {
    key: function(l) {
      if (l.key) {
        var t = Jh[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = zn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Fh[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: fc,
    charCode: function(l) {
      return l.type === "keypress" ? zn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? zn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Ih = Il(kh), Ph = ll({}, xn, {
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
  }), oo = Il(Ph), l0 = ll({}, ze, { submitter: 0 }), t0 = Il(l0), e0 = ll({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: fc
  }), a0 = Il(e0), u0 = ll({}, ze, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), n0 = Il(u0), i0 = ll({}, xn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), c0 = Il(i0), f0 = ll({}, ze, {
    newState: 0,
    oldState: 0,
    source: 0
  }), s0 = Il(f0), o0 = [9, 13, 27, 32], sc = ue && "CompositionEvent" in window, Tu = null;
  ue && "documentMode" in document && (Tu = document.documentMode);
  var r0 = ue && "TextEvent" in window && !Tu, ro = ue && (!sc || Tu && 8 < Tu && 11 >= Tu), mo = " ", ho = !1;
  function vo(l, t) {
    switch (l) {
      case "keyup":
        return o0.indexOf(t.keyCode) !== -1;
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
  function yo(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Aa = !1;
  function d0(l, t) {
    switch (l) {
      case "compositionend":
        return yo(t);
      case "keypress":
        return t.which !== 32 ? null : (ho = !0, mo);
      case "textInput":
        return l = t.data, l === mo && ho ? null : l;
      default:
        return null;
    }
  }
  function m0(l, t) {
    if (Aa)
      return l === "compositionend" || !sc && vo(l, t) ? (l = io(), En = uc = Ee = null, Aa = !1, l) : null;
    switch (l) {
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
        return ro && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var h0 = {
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
  function go(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!h0[l.type] : t === "textarea";
  }
  function So(l, t, e, a) {
    Oa ? ja ? ja.push(a) : ja = [a] : Oa = a, t = Oi(t, "onChange"), 0 < t.length && (e = new _n(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Eu = null, zu = null;
  function v0(l) {
    nm(l, 0);
  }
  function On(l) {
    var t = vu(l);
    if (Is(t)) return l;
  }
  function bo(l, t) {
    if (l === "change") return t;
  }
  var To = !1;
  if (ue) {
    var oc;
    if (ue) {
      var rc = "oninput" in document;
      if (!rc) {
        var Eo = document.createElement("div");
        Eo.setAttribute("oninput", "return;"), rc = typeof Eo.oninput == "function";
      }
      oc = rc;
    } else oc = !1;
    To = oc && (!document.documentMode || 9 < document.documentMode);
  }
  function zo() {
    Eu && (Eu.detachEvent("onpropertychange", No), zu = Eu = null);
  }
  function No(l) {
    if (l.propertyName === "value" && On(zu)) {
      var t = [];
      So(
        t,
        zu,
        l,
        tc(l)
      ), no(v0, t);
    }
  }
  function y0(l, t, e) {
    l === "focusin" ? (zo(), Eu = t, zu = e, Eu.attachEvent("onpropertychange", No)) : l === "focusout" && zo();
  }
  function g0(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(zu);
  }
  function S0(l, t) {
    if (l === "click") return On(t);
  }
  function b0(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function T0(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : T0;
  function Nu(l, t) {
    if (ht(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Li.call(t, u) || !ht(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function dc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function _o(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function xo(l, t) {
    var e = _o(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = _o(e);
    }
  }
  function Oo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Oo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function jo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = dc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = dc(l.document);
    }
    return t;
  }
  function mc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var E0 = ue && "documentMode" in document && 11 >= document.documentMode, pa = null, hc = null, _u = null, vc = !1;
  function Ao(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    vc || pa == null || pa !== dc(a) || (a = pa, "selectionStart" in a && mc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _u && Nu(_u, a) || (_u = a, a = Oi(hc, "onSelect"), 0 < a.length && (t = new _n(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = pa)));
  }
  function Ie(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ma = {
    animationend: Ie("Animation", "AnimationEnd"),
    animationiteration: Ie("Animation", "AnimationIteration"),
    animationstart: Ie("Animation", "AnimationStart"),
    transitionrun: Ie("Transition", "TransitionRun"),
    transitionstart: Ie("Transition", "TransitionStart"),
    transitioncancel: Ie("Transition", "TransitionCancel"),
    transitionend: Ie("Transition", "TransitionEnd")
  }, yc = {}, po = {};
  ue && (po = document.createElement("div").style, "AnimationEvent" in window || (delete Ma.animationend.animation, delete Ma.animationiteration.animation, delete Ma.animationstart.animation), "TransitionEvent" in window || delete Ma.transitionend.transition);
  function Pe(l) {
    if (yc[l]) return yc[l];
    if (!Ma[l]) return l;
    var t = Ma[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in po)
        return yc[l] = t[e];
    return l;
  }
  var Mo = Pe("animationend"), Do = Pe("animationiteration"), Co = Pe("animationstart"), z0 = Pe("transitionrun"), N0 = Pe("transitionstart"), _0 = Pe("transitioncancel"), Uo = Pe("transitionend"), Ro = /* @__PURE__ */ new Map(), gc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gc.push("scrollEnd");
  function Rt(l, t) {
    Ro.set(l, t), ke(t, [l]);
  }
  var x0 = 0;
  function ne(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var e = x0++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Ho(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = $a;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function ie(l, t) {
    return l = Ho(l), t = Ho(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var jn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, xt = [], Da = 0, Sc = 0;
  function An() {
    for (var l = Da, t = Sc = Da = 0; t < l; ) {
      var e = xt[t];
      xt[t++] = null;
      var a = xt[t];
      xt[t++] = null;
      var u = xt[t];
      xt[t++] = null;
      var n = xt[t];
      if (xt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Bo(e, u, n);
    }
  }
  function pn(l, t, e, a) {
    xt[Da++] = l, xt[Da++] = t, xt[Da++] = e, xt[Da++] = a, Sc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function bc(l, t, e, a) {
    return pn(l, t, e, a), Mn(l);
  }
  function la(l, t) {
    return pn(l, null, null, t), Mn(l);
  }
  function Bo(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - dt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Mn(l) {
    if (50 < wu)
      throw wu = 0, bi = null, Error(m(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ca = {};
  function O0(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function at(l, t, e, a) {
    return new O0(l, t, e, a);
  }
  function Tc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function ce(l, t) {
    var e = l.alternate;
    return e === null ? (e = at(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function qo(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Dn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") Tc(a) && (i = 1);
    else if (typeof a == "string")
      i = ly(
        l,
        e,
        Zt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Ut:
          return l = at(31, e, t, u), l.elementType = Ut, l.lanes = n, l;
        case Nt:
          return ta(e.children, u, n, t);
        case st:
          i = 8, u |= 24;
          break;
        case ge:
          return l = at(12, e, t, u | 2), l.elementType = ge, l.lanes = n, l;
        case X:
          return l = at(13, e, t, u), l.elementType = X, l.lanes = n, l;
        case Q:
          return l = at(19, e, t, u), l.elementType = Q, l.lanes = n, l;
        case le:
        case r:
          return l = u | 32, l = at(30, e, t, l), l.elementType = r, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Yl:
                i = 10;
                break l;
              case Je:
                i = 9;
                break l;
              case A:
                i = 11;
                break l;
              case Tl:
                i = 14;
                break l;
              case ml:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            m(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = at(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ta(l, t, e, a) {
    return l = at(7, l, a, t), l.lanes = e, l;
  }
  function Ec(l, t, e) {
    return l = at(6, l, null, t), l.lanes = e, l;
  }
  function Yo(l) {
    var t = at(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function zc(l, t, e) {
    return t = at(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Go = /* @__PURE__ */ new WeakMap();
  function Ot(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Go.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Cs(t)
      }, Go.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Cs(t)
    };
  }
  var Ua = [], Ra = 0, Cn = null, xu = 0, jt = [], At = 0, Ne = null, Lt = 1, Kt = "";
  function fe(l, t) {
    Ua[Ra++] = xu, Ua[Ra++] = Cn, Cn = l, xu = t;
  }
  function Xo(l, t, e) {
    jt[At++] = Lt, jt[At++] = Kt, jt[At++] = Ne, Ne = l;
    var a = Lt;
    l = Kt;
    var u = 32 - dt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - dt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Lt = 1 << 32 - dt(t) + u | e << u | a, Kt = n + l;
    } else
      Lt = 1 << n | e << u | a, Kt = l;
  }
  function Un(l) {
    l.return !== null && (fe(l, 1), Xo(l, 1, 0));
  }
  function Nc(l) {
    for (; l === Cn; )
      Cn = Ua[--Ra], Ua[Ra] = null, xu = Ua[--Ra], Ua[Ra] = null;
    for (; l === Ne; )
      Ne = jt[--At], jt[At] = null, Kt = jt[--At], jt[At] = null, Lt = jt[--At], jt[At] = null;
  }
  function Qo(l, t) {
    jt[At++] = Lt, jt[At++] = Kt, jt[At++] = Ne, Lt = t.id, Kt = t.overflow, Ne = l;
  }
  var Xl = null, Nl = null, I = !1, _e = null, pt = !1, _c = Error(m(519));
  function xe(l) {
    var t = Error(
      m(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ou(Ot(t, l)), _c;
  }
  function Zo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Ll] = l, t[et] = a, e) {
      case "dialog":
        el("cancel", t), el("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        el("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fu.length; e++)
          el(Fu[e], t);
        break;
      case "source":
        el("error", t);
        break;
      case "img":
      case "image":
      case "link":
        el("error", t), el("load", t);
        break;
      case "details":
        el("toggle", t);
        break;
      case "input":
        el("invalid", t), Ps(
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
        el("invalid", t);
        break;
      case "textarea":
        el("invalid", t), to(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || sm(t.textContent, e) ? (a.popover != null && (el("beforetoggle", t), el("toggle", t)), a.onScroll != null && el("scroll", t), a.onScrollEnd != null && el("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || xe(l, !0);
  }
  function Rn(l) {
    for (Xl = l.return; Xl; )
      switch (Xl.tag) {
        case 5:
        case 31:
        case 13:
          pt = !1;
          return;
        case 27:
        case 3:
          pt = !0;
          return;
        default:
          Xl = Xl.return;
      }
  }
  function Ha(l) {
    if (l !== Xl) return !1;
    if (!I) return Rn(l), I = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ts(l.type, l.memoizedProps)), e = !e), e && Nl && xe(l), Rn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      Nl = Am(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      Nl = Am(l);
    } else
      t === 27 ? (t = Nl, Qe(l.type) ? (l = os, os = null, Nl = l) : Nl = t) : Nl = Xl ? Dt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    Nl = Xl = null, I = !1;
  }
  function xc() {
    var l = _e;
    return l !== null && (it === null ? it = l : it.push.apply(
      it,
      l
    ), _e = null), l;
  }
  function Ou(l) {
    _e === null ? _e = [l] : _e.push(l);
  }
  var Oc = Qt(null), aa = null, se = null;
  function Oe(l, t, e) {
    zl(Oc, t._currentValue), t._currentValue = e;
  }
  function oe(l) {
    l._currentValue = Oc.current, Vl(Oc);
  }
  function Hn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function jc(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var s = 0; s < t.length; s++)
            if (c.context === t[s]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Hn(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(m(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Hn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Hn(
          u.return,
          e,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ua(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(m(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          ht(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === fn.current) {
        if (i = u.alternate, i === null) throw Error(m(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(iu) : l = [iu]);
      }
      u = u.return;
    }
    return l !== null && jc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!ht(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function na(l) {
    aa = l, se = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Kl(l) {
    return Vo(aa, l);
  }
  function qn(l, t) {
    return aa === null && na(l), Vo(l, t);
  }
  function Vo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, se === null) {
      if (l === null) throw Error(m(308));
      se = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else se = se.next = t;
    return e;
  }
  var j0 = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, A0 = y.unstable_scheduleCallback, p0 = y.unstable_NormalPriority, Dl = {
    $$typeof: Yl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ac() {
    return {
      controller: new j0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ju(l) {
    l.refCount--, l.refCount === 0 && A0(p0, function() {
      l.controller.abort();
    });
  }
  function Lo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Au = null;
  function M0(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var pu = null, pc = 0, ia = 0, Ba = null;
  function D0(l, t) {
    if (pu === null) {
      var e = pu = [];
      pc = 0, ia = wf(), Ba = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return pc++, t.then(Ko, Ko), t;
  }
  function Ko() {
    if (--pc === 0 && (Au = null, pu !== null)) {
      Ba !== null && (Ba.status = "fulfilled");
      var l = pu;
      pu = null, ia = 0, Ba = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function C0(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var wo = U.S;
  U.S = function(l, t) {
    if (Yd = ot(), typeof t == "object" && t !== null && typeof t.then == "function" && D0(l, t), Au !== null)
      for (var e = lu; e !== null; )
        Lo(e, Au), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = lu; a !== null; )
        Lo(a, e), a = a.next;
      if (ia !== 0) {
        a = Au, a === null && (a = Au = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    wo !== null && wo(l, t);
  };
  var ca = Qt(null);
  function Mc() {
    var l = ca.current;
    return l !== null ? l : El.pooledCache;
  }
  function Yn(l, t) {
    t === null ? zl(ca, ca.current) : zl(ca, t.pool);
  }
  function Jo() {
    var l = Mc();
    return l === null ? null : { parent: Dl._currentValue, pool: l };
  }
  var qa = Error(m(460)), Dc = Error(m(474)), Gn = Error(m(542)), Xn = { then: function() {
  } };
  function Fo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Wo(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Vt, Vt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, ko(l), l === void 0 && !("reason" in t) ? Error(m(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = El, l !== null && 100 < l.shellSuspendCounter)
            throw Error(m(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, ko(l), l;
        }
        throw sa = t, qa;
    }
  }
  function fa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (sa = e, qa) : e;
    }
  }
  var sa = null;
  function $o() {
    if (sa === null) throw Error(m(459));
    var l = sa;
    return sa = null, l;
  }
  function ko(l) {
    if (l === qa || l === Gn)
      throw Error(m(483));
  }
  var Ya = null, Mu = 0;
  function Qn(l) {
    var t = Mu;
    return Mu += 1, Ya === null && (Ya = []), Wo(Ya, l, t);
  }
  function je(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Zn(l, t) {
    throw t.$$typeof === ol ? Error(m(525)) : (l = Object.prototype.toString.call(t), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Io(l) {
    function t(h, o) {
      if (l) {
        var g = h.deletions;
        g === null ? (h.deletions = [o], h.flags |= 16) : g.push(o);
      }
    }
    function e(h, o) {
      if (!l) return null;
      for (; o !== null; )
        t(h, o), o = o.sibling;
      return null;
    }
    function a(h) {
      for (var o = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? o.set(h.index, h) : o.set(h.key, h), h = h.sibling;
      return o;
    }
    function u(h, o) {
      return h = ce(h, o), h.index = 0, h.sibling = null, h;
    }
    function n(h, o, g) {
      return h.index = g, l ? (g = h.alternate, g !== null ? (g = g.index, g < o ? (h.flags |= 2, o) : g) : (h.flags |= 134217730, o)) : (h.flags |= 1048576, o);
    }
    function i(h) {
      return l && h.alternate === null && (h.flags |= 134217730), h;
    }
    function c(h, o, g, E) {
      return o === null || o.tag !== 6 ? (o = Ec(g, h.mode, E), o.return = h, o) : (o = u(o, g), o.return = h, o);
    }
    function s(h, o, g, E) {
      var M = g.type;
      return M === Nt ? (h = T(
        h,
        o,
        g.props.children,
        E,
        g.key
      ), je(h, g), h) : o !== null && (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === ml && fa(M) === o.type) ? (o = u(o, g.props), je(o, g), o.return = h, o) : (o = Dn(
        g.type,
        g.key,
        g.props,
        null,
        h.mode,
        E
      ), je(o, g), o.return = h, o);
    }
    function v(h, o, g, E) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== g.containerInfo || o.stateNode.implementation !== g.implementation ? (o = zc(g, h.mode, E), o.return = h, o) : (o = u(o, g.children || []), o.return = h, o);
    }
    function T(h, o, g, E, M) {
      return o === null || o.tag !== 7 ? (o = ta(
        g,
        h.mode,
        E,
        M
      ), o.return = h, o) : (o = u(o, g), o.return = h, o);
    }
    function z(h, o, g) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Ec(
          "" + o,
          h.mode,
          g
        ), o.return = h, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Xt:
            return g = Dn(
              o.type,
              o.key,
              o.props,
              null,
              h.mode,
              g
            ), je(g, o), g.return = h, g;
          case zt:
            return o = zc(
              o,
              h.mode,
              g
            ), o.return = h, o;
          case ml:
            return o = fa(o), z(h, o, g);
        }
        if (rl(o) || B(o))
          return o = ta(
            o,
            h.mode,
            g,
            null
          ), o.return = h, o;
        if (typeof o.then == "function")
          return z(h, Qn(o), g);
        if (o.$$typeof === Yl)
          return z(
            h,
            qn(h, o),
            g
          );
        Zn(h, o);
      }
      return null;
    }
    function d(h, o, g, E) {
      var M = o !== null ? o.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return M !== null ? null : c(h, o, "" + g, E);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Xt:
            return g.key === M ? s(h, o, g, E) : null;
          case zt:
            return g.key === M ? v(h, o, g, E) : null;
          case ml:
            return g = fa(g), d(h, o, g, E);
        }
        if (rl(g) || B(g))
          return M !== null ? null : T(h, o, g, E, null);
        if (typeof g.then == "function")
          return d(
            h,
            o,
            Qn(g),
            E
          );
        if (g.$$typeof === Yl)
          return d(
            h,
            o,
            qn(h, g),
            E
          );
        Zn(h, g);
      }
      return null;
    }
    function b(h, o, g, E, M) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return h = h.get(g) || null, c(o, h, "" + E, M);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Xt:
            return h = h.get(
              E.key === null ? g : E.key
            ) || null, s(o, h, E, M);
          case zt:
            return h = h.get(
              E.key === null ? g : E.key
            ) || null, v(o, h, E, M);
          case ml:
            return E = fa(E), b(
              h,
              o,
              g,
              E,
              M
            );
        }
        if (rl(E) || B(E))
          return h = h.get(g) || null, T(o, h, E, M, null);
        if (typeof E.then == "function")
          return b(
            h,
            o,
            g,
            Qn(E),
            M
          );
        if (E.$$typeof === Yl)
          return b(
            h,
            o,
            g,
            qn(o, E),
            M
          );
        Zn(o, E);
      }
      return null;
    }
    function j(h, o, g, E) {
      for (var M = null, ul = null, R = o, G = o = 0, Rl = null; R !== null && G < g.length; G++) {
        R.index > G ? (Rl = R, R = null) : Rl = R.sibling;
        var nl = d(
          h,
          R,
          g[G],
          E
        );
        if (nl === null) {
          R === null && (R = Rl);
          break;
        }
        l && R && nl.alternate === null && t(h, R), o = n(nl, o, G), ul === null ? M = nl : ul.sibling = nl, ul = nl, R = Rl;
      }
      if (G === g.length)
        return e(h, R), I && fe(h, G), M;
      if (R === null) {
        for (; G < g.length; G++)
          R = z(h, g[G], E), R !== null && (o = n(
            R,
            o,
            G
          ), ul === null ? M = R : ul.sibling = R, ul = R);
        return I && fe(h, G), M;
      }
      for (R = a(R); G < g.length; G++)
        Rl = b(
          R,
          h,
          G,
          g[G],
          E
        ), Rl !== null && (l && (nl = Rl.alternate, nl !== null && R.delete(nl.key === null ? G : nl.key)), o = n(
          Rl,
          o,
          G
        ), ul === null ? M = Rl : ul.sibling = Rl, ul = Rl);
      return l && R.forEach(function(we) {
        return t(h, we);
      }), I && fe(h, G), M;
    }
    function D(h, o, g, E) {
      if (g == null) throw Error(m(151));
      for (var M = null, ul = null, R = o, G = o = 0, Rl = null, nl = g.next(); R !== null && !nl.done; G++, nl = g.next()) {
        R.index > G ? (Rl = R, R = null) : Rl = R.sibling;
        var we = d(h, R, nl.value, E);
        if (we === null) {
          R === null && (R = Rl);
          break;
        }
        l && R && we.alternate === null && t(h, R), o = n(we, o, G), ul === null ? M = we : ul.sibling = we, ul = we, R = Rl;
      }
      if (nl.done)
        return e(h, R), I && fe(h, G), M;
      if (R === null) {
        for (; !nl.done; G++, nl = g.next())
          nl = z(h, nl.value, E), nl !== null && (o = n(nl, o, G), ul === null ? M = nl : ul.sibling = nl, ul = nl);
        return I && fe(h, G), M;
      }
      for (R = a(R); !nl.done; G++, nl = g.next())
        nl = b(R, h, G, nl.value, E), nl !== null && (l && (Rl = nl.alternate, Rl !== null && R.delete(
          Rl.key === null ? G : Rl.key
        )), o = n(nl, o, G), ul === null ? M = nl : ul.sibling = nl, ul = nl);
      return l && R.forEach(function(dy) {
        return t(h, dy);
      }), I && fe(h, G), M;
    }
    function W(h, o, g, E) {
      if (typeof g == "object" && g !== null && g.type === Nt && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Xt:
            l: {
              for (var M = g.key; o !== null; ) {
                if (o.key === M) {
                  if (M = g.type, M === Nt) {
                    if (o.tag === 7) {
                      e(
                        h,
                        o.sibling
                      ), E = u(
                        o,
                        g.props.children
                      ), je(E, g), E.return = h, h = E;
                      break l;
                    }
                  } else if (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === ml && fa(M) === o.type) {
                    e(
                      h,
                      o.sibling
                    ), E = u(o, g.props), je(E, g), E.return = h, h = E;
                    break l;
                  }
                  e(h, o);
                  break;
                } else t(h, o);
                o = o.sibling;
              }
              g.type === Nt ? (E = ta(
                g.props.children,
                h.mode,
                E,
                g.key
              ), je(E, g), E.return = h, h = E) : (E = Dn(
                g.type,
                g.key,
                g.props,
                null,
                h.mode,
                E
              ), je(E, g), E.return = h, h = E);
            }
            return i(h);
          case zt:
            l: {
              for (M = g.key; o !== null; ) {
                if (o.key === M)
                  if (o.tag === 4 && o.stateNode.containerInfo === g.containerInfo && o.stateNode.implementation === g.implementation) {
                    e(
                      h,
                      o.sibling
                    ), E = u(o, g.children || []), E.return = h, h = E;
                    break l;
                  } else {
                    e(h, o);
                    break;
                  }
                else t(h, o);
                o = o.sibling;
              }
              E = zc(g, h.mode, E), E.return = h, h = E;
            }
            return i(h);
          case ml:
            return g = fa(g), W(
              h,
              o,
              g,
              E
            );
        }
        if (rl(g))
          return j(
            h,
            o,
            g,
            E
          );
        if (B(g)) {
          if (M = B(g), typeof M != "function") throw Error(m(150));
          return g = M.call(g), D(
            h,
            o,
            g,
            E
          );
        }
        if (typeof g.then == "function")
          return W(
            h,
            o,
            Qn(g),
            E
          );
        if (g.$$typeof === Yl)
          return W(
            h,
            o,
            qn(h, g),
            E
          );
        Zn(h, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, o !== null && o.tag === 6 ? (e(h, o.sibling), E = u(o, g), E.return = h, h = E) : (e(h, o), E = Ec(g, h.mode, E), E.return = h, h = E), i(h)) : e(h, o);
    }
    return function(h, o, g, E) {
      try {
        Mu = 0;
        var M = W(
          h,
          o,
          g,
          E
        );
        return Ya = null, M;
      } catch (R) {
        if (R === qa || R === Gn) throw R;
        var ul = at(29, R, null, h.mode);
        return ul.lanes = E, ul.return = h, ul;
      }
    };
  }
  var oa = Io(!0), Po = Io(!1), Ae = !1;
  function Cc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Uc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function pe(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Me(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (dl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Mn(l), Bo(l, null, e), t;
    }
    return pn(l, a, t, e), Mn(l);
  }
  function Du(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Gs(l, e);
    }
  }
  function Rc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Hc = !1;
  function Cu() {
    if (Hc) {
      var l = Ba;
      if (l !== null) throw l;
    }
  }
  function Uu(l, t, e, a) {
    Hc = !1;
    var u = l.updateQueue;
    Ae = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var s = c, v = s.next;
      s.next = null, i === null ? n = v : i.next = v, i = s;
      var T = l.alternate;
      T !== null && (T = T.updateQueue, c = T.lastBaseUpdate, c !== i && (c === null ? T.firstBaseUpdate = v : c.next = v, T.lastBaseUpdate = s));
    }
    if (n !== null) {
      var z = u.baseState;
      i = 0, T = v = s = null, c = n;
      do {
        var d = c.lane & -536870913, b = d !== c.lane;
        if (b ? (al & d) === d : (a & d) === d) {
          d !== 0 && d === ia && (Hc = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var j = l, D = c;
            d = t;
            var W = e;
            switch (D.tag) {
              case 1:
                if (j = D.payload, typeof j == "function") {
                  z = j.call(W, z, d);
                  break l;
                }
                z = j;
                break l;
              case 3:
                j.flags = j.flags & -65537 | 128;
              case 0:
                if (j = D.payload, d = typeof j == "function" ? j.call(W, z, d) : j, d == null) break l;
                z = ll({}, z, d);
                break l;
              case 2:
                Ae = !0;
            }
          }
          d = c.callback, d !== null && (l.flags |= 64, b && (l.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [d] : b.push(d));
        } else
          b = {
            lane: d,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, T === null ? (v = T = b, s = z) : T = T.next = b, i |= d;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          b = c, c = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
        }
      } while (!0);
      T === null && (s = z), u.baseState = s, u.firstBaseUpdate = v, u.lastBaseUpdate = T, n === null && (u.shared.lanes = 0), qe |= i, l.lanes = i, l.memoizedState = z;
    }
  }
  function lr(l, t) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(t);
  }
  function tr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        lr(e[l], t);
  }
  var De = Qt(null), Vn = Qt(0);
  function er(l, t) {
    l = ve, zl(Vn, l), zl(De, t), ve = l | t.baseLanes;
  }
  function Bc() {
    zl(Vn, ve), zl(De, De.current);
  }
  function qc() {
    ve = Vn.current, Vl(De), Vl(Vn);
  }
  var wl = Qt(null), kl = null;
  function Ce(l) {
    var t = l.alternate;
    zl(Jl, Jl.current & 1), zl(wl, l), kl === null && (t === null || De.current !== null || t.memoizedState !== null) && (kl = l);
  }
  function Yc(l) {
    zl(Jl, Jl.current), zl(wl, l), kl === null && (kl = l);
  }
  function ar(l) {
    l.tag === 22 ? (zl(Jl, Jl.current), zl(wl, l), kl === null && (kl = l)) : Ue();
  }
  function Ue() {
    zl(Jl, Jl.current), zl(wl, wl.current);
  }
  function vt(l) {
    Vl(wl), kl === l && (kl = null), Vl(Jl);
  }
  var Jl = Qt(0);
  function Ru(l, t) {
    zl(wl, wl.current), zl(Jl, t);
  }
  function Gc(l) {
    Vl(Jl), Vl(wl), kl === l && (kl = null);
  }
  function Ln(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || fs(e) || ss(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var re = 0, F = null, bl = null, Cl = null, Kn = !1, Ga = !1, ra = !1, wn = 0, Hu = 0, Xa = null, U0 = 0;
  function jl() {
    throw Error(m(321));
  }
  function Xc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!ht(l[e], t[e])) return !1;
    return !0;
  }
  function Qc(l, t, e, a, u, n) {
    return re = n, F = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? Xr : Qr, ra = !1, n = e(a, u), ra = !1, Ga && (n = nr(
      t,
      e,
      a,
      u
    )), ur(l), n;
  }
  function ur(l) {
    U.H = Pn;
    var t = bl !== null && bl.next !== null;
    if (re = 0, Cl = bl = F = null, Kn = !1, Hu = 0, Xa = null, t) throw Error(m(300));
    l === null || Ul || (l = l.dependencies, l !== null && Bn(l) && (Ul = !0));
  }
  function nr(l, t, e, a) {
    F = l;
    var u = 0;
    do {
      if (Ga && (Xa = null), Hu = 0, Ga = !1, 25 <= u) throw Error(m(301));
      if (u += 1, Cl = bl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = Q0, n = t(e, a);
    } while (Ga);
    return n;
  }
  function R0() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Bu(t) : t, l = l.useState()[0], (bl !== null ? bl.memoizedState : null) !== l && (F.flags |= 1024), t;
  }
  function Zc() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Vc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Lc(l) {
    if (Kn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Kn = !1;
    }
    re = 0, Cl = bl = F = null, Ga = !1, Hu = wn = 0, Xa = null;
  }
  function Pl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Cl === null ? F.memoizedState = Cl = l : Cl = Cl.next = l, Cl;
  }
  function Ml() {
    if (bl === null) {
      var l = F.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = bl.next;
    var t = Cl === null ? F.memoizedState : Cl.next;
    if (t !== null)
      Cl = t, bl = l;
    else {
      if (l === null)
        throw F.alternate === null ? Error(m(467)) : Error(m(310));
      bl = l, l = {
        memoizedState: bl.memoizedState,
        baseState: bl.baseState,
        baseQueue: bl.baseQueue,
        queue: bl.queue,
        next: null
      }, Cl === null ? F.memoizedState = Cl = l : Cl = Cl.next = l;
    }
    return Cl;
  }
  function Jn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Bu(l) {
    var t = Hu;
    return Hu += 1, Xa === null && (Xa = []), l = Wo(Xa, l, t), t = F, (Cl === null ? t.memoizedState : Cl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? Xr : Qr), l;
  }
  function Fn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Bu(l);
      if (l.$$typeof === _) return;
      if (l.$$typeof === Yl) return Kl(l);
    }
    throw Error(m(438, String(l)));
  }
  function Kc(l) {
    var t = null, e = F.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = F.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Jn(), F.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Fe;
    return t.index++, e;
  }
  function de(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Wn(l) {
    var t = Ml();
    return wc(t, bl, l);
  }
  function wc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(m(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, s = null, v = t, T = !1;
      do {
        var z = v.lane & -536870913;
        if (z !== v.lane ? (al & z) === z : (re & z) === z) {
          var d = v.revertLane;
          if (d === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), z === ia && (T = !0);
          else if ((re & d) === d) {
            v = v.next, d === ia && (T = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, s === null ? (c = s = z, i = n) : s = s.next = z, F.lanes |= d, qe |= d;
          z = v.action, ra && e(n, z), n = v.hasEagerState ? v.eagerState : e(n, z);
        } else
          d = {
            lane: z,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, s === null ? (c = s = d, i = n) : s = s.next = d, F.lanes |= z, qe |= z;
        v = v.next;
      } while (v !== null && v !== t);
      if (s === null ? i = n : s.next = c, !ht(n, l.memoizedState) && (Ul = !0, T && (e = Ba, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Jc(l) {
    var t = Ml(), e = t.queue;
    if (e === null) throw Error(m(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      ht(n, t.memoizedState) || (Ul = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function ir(l, t, e) {
    var a = F, u = Ml(), n = I;
    if (n) {
      if (e === void 0) throw Error(m(407));
      e = e();
    } else e = t();
    var i = !ht(
      (bl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Ul = !0), u = u.queue, $c(sr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Cl !== null && (Cl.memoizedState.tag & 1) !== 0, Qa(
      l ? 9 : 8,
      { destroy: void 0 },
      fr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, El === null) throw Error(m(349));
      n || (re & 127) !== 0 || cr(a, t, e);
    }
    return e;
  }
  function cr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = F.updateQueue, t === null ? (t = Jn(), F.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function fr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, or(t) && rr(l);
  }
  function sr(l, t, e) {
    return e(function() {
      or(t) && rr(l);
    });
  }
  function or(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !ht(l, e);
    } catch {
      return !0;
    }
  }
  function rr(l) {
    var t = la(l, 2);
    t !== null && ct(t, l, 2);
  }
  function Fc(l) {
    var t = Pl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ra) {
        Te(!0);
        try {
          e();
        } finally {
          Te(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: de,
      lastRenderedState: l
    }, t;
  }
  function dr(l, t, e, a) {
    return l.baseState = e, wc(
      l,
      bl,
      typeof a == "function" ? a : de
    );
  }
  function H0(l, t, e, a, u) {
    if (In(l)) throw Error(m(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      U.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, mr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function mr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = U.T, i = {};
      i.types = n !== null ? n.types : null, U.T = i;
      try {
        var c = e(u, a), s = U.S;
        s !== null && s(i, c), hr(l, t, c);
      } catch (v) {
        Wc(l, t, v);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), U.T = n;
      }
    } else
      try {
        n = e(u, a), hr(l, t, n);
      } catch (v) {
        Wc(l, t, v);
      }
  }
  function hr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        vr(l, t, a);
      },
      function(a) {
        return Wc(l, t, a);
      }
    ) : vr(l, t, e);
  }
  function vr(l, t, e) {
    t.status = "fulfilled", t.value = e, yr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, mr(l, e)));
  }
  function Wc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, yr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function yr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function gr(l, t) {
    return t;
  }
  function Sr(l, t) {
    if (I) {
      var e = El.formState;
      if (e !== null) {
        l: {
          var a = F;
          if (I) {
            if (Nl) {
              t: {
                for (var u = Nl, n = pt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Dt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Nl = Dt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            xe(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = Pl(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: gr,
      lastRenderedState: t
    }, e.queue = a, e = qr.bind(
      null,
      F,
      a
    ), a.dispatch = e, a = Fc(!1), n = tf.bind(
      null,
      F,
      !1,
      a.queue
    ), a = Pl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = H0.bind(
      null,
      F,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function br(l) {
    var t = Ml();
    return Tr(t, bl, l);
  }
  function Tr(l, t, e) {
    if (t = wc(
      l,
      t,
      gr
    )[0], l = Wn(de)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Bu(t);
      } catch (i) {
        throw i === qa ? Gn : i;
      }
    else a = t;
    t = Ml();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (F.flags |= 2048, Qa(
      9,
      { destroy: void 0 },
      B0.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function B0(l, t) {
    l.action = t;
  }
  function Er(l) {
    var t = Ml(), e = bl;
    if (e !== null)
      return Tr(t, e, l);
    Ml(), t = t.memoizedState, e = Ml();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Qa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = F.updateQueue, t === null && (t = Jn(), F.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function zr() {
    return Ml().memoizedState;
  }
  function $n(l, t, e, a) {
    var u = Pl();
    F.flags |= l, u.memoizedState = Qa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function kn(l, t, e, a) {
    var u = Ml();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    bl !== null && a !== null && Xc(a, bl.memoizedState.deps) ? u.memoizedState = Qa(t, n, e, a) : (F.flags |= l, u.memoizedState = Qa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Nr(l, t) {
    $n(8390656, 8, l, t);
  }
  function $c(l, t) {
    kn(2048, 8, l, t);
  }
  function q0(l) {
    F.flags |= 4;
    var t = F.updateQueue;
    if (t === null)
      t = Jn(), F.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function _r(l) {
    var t = Ml().memoizedState;
    return q0({ ref: t, nextImpl: l }), function() {
      if ((dl & 2) !== 0) throw Error(m(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function xr(l, t) {
    return kn(4, 2, l, t);
  }
  function Or(l, t) {
    return kn(4, 4, l, t);
  }
  function jr(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Ar(l, t, e) {
    e = e != null ? e.concat([l]) : null, kn(4, 4, jr.bind(null, t, l), e);
  }
  function kc() {
  }
  function pr(l, t) {
    var e = Ml();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Xc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Mr(l, t) {
    var e = Ml();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Xc(t, a[1]))
      return a[0];
    if (a = l(), ra) {
      Te(!0);
      try {
        l();
      } finally {
        Te(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function Ic(l, t, e) {
    return e === void 0 || (re & 1073741824) !== 0 && (al & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Xd(), F.lanes |= l, qe |= l, e);
  }
  function Dr(l, t, e, a) {
    return ht(e, t) ? e : De.current !== null ? (l = Ic(l, e, a), ht(l, t) || (Ul = !0), l) : (re & 106) === 0 || (re & 1073741824) !== 0 && (al & 261930) === 0 ? (Ul = !0, l.memoizedState = e) : (l = Xd(), F.lanes |= l, qe |= l, t);
  }
  function Cr(l, t, e, a, u) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var i = U.T, c = {};
    c.types = i !== null ? i.types : null, U.T = c, tf(l, !1, t, e);
    try {
      var s = u(), v = U.S;
      if (v !== null && v(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var T = C0(
          s,
          a
        );
        qu(
          l,
          t,
          T,
          bt(l)
        );
      } else
        qu(
          l,
          t,
          a,
          bt(l)
        );
    } catch (z) {
      qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: z },
        bt()
      );
    } finally {
      Z.p = n, i !== null && c.types !== null && (i.types = c.types), U.T = i;
    }
  }
  function Y0() {
  }
  function Pc(l, t, e, a) {
    if (l.tag !== 5) throw Error(m(476));
    var u = Ur(l).queue;
    Cr(
      l,
      u,
      t,
      te,
      e === null ? Y0 : function() {
        return Rr(l), e(a);
      }
    );
  }
  function Ur(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: te,
      baseState: te,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: te
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Rr(l) {
    var t = Ur(l);
    t.next === null && (t = l.alternate.memoizedState), qu(
      l,
      t.next.queue,
      {},
      bt()
    );
  }
  function lf() {
    return Kl(iu);
  }
  function Hr() {
    return Ml().memoizedState;
  }
  function Br() {
    return Ml().memoizedState;
  }
  function G0(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = bt();
          l = pe(e);
          var a = Me(t, l, e);
          a !== null && (ct(a, t, e), Du(a, t, e)), t = { cache: Ac() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function X0(l, t, e) {
    var a = bt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, In(l) ? Yr(t, e) : (e = bc(l, t, e, a), e !== null && (ct(e, l, a), Gr(e, t, a)));
  }
  function qr(l, t, e) {
    var a = bt();
    qu(l, t, e, a);
  }
  function qu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (In(l)) Yr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, ht(c, i))
            return pn(l, t, u, 0), El === null && An(), !1;
        } catch {
        }
      if (e = bc(l, t, u, a), e !== null)
        return ct(e, l, a), Gr(e, t, a), !0;
    }
    return !1;
  }
  function tf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: wf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, In(l)) {
      if (t) throw Error(m(479));
    } else
      t = bc(
        l,
        e,
        a,
        2
      ), t !== null && ct(t, l, 2);
  }
  function In(l) {
    var t = l.alternate;
    return l === F || t !== null && t === F;
  }
  function Yr(l, t) {
    Ga = Kn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Gr(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Gs(l, e);
    }
  }
  var Pn = {
    readContext: Kl,
    use: Fn,
    useCallback: jl,
    useContext: jl,
    useEffect: jl,
    useImperativeHandle: jl,
    useLayoutEffect: jl,
    useInsertionEffect: jl,
    useMemo: jl,
    useReducer: jl,
    useRef: jl,
    useState: jl,
    useDebugValue: jl,
    useDeferredValue: jl,
    useTransition: jl,
    useSyncExternalStore: jl,
    useId: jl,
    useHostTransitionStatus: jl,
    useFormState: jl,
    useActionState: jl,
    useOptimistic: jl,
    useMemoCache: jl,
    useCacheRefresh: jl,
    useEffectEvent: jl
  }, Xr = {
    readContext: Kl,
    use: Fn,
    useCallback: function(l, t) {
      return Pl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Kl,
    useEffect: Nr,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, $n(
        4194308,
        4,
        jr.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return $n(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      $n(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = Pl();
      t = t === void 0 ? null : t;
      var a = l();
      if (ra) {
        Te(!0);
        try {
          l();
        } finally {
          Te(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = Pl();
      if (e !== void 0) {
        var u = e(t);
        if (ra) {
          Te(!0);
          try {
            e(t);
          } finally {
            Te(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = X0.bind(
        null,
        F,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Pl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Fc(l);
      var t = l.queue, e = qr.bind(null, F, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: kc,
    useDeferredValue: function(l, t) {
      var e = Pl();
      return Ic(e, l, t);
    },
    useTransition: function() {
      var l = Fc(!1);
      return l = Cr.bind(
        null,
        F,
        l.queue,
        !0,
        !1
      ), Pl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = F, u = Pl();
      if (I) {
        if (e === void 0)
          throw Error(m(407));
        e = e();
      } else {
        if (e = t(), El === null)
          throw Error(m(349));
        (al & 127) !== 0 || cr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Nr(sr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Qa(
        9,
        { destroy: void 0 },
        fr.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = Pl(), t = El.identifierPrefix;
      if (I) {
        var e = Kt, a = Lt;
        e = (a & ~(1 << 32 - dt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = U0++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: lf,
    useFormState: Sr,
    useActionState: Sr,
    useOptimistic: function(l) {
      var t = Pl();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = tf.bind(
        null,
        F,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Kc,
    useCacheRefresh: function() {
      return Pl().memoizedState = G0.bind(
        null,
        F
      );
    },
    useEffectEvent: function(l) {
      var t = Pl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((dl & 2) !== 0)
          throw Error(m(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Qr = {
    readContext: Kl,
    use: Fn,
    useCallback: pr,
    useContext: Kl,
    useEffect: $c,
    useImperativeHandle: Ar,
    useInsertionEffect: xr,
    useLayoutEffect: Or,
    useMemo: Mr,
    useReducer: Wn,
    useRef: zr,
    useState: function() {
      return Wn(de);
    },
    useDebugValue: kc,
    useDeferredValue: function(l, t) {
      var e = Ml();
      return Dr(
        e,
        bl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wn(de)[0], t = Ml().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: ir,
    useId: Hr,
    useHostTransitionStatus: lf,
    useFormState: br,
    useActionState: br,
    useOptimistic: function(l, t) {
      var e = Ml();
      return dr(e, bl, l, t);
    },
    useMemoCache: Kc,
    useCacheRefresh: Br,
    useEffectEvent: _r
  }, Q0 = {
    readContext: Kl,
    use: Fn,
    useCallback: pr,
    useContext: Kl,
    useEffect: $c,
    useImperativeHandle: Ar,
    useInsertionEffect: xr,
    useLayoutEffect: Or,
    useMemo: Mr,
    useReducer: Jc,
    useRef: zr,
    useState: function() {
      return Jc(de);
    },
    useDebugValue: kc,
    useDeferredValue: function(l, t) {
      var e = Ml();
      return bl === null ? Ic(e, l, t) : Dr(
        e,
        bl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jc(de)[0], t = Ml().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: ir,
    useId: Hr,
    useHostTransitionStatus: lf,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l, t) {
      var e = Ml();
      return bl !== null ? dr(e, bl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Kc,
    useCacheRefresh: Br,
    useEffectEvent: _r
  };
  function ef(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : ll({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var af = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = bt(), u = pe(a);
      u.payload = t, e != null && (u.callback = e), t = Me(l, u, a), t !== null && (ct(t, l, a), Du(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = bt(), u = pe(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Me(l, u, a), t !== null && (ct(t, l, a), Du(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = bt(), a = pe(e);
      a.tag = 2, t != null && (a.callback = t), t = Me(l, a, e), t !== null && (ct(t, l, e), Du(t, l, e));
    }
  };
  function Zr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function Vr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && af.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = ll({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Lr(l) {
    jn(l);
  }
  function Kr(l) {
    console.error(l);
  }
  function wr(l) {
    jn(l);
  }
  function li(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Jr(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function uf(l, t, e) {
    return e = pe(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      li(l, t);
    }, e;
  }
  function Fr(l) {
    return l = pe(l), l.tag = 3, l;
  }
  function Wr(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Jr(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Jr(t, e, a), typeof u != "function" && (Ye === null ? Ye = /* @__PURE__ */ new Set([this]) : Ye.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Z0(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ua(
        t,
        e,
        u,
        !0
      ), e = wl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return kl === null ? Ei() : e.alternate === null && Al === 0 && (Al = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Vf(l, a, u)), !1;
        }
        throw Error(m(435, e.tag));
      }
      return Vf(l, a, u), Ei(), !1;
    }
    if (I)
      return t = wl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== _c && (l = Error(m(422), { cause: a }), Ou(Ot(l, e)))) : (a !== _c && (t = Error(m(423), {
        cause: a
      }), Ou(
        Ot(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Ot(a, e), u = uf(
        l.stateNode,
        a,
        u
      ), Rc(l, u), Al !== 4 && (Al = 2)), !1;
    var n = Error(m(520), { cause: a });
    if (n = Ot(n, e), Ku === null ? Ku = [n] : Ku.push(n), Al !== 4 && (Al = 2), t === null) return !0;
    a = Ot(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = uf(e.stateNode, a, l), Rc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ye === null || !Ye.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Fr(u), Wr(
              u,
              l,
              e,
              a
            ), Rc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var nf = Error(m(461)), Ul = !1;
  function Bl(l, t, e, a) {
    t.child = l === null ? Po(t, null, e, a) : oa(
      t,
      l.child,
      e,
      a
    );
  }
  function $r(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return na(t), a = Qc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Zc(), l !== null && !Ul ? (Vc(l, t, u), me(l, t, u)) : (I && c && Un(t), t.flags |= 1, Bl(l, t, a, u), t.child);
  }
  function kr(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Tc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, Ir(
        l,
        t,
        n,
        a,
        u
      )) : (l = Dn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !hf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(i, a) && l.ref === t.ref)
        return me(l, t, u);
    }
    return t.flags |= 1, l = ce(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Ir(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Nu(n, a) && l.ref === t.ref)
        if (Ul = !1, t.pendingProps = a = n, hf(l, u))
          (l.flags & 131072) !== 0 && (Ul = !0);
        else
          return t.lanes = l.lanes, me(l, t, u);
    }
    return cf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Pr(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return ld(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Yn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? er(t, n) : Bc(), ar(t);
      else
        return a = t.lanes = 536870912, ld(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Yn(t, n.cachePool), er(t, n), Ue(), t.memoizedState = null) : (l !== null && Yn(t, null), Bc(), Ue());
    return Bl(l, t, u, e), t.child;
  }
  function Yu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ld(l, t, e, a, u) {
    var n = Mc();
    return n = n === null ? null : { parent: Dl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Yn(t, null), Bc(), ar(t), l !== null && ua(l, t, a, !0), t.childLanes = u, null;
  }
  function ti(l, t) {
    return t = ei(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function td(l, t, e) {
    return oa(t, l.child, null, e), l = ti(t, t.pendingProps), l.flags |= 2, vt(t), t.memoizedState = null, l;
  }
  function V0(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (I) {
        if (a.mode === "hidden")
          return l = ti(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Yu(null, l);
        if (Yc(t), (l = Nl) ? (l = jm(
          l,
          pt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Lt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Xl = t, Nl = null)) : l = null, l === null) throw xe(t);
        return t.lanes = 536870912, null;
      }
      return ti(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Yc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = td(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(m(558));
      else if (Ul || ua(l, t, e, !1), u = (e & l.childLanes) !== 0, Ul || u) {
        if (De.current === null) {
          if (a = El, a !== null && (i = Xs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, la(l, i), ct(a, l, i), nf;
          Ei();
        }
        t = td(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Nl = Dt(i.nextSibling), Xl = t, I = !0, _e = null, pt = !1, l !== null && Qo(t, l), t = ti(t, a), t.flags |= 134221824;
      return t;
    }
    return l = ce(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Za(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(m(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function cf(l, t, e, a, u) {
    return na(t), e = Qc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Zc(), l !== null && !Ul ? (Vc(l, t, u), me(l, t, u)) : (I && a && Un(t), t.flags |= 1, Bl(l, t, e, u), t.child);
  }
  function ed(l, t, e, a, u, n) {
    return na(t), t.updateQueue = null, e = nr(
      t,
      a,
      e,
      u
    ), ur(l), a = Zc(), l !== null && !Ul ? (Vc(l, t, n), me(l, t, n)) : (I && a && Un(t), t.flags |= 1, Bl(l, t, e, n), t.child);
  }
  function ad(l, t, e, a, u) {
    if (na(t), t.stateNode === null) {
      var n = Ca, i = e.contextType;
      typeof i == "object" && i !== null && (n = Kl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = af, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Cc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Kl(i) : Ca, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (ef(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && af.enqueueReplaceState(n, n.state, null), Uu(t, a, n, u), Cu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, s = da(e, c);
      n.props = s;
      var v = n.context, T = e.contextType;
      i = Ca, typeof T == "object" && T !== null && (i = Kl(T));
      var z = e.getDerivedStateFromProps;
      T = typeof z == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, T || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || v !== i) && Vr(
        t,
        n,
        a,
        i
      ), Ae = !1;
      var d = t.memoizedState;
      n.state = d, Uu(t, a, n, u), Cu(), v = t.memoizedState, c || d !== v || Ae ? (typeof z == "function" && (ef(
        t,
        e,
        z,
        a
      ), v = t.memoizedState), (s = Ae || Zr(
        t,
        e,
        s,
        a,
        d,
        v,
        i
      )) ? (T || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = v), n.props = a, n.state = v, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Uc(l, t), i = t.memoizedProps, T = da(e, i), n.props = T, z = t.pendingProps, d = n.context, v = e.contextType, s = Ca, typeof v == "object" && v !== null && (s = Kl(v)), c = e.getDerivedStateFromProps, (v = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== z || d !== s) && Vr(
        t,
        n,
        a,
        s
      ), Ae = !1, d = t.memoizedState, n.state = d, Uu(t, a, n, u), Cu();
      var b = t.memoizedState;
      i !== z || d !== b || Ae || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof c == "function" && (ef(
        t,
        e,
        c,
        a
      ), b = t.memoizedState), (T = Ae || Zr(
        t,
        e,
        T,
        a,
        d,
        b,
        s
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        b,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), n.props = a, n.state = b, n.context = s, a = T) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Za(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = oa(
      t,
      l.child,
      null,
      u
    ), t.child = oa(
      t,
      null,
      e,
      u
    )) : Bl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = me(
      l,
      t,
      u
    ), l;
  }
  function ud(l, t, e, a) {
    return ea(), t.flags |= 256, Bl(l, t, e, a), t.child;
  }
  var ff = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function sf(l) {
    return { baseLanes: l, cachePool: Jo() };
  }
  function of(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= St), l;
  }
  function nd(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Jl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (I) {
        if (u ? Ce(t) : Ue(), (l = Nl) ? (l = jm(
          l,
          pt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Lt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Xl = t, Nl = null)) : l = null, l === null) throw xe(t);
        return ss(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ue(), u = t.mode, n = ei(
        { mode: "hidden", children: n },
        u
      ), a = ta(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = sf(e), a.childLanes = of(
        l,
        i,
        e
      ), t.memoizedState = ff, Yu(null, a)) : (Ce(t), rf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var s = c.dehydrated;
      if (s !== null)
        return L0(
          l,
          t,
          n,
          i,
          a,
          s,
          c,
          e
        );
    }
    return u ? (Ue(), u = a.fallback, n = t.mode, c = l.child, s = c.sibling, a = ce(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, s !== null ? u = ce(s, u) : (u = ta(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Yu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = sf(e) : (n = u.cachePool, n !== null ? (c = Dl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Jo(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = of(
      l,
      i,
      e
    ), t.memoizedState = ff, Yu(l.child, a)) : (Ce(t), e = l.child, l = e.sibling, e = ce(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function rf(l, t) {
    return t = ei(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ei(l, t) {
    return l = at(22, l, null, t), l.lanes = 0, l;
  }
  function ai(l, t, e) {
    return oa(t, l.child, null, e), l = rf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function L0(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Ce(t), t.flags &= -257, ai(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Ue(), t.child = l.child, t.flags |= 128, null) : (Ue(), n = u.fallback, i = t.mode, u = ei(
        { mode: "visible", children: u.children },
        i
      ), n = ta(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, oa(t, l.child, null, c), u = t.child, u.memoizedState = sf(c), u.childLanes = of(
        l,
        a,
        c
      ), t.memoizedState = ff, Yu(null, u));
    if (Ce(t), ss(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(m(419)), u.stack = "", u.digest = a, Ou({ value: u, source: null, stack: null })), ai(
        l,
        t,
        c
      );
    }
    if (Ul || ua(l, t, c, !1), a = (c & l.childLanes) !== 0, Ul || a) {
      if (De.current !== null)
        return ai(
          l,
          t,
          c
        );
      if (a = El, a !== null && (u = Xs(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, la(l, u), ct(a, l, u), nf;
      return fs(n) || Ei(), ai(
        l,
        t,
        c
      );
    }
    return fs(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Nl = Dt(n.nextSibling), Xl = t, I = !0, _e = null, pt = !1, l !== null && Qo(t, l), t = rf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function id(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Hn(l.return, t, e);
  }
  function cd(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Ln(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ui(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function df(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function mf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Jl.current;
    if (t.flags & 128)
      return Ru(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Ru(t, i), u === "backwards" && l !== null ? (df(l), Bl(l, t, a, e), df(l)) : Bl(l, t, a, e), a = I ? xu : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && id(l, e, t);
        else if (l.tag === 19)
          id(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = cd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, df(t)), ui(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Ln(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ui(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ui(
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
        e = cd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ui(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function fd(l, t, e) {
    var a = t.pendingProps;
    return Oe(t, t.type, a.value), Bl(l, t, a.children, e), t.child;
  }
  function me(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), qe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (ua(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(m(153));
    if (t.child !== null) {
      for (l = t.child, e = ce(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = ce(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function hf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function K0(l, t, e) {
    switch (t.tag) {
      case 3:
        sn(t, t.stateNode.containerInfo), Oe(t, Dl, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Xi(t);
        break;
      case 4:
        sn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Oe(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Yc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ce(t), t.flags |= 128, null;
          a = ua(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? nd(l, t, e) : (Ce(t), l = me(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Ce(t);
        break;
      case 19:
        if (t.flags & 128)
          return mf(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (ua(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return mf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Ru(t, Jl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Pr(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Oe(t, Dl, l.memoizedState.cache);
    }
    return me(l, t, e);
  }
  function sd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ul = !0;
      else {
        if (!hf(l, e) && (t.flags & 128) === 0)
          return Ul = !1, K0(
            l,
            t,
            e
          );
        Ul = (l.flags & 131072) !== 0;
      }
    else
      Ul = !1, I && (t.flags & 1048576) !== 0 && Xo(t, xu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = fa(t.elementType), t.type = l, typeof l == "function")
            Tc(l) ? (a = da(l, a), t.tag = 1, t = ad(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = cf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === A) {
                t.tag = 11, t = $r(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Tl) {
                t.tag = 14, t = kr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Yl) {
                t.tag = 10, t.type = l, t = fd(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = cl(l) || l, Error(m(306, t, ""));
          }
        }
        return t;
      case 0:
        return cf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = da(
          a,
          t.pendingProps
        ), ad(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (sn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Uc(l, t), Uu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Oe(t, Dl, a), a !== n.cache && jc(
            t,
            [Dl],
            e,
            !0
          ), Cu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ud(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Ot(
                Error(m(424)),
                t
              ), Ou(u), t = ud(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Nl = Dt(l.firstChild), Xl = t, I = !0, _e = null, pt = !0, e = Po(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ea(), a === u) {
              t = me(
                l,
                t,
                e
              );
              break l;
            }
            Bl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Za(l, t), l === null ? (e = Rm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : I || (t.stateNode = mm(
          t.type,
          t.pendingProps,
          Se.current,
          t
        )) : t.memoizedState = Rm(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xi(t), l === null && I && (a = t.stateNode = Mm(
          t.type,
          t.pendingProps,
          Se.current
        ), Xl = t, pt = !0, u = Nl, Qe(t.type) ? (os = u, Nl = Dt(a.firstChild)) : Nl = u), Bl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Za(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && I && ((u = a = Nl) && (a = Gv(
          a,
          t.type,
          t.pendingProps,
          pt
        ), a !== null ? (t.stateNode = a, Xl = t, Nl = Dt(a.firstChild), pt = !1, u = !0) : u = !1), u || xe(t)), Xi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, ts(u, n) ? a = null : i !== null && ts(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Qc(
          l,
          t,
          R0,
          null,
          null,
          e
        ), iu._currentValue = u), Za(l, t), Bl(l, t, a, e), t.child;
      case 6:
        return l === null && I && ((l = e = Nl) && (e = Xv(
          e,
          t.pendingProps,
          pt
        ), e !== null ? (t.stateNode = e, Xl = t, Nl = null, l = !0) : l = !1), l || xe(t)), null;
      case 13:
        return nd(l, t, e);
      case 4:
        return sn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = oa(
          t,
          null,
          a,
          e
        ) : Bl(l, t, a, e), t.child;
      case 11:
        return $r(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Za(l, t), Bl(l, t, a, e), t.child;
      case 8:
        return Bl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Bl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return fd(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, na(t), u = Kl(u), a = a(u), t.flags |= 1, Bl(l, t, a, e), t.child;
      case 14:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return Ir(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return mf(l, t, e);
      case 31:
        return V0(l, t, e);
      case 22:
        return Pr(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return na(t), a = Kl(Dl), l === null ? (u = Mc(), u === null && (u = El, n = Ac(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Cc(t), Oe(t, Dl, u)) : ((l.lanes & e) !== 0 && (Uc(l, t), Uu(t, null, null, e), Cu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Oe(t, Dl, a)) : (a = n.cache, Oe(t, Dl, a), a !== u.cache && jc(
          t,
          [Dl],
          e,
          !0
        ))), Bl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : I && Un(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Za(l, t), Bl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(m(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function vf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Ym(t, a) : Ym(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Ld()) l.flags |= 8192;
        else
          throw sa = Xn, Dc;
    } else l.flags &= -16777217;
  }
  function od(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Gm(t))
      if (Ld()) l.flags |= 8192;
      else
        throw sa = Xn, Dc;
  }
  function ni(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qs() : 536870912, l.lanes |= t, Ja |= t);
  }
  function Gu(l, t) {
    if (!I)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function _l(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function w0(l, t, e) {
    var a = t.pendingProps;
    switch (Nc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return _l(t), null;
      case 1:
        return _l(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), oe(Dl), ba(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ha(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, xc())), _l(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (_l(t), od(t, n)) : (_l(t), vf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), _l(t), od(t, n)) : (_l(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), _l(t), vf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (on(t), e = Se.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return _l(t), t.subtreeFlags &= -33554433, null;
          }
          l = Zt.current, Ha(t) ? Zo(t) : (l = Mm(u, a, e), t.stateNode = l, he(t));
        }
        return _l(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (on(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return _l(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Zt.current, Ha(t))
            Zo(t);
          else {
            var i = $u(
              Se.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Ll] = t, n[et] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Wl(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && he(t);
          }
        }
        return _l(t), t.subtreeFlags &= -33554433, vf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(m(166));
          if (l = Se.current, Ha(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Xl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Ll] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || sm(l.nodeValue, e)), l || xe(t, !0);
          } else
            l = $u(l).createTextNode(
              a
            ), l[Ll] = t, t.stateNode = l;
        }
        return _l(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ha(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(m(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(557));
              l[Ll] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            _l(t), l = !1;
          } else
            e = xc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(m(558));
        }
        return _l(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ha(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(m(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(m(317));
              u[Ll] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            _l(t), u = !1;
          } else
            u = xc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
        }
        return vt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ni(t, t.updateQueue), _l(t), null);
      case 4:
        return ba(), l === null && $f(t.stateNode.containerInfo), t.flags |= 67108864, _l(t), null;
      case 10:
        return oe(t.type), _l(t), null;
      case 19:
        if (Gc(t), a = t.memoizedState, a === null) return _l(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Gu(a, !1);
          else {
            if (Al !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Ln(l), n !== null) {
                  for (t.flags |= 128, Gu(a, !1), l = n.updateQueue, t.updateQueue = l, ni(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    qo(e, l), e = e.sibling;
                  return Ru(
                    t,
                    Jl.current & 1 | 2
                  ), I && fe(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ot() > gi && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Ln(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ni(t, l), Gu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !I)
                return _l(t), null;
            } else
              2 * ot() - a.renderingStartTime > gi && e !== 536870912 && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ot(), l.sibling = null, n = Jl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || I ? Ru(t, n) : (e = n, zl(wl, t), zl(Jl, e), kl === null && (kl = t)), I && fe(t, a.treeForkCount), l;
        }
        return _l(t), null;
      case 22:
      case 23:
        return vt(t), qc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (_l(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _l(t), e = t.updateQueue, e !== null && ni(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Vl(ca), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), oe(Dl), _l(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, _l(t), null;
    }
    throw Error(m(156, t.tag));
  }
  function J0(l, t) {
    switch (Nc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return oe(Dl), ba(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return on(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (vt(t), t.alternate === null)
            throw Error(m(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (vt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(m(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Gc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ba(), null;
      case 10:
        return oe(t.type), null;
      case 22:
      case 23:
        return vt(t), qc(), l !== null && Vl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return oe(Dl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function rd(l, t) {
    switch (Nc(t), t.tag) {
      case 3:
        oe(Dl), ba();
        break;
      case 26:
      case 27:
      case 5:
        on(t);
        break;
      case 4:
        ba();
        break;
      case 31:
        t.memoizedState !== null && vt(t);
        break;
      case 13:
        vt(t);
        break;
      case 19:
        Gc(t);
        break;
      case 10:
        oe(t.type);
        break;
      case 22:
      case 23:
        vt(t), qc(), l !== null && Vl(ca);
        break;
      case 24:
        oe(Dl);
    }
  }
  function Xu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      gl(t, t.return, c);
    }
  }
  function Re(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var s = e, v = c;
              try {
                v();
              } catch (T) {
                gl(
                  u,
                  s,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (T) {
      gl(t, t.return, T);
    }
  }
  function dd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        tr(t, e);
      } catch (a) {
        gl(l, l.return, a);
      }
    }
  }
  function md(l, t, e) {
    e.props = da(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      gl(l, t, a);
    }
  }
  function wt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = ne(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Tm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Tt(l);
              S(
                l.child,
                !1,
                qv,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (c) {
      gl(l, t, c);
    }
  }
  function Fl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          gl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          gl(l, t, u);
        }
      else e.current = null;
  }
  function ii(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Om(
          l.stateNode,
          t[e]
        );
  }
  function hd(l) {
    for (var t = l.return; t !== null && (gf(t) && Om(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function Qu(l) {
    for (var t = l.return; t !== null && (gf(t) && Yv(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function yf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function gf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Sf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      gl(l, l.return, u);
    }
  }
  function bf(l, t, e) {
    try {
      var a = l.stateNode;
      bv(a, l.type, e, t), a[et] = t;
    } catch (u) {
      gl(l, l.return, u);
    }
  }
  function vd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Qe(l.type) || l.tag === 4;
  }
  function Tf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || vd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Qe(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ef(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Vt)), ii(l, a), fl = !0;
    else if (u !== 4 && (u === 27 && (ii(l, a), a = null, Qe(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ef(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Ef(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ci(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ii(l, a), fl = !0;
    else if (u !== 4 && (u === 27 && (ii(l, a), a = null, Qe(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ci(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        ci(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function yd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Wl(t, a, e), t[Ll] = l, t[et] = e;
    } catch (n) {
      gl(l, l.return, n);
    }
  }
  var fi = !1, yt = null;
  function gd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (fi = !0);
  }
  var Jt = null;
  function Sd() {
    var l = Jt;
    return Jt = null, l;
  }
  var ut = 0;
  function Va(l, t, e, a, u) {
    return ut = 0, bd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function bd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = us(i);
          a.push(c), c.view && (n = !0);
        } else
          n || us(i).view && (n = !0);
        fi = !0, Sm(
          i,
          ut === 0 ? t : t + "_" + ut,
          e
        ), ut++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || bd(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Ft(l, t) {
    for (; l !== null; )
      l.tag === 5 ? bm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Ft(
        l.child,
        t
      )), l = l.sibling;
  }
  function si(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (si(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(m(544));
          var e = t.name;
          t = ie(t.default, t.share), t !== "none" && (Va(
            l,
            e,
            t,
            null,
            !1
          ) || Ft(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ne(a, e), n = ie(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, u, n, null, !1) ? (si(l), e.paired || t || ka(l, a.onEnter)) : Ft(l.child, !1) : si(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zf(l, t), l = l.sibling;
    else si(l);
  }
  function Nf(l) {
    if (yt !== null && yt.size !== 0) {
      var t = yt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = ie(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Va(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, ka(l, e.onShare)) : Ft(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Nf(l);
          }
          l = l.sibling;
        }
    }
  }
  function _f(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ne(t, l.stateNode), a = yt !== null ? yt.get(e) : void 0, u = ie(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Va(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, yt.delete(e), ka(l, t.onShare)) : ka(l, t.onExit) : Ft(l.child, !1)), yt !== null && Nf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l), l = l.sibling;
    else
      yt !== null && Nf(l);
  }
  function Td(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ne(t, l.stateNode);
        t = ie(t.default, t.update), l.flags &= -5, t !== "none" && Va(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Td(l);
      l = l.sibling;
    }
  }
  function xf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Ft(l.child, !1));
          }
          xf(l);
        }
        l = l.sibling;
      }
  }
  function oi(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Ft(l.child, !1), xf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        oi(l), l = l.sibling;
    else xf(l);
  }
  function Ed(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Ft(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Ed(l), l = l.sibling;
  }
  function Of(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null && ut < n.length) {
          var v = n[ut], T = us(s);
          (v.view || T.view) && (c = !0);
          var z;
          if (z = (l.flags & 4) === 0)
            if (T.clip) z = !0;
            else {
              z = v.rect;
              var d = T.rect;
              z = z.y !== d.y || z.x !== d.x || z.height !== d.height || z.width !== d.width;
            }
          z && (l.flags |= 4), T.abs ? T = !v.abs : (v = v.rect, T = T.rect, T = v.height !== T.height || v.width !== T.width), T && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Sm(
          s,
          ut === 0 ? e : e + "_" + ut,
          u
        ), c && (l.flags & 4) !== 0 || (Jt === null && (Jt = []), Jt.push(
          s,
          ut === 0 ? a : a + "_" + ut,
          t.memoizedProps
        )), ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Of(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function zd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ne(e, a), n = ie(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        ut = 0, u = Of(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && ka(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && zd(l);
      l = l.sibling;
    }
  }
  var Ql = !1, hl = !1, Wt = !1, jf = !1, Nd = typeof WeakSet == "function" ? WeakSet : Set, Zl = null, $t = !1, Zu = !1, ri = !1, Af = !1;
  function F0(l, t, e) {
    if (l = l.containerInfo, Pf = cu, l = jo(l), mc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, s = -1, v = -1, T = 0, z = 0, d = l, b = null;
            t: for (; ; ) {
              for (var j; d !== a || n !== 0 && d.nodeType !== 3 || (s = c + n), d !== i || u !== 0 && d.nodeType !== 3 || (v = c + u), d.nodeType === 3 && (c += d.nodeValue.length), (j = d.firstChild) !== null; )
                b = d, d = j;
              for (; ; ) {
                if (d === l) break t;
                if (b === a && ++T === n && (s = c), b === i && ++z === u && (v = c), (j = d.nextSibling) !== null) break;
                d = b, b = d.parentNode;
              }
              d = j;
            }
            a = s === -1 || v === -1 ? null : { start: s, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ls = { focusedElem: l, selectionRange: a }, cu = !1, e = (e & 335544064) === e, Zl = t, t = e ? 9270 : 1024; Zl !== null; ) {
      if (l = Zl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && _f(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && gd(l), di(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && _f(a), di(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && gd(l), di(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Zl = a) : (e && Td(l), di(e));
      }
    }
    yt = null;
  }
  function di(l) {
    for (; Zl !== null; ) {
      var t = Zl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var i = da(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              gl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              cs(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  cs(a);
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
          e && a !== null && (e = ne(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = ie(u.default, u.update), u !== "none" && Va(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(m(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Zl = a;
        break;
      }
      Zl = t.return;
    }
  }
  function _d(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        kt(l, e), a & 4 && Xu(5, e);
        break;
      case 1:
        if (kt(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              gl(e, e.return, i);
            }
          else {
            var u = da(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              gl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && dd(e), a & 512 && wt(e, e.return);
        break;
      case 3:
        if (kt(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            tr(l, t);
          } catch (i) {
            gl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && yd(e);
      case 26:
      case 5:
        kt(l, e), t === null && a & 4 && Sf(e), a & 512 && wt(e, e.return);
        break;
      case 12:
        kt(l, e);
        break;
      case 31:
        kt(l, e), a & 4 && Ad(l, e);
        break;
      case 13:
        kt(l, e), a & 4 && pd(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = iv.bind(
          null,
          e
        ), Qv(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Ql, !a) {
          var n = t !== null && t.memoizedState !== null || hl;
          t = Ql, u = hl, Ql = a, (hl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), qt(
            l,
            e,
            a
          )) : kt(l, e), Ql = t, hl = u;
        }
        break;
      case 30:
        kt(l, e), a & 512 && wt(e, e.return);
        break;
      case 7:
        a & 512 && wt(e, e.return);
      default:
        kt(l, e);
    }
  }
  function pf(l, t) {
    for (l = l.child; l !== null; )
      xd(l, t), l = l.sibling;
  }
  function xd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (s) {
          gl(l, l.return, s);
        }
        Mf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, fl = !0;
        } catch (s) {
          gl(l, l.return, s);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? gm(c, !0) : gm(l.stateNode, !1);
        } catch (s) {
          gl(l, l.return, s);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && pf(l, t);
        break;
      default:
        pf(l, t);
    }
  }
  function Mf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              xd(e, a);
              break l;
            case 22:
              e.memoizedState === null && Mf(e, a);
              break l;
            default:
              Mf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Od(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Od(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && gn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var xl = null, nt = !1;
  function Ht(l, t, e) {
    for (e = e.child; e !== null; )
      jd(l, t, e), e = e.sibling;
  }
  function jd(l, t, e) {
    if (rt && typeof rt.onCommitFiberUnmount == "function")
      try {
        rt.onCommitFiberUnmount(ru, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        hl || Fl(e, t), Ht(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !hl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        hl || Fl(e, t), Qu(e);
        var a = xl, u = nt;
        Qe(e.type) && (xl = e.stateNode, nt = !1), Ht(
          l,
          t,
          e
        ), Dm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), xl = a, nt = u;
        break;
      case 5:
        hl || Fl(e, t), Qu(e);
      case 6:
        if (e.tag === 6 && Qu(e), a = xl, u = nt, xl = null, Ht(
          l,
          t,
          e
        ), xl = a, nt = u, xl !== null)
          if (nt)
            try {
              (xl.nodeType === 9 ? xl.body : xl.nodeName === "HTML" ? xl.ownerDocument.body : xl).removeChild(e.stateNode), fl = !0;
            } catch (n) {
              gl(
                e,
                t,
                n
              );
            }
          else
            try {
              xl.removeChild(e.stateNode), fl = !0;
            } catch (n) {
              gl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        xl !== null && (nt ? (l = xl, ym(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), fu(l)) : ym(xl, e.stateNode));
        break;
      case 4:
        a = xl, u = nt, xl = e.stateNode.containerInfo, nt = !0, Ht(
          l,
          t,
          e
        ), xl = a, nt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Re(2, e, t), hl || Re(4, e, t), Ht(
          l,
          t,
          e
        );
        break;
      case 1:
        hl || (Fl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && md(
          e,
          t,
          a
        )), Ht(
          l,
          t,
          e
        );
        break;
      case 21:
        Ht(
          l,
          t,
          e
        );
        break;
      case 22:
        hl = (a = hl) || e.memoizedState !== null, Ht(
          l,
          t,
          e
        ), hl = a;
        break;
      case 30:
        Fl(e, t), Ht(
          l,
          t,
          e
        );
        break;
      case 7:
        hl || Fl(e, t), Ht(
          l,
          t,
          e
        );
        break;
      default:
        Ht(
          l,
          t,
          e
        );
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        fu(l);
      } catch (e) {
        gl(t, t.return, e);
      }
    }
  }
  function pd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        fu(l);
      } catch (e) {
        gl(t, t.return, e);
      }
  }
  function W0(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Nd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Nd()), t;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function mi(l, t) {
    var e = W0(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = cv.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function lt(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, s = c;
        l: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Qe(s.type)) {
                xl = s.stateNode, nt = !1;
                break l;
              }
              break;
            case 5:
              xl = s.stateNode, nt = !1;
              break l;
            case 3:
            case 4:
              xl = s.stateNode.containerInfo, nt = !0;
              break l;
          }
          s = s.return;
        }
        if (xl === null) throw Error(m(160));
        jd(i, c, n), xl = null, nt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Md(t, l, e), t = t.sibling;
  }
  var Bt = null;
  function Md(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        lt(t, l, e), tt(l), u & 4 && (Re(3, l, l.return), Xu(3, l), Re(5, l, l.return));
        break;
      case 1:
        lt(t, l, e), tt(l), u & 512 && (hl || a === null || Fl(a, a.return)), u & 64 && Ql && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Bt, lt(t, l, e), tt(l), u & 512 && (hl || a === null || Fl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Ql)
                  l.stateNode = mm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[hu] || a[Ll] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Wl(a, t, e), a[Ll] = l, Gl(a), t = a;
                        break l;
                      case "link":
                        if (n = qm(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Wl(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = qm(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Wl(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(m(468, t));
                    }
                    a[Ll] = l, Gl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Ql || hs(n, l.type, l.stateNode);
            else
              l.stateNode = Bm(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || hl || t.parentNode.removeChild(t)) : u.count--, e === null ? Ql || hs(n, l.type, l.stateNode) : Bm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && bf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        lt(t, l, e), tt(l), u & 512 && (hl || a === null || Fl(a, a.return)), a !== null && u & 4 && bf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, lt(t, l, e), Wt = n, tt(l), u & 512 && (hl || a === null || Fl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            xa(t, ""), fl = !0;
          } catch (T) {
            gl(l, l.return, T);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, bf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (jf = !0);
        break;
      case 6:
        if (lt(t, l, e), tt(l), u & 4) {
          if (l.stateNode === null)
            throw Error(m(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, fl = !0;
          } catch (T) {
            gl(l, l.return, T);
          }
        }
        break;
      case 3:
        if (fl = !1, Ai = null, n = Bt, Bt = ku(t.containerInfo), lt(t, l, e), Bt = n, tt(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fu(t.containerInfo);
          } catch (T) {
            gl(l, l.return, T);
          }
        jf && (jf = !1, Dd(l)), fl = !1;
        break;
      case 4:
        u = Wt, Wt = Ql, a = $s(), n = Bt, Bt = ku(
          l.stateNode.containerInfo
        ), lt(t, l, e), tt(l), Bt = n, fl && Zu && (ri = !0), fl = a, Wt = u;
        break;
      case 12:
        lt(t, l, e), tt(l);
        break;
      case 31:
        lt(t, l, e), tt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 13:
        lt(t, l, e), tt(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yi = ot()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Ql, s = hl, v = Wt;
        Ql = c || n, Wt = v || n, hl = s || i, lt(t, l, e), hl = s, Wt = v, Ql = c, tt(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Ql || hl || (t = i || hl, e = Ql, a = hl, Ql = n || Ql, hl = t, He(l, 2), Ql = e, hl = a), !n && Wt || pf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, mi(l, e))));
        break;
      case 19:
        lt(t, l, e), tt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 30:
        u & 512 && (hl || a === null || Fl(a, a.return)), u = $s(), n = Zu, i = (e & 335544064) === e, c = l.memoizedProps, Zu = i && ie(
          c.default,
          c.update
        ) !== "none", lt(t, l, e), tt(l), i && a !== null && fl && (l.flags |= 4), Zu = n, fl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (hl || a === null || Fl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        lt(t, l, e), tt(l);
    }
  }
  function tt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (vd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (gf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (yf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(m(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, s = Tf(l);
            ci(
              l,
              s,
              c,
              i
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (xa(v, ""), e.flags &= -33);
            var T = Tf(l);
            ci(
              l,
              T,
              v,
              i
            );
            break;
          case 3:
          case 4:
            var z = e.stateNode.containerInfo, d = Tf(l);
            Ef(
              l,
              d,
              z,
              i
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch (b) {
        gl(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Dd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Dd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, cu = !0, t.reset(), cu = !1), l = l.sibling;
      }
  }
  function La(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Cd(t, l), t = t.sibling;
    else zd(t);
  }
  function Cd(l, t) {
    var e = l.alternate;
    if (e === null) zf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Af = $t = !1, Sd(), La(t, l), !$t && !ri) {
            if (l = Jt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                bm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Af = !0;
          }
          Jt = null;
          break;
        case 5:
          La(t, l);
          break;
        case 4:
          a = $t, $t = !1, La(t, l), $t && (ri = !0), $t = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? zf(l, !1) : La(t, l));
          break;
        case 30:
          a = $t, u = Sd(), $t = !1, La(t, l), $t && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = ne(n, i), i = ne(e.memoizedProps, i);
          var c = ie(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ut = 0, t = Of(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), ut !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ka(
            l,
            l.memoizedProps.onUpdate
          ), Jt = u) : u !== null && (u.push.apply(u, Jt), Jt = u), $t = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          La(t, l);
      }
  }
  function kt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _d(l, t.alternate, t), t = t.sibling;
  }
  function He(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Re(4, e, e.return), He(
            e,
            a
          );
          break;
        case 1:
          Fl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && md(
            e,
            e.return,
            u
          ), He(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Dm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Fl(e, e.return), e.tag !== 5 && e.tag !== 27 || Qu(e), He(
            e,
            a
          );
          break;
        case 6:
          Qu(e);
          break;
        case 26:
          Fl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || hl || u.parentNode.removeChild(u), He(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && He(
            e,
            a
          );
          break;
        case 30:
          Fl(e, e.return), He(
            e,
            a
          );
          break;
        case 7:
          Fl(e, e.return);
        default:
          He(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function qt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          qt(
            u,
            n,
            e
          ), Xu(4, n);
          break;
        case 1:
          if (qt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (T) {
              gl(a, a.return, T);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  lr(v[u], s);
            } catch (T) {
              gl(a, a.return, T);
            }
          }
          c && i & 64 && dd(n), wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && yd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || hd(n), qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Sf(n), wt(n, n.return);
          break;
        case 6:
          hd(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || Ql || hs(
            ku(s.ownerDocument),
            n.type,
            s
          ), qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Sf(n), wt(n, n.return);
          break;
        case 12:
          qt(
            u,
            n,
            e
          );
          break;
        case 31:
          qt(
            u,
            n,
            e
          ), c && i & 4 && Ad(u, n);
          break;
        case 13:
          qt(
            u,
            n,
            e
          ), c && i & 4 && pd(u, n);
          break;
        case 22:
          n.memoizedState === null && qt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 30:
          qt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 7:
          wt(n, n.return);
        default:
          qt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Df(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && ju(e));
  }
  function Cf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && ju(l));
  }
  function Mt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Ud(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Ed(t);
  }
  function Ud(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && oi(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mt(
          l,
          t,
          e,
          a
        ), n & 2048 && Xu(9, t);
        break;
      case 1:
        Mt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Mt(
          l,
          t,
          e,
          a
        ), u && Af && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && ju(n)));
        break;
      case 12:
        if (n & 2048) {
          Mt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, s = i.onPostCommit;
            typeof s == "function" && s(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (v) {
            gl(t, t.return, v);
          }
        } else
          Mt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Mt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Mt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && oi(c), i._visibility & 2 ? Mt(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && oi(t), i._visibility & 2 ? Mt(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, Ka(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Df(c, t);
        break;
      case 24:
        Mt(
          l,
          t,
          e,
          a
        ), n & 2048 && Cf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (Ft(n.child, !0), Ft(t.child, !0))), Mt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Mt(
          l,
          t,
          e,
          a
        );
    }
  }
  function Ka(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, s = a, v = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ka(
            n,
            i,
            c,
            s,
            u
          ), Xu(8, i);
          break;
        case 23:
          break;
        case 22:
          var T = i.stateNode;
          i.memoizedState !== null ? T._visibility & 2 ? Ka(
            n,
            i,
            c,
            s,
            u
          ) : Vu(
            n,
            i
          ) : (T._visibility |= 2, Ka(
            n,
            i,
            c,
            s,
            u
          )), u && v & 2048 && Df(
            i.alternate,
            i
          );
          break;
        case 24:
          Ka(
            n,
            i,
            c,
            s,
            u
          ), u && v & 2048 && Cf(i.alternate, i);
          break;
        default:
          Ka(
            n,
            i,
            c,
            s,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Vu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Vu(e, a), u & 2048 && Df(
              a.alternate,
              a
            );
            break;
          case 24:
            Vu(e, a), u & 2048 && Cf(a.alternate, a);
            break;
          default:
            Vu(e, a);
        }
        t = t.sibling;
      }
  }
  var ma = 8192;
  function ha(l, t, e) {
    if (l.subtreeFlags & ma)
      for (l = l.child; l !== null; )
        Rd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Rd(l, t, e) {
    switch (l.tag) {
      case 26:
        ha(
          l,
          t,
          e
        ), l.flags & ma && (l.memoizedState !== null ? ty(
          e,
          Bt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Qm(e, l)));
        break;
      case 5:
        ha(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Qm(e, l));
        break;
      case 3:
      case 4:
        var a = Bt;
        Bt = ku(l.stateNode.containerInfo), ha(
          l,
          t,
          e
        ), Bt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, ha(
          l,
          t,
          e
        ), ma = a) : ha(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, yt === null && (yt = /* @__PURE__ */ new Map()), yt.set(a, u);
        }
        ha(
          l,
          t,
          e
        );
        break;
      default:
        ha(
          l,
          t,
          e
        );
    }
  }
  function Hd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Lu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Zl = a, qd(
            a,
            l
          );
        }
      Hd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Bd(l), l = l.sibling;
  }
  function Bd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Lu(l), l.flags & 2048 && Re(9, l, l.return);
        break;
      case 3:
        Lu(l);
        break;
      case 12:
        Lu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, hi(l)) : Lu(l);
        break;
      default:
        Lu(l);
    }
  }
  function hi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Zl = a, qd(
            a,
            l
          );
        }
      Hd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Re(8, t, t.return), hi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, hi(t));
          break;
        default:
          hi(t);
      }
      l = l.sibling;
    }
  }
  function qd(l, t) {
    for (; Zl !== null; ) {
      var e = Zl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Re(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          ju(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Zl = a;
      else
        l: for (e = l; Zl !== null; ) {
          a = Zl;
          var u = a.sibling, n = a.return;
          if (Od(a), a === e) {
            Zl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Zl = u;
            break l;
          }
          Zl = n;
        }
    }
  }
  var $0 = {
    getCacheForType: function(l) {
      var t = Kl(Dl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Kl(Dl).controller.signal;
    }
  }, k0 = typeof WeakMap == "function" ? WeakMap : Map, dl = 0, El = null, tl = null, al = 0, yl = 0, gt = null, Be = !1, wa = !1, Uf = !1, ve = 0, Al = 0, qe = 0, va = 0, vi = 0, St = 0, Ja = 0, Ku = null, it = null, Rf = !1, yi = 0, Yd = 0, gi = 1 / 0, Si = null, Ye = null, Ol = 0, Yt = null, ya = null, It = 0, Hf = 0, Bf = null, Gd = null, Fa = null, Wa = null, $a = null, wu = 0, bi = null;
  function bt() {
    return (dl & 2) !== 0 && al !== 0 ? al & -al : U.T !== null ? wf() : Qs();
  }
  function Xd() {
    if (St === 0)
      if ((al & 536870912) === 0 || I) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), St = l;
      } else St = 536870912;
    return l = wl.current, l !== null && (l.flags |= 32), St;
  }
  function ka(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Tm(
        ne(l.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function ct(l, t, e) {
    (l === El && (yl === 2 || yl === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Ge(
      l,
      al,
      St,
      !1
    )), mu(l, e), ((dl & 2) === 0 || l !== El) && (l === El && ((dl & 2) === 0 && (va |= e), Al === 4 && Ge(
      l,
      al,
      St,
      !1
    )), Pt(l));
  }
  function Qd(l, t, e) {
    if ((dl & 6) !== 0) throw Error(m(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || du(l, t), u = a ? lv(l, t) : Yf(l, t, !0), n = a;
    do {
      if (u === 0) {
        wa && !a && Ge(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !I0(e)) {
          u = Yf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Ku;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ia(c, i).flags |= 256), i = Yf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Uf && !s) {
                  c.errorRecoveryDisabledLanes |= n, va |= n, u = 4;
                  break l;
                }
                n = it, it = u, n !== null && (it === null ? it = n : it.push.apply(
                  it,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ia(l, 0), Ge(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(m(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ge(
                a,
                t,
                St,
                !Be
              );
              break l;
            case 2:
              it = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((t & 62914560) === t && (u = yi + 300 - ot(), 10 < u)) {
            if (Ge(
              a,
              t,
              St,
              !Be
            ), vn(a, 0, !0) !== 0) break l;
            It = t, a.timeoutHandle = as(
              Zd.bind(
                null,
                a,
                e,
                it,
                Si,
                Rf,
                t,
                St,
                va,
                Ja,
                Be,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Zd(
            a,
            e,
            it,
            Si,
            Rf,
            t,
            St,
            va,
            Ja,
            Be,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pt(l);
  }
  function Zd(l, t, e, a, u, n, i, c, s, v, T, z, d, b) {
    l.timeoutHandle = -1;
    var j = t.subtreeFlags, D = (n & 335544064) === n;
    if (z = null, (D || j & 8192 || (j & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, yt = null, Rd(
      t,
      n,
      z
    ), D && (j = z, D = l.containerInfo, D = (D.nodeType === 9 ? D : D.ownerDocument).__reactViewTransition, D != null && (j.count++, j.waitingForViewTransition = !0, j = ln.bind(j), D.finished.then(j, j))), j = (n & 62914560) === n ? yi - ot() : (n & 4194048) === n ? Yd - ot() : 0, j = ey(
      z,
      j
    ), j !== null)) {
      It = n, l.cancelPendingCommit = j(
        $d.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          c,
          s,
          v,
          T,
          z,
          null,
          d,
          b
        )
      ), Ge(l, n, i, !v);
      return;
    }
    $d(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      s,
      v,
      T,
      z
    );
  }
  function I0(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!ht(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ge(l, t, e, a) {
    t = Bs(l, t), t &= ~vi, t &= ~va, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - dt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Ys(l, e, t);
  }
  function Ti() {
    return (dl & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function qf() {
    if (tl !== null) {
      if (yl === 0)
        var l = tl.return;
      else
        l = tl, se = aa = null, Lc(l), Ya = null, Mu = 0, l = tl;
      for (; l !== null; )
        rd(l.alternate, l), l = l.return;
      tl = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, zv(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), It = 0, qf(), El = l, tl = e = ce(l.current, null), al = t, yl = 0, gt = null, Be = !1, wa = du(l, t), Uf = !1, Ja = St = vi = va = qe = Al = 0, it = Ku = null, Rf = !1, ve = Bs(l, t), An(), e;
  }
  function Vd(l, t) {
    F = null, U.H = Pn, t === qa || t === Gn ? (t = $o(), yl = 3) : t === Dc ? (t = $o(), yl = 4) : yl = t === nf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gt = t, tl === null && (Al = 1, li(
      l,
      Ot(t, l.current)
    ));
  }
  function Ld() {
    var l = wl.current;
    return l === null ? !0 : (al & 4194048) === al ? kl === null : (al & 62914560) === al || (al & 536870912) !== 0 ? l === kl : !1;
  }
  function Kd() {
    var l = U.H;
    return U.H = Pn, l === null ? Pn : l;
  }
  function wd() {
    var l = U.A;
    return U.A = $0, l;
  }
  function Ei() {
    Al = 4, Be || (al & 4194048) !== al && wl.current !== null || (wa = !0), (qe & 134217727) === 0 && (va & 134217727) === 0 || El === null || Ge(
      El,
      al,
      St,
      !1
    );
  }
  function Yf(l, t, e) {
    var a = dl;
    dl |= 2;
    var u = Kd(), n = wd();
    (El !== l || al !== t) && (Si = null, Ia(l, t)), t = !1;
    var i = Al;
    l: do
      try {
        if (yl !== 0 && tl !== null) {
          var c = tl, s = gt;
          switch (yl) {
            case 8:
              qf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              wl.current === null && (t = !0);
              var v = yl;
              if (yl = 0, gt = null, Pa(l, c, s, v), e && wa) {
                i = 0;
                break l;
              }
              break;
            default:
              v = yl, yl = 0, gt = null, Pa(l, c, s, v);
          }
        }
        P0(), i = Al;
        break;
      } catch (T) {
        Vd(l, T);
      }
    while (!0);
    return t && l.shellSuspendCounter++, se = aa = null, dl = a, U.H = u, U.A = n, tl === null && (El = null, al = 0, An()), i;
  }
  function P0() {
    for (; tl !== null; ) Jd(tl);
  }
  function lv(l, t) {
    var e = dl;
    dl |= 2;
    var a = Kd(), u = wd();
    El !== l || al !== t ? (Si = null, gi = ot() + 500, Ia(l, t)) : wa = du(
      l,
      t
    );
    l: do
      try {
        if (yl !== 0 && tl !== null) {
          t = tl;
          var n = gt;
          t: switch (yl) {
            case 1:
              yl = 0, gt = null, Pa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Fo(n)) {
                yl = 0, gt = null, Fd(t);
                break;
              }
              t = function() {
                yl !== 2 && yl !== 9 || El !== l || (yl = 7), Pt(l);
              }, n.then(t, t);
              break l;
            case 3:
              yl = 7;
              break l;
            case 4:
              yl = 5;
              break l;
            case 7:
              Fo(n) ? (yl = 0, gt = null, Fd(t)) : (yl = 0, gt = null, Pa(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (tl.tag) {
                case 26:
                  i = tl.memoizedState;
                case 5:
                case 27:
                  var c = tl;
                  if (i ? Gm(i) : c.stateNode.complete) {
                    yl = 0, gt = null;
                    var s = c.sibling;
                    if (s !== null) tl = s;
                    else {
                      var v = c.return;
                      v !== null ? (tl = v, zi(v)) : tl = null;
                    }
                    break t;
                  }
              }
              yl = 0, gt = null, Pa(l, t, n, 5);
              break;
            case 6:
              yl = 0, gt = null, Pa(l, t, n, 6);
              break;
            case 8:
              qf(), Al = 6;
              break l;
            default:
              throw Error(m(462));
          }
        }
        tv();
        break;
      } catch (T) {
        Vd(l, T);
      }
    while (!0);
    return se = aa = null, U.H = a, U.A = u, dl = e, tl !== null ? 0 : (El = null, al = 0, An(), Al);
  }
  function tv() {
    for (; tl !== null && !Sh(); )
      Jd(tl);
  }
  function Jd(l) {
    var t = sd(l.alternate, l, ve);
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : tl = t;
  }
  function Fd(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ed(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          al
        );
        break;
      case 11:
        t = ed(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          al
        );
        break;
      case 5:
        Lc(t);
        var a = t;
        a === Xl && (I ? (Rn(a), a.tag === 5 && a.stateNode != null && (Nl = a.stateNode)) : (Rn(a), I = !0));
      default:
        rd(e, t), t = tl = qo(t, ve), t = sd(e, t, ve);
    }
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : tl = t;
  }
  function Pa(l, t, e, a) {
    se = aa = null, Lc(t), Ya = null, Mu = 0;
    var u = t.return;
    try {
      if (Z0(
        l,
        u,
        t,
        e,
        al
      )) {
        Al = 1, li(
          l,
          Ot(e, l.current)
        ), tl = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw tl = u, n;
      Al = 1, li(
        l,
        Ot(e, l.current)
      ), tl = null;
      return;
    }
    t.flags & 32768 ? (I || a === 1 ? l = !0 : wa || (al & 536870912) !== 0 ? l = !1 : (Be = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = wl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Wd(t, l)) : zi(t);
  }
  function zi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Wd(
          t,
          Be
        );
        return;
      }
      l = t.return;
      var e = w0(
        t.alternate,
        t,
        ve
      );
      if (e !== null) {
        tl = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        tl = t;
        return;
      }
      tl = t = l;
    } while (t !== null);
    Al === 0 && (Al = 5);
  }
  function Wd(l, t) {
    do {
      var e = J0(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, tl = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        tl = l;
        return;
      }
      tl = l = e;
    } while (l !== null);
    Al = 6, tl = null;
  }
  function $d(l, t, e, a, u, n, i, c, s, v, T, z) {
    l.cancelPendingCommit = null;
    do
      Ni();
    while (Ol !== 0);
    if ((dl & 6) !== 0) throw Error(m(327));
    if (t !== null) {
      if (t === l.current) throw Error(m(177));
      l === El && (tl = El = null, al = 0), ya = t, Yt = l, It = e, Bf = u, Gd = a, ev(
        l,
        t,
        e,
        i,
        c,
        s,
        z
      );
    }
  }
  function ev(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Hf = c, c |= Sc, Ah(
      l,
      e,
      c,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? ($a = M0(l), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, fv(rn, function() {
      return Zf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), fi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, u = Z.p, Z.p = 2, n = dl, dl |= 4;
      try {
        F0(l, t, e);
      } finally {
        dl = n, Z.p = u, U.T = a;
      }
    }
    Ol = 1, fi ? Fa = Av(
      i,
      l.containerInfo,
      $a,
      Gf,
      Xf,
      uv,
      Qf,
      Zf,
      av
    ) : (Gf(), Xf(), Qf());
  }
  function av(l) {
    if (Ol !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function uv() {
    Ol === 3 && (Ol = 0, Cd(ya, Yt), Ol = 4);
  }
  function Gf() {
    if (Ol === 1) {
      Ol = 0;
      var l = Yt, t = ya, e = It, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var u = Z.p;
        Z.p = 2;
        var n = dl;
        dl |= 4;
        try {
          Zu = ri = !1, Md(t, l, e), e = ls;
          var i = jo(l.containerInfo), c = e.focusedElem, s = e.selectionRange;
          if (i !== c && c && c.ownerDocument && Oo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && mc(c)) {
              var v = s.start, T = s.end;
              if (T === void 0 && (T = v), "selectionStart" in c)
                c.selectionStart = v, c.selectionEnd = Math.min(
                  T,
                  c.value.length
                );
              else {
                var z = c.ownerDocument || document, d = z && z.defaultView || window;
                if (d.getSelection) {
                  var b = d.getSelection(), j = c.textContent.length, D = Math.min(s.start, j), W = s.end === void 0 ? D : Math.min(s.end, j);
                  !b.extend && D > W && (i = W, W = D, D = i);
                  var h = xo(
                    c,
                    D
                  ), o = xo(
                    c,
                    W
                  );
                  if (h && o && (b.rangeCount !== 1 || b.anchorNode !== h.node || b.anchorOffset !== h.offset || b.focusNode !== o.node || b.focusOffset !== o.offset)) {
                    var g = z.createRange();
                    g.setStart(h.node, h.offset), b.removeAllRanges(), D > W ? (b.addRange(g), b.extend(o.node, o.offset)) : (g.setEnd(o.node, o.offset), b.addRange(g));
                  }
                }
              }
            }
            for (z = [], b = c; b = b.parentNode; )
              b.nodeType === 1 && z.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < z.length; c++) {
              var E = z[c];
              E.element.scrollLeft = E.left, E.element.scrollTop = E.top;
            }
          }
          cu = !!Pf, ls = Pf = null;
        } finally {
          dl = n, Z.p = u, U.T = a;
        }
      }
      l.current = t, Ol = 2;
    }
  }
  function Xf() {
    if (Ol === 2) {
      Ol = 0;
      var l = Yt, t = ya, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = U.T, U.T = null;
        var a = Z.p;
        Z.p = 2;
        var u = dl;
        dl |= 4;
        try {
          _d(l, t.alternate, t);
        } finally {
          dl = u, Z.p = a, U.T = e;
        }
      }
      Ol = 3;
    }
  }
  function Qf() {
    if (Ol === 4 || Ol === 3) {
      Ol = 0;
      var l = Fa;
      Fa = null, bh();
      var t = Yt, e = ya, a = It, u = Gd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ol = 5 : (Ol = 0, ya = Yt = null, kd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ye = null), Wi(a), e = e.stateNode, rt && typeof rt.onCommitFiberRoot == "function")
        try {
          rt.onCommitFiberRoot(
            ru,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = U.T, n = Z.p, Z.p = 2, U.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var s = u[c];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          U.T = e, Z.p = n;
        }
      }
      if (u = Wa, i = $a, $a = null, u !== null && (Wa = null, i === null && (i = []), l !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (It & 3) !== 0 && Ni(), Pt(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === bi ? wu++ : (wu = 0, bi = t) : (wu = 0, bi = null), Ju(0);
    }
  }
  function kd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, ju(t)));
  }
  function Ni() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), Gf(), Xf(), Qf(), Zf();
  }
  function Zf() {
    if (Ol !== 5) return !1;
    var l = Yt, t = Hf;
    Hf = 0;
    var e = Wi(It), a = U.T, u = Z.p;
    try {
      Z.p = 32 > e ? 32 : e, U.T = null, e = Bf, Bf = null;
      var n = Yt, i = It;
      if (Ol = 0, ya = Yt = null, It = 0, (dl & 6) !== 0) throw Error(m(331));
      var c = dl;
      if (dl |= 4, Bd(n.current), Ud(
        n,
        n.current,
        i,
        e
      ), dl = c, Ju(0, !1), rt && typeof rt.onPostCommitFiberRoot == "function")
        try {
          rt.onPostCommitFiberRoot(ru, n);
        } catch {
        }
      return !0;
    } finally {
      Z.p = u, U.T = a, kd(l, t);
    }
  }
  function Id(l, t, e) {
    t = Ot(e, t), t = uf(l.stateNode, t, 2), l = Me(l, t, 2), l !== null && (mu(l, 2), Pt(l));
  }
  function gl(l, t, e) {
    if (l.tag === 3)
      Id(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Id(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ye === null || !Ye.has(a))) {
            l = Ot(e, l), e = Fr(2), a = Me(t, e, 2), a !== null && (Wr(
              e,
              a,
              t,
              l
            ), mu(a, 2), Pt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new k0();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Uf = !0, u.add(e), l = nv.bind(null, l, t, e), t.then(l, l));
  }
  function nv(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, El === l && (al & e) === e && ((Al === 4 || Al === 3 && (al & 62914560) === al && 300 > ot() - yi) && (dl & 2) === 0 ? Ia(l, 0) : vi |= e, Ja === al && (Ja = 0)), Pt(l);
  }
  function Pd(l, t) {
    t === 0 && (t = qs()), l = la(l, t), l !== null && (mu(l, t), Pt(l));
  }
  function iv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Pd(l, e);
  }
  function cv(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(m(314));
    }
    a !== null && a.delete(t), Pd(l, e);
  }
  function fv(l, t) {
    return Ki(l, t);
  }
  var lu = null, tu = null, Lf = !1, _i = !1, Kf = !1, Xe = 0;
  function Pt(l) {
    l !== tu && l.next === null && (tu === null ? lu = tu = l : tu = tu.next = l), _i = !0, Lf || (Lf = !0, ov());
  }
  function Ju(l, t) {
    if (!Kf && _i) {
      Kf = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - dt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, am(a, n));
          } else
            n = al, n = vn(
              a,
              a === El ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || du(a, n) || (e = !0, am(a, n));
          a = a.next;
        }
      while (e);
      Kf = !1;
    }
  }
  function sv() {
    lm();
  }
  function lm() {
    _i = Lf = !1;
    var l = 0;
    Xe !== 0 && Ev() && (l = Xe);
    for (var t = ot(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = tm(a, t);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (tu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (_i = !0)), a = u;
    }
    Ol !== 0 && Ol !== 5 || Ju(l), Xe !== 0 && (Xe = 0);
  }
  function tm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - dt(n), c = 1 << i, s = u[i];
      s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = jh(c, t)) : s <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = El, e = al, e = vn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (yl === 2 || yl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && wi(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || du(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && wi(a), Wi(e)) {
        case 2:
        case 8:
          e = Rs;
          break;
        case 32:
          e = rn;
          break;
        case 268435456:
          e = Hs;
          break;
        default:
          e = rn;
      }
      return a = em.bind(null, l), e = Ki(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && wi(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function em(l, t) {
    if (Ol !== 0 && Ol !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ni() && l.callbackNode !== e)
      return null;
    var a = al;
    return a = vn(
      l,
      l === El ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Qd(l, a, t), tm(l, ot()), l.callbackNode != null && l.callbackNode === e ? em.bind(null, l) : null);
  }
  function am(l, t) {
    if (Ni()) return null;
    Qd(l, t, !0);
  }
  function ov() {
    Nv(function() {
      (dl & 6) !== 0 ? Ki(
        Us,
        sv
      ) : lm();
    });
  }
  function wf() {
    if (Xe === 0) {
      var l = ia;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), Xe = l;
    }
    return Xe;
  }
  function um(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Tn(l);
  }
  function rv(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = um(
        (u[et] || null).action
      ), i = a.submitter;
      i && (t = (t = i[et] || null) ? um(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new _n(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Xe !== 0) {
                  var s = new FormData(u, i);
                  Pc(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: u.method,
                      action: n
                    },
                    null,
                    s
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), s = new FormData(u, i), Pc(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: u.method,
                    action: n
                  },
                  n,
                  s
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Jf = 0; Jf < gc.length; Jf++) {
    var Ff = gc[Jf], dv = Ff.toLowerCase(), mv = Ff[0].toUpperCase() + Ff.slice(1);
    Rt(
      dv,
      "on" + mv
    );
  }
  Rt(Mo, "onAnimationEnd"), Rt(Do, "onAnimationIteration"), Rt(Co, "onAnimationStart"), Rt("dblclick", "onDoubleClick"), Rt("focusin", "onFocus"), Rt("focusout", "onBlur"), Rt(z0, "onTransitionRun"), Rt(N0, "onTransitionStart"), Rt(_0, "onTransitionCancel"), Rt(Uo, "onTransitionEnd"), Na("onMouseEnter", ["mouseout", "mouseover"]), Na("onMouseLeave", ["mouseout", "mouseover"]), Na("onPointerEnter", ["pointerout", "pointerover"]), Na("onPointerLeave", ["pointerout", "pointerover"]), ke(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ke(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ke("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ke(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ke(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ke(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Fu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), hv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fu)
  );
  function nm(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, v = c.currentTarget;
            if (c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = v;
            try {
              n(u);
            } catch (T) {
              jn(T);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, v = c.currentTarget, c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = v;
            try {
              n(u);
            } catch (T) {
              jn(T);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function el(l, t) {
    var e = t[Vs];
    e === void 0 && (e = t[Vs] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (im(t, l, 2, !1), e.add(a));
  }
  function Wf(l, t, e) {
    var a = 0;
    t && (a |= 4), im(
      e,
      l,
      a,
      t
    );
  }
  var xi = "_reactListening" + Math.random().toString(36).slice(2);
  function $f(l) {
    if (!l[xi]) {
      l[xi] = !0, ws.forEach(function(e) {
        e !== "selectionchange" && (hv.has(e) || Wf(e, !1, l), Wf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[xi] || (t[xi] = !0, Wf("selectionchange", !1, t));
    }
  }
  function im(l, t, e, a) {
    switch (Wm(t)) {
      case 2:
        var u = iy;
        break;
      case 8:
        u = cy;
        break;
      default:
        u = ys;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ac || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function kf(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = $e(c), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    no(function() {
      var v = n, T = tc(e), z = [];
      l: {
        var d = Ro.get(l);
        if (d !== void 0) {
          var b = _n, j = l;
          switch (l) {
            case "keypress":
              if (zn(e) === 0) break l;
            case "keydown":
            case "keyup":
              b = Ih;
              break;
            case "focusin":
              j = "focus", b = cc;
              break;
            case "focusout":
              j = "blur", b = cc;
              break;
            case "beforeblur":
            case "afterblur":
              b = cc;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              b = fo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = Xh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = a0;
              break;
            case Mo:
            case Do:
            case Co:
              b = Vh;
              break;
            case Uo:
              b = n0;
              break;
            case "scroll":
            case "scrollend":
              b = Yh;
              break;
            case "wheel":
              b = c0;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Kh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = oo;
              break;
            case "submit":
              b = t0;
              break;
            case "toggle":
            case "beforetoggle":
              b = s0;
          }
          var D = (t & 4) !== 0, W = !D && (l === "scroll" || l === "scrollend"), h = D ? d !== null ? d + "Capture" : null : d;
          D = [];
          for (var o = v, g; o !== null; ) {
            var E = o;
            if (g = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || g === null || h === null || (E = yu(o, h), E != null && D.push(
              Wu(o, E, g)
            )), W) break;
            o = o.return;
          }
          0 < D.length && (d = new b(
            d,
            j,
            null,
            e,
            T
          ), z.push({ event: d, listeners: D }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", b && e !== lc && (j = e.relatedTarget || e.fromElement) && ($e(j) || j[Ta]))
            break l;
          (d || b) && (j = T.window === T ? T : (b = T.ownerDocument) ? b.defaultView || b.parentWindow : window, d ? (b = e.relatedTarget || e.toElement, d = v, b = b ? $e(b) : null, b !== null && (W = $(b), D = b.tag, b !== W || D !== 5 && D !== 27 && D !== 6) && (b = null)) : (d = null, b = v), d !== b && (D = fo, E = "onMouseLeave", h = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (D = oo, E = "onPointerLeave", h = "onPointerEnter", o = "pointer"), W = d == null ? j : vu(d), g = b == null ? j : vu(b), j = new D(
            E,
            o + "leave",
            d,
            e,
            T
          ), j.target = W, j.relatedTarget = g, E = null, $e(T) === v && (D = new D(
            h,
            o + "enter",
            b,
            e,
            T
          ), D.target = g, D.relatedTarget = W, E = D), W = E, D = d && b ? ft(
            d,
            b,
            vv
          ) : null, d !== null && cm(
            z,
            j,
            d,
            D,
            !1
          ), b !== null && W !== null && cm(
            z,
            W,
            b,
            D,
            !0
          )));
        }
        l: {
          if (d = v ? vu(v) : window, b = d.nodeName && d.nodeName.toLowerCase(), b === "select" || b === "input" && d.type === "file")
            var M = bo;
          else if (go(d))
            if (To)
              M = b0;
            else {
              M = g0;
              var ul = y0;
            }
          else
            b = d.nodeName, !b || b.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? v && Pi(v.elementType) && (M = bo) : M = S0;
          if (M && (M = M(l, v))) {
            So(
              z,
              M,
              e,
              T
            );
            break l;
          }
          ul && ul(l, d, v);
        }
        switch (ul = v ? vu(v) : window, l) {
          case "focusin":
            (go(ul) || ul.contentEditable === "true") && (pa = ul, hc = v, _u = null);
            break;
          case "focusout":
            _u = hc = pa = null;
            break;
          case "mousedown":
            vc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vc = !1, Ao(z, e, T);
            break;
          case "selectionchange":
            if (E0) break;
          case "keydown":
          case "keyup":
            Ao(z, e, T);
        }
        var R;
        if (sc)
          l: {
            switch (l) {
              case "compositionstart":
                var G = "onCompositionStart";
                break l;
              case "compositionend":
                G = "onCompositionEnd";
                break l;
              case "compositionupdate":
                G = "onCompositionUpdate";
                break l;
            }
            G = void 0;
          }
        else
          Aa ? vo(l, e) && (G = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (G = "onCompositionStart");
        G && (ro && e.locale !== "ko" && (Aa || G !== "onCompositionStart" ? G === "onCompositionEnd" && Aa && (R = io()) : (Ee = T, uc = "value" in Ee ? Ee.value : Ee.textContent, Aa = !0)), ul = Oi(v, G), 0 < ul.length && (G = new so(
          G,
          l,
          null,
          e,
          T
        ), z.push({ event: G, listeners: ul }), R ? G.data = R : (R = yo(e), R !== null && (G.data = R)))), (R = r0 ? d0(l, e) : m0(l, e)) && (G = Oi(v, "onBeforeInput"), 0 < G.length && (ul = new so(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          T
        ), z.push({
          event: ul,
          listeners: G
        }), ul.data = R)), rv(
          z,
          l,
          v,
          e,
          T
        );
      }
      nm(z, t);
    });
  }
  function Wu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Oi(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = yu(l, e), u != null && a.unshift(
        Wu(l, u, n)
      ), u = yu(l, t), u != null && a.push(
        Wu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function vv(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function cm(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, s = c.alternate, v = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || v === null || (s = v, u ? (v = yu(e, n), v != null && i.unshift(
        Wu(e, v, s)
      )) : u || (v = yu(e, n), v != null && i.push(
        Wu(e, v, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var yv = /\r\n?/g, gv = /\u0000|\uFFFD/g;
  function fm(l) {
    return (typeof l == "string" ? l : "" + l).replace(yv, `
`).replace(gv, "");
  }
  function sm(l, t) {
    return t = fm(t), fm(l) === t;
  }
  function Sl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || xa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && xa(l, "" + a);
        else return;
        break;
      case "className":
        bn(l, "class", a);
        break;
      case "tabIndex":
        bn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        bn(l, e, a);
        break;
      case "style":
        ao(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          bn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Tn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && Sl(l, t, "name", u.name, u, null), Sl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Sl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Sl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Sl(l, t, "encType", u.encType, u, null), Sl(l, t, "method", u.method, u, null), Sl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Tn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Vt);
        return;
      case "onScroll":
        a != null && el("scroll", l);
        return;
      case "onScrollEnd":
        a != null && el("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(m(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
          l.removeAttribute("xlink:href");
          break;
        }
        e = Tn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        el("beforetoggle", l), el("toggle", l), Sn(l, "popover", a);
        break;
      case "xlinkActuate":
        ae(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ae(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ae(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ae(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ae(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ae(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ae(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ae(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ae(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Sn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Bh.get(e) || e, Sn(l, e, a);
        else return;
    }
    fl = !0;
  }
  function If(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        ao(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(m(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") xa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          xa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && el("scroll", l);
        return;
      case "onScrollEnd":
        a != null && el("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Vt);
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
        if (!Js.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[et] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            fl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : Sn(l, e, a);
          }
        return;
    }
    fl = !0;
  }
  function Wl(l, t, e) {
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
        el("error", l), el("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(m(137, t));
                default:
                  Sl(l, t, n, i, e, null);
              }
          }
        u && Sl(l, t, "srcSet", e.srcSet, e, null), a && Sl(l, t, "src", e.src, e, null);
        return;
      case "input":
        el("invalid", l);
        var c = n = i = u = null, s = null, v = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var T = e[a];
            if (T != null)
              switch (a) {
                case "name":
                  u = T;
                  break;
                case "type":
                  i = T;
                  break;
                case "checked":
                  s = T;
                  break;
                case "defaultChecked":
                  v = T;
                  break;
                case "value":
                  n = T;
                  break;
                case "defaultValue":
                  c = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(m(137, t));
                  break;
                default:
                  Sl(l, t, a, T, e, null);
              }
          }
        Ps(
          l,
          n,
          c,
          s,
          v,
          i,
          u,
          !1
        );
        return;
      case "select":
        el("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                Sl(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? _a(l, !!a, t, !1) : e != null && _a(l, !!a, e, !0);
        return;
      case "textarea":
        el("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(m(91));
                break;
              default:
                Sl(l, t, i, c, e, null);
            }
        to(l, a, u, n);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : Sl(l, t, s, a, e, null));
        return;
      case "dialog":
        el("beforetoggle", l), el("toggle", l), el("cancel", l), el("close", l);
        break;
      case "iframe":
      case "object":
        el("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fu.length; a++)
          el(Fu[a], l);
        break;
      case "image":
        el("error", l), el("load", l);
        break;
      case "details":
        el("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        el("error", l), el("load", l);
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
        for (v in e)
          if (e.hasOwnProperty(v) && (a = e[v], a != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, t));
              default:
                Sl(l, t, v, a, e, null);
            }
        return;
      default:
        if (Pi(t)) {
          for (T in e)
            e.hasOwnProperty(T) && (a = e[T], a !== void 0 && If(
              l,
              t,
              T,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && Sl(l, t, c, a, e, null));
  }
  var Sv = {};
  function bv(l, t, e, a) {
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
        var u = null, n = null, i = null, c = null, s = null, v = null, T = null;
        for (b in e) {
          var z = e[b];
          if (e.hasOwnProperty(b) && z != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = z;
              default:
                a.hasOwnProperty(b) || Sl(l, t, b, null, a, z);
            }
        }
        for (var d in a) {
          var b = a[d];
          if (z = e[d], a.hasOwnProperty(d) && (b != null || z != null))
            switch (d) {
              case "type":
                b !== z && (fl = !0), n = b;
                break;
              case "name":
                b !== z && (fl = !0), u = b;
                break;
              case "checked":
                b !== z && (fl = !0), v = b;
                break;
              case "defaultChecked":
                b !== z && (fl = !0), T = b;
                break;
              case "value":
                b !== z && (fl = !0), i = b;
                break;
              case "defaultValue":
                b !== z && (fl = !0), c = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(m(137, t));
                break;
              default:
                b !== z && Sl(
                  l,
                  t,
                  d,
                  b,
                  a,
                  z
                );
            }
        }
        ki(
          l,
          i,
          c,
          s,
          v,
          T,
          n,
          u
        );
        return;
      case "select":
        b = i = c = d = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                b = s;
              default:
                a.hasOwnProperty(n) || Sl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  s
                );
            }
        for (u in a)
          if (n = a[u], s = e[u], a.hasOwnProperty(u) && (n != null || s != null))
            switch (u) {
              case "value":
                n !== s && (fl = !0), d = n;
                break;
              case "defaultValue":
                n !== s && (fl = !0), c = n;
                break;
              case "multiple":
                n !== s && (fl = !0), i = n;
              default:
                n !== s && Sl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = c, e = i, a = b, d != null ? _a(l, !!e, d, !1) : !!a != !!e && (t != null ? _a(l, !!e, t, !0) : _a(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = d = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Sl(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (fl = !0), d = u;
                break;
              case "defaultValue":
                u !== n && (fl = !0), b = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(m(91));
                break;
              default:
                u !== n && Sl(l, t, i, u, a, n);
            }
        lo(l, d, b);
        return;
      case "option":
        for (var j in e)
          d = e[j], e.hasOwnProperty(j) && d != null && !a.hasOwnProperty(j) && (j === "selected" ? l.selected = !1 : Sl(
            l,
            t,
            j,
            null,
            a,
            d
          ));
        for (s in a)
          d = a[s], b = e[s], a.hasOwnProperty(s) && d !== b && (d != null || b != null) && (s === "selected" ? (d !== b && (fl = !0), l.selected = d && typeof d != "function" && typeof d != "symbol") : Sl(
            l,
            t,
            s,
            d,
            a,
            b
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
        for (var D in e)
          d = e[D], e.hasOwnProperty(D) && d != null && !a.hasOwnProperty(D) && Sl(l, t, D, null, a, d);
        for (v in a)
          if (d = a[v], b = e[v], a.hasOwnProperty(v) && d !== b && (d != null || b != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(m(137, t));
                break;
              default:
                Sl(
                  l,
                  t,
                  v,
                  d,
                  a,
                  b
                );
            }
        return;
      default:
        if (Pi(t)) {
          for (var W in e)
            d = e[W], e.hasOwnProperty(W) && d !== void 0 && !a.hasOwnProperty(W) && If(
              l,
              t,
              W,
              void 0,
              a,
              d
            );
          for (T in a)
            d = a[T], b = e[T], !a.hasOwnProperty(T) || d === b || d === void 0 && b === void 0 || If(
              l,
              t,
              T,
              d,
              a,
              b
            );
          return;
        }
    }
    for (var h in e)
      d = e[h], e.hasOwnProperty(h) && d != null && !a.hasOwnProperty(h) && Sl(l, t, h, null, a, d);
    for (z in a)
      d = a[z], b = e[z], !a.hasOwnProperty(z) || d === b || d == null && b == null || Sl(l, t, z, d, a, b);
  }
  function om(l) {
    switch (l) {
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
  function Tv() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && om(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], v = s.startTime;
            if (v > c) break;
            var T = s.transferSize, z = s.initiatorType;
            T && om(z) && (s = s.responseEnd, i += T * (s < c ? 1 : (c - v) / (s - v)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Pf = null, ls = null;
  function $u(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function rm(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function dm(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function mm(l, t, e, a) {
    return e = $u(
      e
    ).createElement(l), e[Ll] = a, e[et] = t, Wl(e, l, t), Gl(e), e;
  }
  function ts(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var es = null;
  function Ev() {
    var l = window.event;
    return l && l.type === "popstate" ? l === es ? !1 : (es = l, !0) : (es = null, !1);
  }
  var as = typeof setTimeout == "function" ? setTimeout : void 0, zv = typeof clearTimeout == "function" ? clearTimeout : void 0, hm = typeof Promise == "function" ? Promise : void 0, vm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : as, Nv = typeof queueMicrotask == "function" ? queueMicrotask : typeof hm < "u" ? function(l) {
    return hm.resolve(null).then(l).catch(_v);
  } : as;
  function _v(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Qe(l) {
    return l === "head";
  }
  function ym(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), fu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          rs(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, rs(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[hu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && rs(l.ownerDocument.body);
      e = u;
    } while (e);
    fu(t);
  }
  function gm(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function Sm(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function bm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function xv(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function us(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return xv(t, e, l);
  }
  function Ov(l) {
    return l.documentElement.clientHeight;
  }
  function jv(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Av(l, t, e, a, u, n, i, c, s) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = v.startViewTransition({
        update: function() {
          var d = v.defaultView, b = d.navigation && d.navigation.transition, j = v.fonts.status;
          a();
          var D = [];
          if (j === "loaded" && (Ov(v), v.fonts.status === "loading" && D.push(v.fonts.ready)), j = D.length, l !== null)
            for (var W = l.suspenseyImages, h = 0, o = 0; o < W.length; o++) {
              var g = W[o];
              if (!g.complete) {
                var E = g.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < d.innerHeight && E.left < d.innerWidth) {
                  if (h += Xm(g), h > pi) {
                    D.length = j;
                    break;
                  }
                  g = new Promise(
                    jv.bind(g)
                  ), D.push(g);
                }
              }
            }
          if (0 < D.length)
            return d = Promise.race([
              Promise.all(D),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(u, u), (b ? Promise.allSettled([b.finished, d]) : d).then(n, n);
          if (u(), b)
            return b.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      v.__reactViewTransition = T;
      var z = [];
      return T.ready.then(
        function() {
          for (var d = v.documentElement.getAnimations({
            subtree: !0
          }), b = 0; b < d.length; b++) {
            var j = d[b], D = j.effect, W = D.pseudoElement;
            if (W != null && W.startsWith("::view-transition")) {
              z.push(j), j = D.getKeyframes();
              for (var h = W = void 0, o = !0, g = 0; g < j.length; g++) {
                var E = j[g], M = E.width;
                if (W === void 0) W = M;
                else if (W !== M) {
                  o = !1;
                  break;
                }
                if (M = E.height, h === void 0) h = M;
                else if (h !== M) {
                  o = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              o && W !== void 0 && h !== void 0 && (D.setKeyframes(j), o = getComputedStyle(
                D.target,
                D.pseudoElement
              ), o.width !== W || o.height !== h) && (o = j[0], o.width = W, o.height = h, o = j[j.length - 1], o.width = W, o.height = h, D.setKeyframes(j));
            }
          }
          i();
        },
        function(d) {
          v.__reactViewTransition === T && (v.__reactViewTransition = null);
          try {
            typeof d == "object" && d !== null && d.name === "InvalidStateError" && (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null), d !== null && s(d);
          } finally {
            a(), u(), i();
          }
        }
      ), T.finished.finally(function() {
        for (var d = 0; d < z.length; d++)
          z[d].cancel();
        v.__reactViewTransition === T && (v.__reactViewTransition = null), c();
      }), T;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : ll({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ga.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Tm(l) {
    return {
      name: l,
      group: new ga("group", l),
      imagePair: new ga("image-pair", l),
      old: new ga("old", l),
      new: new ga("new", l)
    };
  }
  function Tt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Tt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (zm(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(s) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, s) : t.handleEvent(s);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = eu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          pv,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function pv(l, t, e, a) {
    return k(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  Tt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = zm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = eu(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Mv,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Mv(l, t, e, a) {
    return k(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Em(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function zm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Em(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Em(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Tt.prototype.dispatchEvent = function(l) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = k(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Tt.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      Nm,
      l,
      void 0,
      void 0
    );
  };
  function Nm(l, t) {
    return l.tag === 6 ? !1 : (l = k(l), Zv(l, t));
  }
  Tt.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      ns,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Nm(t[e], l); e--) ;
  };
  function ns(l, t) {
    return t.push(l), !1;
  }
  Tt.prototype.blur = function() {
    var l = O(
      this._fragmentFiber
    );
    l !== null && (l = k(l), l = $u(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      Dv,
      l,
      void 0,
      void 0
    ));
  };
  function Dv(l, t) {
    return l.tag === 6 ? !1 : (l = k(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Tt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      Cv,
      l,
      void 0,
      void 0
    );
  };
  function Cv(l, t) {
    return l.tag === 6 || (l = k(l), t.observe(l)), !1;
  }
  Tt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Uv,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Gt.length; e++) {
        var a = Gt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Gt[t++] = a;
      }
      Gt.length = t;
    }
  };
  function Uv(l, t) {
    return l.tag === 6 || (l = k(l), t.unobserve(l)), !1;
  }
  var Gt = [], is = !1;
  function Rv(l, t, e) {
    Gt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), is || (is = !0, Vv(function() {
      is = !1;
      var a = Gt;
      Gt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Tt.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Hv,
      l,
      void 0,
      void 0
    ), l;
  };
  function Hv(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = k(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Tt.prototype.getRootNode = function(l) {
    var t = O(
      this._fragmentFiber
    );
    return t === null ? this : k(t).getRootNode(l);
  }, Tt.prototype.compareDocumentPosition = function(l) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      ns,
      e,
      void 0,
      void 0
    );
    var a = k(t);
    if (e.length === 0) {
      if (e = a, w(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = sl(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = k(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = k(e[0]), u = k(e[e.length - 1]);
    var n = w(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || s || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Bv(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Bv(l, t, e, a, u) {
    var n = $e(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = O(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = ft(
      e,
      n,
      Et
    ), t === null ? t = !1 : (S(
      t,
      !0,
      pl,
      n,
      e
    ), n = N, N = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ft(
      a,
      n,
      Et
    ), t === null ? t = !1 : (S(
      t,
      !0,
      ql,
      n,
      a
    ), n = N, Y = N = null, t = n !== null)), t) : !1;
  }
  function _m(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Tt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(m(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      ns,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = sl(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || O(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = k(a), _m(l, e);
        return;
      }
      if (a = k(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = k(u), _m(u, e)) : k(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function qv(l, t) {
    return l = k(l), xm(l, t), !1;
  }
  function xm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Om(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, c = 0; c < Gt.length; c++) {
        var s = Gt[c];
        (s.fragmentInstance !== t || s.observer !== n || s.instance !== l) && (Gt[i++] = s);
      }
      Gt.length = i, n.observe(l);
    }), xm(l, t));
  }
  function Yv(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Rv(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function cs(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          cs(e), gn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function Gv(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[hu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Dt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Xv(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Dt(l.nextSibling), l === null)) return null;
    return l;
  }
  function jm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Dt(l.nextSibling), l === null)) return null;
    return l;
  }
  function fs(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function ss(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Qv(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Dt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var os = null;
  function Am(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Dt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function pm(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Zv(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Vv(l) {
    vm(function() {
      vm(function(t) {
        return l(t);
      });
    });
  }
  function Mm(l, t, e) {
    switch (t = $u(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(m(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(m(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(m(454));
        return l;
      default:
        throw Error(m(451));
    }
  }
  function Dm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && Sl(l, t, a, null, Sv, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), gn(l);
  }
  function rs(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    gn(l);
  }
  var Ct = /* @__PURE__ */ new Map(), Cm = /* @__PURE__ */ new Set();
  function ku(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ye = Z.d;
  Z.d = {
    f: Lv,
    r: Kv,
    D: wv,
    C: Jv,
    L: Fv,
    m: Wv,
    X: kv,
    S: $v,
    M: Iv
  };
  function Lv() {
    var l = ye.f(), t = Ti();
    return l || t;
  }
  function Kv(l) {
    var t = Ea(l);
    t !== null && t.tag === 5 && t.type === "form" ? Rr(t) : ye.r(l);
  }
  var au = typeof document > "u" ? null : document;
  function Um(l, t, e) {
    var a = au;
    if (a && typeof t == "string" && t) {
      var u = _t(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Cm.has(u) || (Cm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Wl(t, "link", l), Gl(t), a.head.appendChild(t)));
    }
  }
  function wv(l) {
    ye.D(l), Um("dns-prefetch", l, null);
  }
  function Jv(l, t) {
    ye.C(l, t), Um("preconnect", l, t);
  }
  function Fv(l, t, e) {
    ye.L(l, t, e);
    var a = au;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + _t(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + _t(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + _t(
        e.imageSizes
      ) + '"]')) : u += '[href="' + _t(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = uu(l);
          break;
        case "script":
          n = nu(l);
      }
      if (!(Ct.has(n) || (l = ll(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Ct.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Iu(n)) || t === "script" && a.querySelector(Pu(n))))) {
        var i = a.createElement("link");
        Wl(i, "link", l), t === "style" && (i[yn] = !0, i.onload = i.onerror = function() {
          Ks(i);
        }), Gl(i), a.head.appendChild(i);
      }
    }
  }
  function Wv(l, t) {
    ye.m(l, t);
    var e = au;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + _t(a) + '"][href="' + _t(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = nu(l);
      }
      if (!Ct.has(n) && (l = ll({ rel: "modulepreload", href: l }, t), Ct.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Pu(n)))
              return;
        }
        a = e.createElement("link"), Wl(a, "link", l), Gl(a), e.head.appendChild(a);
      }
    }
  }
  function $v(l, t, e) {
    ye.S(l, t, e);
    var a = au;
    if (a && l) {
      var u = za(a).hoistableStyles, n = uu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Iu(n)
        ))
          c.loading = 5;
        else {
          l = ll(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Ct.get(n)) && ds(l, e);
          var s = i = a.createElement("link");
          Gl(s), Wl(s, "link", l), s._p = new Promise(function(v, T) {
            s.onload = v, s.onerror = T;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, ji(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function kv(l, t) {
    ye.X(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = ll({ src: l, async: !0 }, t), (t = Ct.get(u)) && ms(l, t), n = e.createElement("script"), Gl(n), Wl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Iv(l, t) {
    ye.M(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = ll({ src: l, async: !0, type: "module" }, t), (t = Ct.get(u)) && ms(l, t), n = e.createElement("script"), Gl(n), Wl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Rm(l, t, e, a) {
    var u = (u = Se.current) ? ku(u) : null;
    if (!u) throw Error(m(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = uu(e.href), t = za(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = uu(e.href);
          var n = za(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            Iu(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Ct.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ct.set(l, n)), Pv(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(m(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(m(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = nu(e), t = za(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(m(444, l));
    }
  }
  function uu(l) {
    return 'href="' + _t(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Hm(l) {
    return ll({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Pv(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[yn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[yn] = !0, t.onload = t.onerror = Ks.bind(null, t), Wl(t, "link", e), Gl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function nu(l) {
    return '[src="' + _t(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function Bm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + _t(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Gl(a), a;
          var u = ll({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Gl(a), Wl(a, "style", u), ji(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = uu(e.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Gl(n), n;
          a = Hm(e), (u = Ct.get(u)) && ds(a, u), n = (l.ownerDocument || l).createElement("link"), Gl(n);
          var i = n;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), Wl(n, "link", a), t.state.loading |= 4, ji(n, e.precedence, l), t.instance = n;
        case "script":
          return n = nu(e.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Gl(u), u) : (a = e, (u = Ct.get(n)) && (a = ll({}, e), ms(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Gl(u), Wl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(m(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ji(a, e.precedence, l));
    return t.instance;
  }
  function ji(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function ds(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ms(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ai = null;
  function qm(l, t, e) {
    if (Ai === null) {
      var a = /* @__PURE__ */ new Map(), u = Ai = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ai, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[hu] || n[Ll] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function hs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function ly(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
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
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Ym(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Gm(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Xm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Qm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Xm(t), l.suspenseyImages.push(t)), l = ay.bind(l), t.decode().then(l, l));
  }
  function ty(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = uu(a.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Gl(n);
          return;
        }
        n = t.ownerDocument || t, a = Hm(a), (u = Ct.get(u)) && ds(a, u), n = n.createElement("link"), Gl(n);
        var i = n;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), Wl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var pi = 0;
  function ey(l, t) {
    return l.stylesheets && l.count === 0 && Di(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Di(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && pi === 0 && (pi = 62500 * Tv());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Di(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > pi ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Zm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Di(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Zm(this);
  }
  function ay() {
    this.imgCount--, Zm(this);
  }
  var Mi = null;
  function Di(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Mi = /* @__PURE__ */ new Map(), t.forEach(uy, l), Mi = null, ln.call(l));
  }
  function uy(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Mi.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Mi.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = ln.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var iu = {
    $$typeof: Yl,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0
  };
  function ny(l, t, e, a, u, n, i, c, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ji(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ji(0), this.hiddenUpdates = Ji(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vm(l, t, e, a, u, n, i, c, s, v, T, z) {
    return l = new ny(
      l,
      t,
      e,
      i,
      s,
      v,
      T,
      z,
      c
    ), t = 1, n === !0 && (t |= 24), n = at(3, null, null, t), l.current = n, n.stateNode = l, t = Ac(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Cc(n), l;
  }
  function Lm(l) {
    return l ? (l = Ca, l) : Ca;
  }
  function Km(l, t, e, a, u, n) {
    u = Lm(u), a.context === null ? a.context = u : a.pendingContext = u, a = pe(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Me(l, a, t), e !== null && (ct(e, l, t), Du(e, l, t));
  }
  function wm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function vs(l, t) {
    wm(l, t), (l = l.alternate) && wm(l, t);
  }
  function Jm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && ct(t, l, 67108864), vs(l, 67108864);
    }
  }
  function Fm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = bt();
      t = Fi(t);
      var e = la(l, t);
      e !== null && ct(e, l, t), vs(l, t);
    }
  }
  var cu = !0;
  function iy(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = Z.p;
    try {
      Z.p = 2, ys(l, t, e, a);
    } finally {
      Z.p = n, U.T = u;
    }
  }
  function cy(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = Z.p;
    try {
      Z.p = 8, ys(l, t, e, a);
    } finally {
      Z.p = n, U.T = u;
    }
  }
  function ys(l, t, e, a) {
    if (cu) {
      var u = gs(a);
      if (u === null)
        kf(
          l,
          t,
          a,
          Ci,
          e
        ), $m(l, a);
      else if (sy(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if ($m(l, a), t & 4 && -1 < fy.indexOf(l)) {
        for (; u !== null; ) {
          var n = Ea(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = We(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - dt(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Pt(n), (dl & 6) === 0 && (gi = ot() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = la(n, 2), c !== null && ct(c, n, 2), Ti(), vs(n, 2);
            }
          if (n = gs(a), n === null && kf(
            l,
            t,
            a,
            Ci,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        kf(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function gs(l) {
    return l = tc(l), Ss(l);
  }
  var Ci = null;
  function Ss(l) {
    if (Ci = null, l = $e(l), l !== null) {
      var t = $(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = P(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = J(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Ci = l, null;
  }
  function Wm(l) {
    switch (l) {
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
        switch (Th()) {
          case Us:
            return 2;
          case Rs:
            return 8;
          case rn:
          case Eh:
            return 32;
          case Hs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bs = !1, Ze = null, Ve = null, Le = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), Ke = [], fy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function $m(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ze = null;
        break;
      case "dragenter":
      case "dragleave":
        Ve = null;
        break;
      case "mouseover":
      case "mouseout":
        Le = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        en.delete(t.pointerId);
    }
  }
  function an(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = Ea(t), t !== null && Jm(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function sy(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ze = an(
          Ze,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ve = an(
          Ve,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Le = an(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, en.set(
          n,
          an(
            en.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function km(l) {
    var t = $e(l.target);
    if (t !== null) {
      var e = $(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = P(e), t !== null) {
            l.blockedOn = t, Zs(l.priority, function() {
              Fm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = J(e), t !== null) {
            l.blockedOn = t, Zs(l.priority, function() {
              Fm(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Ui(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = gs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        lc = a, e.target.dispatchEvent(a), lc = null;
      } else
        return t = Ea(e), t !== null && Jm(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function Im(l, t, e) {
    Ui(l) && e.delete(t);
  }
  function oy() {
    bs = !1, Ze !== null && Ui(Ze) && (Ze = null), Ve !== null && Ui(Ve) && (Ve = null), Le !== null && Ui(Le) && (Le = null), tn.forEach(Im), en.forEach(Im);
  }
  function Ri(l, t) {
    l.blockedOn === t && (l.blockedOn = null, bs || (bs = !0, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      oy
    )));
  }
  var Hi = null;
  function Pm(l) {
    Hi !== l && (Hi = l, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      function() {
        Hi === l && (Hi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Ss(a || e) === null)
              continue;
            break;
          }
          var n = Ea(e);
          n !== null && (l.splice(t, 3), t -= 3, Pc(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function fu(l) {
    function t(s) {
      return Ri(s, l);
    }
    Ze !== null && Ri(Ze, l), Ve !== null && Ri(Ve, l), Le !== null && Ri(Le, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < Ke.length; e++) {
      var a = Ke[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Ke.length && (e = Ke[0], e.blockedOn === null); )
      km(e), e.blockedOn === null && Ke.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[et] || null;
        if (typeof n == "function")
          i || Pm(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[et] || null)
              c = i.formAction;
            else if (Ss(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), Pm(e);
        }
      }
  }
  function lh() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Ts(l) {
    this._internalRoot = l;
  }
  Bi.prototype.render = Ts.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(m(409));
    var e = t.current, a = bt();
    Km(e, a, l, t, null, null);
  }, Bi.prototype.unmount = Ts.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Km(l.current, 2, null, l, null, null), Ti(), t[Ta] = null;
    }
  };
  function Bi(l) {
    this._internalRoot = l;
  }
  Bi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Qs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Ke.length && t !== 0 && t < Ke[e].priority; e++) ;
      Ke.splice(e, 0, l), e === 0 && km(l);
    }
  };
  var th = C.version;
  if (th !== "19.3.1")
    throw Error(
      m(
        527,
        th,
        "19.3.1"
      )
    );
  Z.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = q(t), l = l !== null ? p(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ry = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!qi.isDisabled && qi.supportsFiber)
      try {
        ru = qi.inject(
          ry
        ), rt = qi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!L(l)) throw Error(m(299));
    var e = !1, a = "", u = Lr, n = Kr, i = wr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Vm(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      lh
    ), l[Ta] = t.current, $f(l), new Ts(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!L(l)) throw Error(m(299));
    var a = !1, u = "", n = Lr, i = Kr, c = wr, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Vm(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      s,
      n,
      i,
      c,
      lh
    ), t.context = Lm(null), e = t.current, a = bt(), a = Fi(a), u = pe(a), u.callback = null, Me(e, u, a), e = a, t.current.lanes = e, mu(t, e), Pt(t), l[Ta] = t.current, $f(l), new Bi(t);
  }, nn.version = "19.3.1", nn;
}
var rh;
function Ny() {
  if (rh) return Ns.exports;
  rh = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (C) {
        console.error(C);
      }
  }
  return y(), Ns.exports = zy(), Ns.exports;
}
var _y = Ny(), hh = mh();
function cn({ label: y, title: C }) {
  return /* @__PURE__ */ f.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ f.jsx("div", { className: "kicker", children: y }),
    /* @__PURE__ */ f.jsx("h1", { children: C })
  ] });
}
function dh(y) {
  try {
    return localStorage.getItem("codekar:" + y);
  } catch {
    return null;
  }
}
function xy() {
  const [y, C] = Hl.useState(
    () => dh("theme") === "light" ? "light" : "dark"
  ), [x, m] = Hl.useState(() => dh("dissolve") !== "false"), L = Hl.useRef(!1);
  Hl.useLayoutEffect(() => {
    document.documentElement.dataset.theme = y;
    try {
      localStorage.setItem("codekar:theme", y), localStorage.setItem("codekar:dissolve", String(x));
    } catch {
    }
  }, [y, x]);
  async function $(P) {
    if (L.current) return;
    const J = () => C((p) => p === "light" ? "dark" : "light");
    if (!x || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      J();
      return;
    }
    L.current = !0;
    const K = Oy(P.getBoundingClientRect()), q = document.startViewTransition(() => hh.flushSync(J));
    try {
      await q.ready, document.documentElement.animate(K, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await q.finished;
      } finally {
        L.current = !1;
      }
    }
  }
  return [y, $, x, m];
}
function Oy(y) {
  const C = innerWidth, x = innerHeight, m = Math.max(18, Math.ceil(Math.max(C, x) / 52)), L = y.left + y.width / 2, $ = y.top + y.height / 2, P = Math.hypot(Math.max(L, C - L), Math.max($, x - $)), J = 26, K = Array.from(
    { length: Math.ceil(x / m) },
    (q, p) => Array.from({ length: Math.ceil(C / m) }, (S, O) => {
      const w = Math.hypot(
        (O + 0.5) * m - L,
        (p + 0.5) * m - $
      );
      return Math.min(1, 0.74 * w / P + 0.26 * Math.random());
    })
  );
  return Array.from({ length: J + 1 }, (q, p) => {
    let S = "M0 0Z";
    return K.forEach((O, w) => {
      let sl = -1;
      for (let vl = 0; vl <= O.length; vl++)
        vl < O.length && O[vl] <= p / J ? sl < 0 && (sl = vl) : sl >= 0 && (S += "M" + sl * m + " " + w * m + "H" + vl * m + "v" + m + "H" + sl * m + "Z", sl = -1);
    }), { clipPath: 'path("' + S + '")', easing: "steps(1, end)" };
  });
}
const jy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Ay({
  page: y,
  session: C
}) {
  const [x, m] = Hl.useState(
    null
  ), [L, $, P, J] = xy(), K = Hl.useRef(null), q = Hl.useRef(null), p = Hl.useRef(null), { username: S, guest: O, onLogout: w } = C, sl = x === "profile" || x === "settings", vl = y === "studio" ? "problems" : y, k = () => m(null);
  return Hl.useEffect(k, [y, S]), Hl.useEffect(() => {
    if (!x) return;
    function N(ql) {
      K.current?.contains(ql.target) || k();
    }
    function Y(ql) {
      ql.key === "Escape" && (k(), (x === "mobile" ? q : p).current?.focus());
    }
    const pl = matchMedia("(max-width: 1020px)");
    return pl.addEventListener("change", k), document.addEventListener("pointerdown", N), document.addEventListener("focusin", N), document.addEventListener("keydown", Y), () => {
      pl.removeEventListener("change", k), document.removeEventListener("pointerdown", N), document.removeEventListener("focusin", N), document.removeEventListener("keydown", Y);
    };
  }, [x]), /* @__PURE__ */ f.jsx("header", { className: "shell", children: /* @__PURE__ */ f.jsxs(
    "nav",
    {
      ref: K,
      "aria-label": "Main",
      onClick: (N) => {
        N.target instanceof Element && N.target.closest("a") && k();
      },
      children: [
        /* @__PURE__ */ f.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ f.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ f.jsx(
          "button",
          {
            ref: q,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": x === "mobile",
            onClick: () => m(x === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ f.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ f.jsx(
              "path",
              {
                d: x === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ f.jsx("div", { id: "destinations", className: "links", "data-open": x === "mobile", children: jy.map(([N, Y]) => /* @__PURE__ */ f.jsx(
          "a",
          {
            href: "#" + N,
            "aria-current": vl === N ? "page" : void 0,
            children: Y
          },
          N
        )) }),
        /* @__PURE__ */ f.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (L === "dark" ? "light" : "dark") + " mode",
              onClick: (N) => {
                k(), $(N.currentTarget);
              },
              children: /* @__PURE__ */ f.jsxs(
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
                    /* @__PURE__ */ f.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ f.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ f.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ f.jsx(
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
          /* @__PURE__ */ f.jsxs(
            "button",
            {
              ref: p,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (S || "signed out"),
              "aria-expanded": sl,
              "aria-controls": "profile-panel",
              onClick: () => m(sl ? null : "profile"),
              children: [
                /* @__PURE__ */ f.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ f.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ f.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ f.jsx("span", { children: O ? "Guest" : S || "Account" }),
                /* @__PURE__ */ f.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ f.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ f.jsxs("div", { id: "profile-panel", hidden: !sl, children: [
            /* @__PURE__ */ f.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": y === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !S && /* @__PURE__ */ f.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ f.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": x === "settings",
                onClick: () => m(x === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: x === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ f.jsxs("div", { id: "preferences", hidden: x !== "settings", children: [
              /* @__PURE__ */ f.jsxs("label", { children: [
                /* @__PURE__ */ f.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: P,
                    onChange: (N) => J(N.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ f.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!S || O) && /* @__PURE__ */ f.jsx("a", { href: "#login", children: "Log in" }),
            !S && /* @__PURE__ */ f.jsx("a", { href: "#signup", children: "Create account" }),
            S && /* @__PURE__ */ f.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  k(), w();
                },
                children: O ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const vh = {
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
}, js = (y) => Math.floor(y / 60) + "m " + Math.floor(y % 60) + "s", su = (y) => new Date(y).toLocaleDateString("sv-SE"), py = (y, C) => C ? Math.round(100 * y / C) + "%" : "—", Yi = (y) => y.verdict === "ACCEPTED";
function My({ stats: y, catalog: C }) {
  const x = y.custom || {}, [m, L] = Hl.useState(y.sample && x.name || y.name), [$, P] = Hl.useState(y.sample && x.icon || "byte"), J = new Set(y.attempts.filter(Yi).map((q) => q.slug)), K = [
    ["terminal", "First commit", "Submit a solution", y.attempts.length],
    ["mountain", "Summit", "Solve three problems", J.size >= 3],
    ["byte", "Duelist", "Win a match", y.wins],
    ["disk", "Cup holder", "Win a tournament", y.cups],
    ["mountain", "Full clear", "Solve every problem", C.length && J.size === C.length]
  ];
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("div", { className: "kicker", children: y.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ f.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ f.jsx("img", { src: "assets/" + $ + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("h1", { children: m || "Guest" }),
        /* @__PURE__ */ f.jsxs("span", { children: [
          J.size,
          " solved · ",
          y.wins,
          " wins · ",
          y.cups,
          " ",
          y.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    y.sample && /* @__PURE__ */ f.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ f.jsxs("label", { children: [
        "Display name ",
        /* @__PURE__ */ f.jsx("input", { maxLength: 22, value: m, onChange: (q) => {
          L(q.target.value), x.name = q.target.value;
        } })
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((q) => /* @__PURE__ */ f.jsx("button", { className: "action", "aria-label": "Choose " + q, "aria-pressed": q === $, onClick: () => {
        P(q), x.icon = q;
      }, children: /* @__PURE__ */ f.jsx("img", { alt: "", width: "26", src: "assets/" + q + ".svg" }) }, q))
    ] }),
    /* @__PURE__ */ f.jsxs("h2", { children: [
      "Badge collection · ",
      K.filter((q) => q[3]).length,
      "/",
      K.length
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "awards", children: K.map(([q, p, S, O]) => /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ f.jsx("img", { src: "assets/" + q + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ f.jsx("h3", { children: p }),
      /* @__PURE__ */ f.jsx("p", { children: S }),
      /* @__PURE__ */ f.jsx("strong", { children: O ? "Unlocked" : "Locked" })
    ] }, p)) }),
    /* @__PURE__ */ f.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Dy({ stats: y, catalog: C }) {
  const x = y.attempts.filter((N) => N.verdict !== "SAVED"), m = new Set(x.filter(Yi).map((N) => N.slug)), L = new Set(x.map((N) => N.slug)), $ = (N) => N.reduce((Y, pl) => Y + pl.seconds, 0), P = /* @__PURE__ */ new Date(), J = /* @__PURE__ */ new Map();
  for (const N of x) J.set(su(N.at), (J.get(su(N.at)) || 0) + 1);
  let K = 0;
  for (J.has(su(P)) || P.setDate(P.getDate() - 1); J.has(su(P)); )
    K++, P.setDate(P.getDate() - 1);
  const q = Object.groupBy(C, (N) => vh[N.slug]?.topic || "Other"), p = Object.entries(q).map(([N, Y]) => {
    const pl = x.filter((ql) => Y.some((Et) => Et.slug === ql.slug));
    return { name: N, items: Y, attempts: pl, rate: pl.filter(Yi).length / (pl.length || 1) };
  }), S = p.filter((N) => N.attempts.length && N.rate < 1).sort((N, Y) => N.rate - Y.rate)[0], O = /* @__PURE__ */ new Date(), w = Array.from({ length: 14 }, (N, Y) => su(new Date(O.getFullYear(), O.getMonth(), O.getDate() - 13 + Y))), sl = (N) => py(N.filter(Yi).length, N.length), vl = (N) => sl(x.filter((Y) => w.slice(N, N + 7).includes(su(Y.at)))), k = [["Solved", m.size + " / " + C.length], ["Success rate", sl(x)], ["Avg. per problem", L.size ? js($(x) / L.size) : "—"], ["Active streak", K + (K === 1 ? " day" : " days")]];
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(cn, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ f.jsxs("p", { children: [
      x.length ? x.length + (x.length === 1 ? " graded submission · " : " graded submissions · ") + js($(x)) + " in the editor" : "Submit a solution to start tracking progress.",
      " · ",
      y.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: k.map(([N, Y]) => /* @__PURE__ */ f.jsxs("div", { children: [
      N,
      /* @__PURE__ */ f.jsx("strong", { children: Y })
    ] }, N)) }),
    /* @__PURE__ */ f.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ f.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ f.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ f.jsx("div", { className: "bars", children: w.map((N) => /* @__PURE__ */ f.jsxs("div", { title: N + " · " + (J.get(N) || 0), children: [
          /* @__PURE__ */ f.jsx("small", { children: J.get(N) || "" }),
          /* @__PURE__ */ f.jsx("i", { style: { height: Math.max(3, 84 * (J.get(N) || 0) / Math.max(1, ...J.values())) } }),
          /* @__PURE__ */ f.jsx("small", { children: N.slice(-2) })
        ] }, N)) }),
        /* @__PURE__ */ f.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          vl(0),
          " → latest 7 days ",
          vl(7)
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ f.jsx("h2", { children: "Topic accuracy" }),
        p.map((N) => /* @__PURE__ */ f.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ f.jsx("span", { children: N.name }),
          /* @__PURE__ */ f.jsx("progress", { max: "1", value: N.rate }),
          sl(N.attempts)
        ] }, N.name)),
        S && /* @__PURE__ */ f.jsxs("a", { href: "#problem/" + (S.items.find((N) => !m.has(N.slug)) || S.items[0]).slug, children: [
          "Review ",
          S.name,
          " →"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ f.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ f.jsx("p", { children: [m.size && "First solve", K >= 3 && "Three-day streak", y.wins && "Match winner", y.cups && "Cup champion"].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ f.jsx("h2", { children: "Time by problem" }),
    C.map((N) => /* @__PURE__ */ f.jsxs("a", { className: "timeRow", href: "#problem/" + N.slug, children: [
      N.title,
      /* @__PURE__ */ f.jsx("span", { children: m.has(N.slug) ? "Solved" : L.has(N.slug) ? "Attempted" : "Unsolved" }),
      js($(x.filter((Y) => Y.slug === N.slug)))
    ] }, N.slug)),
    /* @__PURE__ */ f.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
function Cy({ tournament: y, request: C, catalog: x, stats: m, join: L }) {
  const [$, P] = Hl.useState(""), [J, K] = Hl.useState(!1);
  async function q(S) {
    K(!0), P("");
    try {
      L(await C({ action: "event", series: S }));
    } catch (O) {
      P(O.message);
    } finally {
      K(!1);
    }
  }
  async function p(S) {
    S.preventDefault();
    const O = Object.fromEntries(new FormData(S.currentTarget));
    K(!0), P("");
    try {
      L(await C(O.room ? { action: "join", room: O.room.trim().toUpperCase() } : { ...O, action: "create", size: Number(O.size), minutes: Number(O.minutes) }));
    } catch (w) {
      P(w.message);
    } finally {
      K(!1);
    }
  }
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(cn, { label: (y ? "Knockout series" : "Head to head") + " · " + m.name, title: y ? "Tournaments" : "1v1 battles" }),
    m.sample && /* @__PURE__ */ f.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ f.jsx("p", { children: y ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !y && /* @__PURE__ */ f.jsx("button", { className: "action primary", disabled: J, onClick: () => q("quick"), children: m.sample ? "Play a sample match →" : "Find a local opponent →" }),
    y && /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ f.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ f.jsxs("p", { children: [
        m.sample ? "Play a simulated bracket." : "Join the next local heat.",
        " The opening problem rotates each week or month. Rounds last 15 minutes."
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ f.jsx("button", { className: "action", disabled: J, onClick: () => q("weekly"), children: "Weekly Sprint · 4 players" }),
        /* @__PURE__ */ f.jsx("button", { className: "action", disabled: J, onClick: () => q("monthly"), children: "Monthly Masters · 8 players" })
      ] })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ f.jsxs("form", { className: "panel", onSubmit: p, children: [
        /* @__PURE__ */ f.jsx("h2", { children: y ? "Host a private cup" : "Challenge a friend" }),
        y ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ f.jsx("input", { name: "title", required: !0, maxLength: "50", placeholder: "Friday campus cup" })
          ] }),
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ f.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ f.jsx("option", { children: "4" }),
              /* @__PURE__ */ f.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ f.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ f.jsx("select", { name: "slug", children: x.filter((S) => vh[S.slug]).map((S) => /* @__PURE__ */ f.jsxs("option", { value: S.slug, children: [
            S.title,
            " · ",
            S.difficulty
          ] }, S.slug)) })
        ] }),
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ f.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((S) => /* @__PURE__ */ f.jsxs("option", { value: S, children: [
            S,
            " minutes"
          ] }, S)) })
        ] }),
        /* @__PURE__ */ f.jsx("button", { className: "action primary", disabled: J, children: "Create room →" })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("form", { className: "panel", onSubmit: p, children: [
          /* @__PURE__ */ f.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ f.jsx("input", { name: "room", required: !0, maxLength: "8", pattern: "[a-fA-F0-9]{8}", placeholder: "8 characters" })
          ] }),
          /* @__PURE__ */ f.jsx("button", { className: "action", disabled: J, children: "Join room →" }),
          /* @__PURE__ */ f.jsx("p", { children: m.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ f.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ f.jsxs("p", { children: [
            m.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " At timeout the most tests passed wins. Ties ",
            y ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    $ && /* @__PURE__ */ f.jsx("p", { role: "alert", children: $ }),
    /* @__PURE__ */ f.jsx("h2", { children: m.sample ? "Sample standings" : "Local standings" }),
    m.ranking.length ? m.ranking.map((S, O) => /* @__PURE__ */ f.jsxs("div", { className: "timeRow", children: [
      "#",
      O + 1,
      " ",
      S.name,
      /* @__PURE__ */ f.jsxs("span", { children: [
        S.wins,
        " wins"
      ] }),
      O === 0 ? "Champion" : ""
    ] }, O)) : /* @__PURE__ */ f.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
function Uy({ room: y, request: C, update: x, compact: m }) {
  const [L, $] = Hl.useState(""), [P, J] = Hl.useState(""), K = y.rounds.length - 1, q = y.rounds.findLastIndex((N) => N.some((Y) => Y.seat >= 0)), [p, S] = Hl.useState(null);
  Hl.useEffect(() => S(null), [K]);
  const O = p ?? q, w = y.rounds[O]?.find((N) => N.seat >= 0), sl = Math.max(0, Math.ceil(((w?.end || 0) - y.now) / 1e3)), vl = w && !w.finished && K === O;
  async function k(N) {
    try {
      x(await C({ action: "chat", room: y.code, round: O, help: N, text: N ? "Could I get a hint?" : L })), N || $(""), J("");
    } catch (Y) {
      J(Y.message);
    }
  }
  return /* @__PURE__ */ f.jsxs("div", { className: "match", children: [
    !m && /* @__PURE__ */ f.jsx(cn, { label: (y.size > 2 ? "Tournament" : "1v1 battle") + " · " + (y.sample ? "Simulation · No live players" : "Local room"), title: y.title || "Battle room" }),
    /* @__PURE__ */ f.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ f.jsxs("strong", { children: [
        y.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ f.jsx("code", { children: y.code })
      ] }),
      vl && /* @__PURE__ */ f.jsxs("b", { children: [
        w.overtime ? "Overtime · " : "",
        String(Math.floor(sl / 60)).padStart(2, "0"),
        ":",
        String(sl % 60).padStart(2, "0")
      ] }),
      !m && /* @__PURE__ */ f.jsx("button", { className: "action", onClick: () => x(null), children: "Leave view" })
    ] }),
    w ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      y.finished && /* @__PURE__ */ f.jsx("h2", { children: y.champion ? y.champion + " wins!" : "Draw" }),
      y.size > 2 && !m && y.rounds.map((N, Y) => /* @__PURE__ */ f.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ f.jsxs("h3", { children: [
          "Round ",
          Y + 1
        ] }),
        N.map((pl, ql) => /* @__PURE__ */ f.jsxs("p", { children: [
          pl.players.join(" vs "),
          " · ",
          pl.winner ? pl.winner + " advances" : "Playing",
          " ",
          pl.seat >= 0 && /* @__PURE__ */ f.jsx("button", { className: "action", onClick: () => S(Y === q ? null : Y), children: "View round" })
        ] }, ql))
      ] }, Y)),
      /* @__PURE__ */ f.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: w.players.map((N, Y) => /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("strong", { children: [
          N,
          w.seat === Y ? " (you)" : ""
        ] }),
        /* @__PURE__ */ f.jsx("br", {}),
        w.scores[Y],
        " ",
        y.sample ? "sample points" : "tests passed",
        " · ",
        w.tries[Y],
        " ",
        w.tries[Y] === 1 ? "try" : "tries"
      ] }, Y)) }),
      vl && !m && /* @__PURE__ */ f.jsxs("a", { className: "action primary", href: "#problem/" + w.slug, children: [
        "Open ",
        w.slug.replaceAll("-", " "),
        " →"
      ] }),
      m && /* @__PURE__ */ f.jsx("a", { href: y.size > 2 ? "#tournaments" : "#battles", children: y.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ f.jsx("h3", { children: "Talk it through" }),
      /* @__PURE__ */ f.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: w.messages.map((N, Y) => /* @__PURE__ */ f.jsxs("p", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: N.from }),
        " ",
        N.help ? " · Hint request · " : " · ",
        N.text
      ] }, Y)) }),
      /* @__PURE__ */ f.jsxs("form", { onSubmit: (N) => {
        N.preventDefault(), k(!1);
      }, children: [
        /* @__PURE__ */ f.jsx("input", { "aria-label": "Message opponent", placeholder: "Share an approach…", maxLength: 320, value: L, onChange: (N) => $(N.target.value) }),
        /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
          /* @__PURE__ */ f.jsx("button", { className: "action", disabled: !L.trim(), children: "Send" }),
          /* @__PURE__ */ f.jsx("button", { type: "button", className: "action", onClick: () => k(!0), children: "Ask for help" })
        ] })
      ] }),
      P && /* @__PURE__ */ f.jsx("p", { role: "alert", children: P })
    ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs("h2", { children: [
        "Waiting for players · ",
        y.players.length,
        "/",
        y.size
      ] }),
      /* @__PURE__ */ f.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ f.jsx("p", { children: y.players.join("  /  ") })
    ] })
  ] });
}
const As = /* @__PURE__ */ new Map();
function yh({ name: y }) {
  const [C, x] = Hl.useState(null);
  return Sy.useLayoutEffect(() => (As.set(y, x), () => As.delete(y)), [y]), C;
}
function Ly(y, C, x) {
  const m = C === "profile" ? /* @__PURE__ */ f.jsx(My, { ...x }) : C === "loading" ? /* @__PURE__ */ f.jsx("p", { role: "status", children: "Loading…" }) : C === "error" ? /* @__PURE__ */ f.jsxs("p", { role: "alert", children: [
    x.message,
    " ",
    /* @__PURE__ */ f.jsx("button", { className: "action", onClick: x.retry, children: "Retry" })
  ] }) : C === "dashboard" ? /* @__PURE__ */ f.jsx(Dy, { ...x }) : C === "room" ? /* @__PURE__ */ f.jsx(Uy, { ...x }) : C ? /* @__PURE__ */ f.jsx(Cy, { ...x, tournament: C === "tournaments" }, C) : null;
  As.get(y)(m);
}
const ps = document.documentElement.dataset.preview === "true";
function Ry({ page: y }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "hero", hidden: y !== "home", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ f.jsx("img", { className: "night", src: "assets/midnight.png", alt: "", fetchPriority: "high" }),
      /* @__PURE__ */ f.jsx("img", { className: "day", src: "assets/sunrise.png", alt: "" }),
      /* @__PURE__ */ f.jsx("canvas", { id: "world", width: "1672", height: "941" })
    ] }),
    /* @__PURE__ */ f.jsx("button", { type: "button", id: "motion-toggle", "aria-label": "Pause animation", title: "Pause animation", children: "Ⅱ" }),
    /* @__PURE__ */ f.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ f.jsx("b", { id: "motivation", children: "One problem closer." })
      ] }),
      /* @__PURE__ */ f.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ f.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ f.jsx("p", { className: "hero-description", children: ps ? "Practice in five languages. Try a simulated battle or chase a new badge." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ f.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ f.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        ps ? /* @__PURE__ */ f.jsx("a", { href: "#history", className: "btn-secondary", children: "View submissions" }) : /* @__PURE__ */ f.jsx("a", { href: "#battles", className: "btn-secondary", children: "1v1 battles" })
      ] })
    ] })
  ] });
}
function Hy({ page: y }) {
  return /* @__PURE__ */ f.jsx("section", { className: "guide", hidden: y !== "home", children: /* @__PURE__ */ f.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ f.jsxs("ul", { className: "languages", "aria-label": "Supported languages", children: [
      /* @__PURE__ */ f.jsx("li", { children: "JavaScript" }),
      /* @__PURE__ */ f.jsx("li", { children: "Python" }),
      /* @__PURE__ */ f.jsx("li", { children: "Java" }),
      /* @__PURE__ */ f.jsx("li", { children: "C++" }),
      /* @__PURE__ */ f.jsx("li", { children: "C" })
    ] }),
    /* @__PURE__ */ f.jsxs("h2", { children: [
      "The CodeKar ",
      /* @__PURE__ */ f.jsx("span", { children: "loop." })
    ] }),
    /* @__PURE__ */ f.jsxs("ol", { children: [
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/mountain.svg" }),
        /* @__PURE__ */ f.jsx("h3", { children: "Practice" }),
        /* @__PURE__ */ f.jsx("p", { children: "Pick a topic and difficulty. Check your solution against test cases and track your progress." })
      ] }),
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/terminal.svg" }),
        /* @__PURE__ */ f.jsx("h3", { children: "Compete" }),
        /* @__PURE__ */ f.jsx("p", { children: "Race the same problem on a shared clock. Take on a friend or start a knockout bracket." })
      ] }),
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/disk.svg" }),
        /* @__PURE__ */ f.jsx("h3", { children: "Collaborate" }),
        /* @__PURE__ */ f.jsx("p", { children: "Ask for a hint mid-match. Stick around after the timer to compare approaches." })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("a", { className: "action primary", href: "#problems", children: "Browse problems →" }),
    /* @__PURE__ */ f.jsxs("footer", { children: [
      /* @__PURE__ */ f.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ f.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ f.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ f.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ f.jsx("a", { href: "#home", id: "top", onClick: () => {
        document.querySelector(".shell .brand").focus(), window.scrollTo(0, 0);
      }, children: "Back to top ↑" })
    ] })
  ] }) });
}
function By({ page: y }) {
  return /* @__PURE__ */ f.jsx("section", { id: "auth", hidden: y !== "auth", children: /* @__PURE__ */ f.jsxs("div", { className: "auth-card", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "ticket-line", children: [
      /* @__PURE__ */ f.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ f.jsx("span", { children: "Practice club" })
    ] }),
    /* @__PURE__ */ f.jsx("h1", { id: "auth-title" }),
    /* @__PURE__ */ f.jsx("p", { id: "intro" }),
    /* @__PURE__ */ f.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
      /* @__PURE__ */ f.jsx("b", { "aria-hidden": "true", children: "G" }),
      " Sign in with Google ",
      /* @__PURE__ */ f.jsx("small", { children: "Preview" })
    ] }),
    /* @__PURE__ */ f.jsxs("form", { method: "post", id: "credentials", children: [
      /* @__PURE__ */ f.jsxs("fieldset", { disabled: ps, children: [
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Username",
          /* @__PURE__ */ f.jsx("input", { name: "username", pattern: "[A-Za-z0-9_]+", title: "Use letters, numbers or underscores", required: !0, maxLength: "32", autoComplete: "username", placeholder: "Your username" })
        ] }),
        /* @__PURE__ */ f.jsxs("label", { id: "email-row", children: [
          "Email",
          /* @__PURE__ */ f.jsx("input", { name: "email", type: "email", required: !0, autoComplete: "email", maxLength: "200", placeholder: "you@example.com" })
        ] }),
        /* @__PURE__ */ f.jsx("label", { htmlFor: "password", children: "Password" }),
        /* @__PURE__ */ f.jsxs("span", { className: "password", children: [
          /* @__PURE__ */ f.jsx("input", { id: "password", type: "password", required: !0, name: "password", minLength: "8", maxLength: "24", placeholder: "8–24 characters", autoComplete: "current-password" }),
          /* @__PURE__ */ f.jsx("button", { type: "button", id: "show", "aria-controls": "password", "aria-label": "Show password", children: "Show" })
        ] }),
        /* @__PURE__ */ f.jsx("button", { className: "action primary", id: "authenticate" })
      ] }),
      /* @__PURE__ */ f.jsx("p", { role: "status", id: "auth-status" })
    ] }),
    /* @__PURE__ */ f.jsx("span", { id: "prompt" }),
    " ",
    /* @__PURE__ */ f.jsx("a", { id: "switch" }),
    /* @__PURE__ */ f.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ f.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
  ] }) });
}
function qy({ page: y }) {
  return /* @__PURE__ */ f.jsxs("section", { id: "library", className: "page", hidden: y !== "problems", children: [
    /* @__PURE__ */ f.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/mountain.svg" }),
    /* @__PURE__ */ f.jsx(cn, { label: "Problem library", title: "Practice" }),
    /* @__PURE__ */ f.jsx("p", { children: "All five languages are graded locally. Choose a problem to start." }),
    /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ f.jsx("input", { type: "search", id: "search", placeholder: "Search problems", "aria-label": "Search problems" }),
      /* @__PURE__ */ f.jsx("select", { id: "topic", "aria-label": "Topic", children: /* @__PURE__ */ f.jsx("option", { value: "", children: "All topics" }) }),
      /* @__PURE__ */ f.jsxs("select", { id: "progress", "aria-label": "Progress", children: [
        /* @__PURE__ */ f.jsx("option", { value: "", children: "All statuses" }),
        /* @__PURE__ */ f.jsx("option", { children: "Solved" }),
        /* @__PURE__ */ f.jsx("option", { children: "Attempted" }),
        /* @__PURE__ */ f.jsx("option", { children: "Unsolved" })
      ] }),
      /* @__PURE__ */ f.jsxs("select", { id: "level", "aria-label": "Filter difficulty", children: [
        /* @__PURE__ */ f.jsx("option", { value: "", children: "All difficulties" }),
        /* @__PURE__ */ f.jsx("option", { value: "EASY", children: "Easy" }),
        /* @__PURE__ */ f.jsx("option", { value: "MEDIUM", children: "Medium" }),
        /* @__PURE__ */ f.jsx("option", { value: "HARD", children: "Hard" })
      ] })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "list-head", children: [
      /* @__PURE__ */ f.jsx("span", { id: "count", role: "status" }),
      /* @__PURE__ */ f.jsx("button", { id: "clear", hidden: !0, children: "Clear filters" })
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "panel", id: "problems" })
  ] });
}
function Yy({ page: y }) {
  return /* @__PURE__ */ f.jsxs("section", { id: "studio", className: "page", hidden: y !== "studio", children: [
    /* @__PURE__ */ f.jsx("a", { href: "#problems", children: "← All problems" }),
    /* @__PURE__ */ f.jsx("p", { id: "problem-status", role: "status" }),
    /* @__PURE__ */ f.jsxs("div", { id: "split", hidden: !0, children: [
      /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ f.jsx("div", { className: "kicker", children: "Problem statement" }),
        /* @__PURE__ */ f.jsx("span", { id: "difficulty" }),
        /* @__PURE__ */ f.jsx("h1", { id: "title" }),
        /* @__PURE__ */ f.jsx("p", { id: "limits" }),
        /* @__PURE__ */ f.jsx("div", { id: "statement" }),
        /* @__PURE__ */ f.jsx("p", { id: "example" }),
        /* @__PURE__ */ f.jsx("div", { id: "match", children: /* @__PURE__ */ f.jsx(yh, { name: "match" }) })
      ] }),
      /* @__PURE__ */ f.jsx("div", { role: "separator", tabIndex: "0", "aria-orientation": "vertical", "aria-valuemin": "28", "aria-valuemax": "60", "aria-valuenow": "40", id: "divider", "aria-controls": "statement", "aria-label": "Resize problem panel" }),
      /* @__PURE__ */ f.jsxs("section", { className: "panel", id: "editor", children: [
        /* @__PURE__ */ f.jsx("div", { className: "kicker", children: "Code editor" }),
        /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
          /* @__PURE__ */ f.jsx("select", { id: "lang", "aria-label": "Programming language" }),
          /* @__PURE__ */ f.jsx("button", { className: "action", id: "copy-code", children: "Copy" }),
          /* @__PURE__ */ f.jsx("button", { className: "action", id: "reset-code", children: "Reset" }),
          /* @__PURE__ */ f.jsx("button", { className: "action", id: "download", children: "Download" }),
          /* @__PURE__ */ f.jsx("button", { className: "action", id: "expand", "aria-pressed": "false", children: "Fullscreen" })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "file-bar", children: [
          /* @__PURE__ */ f.jsx("span", { id: "filename" }),
          /* @__PURE__ */ f.jsx("span", { id: "length" })
        ] }),
        /* @__PURE__ */ f.jsx("div", { id: "monaco", hidden: !0 }),
        /* @__PURE__ */ f.jsx("textarea", { id: "source", "aria-label": "Solution", spellCheck: "false", maxLength: "50000" }),
        /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
          /* @__PURE__ */ f.jsx("button", { className: "primary action", id: "submit", children: "Submit solution" }),
          /* @__PURE__ */ f.jsx("a", { href: "#history", children: "My submissions →" })
        ] }),
        /* @__PURE__ */ f.jsx("p", { id: "result", role: "status", "aria-atomic": "true" })
      ] })
    ] })
  ] });
}
function Gy({ page: y }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "page", id: "history", hidden: y !== "history", children: [
    /* @__PURE__ */ f.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/disk.svg" }),
    /* @__PURE__ */ f.jsx(cn, { label: "Code archive", title: "My submissions" }),
    /* @__PURE__ */ f.jsx("p", { children: "Open a submission to see your code. Pending solutions are saved but haven’t been graded." }),
    /* @__PURE__ */ f.jsx("div", { id: "records", className: "panel", "aria-label": "Submission history", role: "region" })
  ] });
}
function Xy({ page: y, session: C }) {
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("a", { className: "skip", href: "#main", id: "skip", onClick: (x) => {
      x.preventDefault(), document.getElementById("main").focus();
    }, children: "Skip to content" }),
    /* @__PURE__ */ f.jsx(Ay, { page: y, session: C }),
    /* @__PURE__ */ f.jsxs("main", { id: "main", tabIndex: "-1", children: [
      /* @__PURE__ */ f.jsx("p", { id: "expiry", role: "status", hidden: !0, children: "Session ending soon. Download drafts before sign-out clears them." }),
      /* @__PURE__ */ f.jsx(Ry, { page: y }),
      /* @__PURE__ */ f.jsx(Hy, { page: y }),
      /* @__PURE__ */ f.jsx(By, { page: y }),
      /* @__PURE__ */ f.jsx("div", { id: "connection", role: "status" }),
      /* @__PURE__ */ f.jsx("section", { id: "extra", className: "page", hidden: !["dashboard", "battles", "tournaments", "profile"].includes(y), children: /* @__PURE__ */ f.jsx(yh, { name: "extra" }) }),
      /* @__PURE__ */ f.jsx(qy, { page: y }),
      /* @__PURE__ */ f.jsx(Yy, { page: y }),
      /* @__PURE__ */ f.jsx(Gy, { page: y })
    ] })
  ] });
}
const Qy = _y.createRoot(document.getElementById("app"));
function Zy(y, C = {}) {
  hh.flushSync(() => Qy.render(/* @__PURE__ */ f.jsx(Xy, { page: y, session: C })));
}
Zy("loading");
export {
  Zy as display,
  Vy as parseHash,
  Ly as show
};
