var qr = { exports: {} }, vu = {};
var Mh;
function oy() {
  if (Mh) return vu;
  Mh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.fragment");
  function y(f, N, O) {
    var q = null;
    if (O !== void 0 && (q = "" + O), N.key !== void 0 && (q = "" + N.key), "key" in N) {
      O = {};
      for (var B in N)
        B !== "key" && (O[B] = N[B]);
    } else O = N;
    return N = O.ref, {
      $$typeof: r,
      type: f,
      key: q,
      ref: N !== void 0 ? N : null,
      props: O
    };
  }
  return vu.Fragment = h, vu.jsx = y, vu.jsxs = y, vu;
}
var Ah;
function dy() {
  return Ah || (Ah = 1, qr.exports = oy()), qr.exports;
}
var i = dy(), Gr = { exports: {} }, ht = {};
var zh;
function my() {
  if (zh) return ht;
  zh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), O = /* @__PURE__ */ Symbol.for("react.consumer"), q = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), C = /* @__PURE__ */ Symbol.for("react.suspense"), U = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), Q = Symbol.iterator;
  function Y(d) {
    return d === null || typeof d != "object" ? null : (d = Q && d[Q] || d["@@iterator"], typeof d == "function" ? d : null);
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
  }, ut = Object.assign, g = {};
  function P(d, D, at) {
    this.props = d, this.context = D, this.refs = g, this.updater = at || k;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(d, D) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, D, "setState");
  }, P.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function nt() {
  }
  nt.prototype = P.prototype;
  function tt(d, D, at) {
    this.props = d, this.context = D, this.refs = g, this.updater = at || k;
  }
  var rt = tt.prototype = new nt();
  rt.constructor = tt, ut(rt, P.prototype), rt.isPureReactComponent = !0;
  var Ot = Array.isArray;
  function W() {
  }
  var L = { H: null, A: null, T: null, S: null }, ft = Object.prototype.hasOwnProperty;
  function X(d, D, at) {
    var lt = at.ref;
    return {
      $$typeof: r,
      type: d,
      key: D,
      ref: lt !== void 0 ? lt : null,
      props: at
    };
  }
  function H(d, D) {
    return X(d.type, D, d.props);
  }
  function Z(d) {
    return typeof d == "object" && d !== null && d.$$typeof === r;
  }
  function Et(d) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(at) {
      return D[at];
    });
  }
  var K = /\/+/g;
  function it(d, D) {
    return typeof d == "object" && d !== null && d.key != null ? Et("" + d.key) : D.toString(36);
  }
  function _(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(W, W) : (d.status = "pending", d.then(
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
  function R(d, D, at, lt, St) {
    var jt = typeof d;
    (jt === "undefined" || jt === "boolean") && (d = null);
    var Mt = !1;
    if (d === null) Mt = !0;
    else
      switch (jt) {
        case "bigint":
        case "string":
        case "number":
          Mt = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case r:
            case h:
              Mt = !0;
              break;
            case z:
              return Mt = d._init, R(
                Mt(d._payload),
                D,
                at,
                lt,
                St
              );
          }
      }
    if (Mt)
      return St = St(d), Mt = lt === "" ? "." + it(d, 0) : lt, Ot(St) ? (at = "", Mt != null && (at = Mt.replace(K, "$&/") + "/"), R(St, D, at, "", function(ge) {
        return ge;
      })) : St != null && (Z(St) && (St = H(
        St,
        at + (St.key == null || d && d.key === St.key ? "" : ("" + St.key).replace(
          K,
          "$&/"
        ) + "/") + Mt
      )), D.push(St)), 1;
    Mt = 0;
    var $ = lt === "" ? "." : lt + ":";
    if (Ot(d))
      for (var ot = 0; ot < d.length; ot++)
        lt = d[ot], jt = $ + it(lt, ot), Mt += R(
          lt,
          D,
          at,
          jt,
          St
        );
    else if (ot = Y(d), typeof ot == "function")
      for (d = ot.call(d), ot = 0; !(lt = d.next()).done; )
        lt = lt.value, jt = $ + it(lt, ot++), Mt += R(
          lt,
          D,
          at,
          jt,
          St
        );
    else if (jt === "object") {
      if (typeof d.then == "function")
        return R(
          _(d),
          D,
          at,
          lt,
          St
        );
      throw D = String(d), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Mt;
  }
  function J(d, D, at) {
    if (d == null) return d;
    var lt = [], St = 0;
    return R(d, lt, "", "", function(jt) {
      return D.call(at, jt, St++);
    }), lt;
  }
  function ct(d) {
    if (d._status === -1) {
      var D = d._result, at = D();
      at.then(
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = lt, at.status === void 0 && (at.status = "fulfilled", at.value = lt));
        },
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = lt, at.status === void 0 && (at.status = "rejected", at.reason = lt));
        }
      ), d._status === -1 && (d._status = 0, d._result = at);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var et = typeof reportError == "function" ? reportError : function(d) {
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
  function yt(d) {
    var D = L.T, at = {};
    at.types = D !== null ? D.types : null, L.T = at;
    try {
      var lt = d(), St = L.S;
      St !== null && St(at, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(W, et);
    } catch (jt) {
      et(jt);
    } finally {
      D !== null && at.types !== null && (D.types = at.types), L.T = D;
    }
  }
  function vt(d) {
    var D = L.T;
    if (D !== null) {
      var at = D.types;
      at === null ? D.types = [d] : at.indexOf(d) === -1 && at.push(d);
    } else yt(vt.bind(null, d));
  }
  var mt = {
    map: J,
    forEach: function(d, D, at) {
      J(
        d,
        function() {
          D.apply(this, arguments);
        },
        at
      );
    },
    count: function(d) {
      var D = 0;
      return J(d, function() {
        D++;
      }), D;
    },
    toArray: function(d) {
      return J(d, function(D) {
        return D;
      }) || [];
    },
    only: function(d) {
      if (!Z(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return ht.Activity = m, ht.Children = mt, ht.Component = P, ht.Fragment = y, ht.Profiler = N, ht.PureComponent = tt, ht.StrictMode = f, ht.Suspense = C, ht.ViewTransition = T, ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return L.H.useMemoCache(d);
    }
  }, ht.addTransitionType = vt, ht.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, ht.cacheSignal = function() {
    return null;
  }, ht.cloneElement = function(d, D, at) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var lt = ut({}, d.props), St = d.key;
    if (D != null)
      for (jt in D.key !== void 0 && (St = "" + D.key), D)
        !ft.call(D, jt) || jt === "key" || jt === "__self" || jt === "__source" || jt === "ref" && D.ref === void 0 || (lt[jt] = D[jt]);
    var jt = arguments.length - 2;
    if (jt === 1) lt.children = at;
    else if (1 < jt) {
      for (var Mt = Array(jt), $ = 0; $ < jt; $++)
        Mt[$] = arguments[$ + 2];
      lt.children = Mt;
    }
    return X(d.type, St, lt);
  }, ht.createContext = function(d) {
    return d = {
      $$typeof: q,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: O,
      _context: d
    }, d;
  }, ht.createElement = function(d, D, at) {
    var lt, St = {}, jt = null;
    if (D != null)
      for (lt in D.key !== void 0 && (jt = "" + D.key), D)
        ft.call(D, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (St[lt] = D[lt]);
    var Mt = arguments.length - 2;
    if (Mt === 1) St.children = at;
    else if (1 < Mt) {
      for (var $ = Array(Mt), ot = 0; ot < Mt; ot++)
        $[ot] = arguments[ot + 2];
      St.children = $;
    }
    if (d && d.defaultProps)
      for (lt in Mt = d.defaultProps, Mt)
        St[lt] === void 0 && (St[lt] = Mt[lt]);
    return X(d, jt, St);
  }, ht.createRef = function() {
    return { current: null };
  }, ht.forwardRef = function(d) {
    return { $$typeof: B, render: d };
  }, ht.isValidElement = Z, ht.lazy = function(d) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: d },
      _init: ct
    };
  }, ht.memo = function(d, D) {
    return {
      $$typeof: U,
      type: d,
      compare: D === void 0 ? null : D
    };
  }, ht.startTransition = yt, ht.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ht.use = function(d) {
    return L.H.use(d);
  }, ht.useActionState = function(d, D, at) {
    return L.H.useActionState(d, D, at);
  }, ht.useCallback = function(d, D) {
    return L.H.useCallback(d, D);
  }, ht.useContext = function(d) {
    return L.H.useContext(d);
  }, ht.useDebugValue = function() {
  }, ht.useDeferredValue = function(d, D) {
    return L.H.useDeferredValue(d, D);
  }, ht.useEffect = function(d, D) {
    return L.H.useEffect(d, D);
  }, ht.useEffectEvent = function(d) {
    return L.H.useEffectEvent(d);
  }, ht.useId = function() {
    return L.H.useId();
  }, ht.useImperativeHandle = function(d, D, at) {
    return L.H.useImperativeHandle(d, D, at);
  }, ht.useInsertionEffect = function(d, D) {
    return L.H.useInsertionEffect(d, D);
  }, ht.useLayoutEffect = function(d, D) {
    return L.H.useLayoutEffect(d, D);
  }, ht.useMemo = function(d, D) {
    return L.H.useMemo(d, D);
  }, ht.useOptimistic = function(d, D) {
    return L.H.useOptimistic(d, D);
  }, ht.useReducer = function(d, D, at) {
    return L.H.useReducer(d, D, at);
  }, ht.useRef = function(d) {
    return L.H.useRef(d);
  }, ht.useState = function(d) {
    return L.H.useState(d);
  }, ht.useSyncExternalStore = function(d, D, at) {
    return L.H.useSyncExternalStore(
      d,
      D,
      at
    );
  }, ht.useTransition = function() {
    return L.H.useTransition();
  }, ht.version = "19.3.1", ht;
}
var Oh;
function Ir() {
  return Oh || (Oh = 1, Gr.exports = my()), Gr.exports;
}
var w = Ir(), Xr = { exports: {} }, gu = {}, Qr = { exports: {} }, Vr = {};
var Ch;
function hy() {
  return Ch || (Ch = 1, (function(r) {
    function h(_, R) {
      var J = _.length;
      _.push(R);
      t: for (; 0 < J; ) {
        var ct = J - 1 >>> 1, et = _[ct];
        if (0 < N(et, R))
          _[ct] = R, _[J] = et, J = ct;
        else break t;
      }
    }
    function y(_) {
      return _.length === 0 ? null : _[0];
    }
    function f(_) {
      if (_.length === 0) return null;
      var R = _[0], J = _.pop();
      if (J !== R) {
        _[0] = J;
        t: for (var ct = 0, et = _.length, yt = et >>> 1; ct < yt; ) {
          var vt = 2 * (ct + 1) - 1, mt = _[vt], d = vt + 1, D = _[d];
          if (0 > N(mt, J))
            d < et && 0 > N(D, mt) ? (_[ct] = D, _[d] = J, ct = d) : (_[ct] = mt, _[vt] = J, ct = vt);
          else if (d < et && 0 > N(D, J))
            _[ct] = D, _[d] = J, ct = d;
          else break t;
        }
      }
      return R;
    }
    function N(_, R) {
      var J = _.sortIndex - R.sortIndex;
      return J !== 0 ? J : _.id - R.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var O = performance;
      r.unstable_now = function() {
        return O.now();
      };
    } else {
      var q = Date, B = q.now();
      r.unstable_now = function() {
        return q.now() - B;
      };
    }
    var C = [], U = [], z = 1, m = null, T = 3, Q = !1, Y = !1, k = !1, ut = !1, g = typeof setTimeout == "function" ? setTimeout : null, P = typeof clearTimeout == "function" ? clearTimeout : null, nt = typeof setImmediate < "u" ? setImmediate : null;
    function tt(_) {
      for (var R = y(U); R !== null; ) {
        if (R.callback === null) f(U);
        else if (R.startTime <= _)
          f(U), R.sortIndex = R.expirationTime, h(C, R);
        else break;
        R = y(U);
      }
    }
    function rt(_) {
      if (k = !1, tt(_), !Y)
        if (y(C) !== null)
          Y = !0, Ot || (Ot = !0, Z());
        else {
          var R = y(U);
          R !== null && it(rt, R.startTime - _);
        }
    }
    var Ot = !1, W = -1, L = 5, ft = -1;
    function X() {
      return ut ? !0 : !(r.unstable_now() - ft < L);
    }
    function H() {
      if (ut = !1, Ot) {
        var _ = r.unstable_now();
        ft = _;
        var R = !0;
        try {
          t: {
            Y = !1, k && (k = !1, P(W), W = -1), Q = !0;
            var J = T;
            try {
              e: {
                for (tt(_), m = y(C); m !== null && !(m.expirationTime > _ && X()); ) {
                  var ct = m.callback;
                  if (typeof ct == "function") {
                    m.callback = null, T = m.priorityLevel;
                    var et = ct(
                      m.expirationTime <= _
                    );
                    if (_ = r.unstable_now(), typeof et == "function") {
                      m.callback = et, tt(_), R = !0;
                      break e;
                    }
                    m === y(C) && f(C), tt(_);
                  } else f(C);
                  m = y(C);
                }
                if (m !== null) R = !0;
                else {
                  var yt = y(U);
                  yt !== null && it(
                    rt,
                    yt.startTime - _
                  ), R = !1;
                }
              }
              break t;
            } finally {
              m = null, T = J, Q = !1;
            }
            R = void 0;
          }
        } finally {
          R ? Z() : Ot = !1;
        }
      }
    }
    var Z;
    if (typeof nt == "function")
      Z = function() {
        nt(H);
      };
    else if (typeof MessageChannel < "u") {
      var Et = new MessageChannel(), K = Et.port2;
      Et.port1.onmessage = H, Z = function() {
        K.postMessage(null);
      };
    } else
      Z = function() {
        g(H, 0);
      };
    function it(_, R) {
      W = g(function() {
        _(r.unstable_now());
      }, R);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, r.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, r.unstable_next = function(_) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = T;
      }
      var J = T;
      T = R;
      try {
        return _();
      } finally {
        T = J;
      }
    }, r.unstable_requestPaint = function() {
      ut = !0;
    }, r.unstable_runWithPriority = function(_, R) {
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
      var J = T;
      T = _;
      try {
        return R();
      } finally {
        T = J;
      }
    }, r.unstable_scheduleCallback = function(_, R, J) {
      var ct = r.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? ct + J : ct) : J = ct, _) {
        case 1:
          var et = -1;
          break;
        case 2:
          et = 250;
          break;
        case 5:
          et = 1073741823;
          break;
        case 4:
          et = 1e4;
          break;
        default:
          et = 5e3;
      }
      return et = J + et, _ = {
        id: z++,
        callback: R,
        priorityLevel: _,
        startTime: J,
        expirationTime: et,
        sortIndex: -1
      }, J > ct ? (_.sortIndex = J, h(U, _), y(C) === null && _ === y(U) && (k ? (P(W), W = -1) : k = !0, it(rt, J - ct))) : (_.sortIndex = et, h(C, _), Y || Q || (Y = !0, Ot || (Ot = !0, Z()))), _;
    }, r.unstable_shouldYield = X, r.unstable_wrapCallback = function(_) {
      var R = T;
      return function() {
        var J = T;
        T = R;
        try {
          return _.apply(this, arguments);
        } finally {
          T = J;
        }
      };
    };
  })(Vr)), Vr;
}
var _h;
function vy() {
  return _h || (_h = 1, Qr.exports = hy()), Qr.exports;
}
var Zr = { exports: {} }, fe = {};
var Dh;
function gy() {
  if (Dh) return fe;
  Dh = 1;
  var r = Ir();
  function h(z) {
    var m = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        m += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + z + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var f = {
    d: {
      f: y,
      r: function() {
        throw Error(h(522));
      },
      D: y,
      C: y,
      L: y,
      m: y,
      X: y,
      S: y,
      M: y
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), q = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function B(z, m, T) {
    var Q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: Q == null ? null : Q === q ? q : "" + Q,
      children: z,
      containerInfo: m,
      implementation: T
    };
  }
  var C = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(z, m) {
    if (z === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, fe.browser = function(z) {
    return { $$typeof: O, _reason: z };
  }, fe.createPortal = function(z, m) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(h(299));
    return B(z, m, null, T);
  }, fe.flushSync = function(z) {
    var m = C.T, T = f.p;
    try {
      if (C.T = null, f.p = 2, z) return z();
    } finally {
      C.T = m, f.p = T, f.d.f();
    }
  }, fe.preconnect = function(z, m) {
    typeof z == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, f.d.C(z, m));
  }, fe.prefetchDNS = function(z) {
    typeof z == "string" && f.d.D(z);
  }, fe.preinit = function(z, m) {
    if (typeof z == "string" && m && typeof m.as == "string") {
      var T = m.as, Q = U(T, m.crossOrigin), Y = typeof m.integrity == "string" ? m.integrity : void 0, k = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      T === "style" ? f.d.S(
        z,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: Q,
          integrity: Y,
          fetchPriority: k
        }
      ) : T === "script" && f.d.X(z, {
        crossOrigin: Q,
        integrity: Y,
        fetchPriority: k,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, fe.preinitModule = function(z, m) {
    if (typeof z == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var T = U(
            m.as,
            m.crossOrigin
          );
          f.d.M(z, {
            crossOrigin: T,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && f.d.M(z);
  }, fe.preload = function(z, m) {
    if (typeof z == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var T = m.as, Q = U(T, m.crossOrigin);
      f.d.L(z, T, {
        crossOrigin: Q,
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
  }, fe.preloadModule = function(z, m) {
    if (typeof z == "string")
      if (m) {
        var T = U(m.as, m.crossOrigin);
        f.d.m(z, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: T,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else f.d.m(z);
  }, fe.requestFormReset = function(z) {
    f.d.r(z);
  }, fe.unstable_batchedUpdates = function(z, m) {
    return z(m);
  }, fe.useFormState = function(z, m, T) {
    return C.H.useFormState(z, m, T);
  }, fe.useFormStatus = function() {
    return C.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var wh;
function Wh() {
  if (wh) return Zr.exports;
  wh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (h) {
        console.error(h);
      }
  }
  return r(), Zr.exports = gy(), Zr.exports;
}
var Rh;
function yy() {
  if (Rh) return gu;
  Rh = 1;
  var r = vy(), h = Ir(), y = Wh();
  function f(t) {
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
  function q(t) {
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
  function C(t) {
    if (O(t) !== t)
      throw Error(f(188));
  }
  function U(t) {
    var e = t.alternate;
    if (!e) {
      if (e = O(t), e === null) throw Error(f(188));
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
          if (u === l) return C(n), t;
          if (u === a) return C(n), e;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var c = !1, s = n.child; s; ) {
          if (s === l) {
            c = !0, l = n, a = u;
            break;
          }
          if (s === a) {
            c = !0, a = n, l = u;
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s; ) {
            if (s === l) {
              c = !0, l = u, a = n;
              break;
            }
            if (s === a) {
              c = !0, a = u, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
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
  function Q(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function Y(t) {
    var e = [null, null], l = T(t);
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
  function ut(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var g = null, P = null;
  function nt(t, e, l) {
    return t === l ? !0 : t === e ? (g = t, !0) : !1;
  }
  function tt(t, e, l) {
    return t === l ? (P = t, !1) : t === e ? (P !== null && (g = t), !0) : !1;
  }
  function rt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ot(t, e, l) {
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
  var W = Object.assign, L = /* @__PURE__ */ Symbol.for("react.element"), ft = /* @__PURE__ */ Symbol.for("react.transitional.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), H = /* @__PURE__ */ Symbol.for("react.fragment"), Z = /* @__PURE__ */ Symbol.for("react.strict_mode"), Et = /* @__PURE__ */ Symbol.for("react.profiler"), K = /* @__PURE__ */ Symbol.for("react.consumer"), it = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), J = /* @__PURE__ */ Symbol.for("react.suspense_list"), ct = /* @__PURE__ */ Symbol.for("react.memo"), et = /* @__PURE__ */ Symbol.for("react.lazy"), yt = /* @__PURE__ */ Symbol.for("react.activity"), vt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), D = /* @__PURE__ */ Symbol.for("react.recoverable"), at = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = at && t[at] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = /* @__PURE__ */ Symbol.for("react.client.reference");
  function jt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case H:
        return "Fragment";
      case Et:
        return "Profiler";
      case Z:
        return "StrictMode";
      case R:
        return "Suspense";
      case J:
        return "SuspenseList";
      case yt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case X:
          return "Portal";
        case it:
          return t.displayName || "Context";
        case K:
          return (t._context.displayName || "Context") + ".Consumer";
        case _:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ct:
          return e = t.displayName || null, e !== null ? e : jt(t.type) || "Memo";
        case et:
          e = t._payload, t = t._init;
          try {
            return jt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Mt = Array.isArray, $ = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ot = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ml = [], Al = -1;
  function Ue(t) {
    return { current: t };
  }
  function $t(t) {
    0 > Al || (t.current = Ml[Al], Ml[Al] = null, Al--);
  }
  function G(t, e) {
    Al++, Ml[Al] = t.current, t.current = e;
  }
  var gt = Ue(null), Bt = Ue(null), ye = Ue(null), ae = Ue(null);
  function sl(t, e) {
    switch (G(ye, e), G(Bt, t), G(gt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Um(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Um(e), t = Hm(e, t);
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
    $t(gt), G(gt, t);
  }
  function Oa() {
    $t(gt), $t(Bt), $t(ye);
  }
  function ic(t) {
    var e = t.memoizedState;
    e !== null && (yn._currentValue = e.memoizedState, G(ae, t)), e = gt.current;
    var l = Hm(e, t.type);
    e !== l && (G(Bt, t), G(gt, l));
  }
  function Su(t) {
    Bt.current === t && ($t(gt), $t(Bt)), ae.current === t && ($t(ae), yn._currentValue = ge);
  }
  var cc, tf;
  function zl(t) {
    if (cc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        cc = e && e[1] || "", tf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + cc + t + tf;
  }
  var sc = !1;
  function rc(t, e) {
    if (!t || sc) return "";
    sc = !0;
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
                  var p = V;
                }
                Reflect.construct(t, [], A);
              } else {
                try {
                  A.call();
                } catch (V) {
                  p = V;
                }
                A = !1;
                try {
                  var j = Object.getOwnPropertyDescriptor(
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
                  A && (j !== void 0 ? Object.defineProperty(t.prototype, "props", j) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                p = V;
              }
              (A = t()) && typeof A.catch == "function" && A.catch(function() {
              });
            }
          } catch (V) {
            if (V && p && typeof V.stack == "string")
              return [V.stack, p.stack];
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
      var u = a.DetermineComponentFrameRoot(), c = u[0], s = u[1];
      if (c && s) {
        var o = c.split(`
`), x = s.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < x.length && !x[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === x.length)
          for (a = o.length - 1, n = x.length - 1; 1 <= a && 0 <= n && o[a] !== x[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== x[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== x[n]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      sc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? zl(l) : "";
  }
  function v0(t, e) {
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
        return rc(t.type, !1);
      case 11:
        return rc(t.type.render, !1);
      case 1:
        return rc(t.type, !0);
      case 31:
        return zl("Activity");
      case 30:
        return zl("ViewTransition");
      default:
        return "";
    }
  }
  function ef(t) {
    try {
      var e = "", l = null;
      do
        e += v0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var fc = Object.prototype.hasOwnProperty, oc = r.unstable_scheduleCallback, dc = r.unstable_cancelCallback, g0 = r.unstable_shouldYield, y0 = r.unstable_requestPaint, Te = r.unstable_now, p0 = r.unstable_getCurrentPriorityLevel, lf = r.unstable_ImmediatePriority, af = r.unstable_UserBlockingPriority, ju = r.unstable_NormalPriority, b0 = r.unstable_LowPriority, nf = r.unstable_IdlePriority, x0 = r.log, S0 = r.unstable_setDisableYieldValue, jn = null, Ne = null;
  function Ol(t) {
    if (typeof x0 == "function" && S0(t), Ne && typeof Ne.setStrictMode == "function")
      try {
        Ne.setStrictMode(jn, t);
      } catch {
      }
  }
  var Me = Math.clz32 ? Math.clz32 : T0, j0 = Math.log, E0 = Math.LN2;
  function T0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (j0(t) / E0 | 0) | 0;
  }
  var Eu = 256, Tu = 262144, Nu = 4194304;
  function na(t) {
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
  function Mu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = na(a) : (c &= s, c !== 0 ? n = na(c) : l || (l = s & ~t, l !== 0 && (n = na(l))))) : (s = a & ~u, s !== 0 ? n = na(s) : c !== 0 ? n = na(c) : l || (l = a & ~t, l !== 0 && (n = na(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function En(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function uf(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Me(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function N0(t, e) {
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
  function cf() {
    var t = Nu;
    return Nu <<= 1, (Nu & 62914560) === 0 && (Nu = 4194304), t;
  }
  function mc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Tn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function M0(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, x = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var E = 31 - Me(l), A = 1 << E;
      s[E] = 0, o[E] = -1;
      var p = x[E];
      if (p !== null)
        for (x[E] = null, E = 0; E < p.length; E++) {
          var j = p[E];
          j !== null && (j.lane &= -536870913);
        }
      l &= ~A;
    }
    a !== 0 && sf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function sf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Me(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function rf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Me(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function ff(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : hc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function hc(t) {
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
  function vc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function of() {
    var t = ot.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : bh(t.type));
  }
  function df(t, e) {
    var l = ot.p;
    try {
      return ot.p = t, e();
    } finally {
      ot.p = l;
    }
  }
  var rl = Math.random().toString(36).slice(2), ne = "__reactFiber$" + rl, pe = "__reactProps$" + rl, Ca = "__reactContainer$" + rl, mf = "__reactEvents$" + rl, A0 = "__reactListeners$" + rl, z0 = "__reactHandles$" + rl, hf = "__reactResources$" + rl, Nn = "__reactMarker$" + rl, Au = "__reactLoad$" + rl;
  function zu(t) {
    delete t[ne], delete t[pe], delete t[A0], delete t[z0];
  }
  function ua(t) {
    var e;
    if (e = t[ne]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ca] || l[ne]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Pm(t); t !== null; ) {
            if (l = t[ne]) return l;
            t = Pm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function _a(t) {
    if (t = t[ne] || t[Ca]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Mn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Da(t) {
    var e = t[hf];
    return e || (e = t[hf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Pt(t) {
    t[Nn] = !0;
  }
  function vf(t) {
    t[Au] = void 0;
  }
  var gf = /* @__PURE__ */ new Set(), yf = {};
  function ia(t, e) {
    wa(t, e), wa(t + "Capture", e);
  }
  function wa(t, e) {
    for (yf[t] = e, t = 0; t < e.length; t++)
      gf.add(e[t]);
  }
  var O0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), pf = {}, bf = {};
  function C0(t) {
    return fc.call(bf, t) ? !0 : fc.call(pf, t) ? !1 : O0.test(t) ? bf[t] = !0 : (pf[t] = !0, !1);
  }
  var _t = !1;
  function xf() {
    var t = _t;
    return _t = !1, t;
  }
  function Ou(t, e, l) {
    if (C0(e))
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
  function Cu(t, e, l) {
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
  function Ae(t) {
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
  function Sf(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function _0(t, e, l) {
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
        set: function(c) {
          l = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function gc(t) {
    if (!t._valueTracker) {
      var e = Sf(t) ? "checked" : "value";
      t._valueTracker = _0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function jf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Sf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var D0 = /[\n"\\]/g;
  function He(t) {
    return t.replace(
      D0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function yc(t, e, l, a, n, u, c, s) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? pc(t, Ae(t.value)) : pc(t, Ae(e)) : l != null ? pc(t, Ae(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + Ae(s) : t.removeAttribute("name");
  }
  function Ef(t, e, l, a, n, u, c, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        gc(t);
        return;
      }
      l = l != null ? "" + Ae(l) : "", e = e != null ? "" + Ae(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), gc(t);
  }
  function pc(t, e) {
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
      for (l = "" + Ae(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Tf(t, e, l) {
    if (e != null && (e = "" + Ae(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ae(l) : "";
  }
  function Nf(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (Mt(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Ae(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), gc(t);
  }
  function Ua(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var w0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Mf(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || w0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Af(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", _t = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Mf(t, n, a), _t = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Mf(t, u, e[u]);
  }
  function bc(t) {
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
  var R0 = /* @__PURE__ */ new Map([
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
  ]), U0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _u(t) {
    return U0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var xc = null;
  function Sc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ha = null, Ba = null;
  function zf(t) {
    var e = _a(t);
    if (e && (t = e.stateNode)) {
      var l = t[pe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (yc(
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
                var n = a[pe] || null;
                if (!n) throw Error(f(90));
                yc(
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
              a = l[e], a.form === t.form && jf(a);
          }
          break t;
        case "textarea":
          Tf(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ra(t, !!l.multiple, e, !1);
      }
    }
  }
  var jc = !1;
  function Of(t, e, l) {
    if (jc) return t(e, l);
    jc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (jc = !1, (Ha !== null || Ba !== null) && (_i(), Ha && (e = Ha, t = Ba, Ba = Ha = null, zf(e), t)))
        for (e = 0; e < t.length; e++) zf(t[e]);
    }
  }
  function An(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[pe] || null;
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
        f(231, e, typeof l)
      );
    return l;
  }
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ec = !1;
  if (ol)
    try {
      var zn = {};
      Object.defineProperty(zn, "passive", {
        get: function() {
          Ec = !0;
        }
      }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
    } catch {
      Ec = !1;
    }
  var Cl = null, Tc = null, Du = null;
  function Cf() {
    if (Du) return Du;
    var t, e = Tc, l = e.length, a, n = "value" in Cl ? Cl.value : Cl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++) ;
    return Du = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function wu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ru() {
    return !0;
  }
  function _f() {
    return !1;
  }
  function de(t) {
    function e(l, a, n, u, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ru : _f, this.isPropagationStopped = _f, this;
    }
    return W(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ru);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ru);
      },
      persist: function() {
      },
      isPersistent: Ru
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
  }, Uu = de(_l), On = W({}, _l, { view: 0, detail: 0 }), H0 = de(On), Nc, Mc, Cn, Hu = W({}, On, {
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
    getModifierState: zc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Cn && (Cn && t.type === "mousemove" ? (Nc = t.screenX - Cn.screenX, Mc = t.screenY - Cn.screenY) : Mc = Nc = 0, Cn = t), Nc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Mc;
    }
  }), Df = de(Hu), B0 = W({}, Hu, { dataTransfer: 0 }), Y0 = de(B0), L0 = W({}, On, { relatedTarget: 0 }), Ac = de(L0), q0 = W({}, _l, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G0 = de(q0), X0 = W({}, _l, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Q0 = de(X0), V0 = W({}, _l, { data: 0 }), wf = de(V0), Z0 = {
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
  }, K0 = {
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
  }, J0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function k0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = J0[t]) ? !!e[t] : !1;
  }
  function zc() {
    return k0;
  }
  var F0 = W({}, On, {
    key: function(t) {
      if (t.key) {
        var e = Z0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = wu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? K0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zc,
    charCode: function(t) {
      return t.type === "keypress" ? wu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? wu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), W0 = de(F0), $0 = W({}, Hu, {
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
  }), Rf = de($0), I0 = W({}, _l, { submitter: 0 }), P0 = de(I0), tv = W({}, On, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zc
  }), ev = de(tv), lv = W({}, _l, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), av = de(lv), nv = W({}, Hu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), uv = de(nv), iv = W({}, _l, {
    newState: 0,
    oldState: 0,
    source: 0
  }), cv = de(iv), sv = [9, 13, 27, 32], Oc = ol && "CompositionEvent" in window, _n = null;
  ol && "documentMode" in document && (_n = document.documentMode);
  var rv = ol && "TextEvent" in window && !_n, Uf = ol && (!Oc || _n && 8 < _n && 11 >= _n), Hf = " ", Bf = !1;
  function Yf(t, e) {
    switch (t) {
      case "keyup":
        return sv.indexOf(e.keyCode) !== -1;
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
  function Lf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ya = !1;
  function fv(t, e) {
    switch (t) {
      case "compositionend":
        return Lf(e);
      case "keypress":
        return e.which !== 32 ? null : (Bf = !0, Hf);
      case "textInput":
        return t = e.data, t === Hf && Bf ? null : t;
      default:
        return null;
    }
  }
  function ov(t, e) {
    if (Ya)
      return t === "compositionend" || !Oc && Yf(t, e) ? (t = Cf(), Du = Tc = Cl = null, Ya = !1, t) : null;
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
        return Uf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var dv = {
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
  function qf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!dv[t.type] : e === "textarea";
  }
  function Gf(t, e, l, a) {
    Ha ? Ba ? Ba.push(a) : Ba = [a] : Ha = a, e = Bi(e, "onChange"), 0 < e.length && (l = new Uu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Dn = null, wn = null;
  function mv(t) {
    Om(t, 0);
  }
  function Bu(t) {
    var e = Mn(t);
    if (jf(e)) return t;
  }
  function Xf(t, e) {
    if (t === "change") return e;
  }
  var Qf = !1;
  if (ol) {
    var Cc;
    if (ol) {
      var _c = "oninput" in document;
      if (!_c) {
        var Vf = document.createElement("div");
        Vf.setAttribute("oninput", "return;"), _c = typeof Vf.oninput == "function";
      }
      Cc = _c;
    } else Cc = !1;
    Qf = Cc && (!document.documentMode || 9 < document.documentMode);
  }
  function Zf() {
    Dn && (Dn.detachEvent("onpropertychange", Kf), wn = Dn = null);
  }
  function Kf(t) {
    if (t.propertyName === "value" && Bu(wn)) {
      var e = [];
      Gf(
        e,
        wn,
        t,
        Sc(t)
      ), Of(mv, e);
    }
  }
  function hv(t, e, l) {
    t === "focusin" ? (Zf(), Dn = e, wn = l, Dn.attachEvent("onpropertychange", Kf)) : t === "focusout" && Zf();
  }
  function vv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Bu(wn);
  }
  function gv(t, e) {
    if (t === "click") return Bu(e);
  }
  function yv(t, e) {
    if (t === "input" || t === "change")
      return Bu(e);
  }
  function pv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ze = typeof Object.is == "function" ? Object.is : pv;
  function Rn(t, e) {
    if (ze(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!fc.call(e, n) || !ze(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Dc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Jf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function kf(t, e) {
    var l = Jf(t);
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
      l = Jf(l);
    }
  }
  function Ff(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ff(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Wf(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Dc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Dc(t.document);
    }
    return e;
  }
  function wc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var bv = ol && "documentMode" in document && 11 >= document.documentMode, La = null, Rc = null, Un = null, Uc = !1;
  function $f(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Uc || La == null || La !== Dc(a) || (a = La, "selectionStart" in a && wc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Un && Rn(Un, a) || (Un = a, a = Bi(Rc, "onSelect"), 0 < a.length && (e = new Uu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = La)));
  }
  function ca(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var qa = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, Hc = {}, If = {};
  ol && (If = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function sa(t) {
    if (Hc[t]) return Hc[t];
    if (!qa[t]) return t;
    var e = qa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in If)
        return Hc[t] = e[l];
    return t;
  }
  var Pf = sa("animationend"), to = sa("animationiteration"), eo = sa("animationstart"), xv = sa("transitionrun"), Sv = sa("transitionstart"), jv = sa("transitioncancel"), lo = sa("transitionend"), ao = /* @__PURE__ */ new Map(), Bc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Bc.push("scrollEnd");
  function Ze(t, e) {
    ao.set(t, e), ia(e, [t]);
  }
  var Ev = 0;
  function dl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fe.identifierPrefix;
    var l = Ev++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function no(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = cn;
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
  function ml(t, e) {
    return t = no(t), e = no(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Yu = typeof reportError == "function" ? reportError : function(t) {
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
  }, Be = [], Ga = 0, Yc = 0;
  function Lu() {
    for (var t = Ga, e = Yc = Ga = 0; e < t; ) {
      var l = Be[e];
      Be[e++] = null;
      var a = Be[e];
      Be[e++] = null;
      var n = Be[e];
      Be[e++] = null;
      var u = Be[e];
      if (Be[e++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && uo(l, n, u);
    }
  }
  function qu(t, e, l, a) {
    Be[Ga++] = t, Be[Ga++] = e, Be[Ga++] = l, Be[Ga++] = a, Yc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Lc(t, e, l, a) {
    return qu(t, e, l, a), Gu(t);
  }
  function ra(t, e) {
    return qu(t, null, null, e), Gu(t);
  }
  function uo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Me(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Gu(t) {
    if (50 < au)
      throw au = 0, Ci = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Xa = {};
  function Tv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function be(t, e, l, a) {
    return new Tv(t, e, l, a);
  }
  function qc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function hl(t, e) {
    var l = t.alternate;
    return l === null ? (l = be(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function io(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Xu(t, e, l, a, n, u) {
    var c = 0;
    if (a = t, typeof a == "function") qc(a) && (c = 1);
    else if (typeof a == "string")
      c = Ig(
        t,
        l,
        gt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case yt:
          return t = be(31, l, e, n), t.elementType = yt, t.lanes = u, t;
        case H:
          return fa(l.children, n, u, e);
        case Z:
          c = 8, n |= 24;
          break;
        case Et:
          return t = be(12, l, e, n | 2), t.elementType = Et, t.lanes = u, t;
        case R:
          return t = be(13, l, e, n), t.elementType = R, t.lanes = u, t;
        case J:
          return t = be(19, l, e, n), t.elementType = J, t.lanes = u, t;
        case vt:
        case d:
          return t = n | 32, t = be(30, l, e, t), t.elementType = d, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case it:
                c = 10;
                break t;
              case K:
                c = 9;
                break t;
              case _:
                c = 11;
                break t;
              case ct:
                c = 14;
                break t;
              case et:
                c = 16, a = null;
                break t;
            }
          c = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = be(c, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function fa(t, e, l, a) {
    return t = be(7, t, a, e), t.lanes = l, t;
  }
  function Gc(t, e, l) {
    return t = be(6, t, null, e), t.lanes = l, t;
  }
  function co(t) {
    var e = be(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Xc(t, e, l) {
    return e = be(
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
  var so = /* @__PURE__ */ new WeakMap();
  function Ye(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = so.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: ef(e)
      }, so.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: ef(e)
    };
  }
  var Qa = [], Va = 0, Qu = null, Hn = 0, Le = [], qe = 0, Dl = null, Ie = 1, Pe = "";
  function vl(t, e) {
    Qa[Va++] = Hn, Qa[Va++] = Qu, Qu = t, Hn = e;
  }
  function ro(t, e, l) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = Dl, Dl = t;
    var a = Ie;
    t = Pe;
    var n = 32 - Me(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Me(e) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, Ie = 1 << 32 - Me(e) + n | l << n | a, Pe = u + t;
    } else
      Ie = 1 << u | l << n | a, Pe = t;
  }
  function Vu(t) {
    t.return !== null && (vl(t, 1), ro(t, 1, 0));
  }
  function Qc(t) {
    for (; t === Qu; )
      Qu = Qa[--Va], Qa[Va] = null, Hn = Qa[--Va], Qa[Va] = null;
    for (; t === Dl; )
      Dl = Le[--qe], Le[qe] = null, Pe = Le[--qe], Le[qe] = null, Ie = Le[--qe], Le[qe] = null;
  }
  function fo(t, e) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = Dl, Ie = e.id, Pe = e.overflow, Dl = t;
  }
  var te = null, qt = null, xt = !1, wl = null, Ge = !1, Vc = Error(f(519));
  function Rl(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Bn(Ye(e, t)), Vc;
  }
  function oo(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ne] = t, e[pe] = a, l) {
      case "dialog":
        Nt("cancel", e), Nt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Nt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < uu.length; l++)
          Nt(uu[l], e);
        break;
      case "source":
        Nt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Nt("error", e), Nt("load", e);
        break;
      case "details":
        Nt("toggle", e);
        break;
      case "input":
        Nt("invalid", e), Ef(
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
        Nt("invalid", e);
        break;
      case "textarea":
        Nt("invalid", e), Nf(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || wm(e.textContent, l) ? (a.popover != null && (Nt("beforetoggle", e), Nt("toggle", e)), a.onScroll != null && Nt("scroll", e), a.onScrollEnd != null && Nt("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Rl(t, !0);
  }
  function Zu(t) {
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
  function Za(t) {
    if (t !== te) return !1;
    if (!xt) return Zu(t), xt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || xr(t.type, t.memoizedProps)), l = !l), l && qt && Rl(t), Zu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = Im(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = Im(t);
    } else
      e === 27 ? (e = qt, Wl(t.type) ? (t = Or, Or = null, qt = t) : qt = e) : qt = te ? Qe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function oa() {
    qt = te = null, xt = !1;
  }
  function Zc() {
    var t = wl;
    return t !== null && (je === null ? je = t : je.push.apply(
      je,
      t
    ), wl = null), t;
  }
  function Bn(t) {
    wl === null ? wl = [t] : wl.push(t);
  }
  var Kc = Ue(null), da = null, gl = null;
  function Ul(t, e, l) {
    G(Kc, e._currentValue), e._currentValue = l;
  }
  function yl(t) {
    t._currentValue = Kc.current, $t(Kc);
  }
  function Ku(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Jc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var s = u;
          u = n;
          for (var o = 0; o < e.length; o++)
            if (s.context === e[o]) {
              u.lanes |= l, s = u.alternate, s !== null && (s.lanes |= l), Ku(
                u.return,
                l,
                t
              ), a || (c = null);
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(f(341));
        c.lanes |= l, u = c.alternate, u !== null && (u.lanes |= l), Ku(c, l, t), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), Ku(
          n.return,
          l,
          t
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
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
  function ma(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(f(387));
        if (c = c.memoizedProps, c !== null) {
          var s = n.type;
          ze(n.pendingProps.value, c.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === ae.current) {
        if (c = n.alternate, c === null) throw Error(f(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(yn) : t = [yn]);
      }
      n = n.return;
    }
    return t !== null && Jc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Ju(t) {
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
  function ha(t) {
    da = t, gl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ue(t) {
    return mo(da, t);
  }
  function ku(t, e) {
    return da === null && ha(t), mo(t, e);
  }
  function mo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, gl === null) {
      if (t === null) throw Error(f(308));
      gl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else gl = gl.next = e;
    return l;
  }
  var Nv = typeof AbortController < "u" ? AbortController : function() {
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
  }, Mv = r.unstable_scheduleCallback, Av = r.unstable_NormalPriority, Jt = {
    $$typeof: it,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function kc() {
    return {
      controller: new Nv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(t) {
    t.refCount--, t.refCount === 0 && Mv(Av, function() {
      t.controller.abort();
    });
  }
  function ho(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Ln = null;
  function zv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var qn = null, Fc = 0, va = 0, Ka = null;
  function Ov(t, e) {
    if (qn === null) {
      var l = qn = [];
      Fc = 0, va = or(), Ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Fc++, e.then(vo, vo), e;
  }
  function vo() {
    if (--Fc === 0 && (Ln = null, qn !== null)) {
      Ka !== null && (Ka.status = "fulfilled");
      var t = qn;
      qn = null, va = 0, Ka = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Cv(t, e) {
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
  var go = $.S;
  $.S = function(t, e) {
    if (sm = Te(), typeof e == "object" && e !== null && typeof e.then == "function" && Ov(t, e), Ln !== null)
      for (var l = on; l !== null; )
        ho(l, Ln), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = on; a !== null; )
        ho(a, l), a = a.next;
      if (va !== 0) {
        a = Ln, a === null && (a = Ln = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    go !== null && go(t, e);
  };
  var ga = Ue(null);
  function Wc() {
    var t = ga.current;
    return t !== null ? t : Lt.pooledCache;
  }
  function Fu(t, e) {
    e === null ? G(ga, ga.current) : G(ga, e.pool);
  }
  function yo() {
    var t = Wc();
    return t === null ? null : { parent: Jt._currentValue, pool: t };
  }
  var Ja = Error(f(460)), $c = Error(f(474)), Wu = Error(f(542)), $u = { then: function() {
  } };
  function po(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function bo(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, So(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then($e, $e);
        else {
          if (t = Lt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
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
            throw t = e.reason, So(t), t;
        }
        throw pa = e, Ja;
    }
  }
  function ya(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (pa = l, Ja) : l;
    }
  }
  var pa = null;
  function xo() {
    if (pa === null) throw Error(f(459));
    var t = pa;
    return pa = null, t;
  }
  function So(t) {
    if (t === Ja || t === Wu)
      throw Error(f(483));
  }
  var ka = null, Gn = 0;
  function Iu(t) {
    var e = Gn;
    return Gn += 1, ka === null && (ka = []), bo(ka, t, e);
  }
  function Hl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Pu(t, e) {
    throw e.$$typeof === L ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function jo(t) {
    function e(b, v) {
      if (t) {
        var S = b.deletions;
        S === null ? (b.deletions = [v], b.flags |= 16) : S.push(v);
      }
    }
    function l(b, v) {
      if (!t) return null;
      for (; v !== null; )
        e(b, v), v = v.sibling;
      return null;
    }
    function a(b) {
      for (var v = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? v.set(b.index, b) : v.set(b.key, b), b = b.sibling;
      return v;
    }
    function n(b, v) {
      return b = hl(b, v), b.index = 0, b.sibling = null, b;
    }
    function u(b, v, S) {
      return b.index = S, t ? (S = b.alternate, S !== null ? (S = S.index, S < v ? (b.flags |= 2, v) : S) : (b.flags |= 134217730, v)) : (b.flags |= 1048576, v);
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, v, S, M) {
      return v === null || v.tag !== 6 ? (v = Gc(S, b.mode, M), v.return = b, v) : (v = n(v, S), v.return = b, v);
    }
    function o(b, v, S, M) {
      var F = S.type;
      return F === H ? (b = E(
        b,
        v,
        S.props.children,
        M,
        S.key
      ), Hl(b, S), b) : v !== null && (v.elementType === F || typeof F == "object" && F !== null && F.$$typeof === et && ya(F) === v.type) ? (v = n(v, S.props), Hl(v, S), v.return = b, v) : (v = Xu(
        S.type,
        S.key,
        S.props,
        null,
        b.mode,
        M
      ), Hl(v, S), v.return = b, v);
    }
    function x(b, v, S, M) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== S.containerInfo || v.stateNode.implementation !== S.implementation ? (v = Xc(S, b.mode, M), v.return = b, v) : (v = n(v, S.children || []), v.return = b, v);
    }
    function E(b, v, S, M, F) {
      return v === null || v.tag !== 7 ? (v = fa(
        S,
        b.mode,
        M,
        F
      ), v.return = b, v) : (v = n(v, S), v.return = b, v);
    }
    function A(b, v, S) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Gc(
          "" + v,
          b.mode,
          S
        ), v.return = b, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ft:
            return S = Xu(
              v.type,
              v.key,
              v.props,
              null,
              b.mode,
              S
            ), Hl(S, v), S.return = b, S;
          case X:
            return v = Xc(
              v,
              b.mode,
              S
            ), v.return = b, v;
          case et:
            return v = ya(v), A(b, v, S);
        }
        if (Mt(v) || lt(v))
          return v = fa(
            v,
            b.mode,
            S,
            null
          ), v.return = b, v;
        if (typeof v.then == "function")
          return A(b, Iu(v), S);
        if (v.$$typeof === it)
          return A(
            b,
            ku(b, v),
            S
          );
        Pu(b, v);
      }
      return null;
    }
    function p(b, v, S, M) {
      var F = v !== null ? v.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return F !== null ? null : s(b, v, "" + S, M);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ft:
            return S.key === F ? o(b, v, S, M) : null;
          case X:
            return S.key === F ? x(b, v, S, M) : null;
          case et:
            return S = ya(S), p(b, v, S, M);
        }
        if (Mt(S) || lt(S))
          return F !== null ? null : E(b, v, S, M, null);
        if (typeof S.then == "function")
          return p(
            b,
            v,
            Iu(S),
            M
          );
        if (S.$$typeof === it)
          return p(
            b,
            v,
            ku(b, S),
            M
          );
        Pu(b, S);
      }
      return null;
    }
    function j(b, v, S, M, F) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return b = b.get(S) || null, s(v, b, "" + M, F);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case ft:
            return b = b.get(
              M.key === null ? S : M.key
            ) || null, o(v, b, M, F);
          case X:
            return b = b.get(
              M.key === null ? S : M.key
            ) || null, x(v, b, M, F);
          case et:
            return M = ya(M), j(
              b,
              v,
              S,
              M,
              F
            );
        }
        if (Mt(M) || lt(M))
          return b = b.get(S) || null, E(v, b, M, F, null);
        if (typeof M.then == "function")
          return j(
            b,
            v,
            S,
            Iu(M),
            F
          );
        if (M.$$typeof === it)
          return j(
            b,
            v,
            S,
            ku(v, M),
            F
          );
        Pu(v, M);
      }
      return null;
    }
    function V(b, v, S, M) {
      for (var F = null, zt = null, st = v, dt = v = 0, Wt = null; st !== null && dt < S.length; dt++) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var Ct = p(
          b,
          st,
          S[dt],
          M
        );
        if (Ct === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && Ct.alternate === null && e(b, st), v = u(Ct, v, dt), zt === null ? F = Ct : zt.sibling = Ct, zt = Ct, st = Wt;
      }
      if (dt === S.length)
        return l(b, st), xt && vl(b, dt), F;
      if (st === null) {
        for (; dt < S.length; dt++)
          st = A(b, S[dt], M), st !== null && (v = u(
            st,
            v,
            dt
          ), zt === null ? F = st : zt.sibling = st, zt = st);
        return xt && vl(b, dt), F;
      }
      for (st = a(st); dt < S.length; dt++)
        Wt = j(
          st,
          b,
          dt,
          S[dt],
          M
        ), Wt !== null && (t && (Ct = Wt.alternate, Ct !== null && st.delete(Ct.key === null ? dt : Ct.key)), v = u(
          Wt,
          v,
          dt
        ), zt === null ? F = Wt : zt.sibling = Wt, zt = Wt);
      return t && st.forEach(function(ea) {
        return e(b, ea);
      }), xt && vl(b, dt), F;
    }
    function I(b, v, S, M) {
      if (S == null) throw Error(f(151));
      for (var F = null, zt = null, st = v, dt = v = 0, Wt = null, Ct = S.next(); st !== null && !Ct.done; dt++, Ct = S.next()) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var ea = p(b, st, Ct.value, M);
        if (ea === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && ea.alternate === null && e(b, st), v = u(ea, v, dt), zt === null ? F = ea : zt.sibling = ea, zt = ea, st = Wt;
      }
      if (Ct.done)
        return l(b, st), xt && vl(b, dt), F;
      if (st === null) {
        for (; !Ct.done; dt++, Ct = S.next())
          Ct = A(b, Ct.value, M), Ct !== null && (v = u(Ct, v, dt), zt === null ? F = Ct : zt.sibling = Ct, zt = Ct);
        return xt && vl(b, dt), F;
      }
      for (st = a(st); !Ct.done; dt++, Ct = S.next())
        Ct = j(st, b, dt, Ct.value, M), Ct !== null && (t && (Wt = Ct.alternate, Wt !== null && st.delete(
          Wt.key === null ? dt : Wt.key
        )), v = u(Ct, v, dt), zt === null ? F = Ct : zt.sibling = Ct, zt = Ct);
      return t && st.forEach(function(fy) {
        return e(b, fy);
      }), xt && vl(b, dt), F;
    }
    function bt(b, v, S, M) {
      if (typeof S == "object" && S !== null && S.type === H && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ft:
            t: {
              for (var F = S.key; v !== null; ) {
                if (v.key === F) {
                  if (F = S.type, F === H) {
                    if (v.tag === 7) {
                      l(
                        b,
                        v.sibling
                      ), M = n(
                        v,
                        S.props.children
                      ), Hl(M, S), M.return = b, b = M;
                      break t;
                    }
                  } else if (v.elementType === F || typeof F == "object" && F !== null && F.$$typeof === et && ya(F) === v.type) {
                    l(
                      b,
                      v.sibling
                    ), M = n(v, S.props), Hl(M, S), M.return = b, b = M;
                    break t;
                  }
                  l(b, v);
                  break;
                } else e(b, v);
                v = v.sibling;
              }
              S.type === H ? (M = fa(
                S.props.children,
                b.mode,
                M,
                S.key
              ), Hl(M, S), M.return = b, b = M) : (M = Xu(
                S.type,
                S.key,
                S.props,
                null,
                b.mode,
                M
              ), Hl(M, S), M.return = b, b = M);
            }
            return c(b);
          case X:
            t: {
              for (F = S.key; v !== null; ) {
                if (v.key === F)
                  if (v.tag === 4 && v.stateNode.containerInfo === S.containerInfo && v.stateNode.implementation === S.implementation) {
                    l(
                      b,
                      v.sibling
                    ), M = n(v, S.children || []), M.return = b, b = M;
                    break t;
                  } else {
                    l(b, v);
                    break;
                  }
                else e(b, v);
                v = v.sibling;
              }
              M = Xc(S, b.mode, M), M.return = b, b = M;
            }
            return c(b);
          case et:
            return S = ya(S), bt(
              b,
              v,
              S,
              M
            );
        }
        if (Mt(S))
          return V(
            b,
            v,
            S,
            M
          );
        if (lt(S)) {
          if (F = lt(S), typeof F != "function") throw Error(f(150));
          return S = F.call(S), I(
            b,
            v,
            S,
            M
          );
        }
        if (typeof S.then == "function")
          return bt(
            b,
            v,
            Iu(S),
            M
          );
        if (S.$$typeof === it)
          return bt(
            b,
            v,
            ku(b, S),
            M
          );
        Pu(b, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, v !== null && v.tag === 6 ? (l(b, v.sibling), M = n(v, S), M.return = b, b = M) : (l(b, v), M = Gc(S, b.mode, M), M.return = b, b = M), c(b)) : l(b, v);
    }
    return function(b, v, S, M) {
      try {
        Gn = 0;
        var F = bt(
          b,
          v,
          S,
          M
        );
        return ka = null, F;
      } catch (st) {
        if (st === Ja || st === Wu) throw st;
        var zt = be(29, st, null, b.mode);
        return zt.lanes = M, zt.return = b, zt;
      }
    };
  }
  var ba = jo(!0), Eo = jo(!1), Bl = !1;
  function Ic(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Pc(t, e) {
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
  function Ll(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Dt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Gu(t), uo(t, null, l), e;
    }
    return qu(t, a, e, l), Gu(t);
  }
  function Xn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, rf(t, l);
    }
  }
  function ts(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, l = l.next;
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
  var es = !1;
  function Qn() {
    if (es) {
      var t = Ka;
      if (t !== null) throw t;
    }
  }
  function Vn(t, e, l, a) {
    es = !1;
    var n = t.updateQueue;
    Bl = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, x = o.next;
      o.next = null, c === null ? u = x : c.next = x, c = o;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, s = E.lastBaseUpdate, s !== c && (s === null ? E.firstBaseUpdate = x : s.next = x, E.lastBaseUpdate = o));
    }
    if (u !== null) {
      var A = n.baseState;
      c = 0, E = x = o = null, s = u;
      do {
        var p = s.lane & -536870913, j = p !== s.lane;
        if (j ? (At & p) === p : (a & p) === p) {
          p !== 0 && p === va && (es = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, I = s;
            p = e;
            var bt = l;
            switch (I.tag) {
              case 1:
                if (V = I.payload, typeof V == "function") {
                  A = V.call(bt, A, p);
                  break t;
                }
                A = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = I.payload, p = typeof V == "function" ? V.call(bt, A, p) : V, p == null) break t;
                A = W({}, A, p);
                break t;
              case 2:
                Bl = !0;
            }
          }
          p = s.callback, p !== null && (t.flags |= 64, j && (t.flags |= 8192), j = n.callbacks, j === null ? n.callbacks = [p] : j.push(p));
        } else
          j = {
            lane: p,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, E === null ? (x = E = j, o = A) : E = E.next = j, c |= p;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          j = s, s = j.next, j.next = null, n.lastBaseUpdate = j, n.shared.pending = null;
        }
      } while (!0);
      E === null && (o = A), n.baseState = o, n.firstBaseUpdate = x, n.lastBaseUpdate = E, u === null && (n.shared.lanes = 0), Kl |= c, t.lanes = c, t.memoizedState = A;
    }
  }
  function To(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function No(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        To(l[t], e);
  }
  var ql = Ue(null), ti = Ue(0);
  function Mo(t, e) {
    t = jl, G(ti, t), G(ql, e), jl = t | e.baseLanes;
  }
  function ls() {
    G(ti, jl), G(ql, ql.current);
  }
  function as() {
    jl = ti.current, $t(ql), $t(ti);
  }
  var ie = Ue(null), oe = null;
  function Gl(t) {
    var e = t.alternate;
    G(ce, ce.current & 1), G(ie, t), oe === null && (e === null || ql.current !== null || e.memoizedState !== null) && (oe = t);
  }
  function ns(t) {
    G(ce, ce.current), G(ie, t), oe === null && (oe = t);
  }
  function Ao(t) {
    t.tag === 22 ? (G(ce, ce.current), G(ie, t), oe === null && (oe = t)) : Xl();
  }
  function Xl() {
    G(ce, ce.current), G(ie, ie.current);
  }
  function Oe(t) {
    $t(ie), oe === t && (oe = null), $t(ce);
  }
  var ce = Ue(0);
  function Zn(t, e) {
    G(ie, ie.current), G(ce, e);
  }
  function us(t) {
    $t(ce), $t(ie), oe === t && (oe = null);
  }
  function ei(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ar(l) || zr(l)))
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
  var pl = 0, pt = null, Yt = null, kt = null, li = !1, Fa = !1, xa = !1, ai = 0, Kn = 0, Wa = null, _v = 0;
  function Vt() {
    throw Error(f(321));
  }
  function is(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ze(t[l], e[l])) return !1;
    return !0;
  }
  function cs(t, e, l, a, n, u) {
    return pl = u, pt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, $.H = t === null || t.memoizedState === null ? fd : od, xa = !1, u = l(a, n), xa = !1, Fa && (u = Oo(
      e,
      l,
      a,
      n
    )), zo(t), u;
  }
  function zo(t) {
    $.H = fi;
    var e = Yt !== null && Yt.next !== null;
    if (pl = 0, kt = Yt = pt = null, li = !1, Kn = 0, Wa = null, e) throw Error(f(300));
    t === null || Ft || (t = t.dependencies, t !== null && Ju(t) && (Ft = !0));
  }
  function Oo(t, e, l, a) {
    pt = t;
    var n = 0;
    do {
      if (Fa && (Wa = null), Kn = 0, Fa = !1, 25 <= n) throw Error(f(301));
      if (n += 1, kt = Yt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = Lv, u = e(l, a);
    } while (Fa);
    return u;
  }
  function Dv() {
    var t = $.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Jn(e) : e, t = t.useState()[0], (Yt !== null ? Yt.memoizedState : null) !== t && (pt.flags |= 1024), e;
  }
  function ss() {
    var t = ai !== 0;
    return ai = 0, t;
  }
  function rs(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function fs(t) {
    if (li) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      li = !1;
    }
    pl = 0, kt = Yt = pt = null, Fa = !1, Kn = ai = 0, Wa = null;
  }
  function me() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return kt === null ? pt.memoizedState = kt = t : kt = kt.next = t, kt;
  }
  function Kt() {
    if (Yt === null) {
      var t = pt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Yt.next;
    var e = kt === null ? pt.memoizedState : kt.next;
    if (e !== null)
      kt = e, Yt = t;
    else {
      if (t === null)
        throw pt.alternate === null ? Error(f(467)) : Error(f(310));
      Yt = t, t = {
        memoizedState: Yt.memoizedState,
        baseState: Yt.baseState,
        baseQueue: Yt.baseQueue,
        queue: Yt.queue,
        next: null
      }, kt === null ? pt.memoizedState = kt = t : kt = kt.next = t;
    }
    return kt;
  }
  function ni() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Jn(t) {
    var e = Kn;
    return Kn += 1, Wa === null && (Wa = []), t = bo(Wa, t, e), e = pt, (kt === null ? e.memoizedState : kt.next) === null && (e = e.alternate, $.H = e === null || e.memoizedState === null ? fd : od), t;
  }
  function ui(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Jn(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === it) return ue(t);
    }
    throw Error(f(438, String(t)));
  }
  function os(t) {
    var e = null, l = pt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = pt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ni(), pt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = mt;
    return e.index++, l;
  }
  function bl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ii(t) {
    var e = Kt();
    return ds(e, Yt, t);
  }
  function ds(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var s = c = null, o = null, x = e, E = !1;
      do {
        var A = x.lane & -536870913;
        if (A !== x.lane ? (At & A) === A : (pl & A) === A) {
          var p = x.revertLane;
          if (p === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }), A === va && (E = !0);
          else if ((pl & p) === p) {
            x = x.next, p === va && (E = !0);
            continue;
          } else
            A = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }, o === null ? (s = o = A, c = u) : o = o.next = A, pt.lanes |= p, Kl |= p;
          A = x.action, xa && l(u, A), u = x.hasEagerState ? x.eagerState : l(u, A);
        } else
          p = {
            lane: A,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          }, o === null ? (s = o = p, c = u) : o = o.next = p, pt.lanes |= A, Kl |= A;
        x = x.next;
      } while (x !== null && x !== e);
      if (o === null ? c = u : o.next = s, !ze(u, t.memoizedState) && (Ft = !0, E && (l = Ka, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = c, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function ms(t) {
    var e = Kt(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== n);
      ze(u, e.memoizedState) || (Ft = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Co(t, e, l) {
    var a = pt, n = Kt(), u = xt;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var c = !ze(
      (Yt || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, Ft = !0), n = n.queue, gs(wo.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || c || kt !== null && (kt.memoizedState.tag & 1) !== 0, $a(
      t ? 9 : 8,
      { destroy: void 0 },
      Do.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Lt === null) throw Error(f(349));
      u || (pl & 127) !== 0 || _o(a, e, l);
    }
    return l;
  }
  function _o(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = pt.updateQueue, e === null ? (e = ni(), pt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Do(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Ro(e) && Uo(t);
  }
  function wo(t, e, l) {
    return l(function() {
      Ro(e) && Uo(t);
    });
  }
  function Ro(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ze(t, l);
    } catch {
      return !0;
    }
  }
  function Uo(t) {
    var e = ra(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function hs(t) {
    var e = me();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), xa) {
        Ol(!0);
        try {
          l();
        } finally {
          Ol(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: bl,
      lastRenderedState: t
    }, e;
  }
  function Ho(t, e, l, a) {
    return t.baseState = l, ds(
      t,
      Yt,
      typeof a == "function" ? a : bl
    );
  }
  function wv(t, e, l, a, n) {
    if (ri(t)) throw Error(f(485));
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
        then: function(c) {
          u.listeners.push(c);
        }
      };
      $.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Bo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Bo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = $.T, c = {};
      c.types = u !== null ? u.types : null, $.T = c;
      try {
        var s = l(n, a), o = $.S;
        o !== null && o(c, s), Yo(t, e, s);
      } catch (x) {
        vs(t, e, x);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), $.T = u;
      }
    } else
      try {
        u = l(n, a), Yo(t, e, u);
      } catch (x) {
        vs(t, e, x);
      }
  }
  function Yo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Lo(t, e, a);
      },
      function(a) {
        return vs(t, e, a);
      }
    ) : Lo(t, e, l);
  }
  function Lo(t, e, l) {
    e.status = "fulfilled", e.value = l, qo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Bo(t, l)));
  }
  function vs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, qo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function qo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Go(t, e) {
    return e;
  }
  function Xo(t, e) {
    if (xt) {
      var l = Lt.formState;
      if (l !== null) {
        t: {
          var a = pt;
          if (xt) {
            if (qt) {
              e: {
                for (var n = qt, u = Ge; n.nodeType !== 8; ) {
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
                qt = Qe(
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
    return l = me(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Go,
      lastRenderedState: e
    }, l.queue = a, l = cd.bind(
      null,
      pt,
      a
    ), a.dispatch = l, a = hs(!1), u = Ss.bind(
      null,
      pt,
      !1,
      a.queue
    ), a = me(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = wv.bind(
      null,
      pt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Qo(t) {
    var e = Kt();
    return Vo(e, Yt, t);
  }
  function Vo(t, e, l) {
    if (e = ds(
      t,
      e,
      Go
    )[0], t = ii(bl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Jn(e);
      } catch (c) {
        throw c === Ja ? Wu : c;
      }
    else a = e;
    e = Kt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (pt.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      Rv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Rv(t, e) {
    t.action = e;
  }
  function Zo(t) {
    var e = Kt(), l = Yt;
    if (l !== null)
      return Vo(e, l, t);
    Kt(), e = e.memoizedState, l = Kt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function $a(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = pt.updateQueue, e === null && (e = ni(), pt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Ko() {
    return Kt().memoizedState;
  }
  function ci(t, e, l, a) {
    var n = me();
    pt.flags |= t, n.memoizedState = $a(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function si(t, e, l, a) {
    var n = Kt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Yt !== null && a !== null && is(a, Yt.memoizedState.deps) ? n.memoizedState = $a(e, u, l, a) : (pt.flags |= t, n.memoizedState = $a(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Jo(t, e) {
    ci(8390656, 8, t, e);
  }
  function gs(t, e) {
    si(2048, 8, t, e);
  }
  function Uv(t) {
    pt.flags |= 4;
    var e = pt.updateQueue;
    if (e === null)
      e = ni(), pt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ko(t) {
    var e = Kt().memoizedState;
    return Uv({ ref: e, nextImpl: t }), function() {
      if ((Dt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Fo(t, e) {
    return si(4, 2, t, e);
  }
  function Wo(t, e) {
    return si(4, 4, t, e);
  }
  function $o(t, e) {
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
  function Io(t, e, l) {
    l = l != null ? l.concat([t]) : null, si(4, 4, $o.bind(null, e, t), l);
  }
  function ys() {
  }
  function Po(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && is(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function td(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && is(e, a[1]))
      return a[0];
    if (a = t(), xa) {
      Ol(!0);
      try {
        t();
      } finally {
        Ol(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ps(t, e, l) {
    return l === void 0 || (pl & 1073741824) !== 0 && (At & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = fm(), pt.lanes |= t, Kl |= t, l);
  }
  function ed(t, e, l, a) {
    return ze(l, e) ? l : ql.current !== null ? (t = ps(t, l, a), ze(t, e) || (Ft = !0), t) : (pl & 106) === 0 || (pl & 1073741824) !== 0 && (At & 261930) === 0 ? (Ft = !0, t.memoizedState = l) : (t = fm(), pt.lanes |= t, Kl |= t, e);
  }
  function ld(t, e, l, a, n) {
    var u = ot.p;
    ot.p = u !== 0 && 8 > u ? u : 8;
    var c = $.T, s = {};
    s.types = c !== null ? c.types : null, $.T = s, Ss(t, !1, e, l);
    try {
      var o = n(), x = $.S;
      if (x !== null && x(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = Cv(
          o,
          a
        );
        kn(
          t,
          e,
          E,
          we(t)
        );
      } else
        kn(
          t,
          e,
          a,
          we(t)
        );
    } catch (A) {
      kn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: A },
        we()
      );
    } finally {
      ot.p = u, c !== null && s.types !== null && (c.types = s.types), $.T = c;
    }
  }
  function Hv() {
  }
  function bs(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = ad(t).queue;
    ld(
      t,
      n,
      e,
      ge,
      l === null ? Hv : function() {
        return nd(t), l(a);
      }
    );
  }
  function ad(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ge,
      baseState: ge,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: bl,
        lastRenderedState: ge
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
        lastRenderedReducer: bl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function nd(t) {
    var e = ad(t);
    e.next === null && (e = t.alternate.memoizedState), kn(
      t,
      e.next.queue,
      {},
      we()
    );
  }
  function xs() {
    return ue(yn);
  }
  function ud() {
    return Kt().memoizedState;
  }
  function id() {
    return Kt().memoizedState;
  }
  function Bv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = we();
          t = Yl(l);
          var a = Ll(e, t, l);
          a !== null && (Ee(a, e, l), Xn(a, e, l)), e = { cache: kc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Yv(t, e, l) {
    var a = we();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ri(t) ? sd(e, l) : (l = Lc(t, e, l, a), l !== null && (Ee(l, t, a), rd(l, e, a)));
  }
  function cd(t, e, l) {
    var a = we();
    kn(t, e, l, a);
  }
  function kn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ri(t)) sd(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, s = u(c, l);
          if (n.hasEagerState = !0, n.eagerState = s, ze(s, c))
            return qu(t, e, n, 0), Lt === null && Lu(), !1;
        } catch {
        }
      if (l = Lc(t, e, n, a), l !== null)
        return Ee(l, t, a), rd(l, e, a), !0;
    }
    return !1;
  }
  function Ss(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: or(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ri(t)) {
      if (e) throw Error(f(479));
    } else
      e = Lc(
        t,
        l,
        a,
        2
      ), e !== null && Ee(e, t, 2);
  }
  function ri(t) {
    var e = t.alternate;
    return t === pt || e !== null && e === pt;
  }
  function sd(t, e) {
    Fa = li = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function rd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, rf(t, l);
    }
  }
  var fi = {
    readContext: ue,
    use: ui,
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
  }, fd = {
    readContext: ue,
    use: ui,
    useCallback: function(t, e) {
      return me().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: Jo,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ci(
        4194308,
        4,
        $o.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ci(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ci(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = me();
      e = e === void 0 ? null : e;
      var a = t();
      if (xa) {
        Ol(!0);
        try {
          t();
        } finally {
          Ol(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = me();
      if (l !== void 0) {
        var n = l(e);
        if (xa) {
          Ol(!0);
          try {
            l(e);
          } finally {
            Ol(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Yv.bind(
        null,
        pt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = me();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = hs(t);
      var e = t.queue, l = cd.bind(null, pt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ys,
    useDeferredValue: function(t, e) {
      var l = me();
      return ps(l, t, e);
    },
    useTransition: function() {
      var t = hs(!1);
      return t = ld.bind(
        null,
        pt,
        t.queue,
        !0,
        !1
      ), me().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = pt, n = me();
      if (xt) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Lt === null)
          throw Error(f(349));
        (At & 127) !== 0 || _o(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Jo(wo.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        Do.bind(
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
      var t = me(), e = Lt.identifierPrefix;
      if (xt) {
        var l = Pe, a = Ie;
        l = (a & ~(1 << 32 - Me(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ai++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = _v++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: xs,
    useFormState: Xo,
    useActionState: Xo,
    useOptimistic: function(t) {
      var e = me();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Ss.bind(
        null,
        pt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: os,
    useCacheRefresh: function() {
      return me().memoizedState = Bv.bind(
        null,
        pt
      );
    },
    useEffectEvent: function(t) {
      var e = me(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Dt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, od = {
    readContext: ue,
    use: ui,
    useCallback: Po,
    useContext: ue,
    useEffect: gs,
    useImperativeHandle: Io,
    useInsertionEffect: Fo,
    useLayoutEffect: Wo,
    useMemo: td,
    useReducer: ii,
    useRef: Ko,
    useState: function() {
      return ii(bl);
    },
    useDebugValue: ys,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return ed(
        l,
        Yt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ii(bl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Jn(t),
        e
      ];
    },
    useSyncExternalStore: Co,
    useId: ud,
    useHostTransitionStatus: xs,
    useFormState: Qo,
    useActionState: Qo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Ho(l, Yt, t, e);
    },
    useMemoCache: os,
    useCacheRefresh: id,
    useEffectEvent: ko
  }, Lv = {
    readContext: ue,
    use: ui,
    useCallback: Po,
    useContext: ue,
    useEffect: gs,
    useImperativeHandle: Io,
    useInsertionEffect: Fo,
    useLayoutEffect: Wo,
    useMemo: td,
    useReducer: ms,
    useRef: Ko,
    useState: function() {
      return ms(bl);
    },
    useDebugValue: ys,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Yt === null ? ps(l, t, e) : ed(
        l,
        Yt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ms(bl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Jn(t),
        e
      ];
    },
    useSyncExternalStore: Co,
    useId: ud,
    useHostTransitionStatus: xs,
    useFormState: Zo,
    useActionState: Zo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Yt !== null ? Ho(l, Yt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: os,
    useCacheRefresh: id,
    useEffectEvent: ko
  };
  function js(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : W({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Es = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = we(), n = Yl(a);
      n.payload = e, l != null && (n.callback = l), e = Ll(t, n, a), e !== null && (Ee(e, t, a), Xn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = we(), n = Yl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ll(t, n, a), e !== null && (Ee(e, t, a), Xn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = we(), a = Yl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ll(t, a, l), e !== null && (Ee(e, t, l), Xn(e, t, l));
    }
  };
  function dd(t, e, l, a, n, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, c) : e.prototype && e.prototype.isPureReactComponent ? !Rn(l, a) || !Rn(n, u) : !0;
  }
  function md(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Es.enqueueReplaceState(e, e.state, null);
  }
  function Sa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = W({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function hd(t) {
    Yu(t);
  }
  function vd(t) {
    console.error(t);
  }
  function gd(t) {
    Yu(t);
  }
  function oi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function yd(t, e, l) {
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
  function Ts(t, e, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      oi(t, e);
    }, l;
  }
  function pd(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function bd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        yd(e, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      yd(e, l, a), typeof n != "function" && (Jl === null ? Jl = /* @__PURE__ */ new Set([this]) : Jl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function qv(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ma(
        e,
        l,
        n,
        !0
      ), l = ie.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return oe === null ? Di() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === $u ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), sr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === $u ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), sr(t, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return sr(t, a, n), Di(), !1;
    }
    if (xt)
      return e = ie.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Vc && (t = Error(f(422), { cause: a }), Bn(Ye(t, l)))) : (a !== Vc && (e = Error(f(423), {
        cause: a
      }), Bn(
        Ye(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ye(a, l), n = Ts(
        t.stateNode,
        a,
        n
      ), ts(t, n), Zt !== 4 && (Zt = 2)), !1;
    var u = Error(f(520), { cause: a });
    if (u = Ye(u, l), lu === null ? lu = [u] : lu.push(u), Zt !== 4 && (Zt = 2), e === null) return !0;
    a = Ye(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ts(l.stateNode, a, t), ts(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Jl === null || !Jl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = pd(n), bd(
              n,
              t,
              l,
              a
            ), ts(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ns = Error(f(461)), Ft = !1;
  function It(t, e, l, a) {
    e.child = t === null ? Eo(e, null, l, a) : ba(
      e,
      t.child,
      l,
      a
    );
  }
  function xd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var s in a)
        s !== "ref" && (c[s] = a[s]);
    } else c = a;
    return ha(e), a = cs(
      t,
      e,
      l,
      c,
      u,
      n
    ), s = ss(), t !== null && !Ft ? (rs(t, e, n), xl(t, e, n)) : (xt && s && Vu(e), e.flags |= 1, It(t, e, a, n), e.child);
  }
  function Sd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !qc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, jd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Xu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !ws(t, n)) {
      var c = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Rn, l(c, a) && t.ref === e.ref)
        return xl(t, e, n);
    }
    return e.flags |= 1, t = hl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function jd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Rn(u, a) && t.ref === e.ref)
        if (Ft = !1, e.pendingProps = a = u, ws(t, n))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else
          return e.lanes = t.lanes, xl(t, e, n);
    }
    return Ms(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Ed(t, e, l, a) {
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
        return Td(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Fu(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Mo(e, u) : ls(), Ao(e);
      else
        return a = e.lanes = 536870912, Td(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Fu(e, u.cachePool), Mo(e, u), Xl(), e.memoizedState = null) : (t !== null && Fu(e, null), ls(), Xl());
    return It(t, e, n, l), e.child;
  }
  function Fn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Td(t, e, l, a, n) {
    var u = Wc();
    return u = u === null ? null : { parent: Jt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Fu(e, null), ls(), Ao(e), t !== null && ma(t, e, a, !0), e.childLanes = n, null;
  }
  function di(t, e) {
    return e = mi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Nd(t, e, l) {
    return ba(e, t.child, null, l), t = di(e, e.pendingProps), t.flags |= 2, Oe(e), e.memoizedState = null, t;
  }
  function Gv(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (xt) {
        if (a.mode === "hidden")
          return t = di(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Fn(null, t);
        if (ns(e), (t = qt) ? (t = $m(
          t,
          Ge
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Dl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = co(t), l.return = e, e.child = l, te = e, qt = null)) : t = null, t === null) throw Rl(e);
        return e.lanes = 536870912, null;
      }
      return di(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (ns(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Nd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (Ft || ma(t, e, l, !1), n = (l & t.childLanes) !== 0, Ft || n) {
        if (ql.current === null) {
          if (a = Lt, a !== null && (c = ff(a, l), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, ra(t, c), Ee(a, t, c), Ns;
          Di();
        }
        e = Nd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, qt = Qe(c.nextSibling), te = e, xt = !0, wl = null, Ge = !1, t !== null && fo(e, t), e = di(e, a), e.flags |= 134221824;
      return e;
    }
    return t = hl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ia(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Ms(t, e, l, a, n) {
    return ha(e), l = cs(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ss(), t !== null && !Ft ? (rs(t, e, n), xl(t, e, n)) : (xt && a && Vu(e), e.flags |= 1, It(t, e, l, n), e.child);
  }
  function Md(t, e, l, a, n, u) {
    return ha(e), e.updateQueue = null, l = Oo(
      e,
      a,
      l,
      n
    ), zo(t), a = ss(), t !== null && !Ft ? (rs(t, e, u), xl(t, e, u)) : (xt && a && Vu(e), e.flags |= 1, It(t, e, l, u), e.child);
  }
  function Ad(t, e, l, a, n) {
    if (ha(e), e.stateNode === null) {
      var u = Xa, c = l.contextType;
      typeof c == "object" && c !== null && (u = ue(c)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Es, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Ic(e), c = l.contextType, u.context = typeof c == "object" && c !== null ? ue(c) : Xa, u.state = e.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (js(
        e,
        l,
        c,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Es.enqueueReplaceState(u, u.state, null), Vn(e, a, u, n), Qn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, o = Sa(l, s);
      u.props = o;
      var x = u.context, E = l.contextType;
      c = Xa, typeof E == "object" && E !== null && (c = ue(E));
      var A = l.getDerivedStateFromProps;
      E = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, E || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || x !== c) && md(
        e,
        u,
        a,
        c
      ), Bl = !1;
      var p = e.memoizedState;
      u.state = p, Vn(e, a, u, n), Qn(), x = e.memoizedState, s || p !== x || Bl ? (typeof A == "function" && (js(
        e,
        l,
        A,
        a
      ), x = e.memoizedState), (o = Bl || dd(
        e,
        l,
        o,
        a,
        p,
        x,
        c
      )) ? (E || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = c, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Pc(t, e), c = e.memoizedProps, E = Sa(l, c), u.props = E, A = e.pendingProps, p = u.context, x = l.contextType, o = Xa, typeof x == "object" && x !== null && (o = ue(x)), s = l.getDerivedStateFromProps, (x = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== A || p !== o) && md(
        e,
        u,
        a,
        o
      ), Bl = !1, p = e.memoizedState, u.state = p, Vn(e, a, u, n), Qn();
      var j = e.memoizedState;
      c !== A || p !== j || Bl || t !== null && t.dependencies !== null && Ju(t.dependencies) ? (typeof s == "function" && (js(
        e,
        l,
        s,
        a
      ), j = e.memoizedState), (E = Bl || dd(
        e,
        l,
        E,
        a,
        p,
        j,
        o
      ) || t !== null && t.dependencies !== null && Ju(t.dependencies)) ? (x || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, j, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        j,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = j), u.props = a, u.state = j, u.context = o, a = E) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Ia(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = ba(
      e,
      t.child,
      null,
      n
    ), e.child = ba(
      e,
      null,
      l,
      n
    )) : It(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = xl(
      t,
      e,
      n
    ), t;
  }
  function zd(t, e, l, a) {
    return oa(), e.flags |= 256, It(t, e, l, a), e.child;
  }
  var As = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function zs(t) {
    return { baseLanes: t, cachePool: yo() };
  }
  function Os(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= De), t;
  }
  function Od(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (ce.current & 2) !== 0), c && (n = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (xt) {
        if (n ? Gl(e) : Xl(), (t = qt) ? (t = $m(
          t,
          Ge
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Dl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = co(t), l.return = e, e.child = l, te = e, qt = null)) : t = null, t === null) throw Rl(e);
        return zr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Xl(), n = e.mode, u = mi(
        { mode: "hidden", children: u },
        n
      ), a = fa(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = zs(l), a.childLanes = Os(
        t,
        c,
        l
      ), e.memoizedState = As, Fn(null, a)) : (Gl(e), Cs(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (o !== null)
        return Xv(
          t,
          e,
          u,
          c,
          a,
          o,
          s,
          l
        );
    }
    return n ? (Xl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = hl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, o !== null ? n = hl(o, n) : (n = fa(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Fn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = zs(l) : (u = n.cachePool, u !== null ? (s = Jt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = yo(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Os(
      t,
      c,
      l
    ), e.memoizedState = As, Fn(t.child, a)) : (Gl(e), l = t.child, t = l.sibling, l = hl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Cs(t, e) {
    return e = mi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function mi(t, e) {
    return t = be(22, t, null, e), t.lanes = 0, t;
  }
  function hi(t, e, l) {
    return ba(e, t.child, null, l), t = Cs(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Xv(t, e, l, a, n, u, c, s) {
    if (l)
      return e.flags & 256 ? (Gl(e), e.flags &= -257, hi(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Xl(), e.child = t.child, e.flags |= 128, null) : (Xl(), u = n.fallback, c = e.mode, n = mi(
        { mode: "visible", children: n.children },
        c
      ), u = fa(
        u,
        c,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ba(e, t.child, null, s), n = e.child, n.memoizedState = zs(s), n.childLanes = Os(
        t,
        a,
        s
      ), e.memoizedState = As, Fn(null, n));
    if (Gl(e), zr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, Bn({ value: n, source: null, stack: null })), hi(
        t,
        e,
        s
      );
    }
    if (Ft || ma(t, e, s, !1), a = (s & t.childLanes) !== 0, Ft || a) {
      if (ql.current !== null)
        return hi(
          t,
          e,
          s
        );
      if (a = Lt, a !== null && (n = ff(
        a,
        s
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, ra(t, n), Ee(a, t, n), Ns;
      return Ar(u) || Di(), hi(
        t,
        e,
        s
      );
    }
    return Ar(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, qt = Qe(u.nextSibling), te = e, xt = !0, wl = null, Ge = !1, t !== null && fo(e, t), e = Cs(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Cd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Ku(t.return, e, l);
  }
  function _d(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && ei(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function vi(t, e, l, a, n, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = u);
  }
  function _s(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ds(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = ce.current;
    if (e.flags & 128)
      return Zn(e, c), null;
    var s = (c & 2) !== 0;
    if (s ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Zn(e, c), n === "backwards" && t !== null ? (_s(t), It(t, e, a, l), _s(t)) : It(t, e, a, l), a = xt ? Hn : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Cd(t, l, e);
        else if (t.tag === 19)
          Cd(t, l, e);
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
        l = _d(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, _s(e)), vi(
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
          if (t = n.alternate, t !== null && ei(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        vi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        vi(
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
        l = _d(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), vi(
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
  function Dd(t, e, l) {
    var a = e.pendingProps;
    return Ul(e, e.type, a.value), It(t, e, a.children, l), e.child;
  }
  function xl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Kl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ma(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = hl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = hl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function ws(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ju(t)));
  }
  function Qv(t, e, l) {
    switch (e.tag) {
      case 3:
        sl(e, e.stateNode.containerInfo), Ul(e, Jt, t.memoizedState.cache), oa();
        break;
      case 27:
      case 5:
        ic(e);
        break;
      case 4:
        sl(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ul(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, ns(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Gl(e), e.flags |= 128, null;
          a = ma(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Od(t, e, l) : (Gl(e), t = xl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Gl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ds(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (ma(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Ds(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Zn(e, ce.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Ul(e, Jt, t.memoizedState.cache);
    }
    return xl(t, e, l);
  }
  function wd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ft = !0;
      else {
        if (!ws(t, l) && (e.flags & 128) === 0)
          return Ft = !1, Qv(
            t,
            e,
            l
          );
        Ft = (t.flags & 131072) !== 0;
      }
    else
      Ft = !1, xt && (e.flags & 1048576) !== 0 && ro(e, Hn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ya(e.elementType), e.type = t, typeof t == "function")
            qc(t) ? (a = Sa(t, a), e.tag = 1, e = Ad(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Ms(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === _) {
                e.tag = 11, e = xd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ct) {
                e.tag = 14, e = Sd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === it) {
                e.tag = 10, e.type = t, e = Dd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = jt(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Ms(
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
        ), Ad(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (sl(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Pc(t, e), Vn(e, a, null, l);
          var c = e.memoizedState;
          if (a = c.cache, Ul(e, Jt, a), a !== u.cache && Jc(
            e,
            [Jt],
            l,
            !0
          ), Qn(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Ye(
                Error(f(424)),
                e
              ), Bn(n), e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, qt = Qe(t.firstChild), te = e, xt = !0, wl = null, Ge = !0, l = Eo(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (oa(), a === n) {
              e = xl(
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
        return Ia(t, e), t === null ? (l = nh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : xt || (e.stateNode = Bm(
          e.type,
          e.pendingProps,
          ye.current,
          e
        )) : e.memoizedState = nh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ic(e), t === null && xt && (a = e.stateNode = th(
          e.type,
          e.pendingProps,
          ye.current
        ), te = e, Ge = !0, n = qt, Wl(e.type) ? (Or = n, qt = Qe(a.firstChild)) : qt = n), It(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ia(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && xt && ((n = a = qt) && (a = Bg(
          a,
          e.type,
          e.pendingProps,
          Ge
        ), a !== null ? (e.stateNode = a, te = e, qt = Qe(a.firstChild), Ge = !1, n = !0) : n = !1), n || Rl(e)), ic(e), n = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, xr(n, u) ? a = null : c !== null && xr(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = cs(
          t,
          e,
          Dv,
          null,
          null,
          l
        ), yn._currentValue = n), Ia(t, e), It(t, e, a, l), e.child;
      case 6:
        return t === null && xt && ((t = l = qt) && (l = Yg(
          l,
          e.pendingProps,
          Ge
        ), l !== null ? (e.stateNode = l, te = e, qt = null, t = !0) : t = !1), t || Rl(e)), null;
      case 13:
        return Od(t, e, l);
      case 4:
        return sl(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ba(
          e,
          null,
          a,
          l
        ) : It(t, e, a, l), e.child;
      case 11:
        return xd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Ia(t, e), It(t, e, a, l), e.child;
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
        return Dd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ha(e), n = ue(n), a = a(n), e.flags |= 1, It(t, e, a, l), e.child;
      case 14:
        return Sd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return jd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ds(t, e, l);
      case 31:
        return Gv(t, e, l);
      case 22:
        return Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ha(e), a = ue(Jt), t === null ? (n = Wc(), n === null && (n = Lt, u = kc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Ic(e), Ul(e, Jt, n)) : ((t.lanes & l) !== 0 && (Pc(t, e), Vn(e, null, null, l), Qn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ul(e, Jt, a)) : (a = u.cache, Ul(e, Jt, a), a !== n.cache && Jc(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : xt && Vu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ia(t, e), It(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Sl(t) {
    t.flags |= 4;
  }
  function Rs(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? sh(e, a) : sh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (hm()) t.flags |= 8192;
        else
          throw pa = $u, $c;
    } else t.flags &= -16777217;
  }
  function Rd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !rh(e))
      if (hm()) t.flags |= 8192;
      else
        throw pa = $u, $c;
  }
  function gi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? cf() : 536870912, t.lanes |= e, an |= e);
  }
  function Wn(t, e) {
    if (!xt)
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
  function Gt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Vv(t, e, l) {
    var a = e.pendingProps;
    switch (Qc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Gt(e), null;
      case 1:
        return Gt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), yl(Jt), Oa(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Za(e) ? Sl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Zc())), Gt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Sl(e), u !== null ? (Gt(e), Rd(e, u)) : (Gt(e), Rs(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Sl(e), Gt(e), Rd(e, u)) : (Gt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Sl(e), Gt(e), Rs(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Su(e), l = ye.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          t = gt.current, Za(e) ? oo(e) : (t = th(n, a, l), e.stateNode = t, Sl(e));
        }
        return Gt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Su(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = gt.current, Za(e))
            oo(e);
          else {
            var c = cu(
              ye.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[ne] = e, u[pe] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (re(u, n, a), n) {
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
        return Gt(e), e.subtreeFlags &= -33554433, Rs(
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
            throw Error(f(166));
          if (t = ye.current, Za(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = te, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ne] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || wm(t.nodeValue, l)), t || Rl(e, !0);
          } else
            t = cu(t).createTextNode(
              a
            ), t[ne] = e, e.stateNode = t;
        }
        return Gt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Za(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[ne] = e;
            } else
              oa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), t = !1;
          } else
            l = Zc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Oe(e), e) : (Oe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Gt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Za(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[ne] = e;
            } else
              oa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), n = !1;
          } else
            n = Zc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Oe(e), e) : (Oe(e), null);
        }
        return Oe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), gi(e, e.updateQueue), Gt(e), null);
      case 4:
        return Oa(), t === null && vr(e.stateNode.containerInfo), e.flags |= 67108864, Gt(e), null;
      case 10:
        return yl(e.type), Gt(e), null;
      case 19:
        if (us(e), a = e.memoizedState, a === null) return Gt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Wn(a, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = ei(t), u !== null) {
                  for (e.flags |= 128, Wn(a, !1), t = u.updateQueue, e.updateQueue = t, gi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    io(l, t), l = l.sibling;
                  return Zn(
                    e,
                    ce.current & 1 | 2
                  ), xt && vl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Te() > zi && (e.flags |= 128, n = !0, Wn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = ei(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, gi(e, t), Wn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !xt)
                return Gt(e), null;
            } else
              2 * Te() - a.renderingStartTime > zi && l !== 536870912 && (e.flags |= 128, n = !0, Wn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Te(), t.sibling = null, u = ce.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || xt ? Zn(e, u) : (l = u, G(ie, e), G(ce, l), oe === null && (oe = e)), xt && vl(e, a.treeForkCount), t;
        }
        return Gt(e), null;
      case 22:
      case 23:
        return Oe(e), as(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Gt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Gt(e), l = e.updateQueue, l !== null && gi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && $t(ga), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), yl(Jt), Gt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Gt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function Zv(t, e) {
    switch (Qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return yl(Jt), Oa(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Su(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Oe(e), e.alternate === null)
            throw Error(f(340));
          oa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Oe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          oa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return us(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Oa(), null;
      case 10:
        return yl(e.type), null;
      case 22:
      case 23:
        return Oe(e), as(), t !== null && $t(ga), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return yl(Jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ud(t, e) {
    switch (Qc(e), e.tag) {
      case 3:
        yl(Jt), Oa();
        break;
      case 26:
      case 27:
      case 5:
        Su(e);
        break;
      case 4:
        Oa();
        break;
      case 31:
        e.memoizedState !== null && Oe(e);
        break;
      case 13:
        Oe(e);
        break;
      case 19:
        us(e);
        break;
      case 10:
        yl(e.type);
        break;
      case 22:
      case 23:
        Oe(e), as(), t !== null && $t(ga);
        break;
      case 24:
        yl(Jt);
    }
  }
  function $n(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, c = l.inst;
            a = u(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Ut(e, e.return, s);
    }
  }
  function Ql(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, s = c.destroy;
            if (s !== void 0) {
              c.destroy = void 0, n = e;
              var o = l, x = s;
              try {
                x();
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
  function Hd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        No(e, l);
      } catch (a) {
        Ut(t, t.return, a);
      }
    }
  }
  function Bd(t, e, l) {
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
            var n = t.stateNode, u = dl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Vm(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Re(t);
              m(
                t.child,
                !1,
                Ug,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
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
  function se(t, e) {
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
  function yi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Wm(
          t.stateNode,
          e[l]
        );
  }
  function Yd(t) {
    for (var e = t.return; e !== null && (Hs(e) && Wm(t.stateNode, e.stateNode), !Us(e)); )
      e = e.return;
  }
  function In(t) {
    for (var e = t.return; e !== null && (Hs(e) && Hg(t.stateNode, e.stateNode), !Us(e)); )
      e = e.return;
  }
  function Us(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Hs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Bs(t) {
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
  function Ys(t, e, l) {
    try {
      var a = t.stateNode;
      yg(a, t.type, l, e), a[pe] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Ld(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Wl(t.type) || t.tag === 4;
  }
  function Ls(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ld(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Wl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function qs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e)), yi(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (yi(t, a), a = null, Wl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (qs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        qs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function pi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), yi(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (yi(t, a), a = null, Wl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (pi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        pi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function qd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      re(e, a, l), e[ne] = t, e[pe] = l;
    } catch (u) {
      Ut(t, t.return, u);
    }
  }
  var bi = !1, Ce = null;
  function Gd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (bi = !0);
  }
  var el = null;
  function Xd() {
    var t = el;
    return el = null, t;
  }
  var xe = 0;
  function Pa(t, e, l, a, n) {
    return xe = 0, Qd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Qd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var s = Er(c);
          a.push(s), s.view && (u = !0);
        } else
          u || Er(c).view && (u = !0);
        bi = !0, Xm(
          c,
          xe === 0 ? e : e + "_" + xe,
          l
        ), xe++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Qd(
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
      t.tag === 5 ? Qm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ll(
        t.child,
        e
      )), t = t.sibling;
  }
  function xi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (xi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = ml(e.default, e.share), e !== "none" && (Pa(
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
  function Gs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = dl(a, l), u = ml(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Pa(t, n, u, null, !1) ? (xi(t), l.paired || e || sn(t, a.onEnter)) : ll(t.child, !1) : xi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gs(t, e), t = t.sibling;
    else xi(t);
  }
  function Xs(t) {
    if (Ce !== null && Ce.size !== 0) {
      var e = Ce;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = ml(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Pa(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, sn(t, l.onShare)) : ll(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Xs(t);
          }
          t = t.sibling;
        }
    }
  }
  function Qs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = dl(e, t.stateNode), a = Ce !== null ? Ce.get(l) : void 0, n = ml(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Pa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Ce.delete(l), sn(t, e.onShare)) : sn(t, e.onExit) : ll(t.child, !1)), Ce !== null && Xs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Qs(t), t = t.sibling;
    else
      Ce !== null && Xs(t);
  }
  function Vd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = dl(e, t.stateNode);
        e = ml(e.default, e.update), t.flags &= -5, e !== "none" && Pa(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Vd(t);
      t = t.sibling;
    }
  }
  function Vs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ll(t.child, !1));
          }
          Vs(t);
        }
        t = t.sibling;
      }
  }
  function Si(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ll(t.child, !1), Vs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Si(t), t = t.sibling;
    else Vs(t);
  }
  function Zd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ll(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Zd(t), t = t.sibling;
  }
  function Zs(t, e, l, a, n, u, c) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && xe < u.length) {
          var x = u[xe], E = Er(o);
          (x.view || E.view) && (s = !0);
          var A;
          if (A = (t.flags & 4) === 0)
            if (E.clip) A = !0;
            else {
              A = x.rect;
              var p = E.rect;
              A = A.y !== p.y || A.x !== p.x || A.height !== p.height || A.width !== p.width;
            }
          A && (t.flags |= 4), E.abs ? E = !x.abs : (x = x.rect, E = E.rect, E = x.height !== E.height || x.width !== E.width), E && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Xm(
          o,
          xe === 0 ? l : l + "_" + xe,
          n
        ), s && (t.flags & 4) !== 0 || (el === null && (el = []), el.push(
          o,
          xe === 0 ? a : a + "_" + xe,
          e.memoizedProps
        )), xe++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : Zs(
        t,
        e.child,
        l,
        a,
        n,
        u,
        c
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Kd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = dl(l, a), u = ml(l.default, l.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        xe = 0, n = Zs(
          a,
          s,
          n,
          n,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && n && sn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Kd(t);
      t = t.sibling;
    }
  }
  var ee = !1, wt = !1, al = !1, Ks = !1, Jd = typeof WeakSet == "function" ? WeakSet : Set, le = null, nl = !1, Pn = !1, ji = !1, Js = !1;
  function Kv(t, e, l) {
    if (t = t.containerInfo, pr = pn, t = Wf(t), wc(t)) {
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
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var s = 0, o = -1, x = -1, E = 0, A = 0, p = t, j = null;
            e: for (; ; ) {
              for (var V; p !== a || u !== 0 && p.nodeType !== 3 || (o = s + u), p !== c || n !== 0 && p.nodeType !== 3 || (x = s + n), p.nodeType === 3 && (s += p.nodeValue.length), (V = p.firstChild) !== null; )
                j = p, p = V;
              for (; ; ) {
                if (p === t) break e;
                if (j === a && ++E === u && (o = s), j === c && ++A === n && (x = s), (V = p.nextSibling) !== null) break;
                p = j, j = p.parentNode;
              }
              p = V;
            }
            a = o === -1 || x === -1 ? null : { start: o, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (br = { focusedElem: t, selectionRange: a }, pn = !1, l = (l & 335544064) === l, le = e, e = l ? 9270 : 1024; le !== null; ) {
      if (t = le, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Qs(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Gd(t), Ei(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Qs(a), Ei(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Gd(t), Ei(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, le = a) : (l && Vd(t), Ei(l));
      }
    }
    Ce = null;
  }
  function Ei(t) {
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
              var c = Sa(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                c,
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
              Mr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Mr(a);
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
          l && a !== null && (l = dl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = ml(n.default, n.update), n !== "none" && Pa(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, le = a;
        break;
      }
      le = e.return;
    }
  }
  function kd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ul(t, l), a & 4 && $n(5, l);
        break;
      case 1:
        if (ul(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              Ut(l, l.return, c);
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
            } catch (c) {
              Ut(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && Hd(l), a & 512 && tl(l, l.return);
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
            No(t, e);
          } catch (c) {
            Ut(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && qd(l);
      case 26:
      case 5:
        ul(t, l), e === null && a & 4 && Bs(l), a & 512 && tl(l, l.return);
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        ul(t, l), a & 4 && Id(t, l);
        break;
      case 13:
        ul(t, l), a & 4 && Pd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = ng.bind(
          null,
          l
        ), Lg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ee, !a) {
          var u = e !== null && e.memoizedState !== null || wt;
          e = ee, n = wt, ee = a, (wt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), ke(
            t,
            l,
            a
          )) : ul(t, l), ee = e, wt = n;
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
  function ks(t, e) {
    for (t = t.child; t !== null; )
      Fd(t, e), t = t.sibling;
  }
  function Fd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (o) {
          Ut(t, t.return, o);
        }
        Fs(t, e);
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
          e ? Gm(s, !0) : Gm(t.stateNode, !1);
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ks(t, e);
        break;
      default:
        ks(t, e);
    }
  }
  function Fs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Fd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Fs(l, a);
              break t;
            default:
              Fs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Wd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Wd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && zu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Xt = null, Se = !1;
  function Ke(t, e, l) {
    for (l = l.child; l !== null; )
      $d(t, e, l), l = l.sibling;
  }
  function $d(t, e, l) {
    if (Ne && typeof Ne.onCommitFiberUnmount == "function")
      try {
        Ne.onCommitFiberUnmount(jn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        wt || se(l, e), Ke(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !wt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        wt || se(l, e), In(l);
        var a = Xt, n = Se;
        Wl(l.type) && (Xt = l.stateNode, Se = !1), Ke(
          t,
          e,
          l
        ), eh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xt = a, Se = n;
        break;
      case 5:
        wt || se(l, e), In(l);
      case 6:
        if (l.tag === 6 && In(l), a = Xt, n = Se, Xt = null, Ke(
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
        Xt !== null && (Se ? (t = Xt, qm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), bn(t)) : qm(Xt, l.stateNode));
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
        Ql(2, l, e), wt || Ql(4, l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 1:
        wt || (se(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Bd(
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
        wt = (a = wt) || l.memoizedState !== null, Ke(
          t,
          e,
          l
        ), wt = a;
        break;
      case 30:
        se(l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 7:
        wt || se(l, e), Ke(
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
  function Id(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        bn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function Pd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        bn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function Jv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Jd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Jd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Ti(t, e) {
    var l = Jv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = ug.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function he(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], c = t, s = e, o = s;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Wl(o.type)) {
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
        if (Xt === null) throw Error(f(160));
        $d(c, s, u), Xt = null, Se = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        tm(e, t, l), e = e.sibling;
  }
  var Je = null;
  function tm(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var c = a[u];
            c.ref.impl = c.nextImpl;
          }
        he(e, t, l), ve(t), n & 4 && (Ql(3, t, t.return), $n(3, t), Ql(5, t, t.return));
        break;
      case 1:
        he(e, t, l), ve(t), n & 512 && (wt || a === null || se(a, a.return)), n & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Je, he(e, t, l), ve(t), n & 512 && (wt || a === null || se(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = Bm(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Nn] || a[ne] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), re(a, e, l), a[ne] = t, Pt(a), e = a;
                        break t;
                      case "link":
                        if (u = ch(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), re(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = ch(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), re(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    a[ne] = t, Pt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ee || wr(u, t.type, t.stateNode);
            else
              t.stateNode = ih(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || wt || e.parentNode.removeChild(e)) : n.count--, l === null ? ee || wr(u, t.type, t.stateNode) : ih(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ys(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        he(e, t, l), ve(t), n & 512 && (wt || a === null || se(a, a.return)), a !== null && n & 4 && Ys(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = al, al = !1, he(e, t, l), al = u, ve(t), n & 512 && (wt || a === null || se(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ua(e, ""), _t = !0;
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ys(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Ks = !0);
        break;
      case 6:
        if (he(e, t, l), ve(t), n & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, _t = !0;
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        break;
      case 3:
        if (_t = !1, Li = null, u = Je, Je = su(e.containerInfo), he(e, t, l), Je = u, ve(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(e.containerInfo);
          } catch (E) {
            Ut(t, t.return, E);
          }
        Ks && (Ks = !1, em(t)), _t = !1;
        break;
      case 4:
        n = al, al = ee, a = xf(), u = Je, Je = su(
          t.stateNode.containerInfo
        ), he(e, t, l), ve(t), Je = u, _t && Pn && (ji = !0), _t = a, al = n;
        break;
      case 12:
        he(e, t, l), ve(t);
        break;
      case 31:
        he(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 13:
        he(e, t, l), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ai = Te()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var s = ee, o = wt, x = al;
        ee = s || u, al = x || u, wt = o || c, he(e, t, l), wt = o, al = x, ee = s, ve(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || c || ee || wt || (e = c || wt, l = ee, a = wt, ee = u || ee, wt = e, Vl(t, 2), ee = l, wt = a), !u && al || ks(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ti(t, l))));
        break;
      case 19:
        he(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 30:
        n & 512 && (wt || a === null || se(a, a.return)), n = xf(), u = Pn, c = (l & 335544064) === l, s = t.memoizedProps, Pn = c && ml(
          s.default,
          s.update
        ) !== "none", he(e, t, l), ve(t), c && a !== null && _t && (t.flags |= 4), Pn = u, _t = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (wt || a === null || se(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        he(e, t, l), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Ld(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Hs(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Us(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, o = Ls(t);
            pi(
              t,
              o,
              s,
              c
            );
            break;
          case 5:
            var x = l.stateNode;
            l.flags & 32 && (Ua(x, ""), l.flags &= -33);
            var E = Ls(t);
            pi(
              t,
              E,
              x,
              c
            );
            break;
          case 3:
          case 4:
            var A = l.stateNode.containerInfo, p = Ls(t);
            qs(
              t,
              p,
              A,
              c
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (j) {
        Ut(t, t.return, j);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function em(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        em(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, pn = !0, e.reset(), pn = !1), t = t.sibling;
      }
  }
  function tn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        lm(e, t), e = e.sibling;
    else Kd(e);
  }
  function lm(t, e) {
    var l = t.alternate;
    if (l === null) Gs(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Js = nl = !1, Xd(), tn(e, t), !nl && !ji) {
            if (t = el, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Qm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Js = !0;
          }
          el = null;
          break;
        case 5:
          tn(e, t);
          break;
        case 4:
          a = nl, nl = !1, tn(e, t), nl && (ji = !0), nl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Gs(t, !1) : tn(e, t));
          break;
        case 30:
          a = nl, n = Xd(), nl = !1, tn(e, t), nl && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = dl(u, c), c = dl(l.memoizedProps, c);
          var s = ml(u.default, u.update);
          s === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, xe = 0, e = Zs(
            t,
            l,
            e,
            c,
            s,
            u,
            !0
          ), xe !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (sn(
            t,
            t.memoizedProps.onUpdate
          ), el = n) : n !== null && (n.push.apply(n, el), el = n), nl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          tn(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        kd(t, e.alternate, e), e = e.sibling;
  }
  function Vl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ql(4, l, l.return), Vl(
            l,
            a
          );
          break;
        case 1:
          se(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Bd(
            l,
            l.return,
            n
          ), Vl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && eh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          se(l, l.return), l.tag !== 5 && l.tag !== 27 || In(l), Vl(
            l,
            a
          );
          break;
        case 6:
          In(l);
          break;
        case 26:
          se(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || wt || n.parentNode.removeChild(n), Vl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Vl(
            l,
            a
          );
          break;
        case 30:
          se(l, l.return), Vl(
            l,
            a
          );
          break;
        case 7:
          se(l, l.return);
        default:
          Vl(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ke(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, c = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ke(
            n,
            u,
            l
          ), $n(4, u);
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
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  To(x[n], o);
            } catch (E) {
              Ut(a, a.return, E);
            }
          }
          s && c & 64 && Hd(u), tl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && qd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Yd(u), ke(
            n,
            u,
            l
          ), s && a === null && c & 4 && Bs(u), tl(u, u.return);
          break;
        case 6:
          Yd(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || ee || wr(
            su(o.ownerDocument),
            u.type,
            o
          ), ke(
            n,
            u,
            l
          ), s && a === null && c & 4 && Bs(u), tl(u, u.return);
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
          ), s && c & 4 && Id(n, u);
          break;
        case 13:
          ke(
            n,
            u,
            l
          ), s && c & 4 && Pd(n, u);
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
  function Ws(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Yn(l));
  }
  function $s(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yn(t));
  }
  function Xe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        am(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Zd(e);
  }
  function am(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Si(e);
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
        ), u & 2048 && $n(9, e);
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
        ), n && Js && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Yn(u)));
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
            var c = e.memoizedProps, s = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              s,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (x) {
            Ut(e, e.return, x);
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
        c = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && Si(s), c._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : tu(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && Si(e), c._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : (c._visibility |= 2, en(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Ws(s, e);
        break;
      case 24:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && $s(e.alternate, e);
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
  function en(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, s = l, o = a, x = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          en(
            u,
            c,
            s,
            o,
            n
          ), $n(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? en(
            u,
            c,
            s,
            o,
            n
          ) : tu(
            u,
            c
          ) : (E._visibility |= 2, en(
            u,
            c,
            s,
            o,
            n
          )), n && x & 2048 && Ws(
            c.alternate,
            c
          );
          break;
        case 24:
          en(
            u,
            c,
            s,
            o,
            n
          ), n && x & 2048 && $s(c.alternate, c);
          break;
        default:
          en(
            u,
            c,
            s,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function tu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            tu(l, a), n & 2048 && Ws(
              a.alternate,
              a
            );
            break;
          case 24:
            tu(l, a), n & 2048 && $s(a.alternate, a);
            break;
          default:
            tu(l, a);
        }
        e = e.sibling;
      }
  }
  var ja = 8192;
  function Ea(t, e, l) {
    if (t.subtreeFlags & ja)
      for (t = t.child; t !== null; )
        nm(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function nm(t, e, l) {
    switch (t.tag) {
      case 26:
        Ea(
          t,
          e,
          l
        ), t.flags & ja && (t.memoizedState !== null ? Pg(
          l,
          Je,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && oh(l, t)));
        break;
      case 5:
        Ea(
          t,
          e,
          l
        ), t.flags & ja && (t = t.stateNode, (e & 335544128) === e && oh(l, t));
        break;
      case 3:
      case 4:
        var a = Je;
        Je = su(t.stateNode.containerInfo), Ea(
          t,
          e,
          l
        ), Je = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = ja, ja = 16777216, Ea(
          t,
          e,
          l
        ), ja = a) : Ea(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ja) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Ce === null && (Ce = /* @__PURE__ */ new Map()), Ce.set(a, n);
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
  function um(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function eu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, cm(
            a,
            t
          );
        }
      um(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        im(t), t = t.sibling;
  }
  function im(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        eu(t), t.flags & 2048 && Ql(9, t, t.return);
        break;
      case 3:
        eu(t);
        break;
      case 12:
        eu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ni(t)) : eu(t);
        break;
      default:
        eu(t);
    }
  }
  function Ni(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, cm(
            a,
            t
          );
        }
      um(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, e, e.return), Ni(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ni(e));
          break;
        default:
          Ni(e);
      }
      t = t.sibling;
    }
  }
  function cm(t, e) {
    for (; le !== null; ) {
      var l = le;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, l, e);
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
          if (Wd(a), a === l) {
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
  var kv = {
    getCacheForType: function(t) {
      var e = ue(Jt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ue(Jt).controller.signal;
    }
  }, Fv = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, Lt = null, Tt = null, At = 0, Rt = 0, _e = null, Zl = !1, ln = !1, Is = !1, jl = 0, Zt = 0, Kl = 0, Ta = 0, Mi = 0, De = 0, an = 0, lu = null, je = null, Ps = !1, Ai = 0, sm = 0, zi = 1 / 0, Oi = null, Jl = null, Qt = 0, Fe = null, Na = null, il = 0, tr = 0, er = null, rm = null, nn = null, un = null, cn = null, au = 0, Ci = null;
  function we() {
    return (Dt & 2) !== 0 && At !== 0 ? At & -At : $.T !== null ? or() : of();
  }
  function fm() {
    if (De === 0)
      if ((At & 536870912) === 0 || xt) {
        var t = Tu;
        Tu <<= 1, (Tu & 3932160) === 0 && (Tu = 262144), De = t;
      } else De = 536870912;
    return t = ie.current, t !== null && (t.flags |= 32), De;
  }
  function sn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Vm(
        dl(t.memoizedProps, l)
      )), un === null && (un = []), un.push(e.bind(null, a));
    }
  }
  function Ee(t, e, l) {
    (t === Lt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (rn(t, 0), kl(
      t,
      At,
      De,
      !1
    )), Tn(t, l), ((Dt & 2) === 0 || t !== Lt) && (t === Lt && ((Dt & 2) === 0 && (Ta |= l), Zt === 4 && kl(
      t,
      At,
      De,
      !1
    )), cl(t));
  }
  function om(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(f(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || En(t, e), n = a ? Iv(t, e) : ar(t, e, !0), u = a;
    do {
      if (n === 0) {
        ln && !a && kl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Wv(l)) {
          n = ar(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var s = t;
              n = lu;
              var o = s.current.memoizedState.isDehydrated;
              if (o && (rn(s, c).flags |= 256), c = ar(
                s,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Is && !o) {
                  s.errorRecoveryDisabledLanes |= u, Ta |= u, n = 4;
                  break t;
                }
                u = je, je = n, u !== null && (je === null ? je = u : je.push.apply(
                  je,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          rn(t, 0), kl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              kl(
                a,
                e,
                De,
                !Zl
              );
              break t;
            case 2:
              je = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (n = Ai + 300 - Te(), 10 < n)) {
            if (kl(
              a,
              e,
              De,
              !Zl
            ), Mu(a, 0, !0) !== 0) break t;
            il = e, a.timeoutHandle = jr(
              dm.bind(
                null,
                a,
                l,
                je,
                Oi,
                Ps,
                e,
                De,
                Ta,
                an,
                Zl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          dm(
            a,
            l,
            je,
            Oi,
            Ps,
            e,
            De,
            Ta,
            an,
            Zl,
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
  function dm(t, e, l, a, n, u, c, s, o, x, E, A, p, j) {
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
    }, Ce = null, nm(
      e,
      u,
      A
    ), I && (V = A, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (V.count++, V.waitingForViewTransition = !0, V = ou.bind(V), I.finished.then(V, V))), V = (u & 62914560) === u ? Ai - Te() : (u & 4194048) === u ? sm - Te() : 0, V = ty(
      A,
      V
    ), V !== null)) {
      il = u, t.cancelPendingCommit = V(
        xm.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          c,
          s,
          o,
          x,
          E,
          A,
          null,
          p,
          j
        )
      ), kl(t, u, c, !x);
      return;
    }
    xm(
      t,
      e,
      u,
      l,
      a,
      n,
      c,
      s,
      o,
      x,
      E,
      A
    );
  }
  function Wv(t) {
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
  function kl(t, e, l, a) {
    e = uf(t, e), e &= ~Mi, e &= ~Ta, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Me(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    l !== 0 && sf(t, l, e);
  }
  function _i() {
    return (Dt & 6) === 0 ? (nu(0), !1) : !0;
  }
  function lr() {
    if (Tt !== null) {
      if (Rt === 0)
        var t = Tt.return;
      else
        t = Tt, gl = da = null, fs(t), ka = null, Gn = 0, t = Tt;
      for (; t !== null; )
        Ud(t.alternate, t), t = t.return;
      Tt = null;
    }
  }
  function rn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, xg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), il = 0, lr(), Lt = t, Tt = l = hl(t.current, null), At = e, Rt = 0, _e = null, Zl = !1, ln = En(t, e), Is = !1, an = De = Mi = Ta = Kl = Zt = 0, je = lu = null, Ps = !1, jl = uf(t, e), Lu(), l;
  }
  function mm(t, e) {
    pt = null, $.H = fi, e === Ja || e === Wu ? (e = xo(), Rt = 3) : e === $c ? (e = xo(), Rt = 4) : Rt = e === Ns ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, _e = e, Tt === null && (Zt = 1, oi(
      t,
      Ye(e, t.current)
    ));
  }
  function hm() {
    var t = ie.current;
    return t === null ? !0 : (At & 4194048) === At ? oe === null : (At & 62914560) === At || (At & 536870912) !== 0 ? t === oe : !1;
  }
  function vm() {
    var t = $.H;
    return $.H = fi, t === null ? fi : t;
  }
  function gm() {
    var t = $.A;
    return $.A = kv, t;
  }
  function Di() {
    Zt = 4, Zl || (At & 4194048) !== At && ie.current !== null || (ln = !0), (Kl & 134217727) === 0 && (Ta & 134217727) === 0 || Lt === null || kl(
      Lt,
      At,
      De,
      !1
    );
  }
  function ar(t, e, l) {
    var a = Dt;
    Dt |= 2;
    var n = vm(), u = gm();
    (Lt !== t || At !== e) && (Oi = null, rn(t, e)), e = !1;
    var c = Zt;
    t: do
      try {
        if (Rt !== 0 && Tt !== null) {
          var s = Tt, o = _e;
          switch (Rt) {
            case 8:
              lr(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ie.current === null && (e = !0);
              var x = Rt;
              if (Rt = 0, _e = null, fn(t, s, o, x), l && ln) {
                c = 0;
                break t;
              }
              break;
            default:
              x = Rt, Rt = 0, _e = null, fn(t, s, o, x);
          }
        }
        $v(), c = Zt;
        break;
      } catch (E) {
        mm(t, E);
      }
    while (!0);
    return e && t.shellSuspendCounter++, gl = da = null, Dt = a, $.H = n, $.A = u, Tt === null && (Lt = null, At = 0, Lu()), c;
  }
  function $v() {
    for (; Tt !== null; ) ym(Tt);
  }
  function Iv(t, e) {
    var l = Dt;
    Dt |= 2;
    var a = vm(), n = gm();
    Lt !== t || At !== e ? (Oi = null, zi = Te() + 500, rn(t, e)) : ln = En(
      t,
      e
    );
    t: do
      try {
        if (Rt !== 0 && Tt !== null) {
          e = Tt;
          var u = _e;
          e: switch (Rt) {
            case 1:
              Rt = 0, _e = null, fn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (po(u)) {
                Rt = 0, _e = null, pm(e);
                break;
              }
              e = function() {
                Rt !== 2 && Rt !== 9 || Lt !== t || (Rt = 7), cl(t);
              }, u.then(e, e);
              break t;
            case 3:
              Rt = 7;
              break t;
            case 4:
              Rt = 5;
              break t;
            case 7:
              po(u) ? (Rt = 0, _e = null, pm(e)) : (Rt = 0, _e = null, fn(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (Tt.tag) {
                case 26:
                  c = Tt.memoizedState;
                case 5:
                case 27:
                  var s = Tt;
                  if (c ? rh(c) : s.stateNode.complete) {
                    Rt = 0, _e = null;
                    var o = s.sibling;
                    if (o !== null) Tt = o;
                    else {
                      var x = s.return;
                      x !== null ? (Tt = x, wi(x)) : Tt = null;
                    }
                    break e;
                  }
              }
              Rt = 0, _e = null, fn(t, e, u, 5);
              break;
            case 6:
              Rt = 0, _e = null, fn(t, e, u, 6);
              break;
            case 8:
              lr(), Zt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        Pv();
        break;
      } catch (E) {
        mm(t, E);
      }
    while (!0);
    return gl = da = null, $.H = a, $.A = n, Dt = l, Tt !== null ? 0 : (Lt = null, At = 0, Lu(), Zt);
  }
  function Pv() {
    for (; Tt !== null && !g0(); )
      ym(Tt);
  }
  function ym(t) {
    var e = wd(t.alternate, t, jl);
    t.memoizedProps = t.pendingProps, e === null ? wi(t) : Tt = e;
  }
  function pm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Md(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          At
        );
        break;
      case 11:
        e = Md(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          At
        );
        break;
      case 5:
        fs(e);
        var a = e;
        a === te && (xt ? (Zu(a), a.tag === 5 && a.stateNode != null && (qt = a.stateNode)) : (Zu(a), xt = !0));
      default:
        Ud(l, e), e = Tt = io(e, jl), e = wd(l, e, jl);
    }
    t.memoizedProps = t.pendingProps, e === null ? wi(t) : Tt = e;
  }
  function fn(t, e, l, a) {
    gl = da = null, fs(e), ka = null, Gn = 0;
    var n = e.return;
    try {
      if (qv(
        t,
        n,
        e,
        l,
        At
      )) {
        Zt = 1, oi(
          t,
          Ye(l, t.current)
        ), Tt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw Tt = n, u;
      Zt = 1, oi(
        t,
        Ye(l, t.current)
      ), Tt = null;
      return;
    }
    e.flags & 32768 ? (xt || a === 1 ? t = !0 : ln || (At & 536870912) !== 0 ? t = !1 : (Zl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ie.current, a !== null && a.tag === 13 && (a.flags |= 16384))), bm(e, t)) : wi(e);
  }
  function wi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        bm(
          e,
          Zl
        );
        return;
      }
      t = e.return;
      var l = Vv(
        e.alternate,
        e,
        jl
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
  function bm(t, e) {
    do {
      var l = Zv(t.alternate, t);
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
  function xm(t, e, l, a, n, u, c, s, o, x, E, A) {
    t.cancelPendingCommit = null;
    do
      Ri();
    while (Qt !== 0);
    if ((Dt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Lt && (Tt = Lt = null, At = 0), Na = e, Fe = t, il = l, er = n, rm = a, tg(
        t,
        e,
        l,
        c,
        s,
        o,
        A
      );
    }
  }
  function tg(t, e, l, a, n, u, c) {
    var s = e.lanes | e.childLanes;
    if (tr = s, s |= Yc, M0(
      t,
      l,
      s,
      a,
      n,
      u
    ), un = null, (l & 335544064) === l ? (cn = zv(t), a = 10262) : (cn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ig(ju, function() {
      return cr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), bi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, n = ot.p, ot.p = 2, u = Dt, Dt |= 4;
      try {
        Kv(t, e, l);
      } finally {
        Dt = u, ot.p = n, $.T = a;
      }
    }
    Qt = 1, bi ? nn = Mg(
      c,
      t.containerInfo,
      cn,
      nr,
      ur,
      lg,
      ir,
      cr,
      eg
    ) : (nr(), ur(), ir());
  }
  function eg(t) {
    if (Qt !== 0) {
      var e = Fe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function lg() {
    Qt === 3 && (Qt = 0, lm(Na, Fe), Qt = 4);
  }
  function nr() {
    if (Qt === 1) {
      Qt = 0;
      var t = Fe, e = Na, l = il, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var n = ot.p;
        ot.p = 2;
        var u = Dt;
        Dt |= 4;
        try {
          Pn = ji = !1, tm(e, t, l), l = br;
          var c = Wf(t.containerInfo), s = l.focusedElem, o = l.selectionRange;
          if (c !== s && s && s.ownerDocument && Ff(
            s.ownerDocument.documentElement,
            s
          )) {
            if (o !== null && wc(s)) {
              var x = o.start, E = o.end;
              if (E === void 0 && (E = x), "selectionStart" in s)
                s.selectionStart = x, s.selectionEnd = Math.min(
                  E,
                  s.value.length
                );
              else {
                var A = s.ownerDocument || document, p = A && A.defaultView || window;
                if (p.getSelection) {
                  var j = p.getSelection(), V = s.textContent.length, I = Math.min(o.start, V), bt = o.end === void 0 ? I : Math.min(o.end, V);
                  !j.extend && I > bt && (c = bt, bt = I, I = c);
                  var b = kf(
                    s,
                    I
                  ), v = kf(
                    s,
                    bt
                  );
                  if (b && v && (j.rangeCount !== 1 || j.anchorNode !== b.node || j.anchorOffset !== b.offset || j.focusNode !== v.node || j.focusOffset !== v.offset)) {
                    var S = A.createRange();
                    S.setStart(b.node, b.offset), j.removeAllRanges(), I > bt ? (j.addRange(S), j.extend(v.node, v.offset)) : (S.setEnd(v.node, v.offset), j.addRange(S));
                  }
                }
              }
            }
            for (A = [], j = s; j = j.parentNode; )
              j.nodeType === 1 && A.push({
                element: j,
                left: j.scrollLeft,
                top: j.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < A.length; s++) {
              var M = A[s];
              M.element.scrollLeft = M.left, M.element.scrollTop = M.top;
            }
          }
          pn = !!pr, br = pr = null;
        } finally {
          Dt = u, ot.p = n, $.T = a;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function ur() {
    if (Qt === 2) {
      Qt = 0;
      var t = Fe, e = Na, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = $.T, $.T = null;
        var a = ot.p;
        ot.p = 2;
        var n = Dt;
        Dt |= 4;
        try {
          kd(t, e.alternate, e);
        } finally {
          Dt = n, ot.p = a, $.T = l;
        }
      }
      Qt = 3;
    }
  }
  function ir() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = nn;
      nn = null, y0();
      var e = Fe, l = Na, a = il, n = rm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Qt = 5 : (Qt = 0, Na = Fe = null, Sm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Jl = null), vc(a), l = l.stateNode, Ne && typeof Ne.onCommitFiberRoot == "function")
        try {
          Ne.onCommitFiberRoot(
            jn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = $.T, u = ot.p, ot.p = 2, $.T = null;
        try {
          for (var c = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          $.T = l, ot.p = u;
        }
      }
      if (n = un, c = cn, cn = null, n !== null && (un = null, c === null && (c = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            c
          ), l !== void 0 && t.finished.finally(l);
      (il & 3) !== 0 && Ri(), cl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ci ? au++ : (au = 0, Ci = e) : (au = 0, Ci = null), nu(0);
    }
  }
  function Sm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yn(e)));
  }
  function Ri() {
    return nn !== null && (nn.skipTransition(), nn = null), nr(), ur(), ir(), cr();
  }
  function cr() {
    if (Qt !== 5) return !1;
    var t = Fe, e = tr;
    tr = 0;
    var l = vc(il), a = $.T, n = ot.p;
    try {
      ot.p = 32 > l ? 32 : l, $.T = null, l = er, er = null;
      var u = Fe, c = il;
      if (Qt = 0, Na = Fe = null, il = 0, (Dt & 6) !== 0) throw Error(f(331));
      var s = Dt;
      if (Dt |= 4, im(u.current), am(
        u,
        u.current,
        c,
        l
      ), Dt = s, nu(0, !1), Ne && typeof Ne.onPostCommitFiberRoot == "function")
        try {
          Ne.onPostCommitFiberRoot(jn, u);
        } catch {
        }
      return !0;
    } finally {
      ot.p = n, $.T = a, Sm(t, e);
    }
  }
  function jm(t, e, l) {
    e = Ye(l, e), e = Ts(t.stateNode, e, 2), t = Ll(t, e, 2), t !== null && (Tn(t, 2), cl(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      jm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          jm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Jl === null || !Jl.has(a))) {
            t = Ye(l, t), l = pd(2), a = Ll(e, l, 2), a !== null && (bd(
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
  function sr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Fv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Is = !0, n.add(l), t = ag.bind(null, t, e, l), e.then(t, t));
  }
  function ag(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Lt === t && (At & l) === l && ((Zt === 4 || Zt === 3 && (At & 62914560) === At && 300 > Te() - Ai) && (Dt & 2) === 0 ? rn(t, 0) : Mi |= l, an === At && (an = 0)), cl(t);
  }
  function Em(t, e) {
    e === 0 && (e = cf()), t = ra(t, e), t !== null && (Tn(t, e), cl(t));
  }
  function ng(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Em(t, l);
  }
  function ug(t, e) {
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
        throw Error(f(314));
    }
    a !== null && a.delete(e), Em(t, l);
  }
  function ig(t, e) {
    return oc(t, e);
  }
  var on = null, dn = null, rr = !1, Ui = !1, fr = !1, Fl = 0;
  function cl(t) {
    t !== dn && t.next === null && (dn === null ? on = dn = t : dn = dn.next = t), Ui = !0, rr || (rr = !0, sg());
  }
  function nu(t, e) {
    if (!fr && Ui) {
      fr = !0;
      do
        for (var l = !1, a = on; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - Me(42 | t) + 1) - 1, u &= n & ~(c & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Am(a, u));
          } else
            u = At, u = Mu(
              a,
              a === Lt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || En(a, u) || (l = !0, Am(a, u));
          a = a.next;
        }
      while (l);
      fr = !1;
    }
  }
  function cg() {
    Tm();
  }
  function Tm() {
    Ui = rr = !1;
    var t = 0;
    Fl !== 0 && bg() && (t = Fl);
    for (var e = Te(), l = null, a = on; a !== null; ) {
      var n = a.next, u = Nm(a, e);
      u === 0 ? (a.next = null, l === null ? on = n : l.next = n, n === null && (dn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ui = !0)), a = n;
    }
    Qt !== 0 && Qt !== 5 || nu(t), Fl !== 0 && (Fl = 0);
  }
  function Nm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - Me(u), s = 1 << c, o = n[c];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[c] = N0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Lt, l = At, l = Mu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && dc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || En(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && dc(a), vc(l)) {
        case 2:
        case 8:
          l = af;
          break;
        case 32:
          l = ju;
          break;
        case 268435456:
          l = nf;
          break;
        default:
          l = ju;
      }
      return a = Mm.bind(null, t), l = oc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && dc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Mm(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ri() && t.callbackNode !== l)
      return null;
    var a = At;
    return a = Mu(
      t,
      t === Lt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (om(t, a, e), Nm(t, Te()), t.callbackNode != null && t.callbackNode === l ? Mm.bind(null, t) : null);
  }
  function Am(t, e) {
    if (Ri()) return null;
    om(t, e, !0);
  }
  function sg() {
    Sg(function() {
      (Dt & 6) !== 0 ? oc(
        lf,
        cg
      ) : Tm();
    });
  }
  function or() {
    if (Fl === 0) {
      var t = va;
      t === 0 && (t = Eu, Eu <<= 1, (Eu & 261888) === 0 && (Eu = 256)), Fl = t;
    }
    return Fl;
  }
  function zm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : _u(t);
  }
  function rg(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = zm(
        (n[pe] || null).action
      ), c = a.submitter;
      c && (e = (e = c[pe] || null) ? zm(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var s = new Uu(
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
                if (Fl !== 0) {
                  var o = new FormData(n, c);
                  bs(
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
                typeof u == "function" && (s.preventDefault(), o = new FormData(n, c), bs(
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
  for (var dr = 0; dr < Bc.length; dr++) {
    var mr = Bc[dr], fg = mr.toLowerCase(), og = mr[0].toUpperCase() + mr.slice(1);
    Ze(
      fg,
      "on" + og
    );
  }
  Ze(Pf, "onAnimationEnd"), Ze(to, "onAnimationIteration"), Ze(eo, "onAnimationStart"), Ze("dblclick", "onDoubleClick"), Ze("focusin", "onFocus"), Ze("focusout", "onBlur"), Ze(xv, "onTransitionRun"), Ze(Sv, "onTransitionStart"), Ze(jv, "onTransitionCancel"), Ze(lo, "onTransitionEnd"), wa("onMouseEnter", ["mouseout", "mouseover"]), wa("onMouseLeave", ["mouseout", "mouseover"]), wa("onPointerEnter", ["pointerout", "pointerover"]), wa("onPointerLeave", ["pointerout", "pointerover"]), ia(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ia(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ia("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ia(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var uu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), dg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(uu)
  );
  function Om(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var s = a[c], o = s.instance, x = s.currentTarget;
            if (s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = x;
            try {
              u(n);
            } catch (E) {
              Yu(E);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (s = a[c], o = s.instance, x = s.currentTarget, s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = x;
            try {
              u(n);
            } catch (E) {
              Yu(E);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function Nt(t, e) {
    var l = e[mf];
    l === void 0 && (l = e[mf] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Cm(e, t, 2, !1), l.add(a));
  }
  function hr(t, e, l) {
    var a = 0;
    e && (a |= 4), Cm(
      l,
      t,
      a,
      e
    );
  }
  var Hi = "_reactListening" + Math.random().toString(36).slice(2);
  function vr(t) {
    if (!t[Hi]) {
      t[Hi] = !0, gf.forEach(function(l) {
        l !== "selectionchange" && (dg.has(l) || hr(l, !1, t), hr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Hi] || (e[Hi] = !0, hr("selectionchange", !1, e));
    }
  }
  function Cm(t, e, l, a) {
    switch (bh(e)) {
      case 2:
        var n = ny;
        break;
      case 8:
        n = uy;
        break;
      default:
        n = Ur;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Ec || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function gr(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; s !== null; ) {
            if (c = ua(s), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = c;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    Of(function() {
      var x = u, E = Sc(l), A = [];
      t: {
        var p = ao.get(t);
        if (p !== void 0) {
          var j = Uu, V = t;
          switch (t) {
            case "keypress":
              if (wu(l) === 0) break t;
            case "keydown":
            case "keyup":
              j = W0;
              break;
            case "focusin":
              V = "focus", j = Ac;
              break;
            case "focusout":
              V = "blur", j = Ac;
              break;
            case "beforeblur":
            case "afterblur":
              j = Ac;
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
              j = Df;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              j = Y0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              j = ev;
              break;
            case Pf:
            case to:
            case eo:
              j = G0;
              break;
            case lo:
              j = av;
              break;
            case "scroll":
            case "scrollend":
              j = H0;
              break;
            case "wheel":
              j = uv;
              break;
            case "copy":
            case "cut":
            case "paste":
              j = Q0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              j = Rf;
              break;
            case "submit":
              j = P0;
              break;
            case "toggle":
            case "beforetoggle":
              j = cv;
          }
          var I = (e & 4) !== 0, bt = !I && (t === "scroll" || t === "scrollend"), b = I ? p !== null ? p + "Capture" : null : p;
          I = [];
          for (var v = x, S; v !== null; ) {
            var M = v;
            if (S = M.stateNode, M = M.tag, M !== 5 && M !== 26 && M !== 27 || S === null || b === null || (M = An(v, b), M != null && I.push(
              iu(v, M, S)
            )), bt) break;
            v = v.return;
          }
          0 < I.length && (p = new j(
            p,
            V,
            null,
            l,
            E
          ), A.push({ event: p, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (j = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", j && l !== xc && (V = l.relatedTarget || l.fromElement) && (ua(V) || V[Ca]))
            break t;
          (p || j) && (V = E.window === E ? E : (j = E.ownerDocument) ? j.defaultView || j.parentWindow : window, p ? (j = l.relatedTarget || l.toElement, p = x, j = j ? ua(j) : null, j !== null && (bt = O(j), I = j.tag, j !== bt || I !== 5 && I !== 27 && I !== 6) && (j = null)) : (p = null, j = x), p !== j && (I = Df, M = "onMouseLeave", b = "onMouseEnter", v = "mouse", (t === "pointerout" || t === "pointerover") && (I = Rf, M = "onPointerLeave", b = "onPointerEnter", v = "pointer"), bt = p == null ? V : Mn(p), S = j == null ? V : Mn(j), V = new I(
            M,
            v + "leave",
            p,
            l,
            E
          ), V.target = bt, V.relatedTarget = S, M = null, ua(E) === x && (I = new I(
            b,
            v + "enter",
            j,
            l,
            E
          ), I.target = S, I.relatedTarget = bt, M = I), bt = M, I = p && j ? Ot(
            p,
            j,
            mg
          ) : null, p !== null && _m(
            A,
            V,
            p,
            I,
            !1
          ), j !== null && bt !== null && _m(
            A,
            bt,
            j,
            I,
            !0
          )));
        }
        t: {
          if (p = x ? Mn(x) : window, j = p.nodeName && p.nodeName.toLowerCase(), j === "select" || j === "input" && p.type === "file")
            var F = Xf;
          else if (qf(p))
            if (Qf)
              F = yv;
            else {
              F = vv;
              var zt = hv;
            }
          else
            j = p.nodeName, !j || j.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? x && bc(x.elementType) && (F = Xf) : F = gv;
          if (F && (F = F(t, x))) {
            Gf(
              A,
              F,
              l,
              E
            );
            break t;
          }
          zt && zt(t, p, x);
        }
        switch (zt = x ? Mn(x) : window, t) {
          case "focusin":
            (qf(zt) || zt.contentEditable === "true") && (La = zt, Rc = x, Un = null);
            break;
          case "focusout":
            Un = Rc = La = null;
            break;
          case "mousedown":
            Uc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Uc = !1, $f(A, l, E);
            break;
          case "selectionchange":
            if (bv) break;
          case "keydown":
          case "keyup":
            $f(A, l, E);
        }
        var st;
        if (Oc)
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
          Ya ? Yf(t, l) && (dt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (dt = "onCompositionStart");
        dt && (Uf && l.locale !== "ko" && (Ya || dt !== "onCompositionStart" ? dt === "onCompositionEnd" && Ya && (st = Cf()) : (Cl = E, Tc = "value" in Cl ? Cl.value : Cl.textContent, Ya = !0)), zt = Bi(x, dt), 0 < zt.length && (dt = new wf(
          dt,
          t,
          null,
          l,
          E
        ), A.push({ event: dt, listeners: zt }), st ? dt.data = st : (st = Lf(l), st !== null && (dt.data = st)))), (st = rv ? fv(t, l) : ov(t, l)) && (dt = Bi(x, "onBeforeInput"), 0 < dt.length && (zt = new wf(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          E
        ), A.push({
          event: zt,
          listeners: dt
        }), zt.data = st)), rg(
          A,
          t,
          x,
          l,
          E
        );
      }
      Om(A, e);
    });
  }
  function iu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Bi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = An(t, l), n != null && a.unshift(
        iu(t, n, u)
      ), n = An(t, e), n != null && a.push(
        iu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function mg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function _m(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a; ) {
      var s = l, o = s.alternate, x = s.stateNode;
      if (s = s.tag, o !== null && o === a) break;
      s !== 5 && s !== 26 && s !== 27 || x === null || (o = x, n ? (x = An(l, u), x != null && c.unshift(
        iu(l, x, o)
      )) : n || (x = An(l, u), x != null && c.push(
        iu(l, x, o)
      ))), l = l.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var hg = /\r\n?/g, vg = /\u0000|\uFFFD/g;
  function Dm(t) {
    return (typeof t == "string" ? t : "" + t).replace(hg, `
`).replace(vg, "");
  }
  function wm(t, e) {
    return e = Dm(e), Dm(t) === e;
  }
  function Ht(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ua(t, "" + a);
        else return;
        break;
      case "className":
        Cu(t, "class", a);
        break;
      case "tabIndex":
        Cu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Cu(t, l, a);
        break;
      case "style":
        Af(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Cu(t, "data", a);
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
        a = _u(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
        return;
      case "onScroll":
        a != null && Nt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Nt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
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
        Nt("beforetoggle", t), Nt("toggle", t), Ou(t, "popover", a);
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
        Ou(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = R0.get(l) || l, Ou(t, l, a);
        else return;
    }
    _t = !0;
  }
  function yr(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Af(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Nt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Nt("scrollend", t);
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
        if (!yf.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[pe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            _t = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Ou(t, l, a);
          }
        return;
    }
    _t = !0;
  }
  function re(t, e, l) {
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
        Nt("error", t), Nt("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Ht(t, e, u, c, l, null);
              }
          }
        n && Ht(t, e, "srcSet", l.srcSet, l, null), a && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        Nt("invalid", t);
        var s = u = c = n = null, o = null, x = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var E = l[a];
            if (E != null)
              switch (a) {
                case "name":
                  n = E;
                  break;
                case "type":
                  c = E;
                  break;
                case "checked":
                  o = E;
                  break;
                case "defaultChecked":
                  x = E;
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
                    throw Error(f(137, e));
                  break;
                default:
                  Ht(t, e, a, E, l, null);
              }
          }
        Ef(
          t,
          u,
          s,
          o,
          x,
          c,
          n,
          !1
        );
        return;
      case "select":
        Nt("invalid", t), a = c = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                a = s;
              default:
                Ht(t, e, n, s, l, null);
            }
        e = u, l = c, t.multiple = !!a, e != null ? Ra(t, !!a, e, !1) : l != null && Ra(t, !!a, l, !0);
        return;
      case "textarea":
        Nt("invalid", t), u = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (s = l[c], s != null))
            switch (c) {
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
                if (s != null) throw Error(f(91));
                break;
              default:
                Ht(t, e, c, s, l, null);
            }
        Nf(t, a, n, u);
        return;
      case "option":
        for (o in l)
          l.hasOwnProperty(o) && (a = l[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ht(t, e, o, a, l, null));
        return;
      case "dialog":
        Nt("beforetoggle", t), Nt("toggle", t), Nt("cancel", t), Nt("close", t);
        break;
      case "iframe":
      case "object":
        Nt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < uu.length; a++)
          Nt(uu[a], t);
        break;
      case "image":
        Nt("error", t), Nt("load", t);
        break;
      case "details":
        Nt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Nt("error", t), Nt("load", t);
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
        for (x in l)
          if (l.hasOwnProperty(x) && (a = l[x], a != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                Ht(t, e, x, a, l, null);
            }
        return;
      default:
        if (bc(e)) {
          for (E in l)
            l.hasOwnProperty(E) && (a = l[E], a !== void 0 && yr(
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
  var gg = {};
  function yg(t, e, l, a) {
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
        var n = null, u = null, c = null, s = null, o = null, x = null, E = null;
        for (j in l) {
          var A = l[j];
          if (l.hasOwnProperty(j) && A != null)
            switch (j) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = A;
              default:
                a.hasOwnProperty(j) || Ht(t, e, j, null, a, A);
            }
        }
        for (var p in a) {
          var j = a[p];
          if (A = l[p], a.hasOwnProperty(p) && (j != null || A != null))
            switch (p) {
              case "type":
                j !== A && (_t = !0), u = j;
                break;
              case "name":
                j !== A && (_t = !0), n = j;
                break;
              case "checked":
                j !== A && (_t = !0), x = j;
                break;
              case "defaultChecked":
                j !== A && (_t = !0), E = j;
                break;
              case "value":
                j !== A && (_t = !0), c = j;
                break;
              case "defaultValue":
                j !== A && (_t = !0), s = j;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(f(137, e));
                break;
              default:
                j !== A && Ht(
                  t,
                  e,
                  p,
                  j,
                  a,
                  A
                );
            }
        }
        yc(
          t,
          c,
          s,
          o,
          x,
          E,
          u,
          n
        );
        return;
      case "select":
        j = c = s = p = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                j = o;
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
                u !== o && (_t = !0), p = u;
                break;
              case "defaultValue":
                u !== o && (_t = !0), s = u;
                break;
              case "multiple":
                u !== o && (_t = !0), c = u;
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
        e = s, l = c, a = j, p != null ? Ra(t, !!l, p, !1) : !!a != !!l && (e != null ? Ra(t, !!l, e, !0) : Ra(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        j = p = null;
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
        for (c in a)
          if (n = a[c], u = l[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (_t = !0), p = n;
                break;
              case "defaultValue":
                n !== u && (_t = !0), j = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Ht(t, e, c, n, a, u);
            }
        Tf(t, p, j);
        return;
      case "option":
        for (var V in l)
          p = l[V], l.hasOwnProperty(V) && p != null && !a.hasOwnProperty(V) && (V === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            V,
            null,
            a,
            p
          ));
        for (o in a)
          p = a[o], j = l[o], a.hasOwnProperty(o) && p !== j && (p != null || j != null) && (o === "selected" ? (p !== j && (_t = !0), t.selected = p && typeof p != "function" && typeof p != "symbol") : Ht(
            t,
            e,
            o,
            p,
            a,
            j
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
          p = l[I], l.hasOwnProperty(I) && p != null && !a.hasOwnProperty(I) && Ht(t, e, I, null, a, p);
        for (x in a)
          if (p = a[x], j = l[x], a.hasOwnProperty(x) && p !== j && (p != null || j != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(f(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  x,
                  p,
                  a,
                  j
                );
            }
        return;
      default:
        if (bc(e)) {
          for (var bt in l)
            p = l[bt], l.hasOwnProperty(bt) && p !== void 0 && !a.hasOwnProperty(bt) && yr(
              t,
              e,
              bt,
              void 0,
              a,
              p
            );
          for (E in a)
            p = a[E], j = l[E], !a.hasOwnProperty(E) || p === j || p === void 0 && j === void 0 || yr(
              t,
              e,
              E,
              p,
              a,
              j
            );
          return;
        }
    }
    for (var b in l)
      p = l[b], l.hasOwnProperty(b) && p != null && !a.hasOwnProperty(b) && Ht(t, e, b, null, a, p);
    for (A in a)
      p = a[A], j = l[A], !a.hasOwnProperty(A) || p === j || p == null && j == null || Ht(t, e, A, p, a, j);
  }
  function Rm(t) {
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
  function pg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, s = n.duration;
        if (u && s && Rm(c)) {
          for (c = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], x = o.startTime;
            if (x > s) break;
            var E = o.transferSize, A = o.initiatorType;
            E && Rm(A) && (o = o.responseEnd, c += E * (o < s ? 1 : (s - x) / (o - x)));
          }
          if (--a, e += 8 * (u + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var pr = null, br = null;
  function cu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Um(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Hm(t, e) {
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
  function Bm(t, e, l, a) {
    return l = cu(
      l
    ).createElement(t), l[ne] = a, l[pe] = e, re(l, t, e), Pt(l), l;
  }
  function xr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Sr = null;
  function bg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Sr ? !1 : (Sr = t, !0) : (Sr = null, !1);
  }
  var jr = typeof setTimeout == "function" ? setTimeout : void 0, xg = typeof clearTimeout == "function" ? clearTimeout : void 0, Ym = typeof Promise == "function" ? Promise : void 0, Lm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jr, Sg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ym < "u" ? function(t) {
    return Ym.resolve(null).then(t).catch(jg);
  } : jr;
  function jg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Wl(t) {
    return t === "head";
  }
  function qm(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), bn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Cr(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Cr(l);
          for (var u = l.firstChild; u; ) {
            var c = u.nextSibling, s = u.nodeName;
            u[Nn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
          }
        } else
          l === "body" && Cr(t.ownerDocument.body);
      l = n;
    } while (l);
    bn(e);
  }
  function Gm(t, e) {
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
  function Xm(t, e, l) {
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
  function Qm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Eg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Er(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Eg(e, l, t);
  }
  function Tg(t) {
    return t.documentElement.clientHeight;
  }
  function Ng(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Mg(t, e, l, a, n, u, c, s, o) {
    var x = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var E = x.startViewTransition({
        update: function() {
          var p = x.defaultView, j = p.navigation && p.navigation.transition, V = x.fonts.status;
          a();
          var I = [];
          if (V === "loaded" && (Tg(x), x.fonts.status === "loading" && I.push(x.fonts.ready)), V = I.length, t !== null)
            for (var bt = t.suspenseyImages, b = 0, v = 0; v < bt.length; v++) {
              var S = bt[v];
              if (!S.complete) {
                var M = S.getBoundingClientRect();
                if (0 < M.bottom && 0 < M.right && M.top < p.innerHeight && M.left < p.innerWidth) {
                  if (b += fh(S), b > qi) {
                    I.length = V;
                    break;
                  }
                  S = new Promise(
                    Ng.bind(S)
                  ), I.push(S);
                }
              }
            }
          if (0 < I.length)
            return p = Promise.race([
              Promise.all(I),
              new Promise(function(F) {
                return setTimeout(F, 500);
              })
            ]).then(n, n), (j ? Promise.allSettled([j.finished, p]) : p).then(u, u);
          if (n(), j)
            return j.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      x.__reactViewTransition = E;
      var A = [];
      return E.ready.then(
        function() {
          for (var p = x.documentElement.getAnimations({
            subtree: !0
          }), j = 0; j < p.length; j++) {
            var V = p[j], I = V.effect, bt = I.pseudoElement;
            if (bt != null && bt.startsWith("::view-transition")) {
              A.push(V), V = I.getKeyframes();
              for (var b = bt = void 0, v = !0, S = 0; S < V.length; S++) {
                var M = V[S], F = M.width;
                if (bt === void 0) bt = F;
                else if (bt !== F) {
                  v = !1;
                  break;
                }
                if (F = M.height, b === void 0) b = F;
                else if (b !== F) {
                  v = !1;
                  break;
                }
                delete M.width, delete M.height, M.transform === "none" && delete M.transform;
              }
              v && bt !== void 0 && b !== void 0 && (I.setKeyframes(V), v = getComputedStyle(
                I.target,
                I.pseudoElement
              ), v.width !== bt || v.height !== b) && (v = V[0], v.width = bt, v.height = b, v = V[V.length - 1], v.width = bt, v.height = b, I.setKeyframes(V));
            }
          }
          c();
        },
        function(p) {
          x.__reactViewTransition === E && (x.__reactViewTransition = null);
          try {
            typeof p == "object" && p !== null && p.name === "InvalidStateError" && (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null), p !== null && o(p);
          } finally {
            a(), n(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var p = 0; p < A.length; p++)
          A[p].cancel();
        x.__reactViewTransition === E && (x.__reactViewTransition = null), s();
      }), E;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function Ma(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Ma.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : W({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Ma.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Ma.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Vm(t) {
    return {
      name: t,
      group: new Ma("group", t),
      imagePair: new Ma("image-pair", t),
      old: new Ma("old", t),
      new: new Ma("new", t)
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
      if (Km(u, t, e, l) === -1) {
        var c = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(o) {
          c.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, o) : e.handleEvent(o);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = mn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), m(
          this._fragmentFiber.child,
          !1,
          Ag,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Ag(t, e, l, a) {
    return ut(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Re.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Km(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = mn(n.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        zg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function zg(t, e, l, a) {
    return ut(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function mn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Zm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Km(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Zm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && Zm(u.optionsOrUseCapture) === a)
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
            mn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            mn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Re.prototype.focus = function(t) {
    m(
      this._fragmentFiber.child,
      !0,
      Jm,
      t,
      void 0,
      void 0
    );
  };
  function Jm(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), qg(t, e));
  }
  Re.prototype.focusLast = function(t) {
    var e = [];
    m(
      this._fragmentFiber.child,
      !0,
      Tr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Jm(e[l], t); l--) ;
  };
  function Tr(t, e) {
    return e.push(t), !1;
  }
  Re.prototype.blur = function() {
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = ut(t), t = cu(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      Og,
      t,
      void 0,
      void 0
    ));
  };
  function Og(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Re.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      Cg,
      t,
      void 0,
      void 0
    );
  };
  function Cg(t, e) {
    return t.tag === 6 || (t = ut(t), e.observe(t)), !1;
  }
  Re.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        _g,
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
  function _g(t, e) {
    return t.tag === 6 || (t = ut(t), e.unobserve(t)), !1;
  }
  var We = [], Nr = !1;
  function Dg(t, e, l) {
    We.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Nr || (Nr = !0, Gg(function() {
      Nr = !1;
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
      wg,
      t,
      void 0,
      void 0
    ), t;
  };
  function wg(t, e) {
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
      Tr,
      l,
      void 0,
      void 0
    );
    var a = ut(e);
    if (l.length === 0) {
      if (l = a, Q(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = Y(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = ut(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = ut(l[0]), n = ut(l[l.length - 1]);
    var u = Q(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || o || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Rg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Rg(t, e, l, a, n) {
    var u = ua(n);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Ot(
      l,
      u,
      rt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      nt,
      u,
      l
    ), u = g, g = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Ot(
      a,
      u,
      rt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      tt,
      u,
      a
    ), u = g, P = g = null, e = u !== null)), e) : !1;
  }
  function km(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Re.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    m(
      this._fragmentFiber.child,
      !1,
      Tr,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = Y(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || T(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = ut(a), km(t, l);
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
      n.tag === 6 ? (n = ut(n), km(n, l)) : ut(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Ug(t, e) {
    return t = ut(t), Fm(t, e), !1;
  }
  function Fm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Wm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          mn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var c = 0, s = 0; s < We.length; s++) {
        var o = We[s];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (We[c++] = o);
      }
      We.length = c, u.observe(t);
    }), Fm(t, e));
  }
  function Hg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          mn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? Dg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Mr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Mr(l), zu(l);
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
  function Bg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Nn])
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
  function Yg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function $m(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ar(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function zr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Lg(t, e) {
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
  var Or = null;
  function Im(t) {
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
  function Pm(t) {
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
  function qg(t, e) {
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
  function Gg(t) {
    Lm(function() {
      Lm(function(e) {
        return t(e);
      });
    });
  }
  function th(t, e, l) {
    switch (e = cu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function eh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, gg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), zu(t);
  }
  function Cr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    zu(t);
  }
  var Ve = /* @__PURE__ */ new Map(), lh = /* @__PURE__ */ new Set();
  function su(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var El = ot.d;
  ot.d = {
    f: Xg,
    r: Qg,
    D: Vg,
    C: Zg,
    L: Kg,
    m: Jg,
    X: Fg,
    S: kg,
    M: Wg
  };
  function Xg() {
    var t = El.f(), e = _i();
    return t || e;
  }
  function Qg(t) {
    var e = _a(t);
    e !== null && e.tag === 5 && e.type === "form" ? nd(e) : El.r(t);
  }
  var hn = typeof document > "u" ? null : document;
  function ah(t, e, l) {
    var a = hn;
    if (a && typeof e == "string" && e) {
      var n = He(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), lh.has(n) || (lh.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), re(e, "link", t), Pt(e), a.head.appendChild(e)));
    }
  }
  function Vg(t) {
    El.D(t), ah("dns-prefetch", t, null);
  }
  function Zg(t, e) {
    El.C(t, e), ah("preconnect", t, e);
  }
  function Kg(t, e, l) {
    El.L(t, e, l);
    var a = hn;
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
          u = vn(t);
          break;
        case "script":
          u = gn(t);
      }
      if (!(Ve.has(u) || (t = W(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ve.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(ru(u)) || e === "script" && a.querySelector(fu(u))))) {
        var c = a.createElement("link");
        re(c, "link", t), e === "style" && (c[Au] = !0, c.onload = c.onerror = function() {
          vf(c);
        }), Pt(c), a.head.appendChild(c);
      }
    }
  }
  function Jg(t, e) {
    El.m(t, e);
    var l = hn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + He(a) + '"][href="' + He(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = gn(t);
      }
      if (!Ve.has(u) && (t = W({ rel: "modulepreload", href: t }, e), Ve.set(u, t), l.querySelector(n) === null)) {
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
        a = l.createElement("link"), re(a, "link", t), Pt(a), l.head.appendChild(a);
      }
    }
  }
  function kg(t, e, l) {
    El.S(t, e, l);
    var a = hn;
    if (a && t) {
      var n = Da(a).hoistableStyles, u = vn(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if (c = a.querySelector(
          ru(u)
        ))
          s.loading = 5;
        else {
          t = W(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ve.get(u)) && _r(t, l);
          var o = c = a.createElement("link");
          Pt(o), re(o, "link", t), o._p = new Promise(function(x, E) {
            o.onload = x, o.onerror = E;
          }), o.addEventListener("load", function() {
            s.loading |= 1;
          }), o.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Yi(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: s
        }, n.set(u, c);
      }
    }
  }
  function Fg(t, e) {
    El.X(t, e);
    var l = hn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = gn(t), u = a.get(n);
      u || (u = l.querySelector(fu(n)), u || (t = W({ src: t, async: !0 }, e), (e = Ve.get(n)) && Dr(t, e), u = l.createElement("script"), Pt(u), re(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Wg(t, e) {
    El.M(t, e);
    var l = hn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = gn(t), u = a.get(n);
      u || (u = l.querySelector(fu(n)), u || (t = W({ src: t, async: !0, type: "module" }, e), (e = Ve.get(n)) && Dr(t, e), u = l.createElement("script"), Pt(u), re(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function nh(t, e, l, a) {
    var n = (n = ye.current) ? su(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = vn(l.href), e = Da(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = vn(l.href);
          var u = Da(
            n
          ).hoistableStyles, c = u.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = n.querySelector(
            ru(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Ve.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ve.set(t, u)), $g(
            n,
            t,
            u,
            c.state
          ))), e && a === null)
            throw Error(f(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = gn(l), e = Da(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function vn(t) {
    return 'href="' + He(t) + '"';
  }
  function ru(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function uh(t) {
    return W({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function $g(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Au] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Au] = !0, e.onload = e.onerror = vf.bind(null, e), re(e, "link", l), Pt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function gn(t) {
    return '[src="' + He(t) + '"]';
  }
  function fu(t) {
    return "script[async]" + t;
  }
  function ih(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + He(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Pt(a), a;
          var n = W({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Pt(a), re(a, "style", n), Yi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = vn(l.href);
          var u = t.querySelector(
            ru(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Pt(u), u;
          a = uh(l), (n = Ve.get(n)) && _r(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var c = u;
          return c._p = new Promise(function(s, o) {
            c.onload = s, c.onerror = o;
          }), re(u, "link", a), e.state.loading |= 4, Yi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = gn(l.src), (n = t.querySelector(
            fu(u)
          )) ? (e.instance = n, Pt(n), n) : (a = l, (n = Ve.get(u)) && (a = W({}, l), Dr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), re(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Yi(a, l.precedence, t));
    return e.instance;
  }
  function Yi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var s = a[c];
      if (s.dataset.precedence === e) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function _r(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Dr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Li = null;
  function ch(t, e, l) {
    if (Li === null) {
      var a = /* @__PURE__ */ new Map(), n = Li = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Li, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Nn] || u[ne] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var s = a.get(c);
        s ? s.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function wr(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ig(t, e, l) {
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
  function sh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function rh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function fh(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function oh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += fh(e), t.suspenseyImages.push(e)), t = ey.bind(t), e.decode().then(t, t));
  }
  function Pg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = vn(a.href), u = e.querySelector(
          ru(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ou.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Pt(u);
          return;
        }
        u = e.ownerDocument || e, a = uh(a), (n = Ve.get(n)) && _r(a, n), u = u.createElement("link"), Pt(u);
        var c = u;
        c._p = new Promise(function(s, o) {
          c.onload = s, c.onerror = o;
        }), re(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = ou.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var qi = 0;
  function ty(t, e) {
    return t.stylesheets && t.count === 0 && Xi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Xi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && qi === 0 && (qi = 62500 * pg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Xi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > qi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function dh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Xi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ou() {
    this.count--, dh(this);
  }
  function ey() {
    this.imgCount--, dh(this);
  }
  var Gi = null;
  function Xi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Gi = /* @__PURE__ */ new Map(), e.forEach(ly, t), Gi = null, ou.call(t));
  }
  function ly(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Gi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Gi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = e.instance, c = n.getAttribute("data-precedence"), u = l.get(c) || a, u === a && l.set(null, n), l.set(c, n), this.count++, a = ou.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var yn = {
    $$typeof: it,
    Provider: null,
    Consumer: null,
    _currentValue: ge,
    _currentValue2: ge,
    _threadCount: 0
  };
  function ay(t, e, l, a, n, u, c, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = mc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mc(0), this.hiddenUpdates = mc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mh(t, e, l, a, n, u, c, s, o, x, E, A) {
    return t = new ay(
      t,
      e,
      l,
      c,
      o,
      x,
      E,
      A,
      s
    ), e = 1, u === !0 && (e |= 24), u = be(3, null, null, e), t.current = u, u.stateNode = t, e = kc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Ic(u), t;
  }
  function hh(t) {
    return t ? (t = Xa, t) : Xa;
  }
  function vh(t, e, l, a, n, u) {
    n = hh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Yl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ll(t, a, e), l !== null && (Ee(l, t, e), Xn(l, t, e));
  }
  function gh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Rr(t, e) {
    gh(t, e), (t = t.alternate) && gh(t, e);
  }
  function yh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ra(t, 67108864);
      e !== null && Ee(e, t, 67108864), Rr(t, 67108864);
    }
  }
  function ph(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = we();
      e = hc(e);
      var l = ra(t, e);
      l !== null && Ee(l, t, e), Rr(t, e);
    }
  }
  var pn = !0;
  function ny(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = ot.p;
    try {
      ot.p = 2, Ur(t, e, l, a);
    } finally {
      ot.p = u, $.T = n;
    }
  }
  function uy(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = ot.p;
    try {
      ot.p = 8, Ur(t, e, l, a);
    } finally {
      ot.p = u, $.T = n;
    }
  }
  function Ur(t, e, l, a) {
    if (pn) {
      var n = Hr(a);
      if (n === null)
        gr(
          t,
          e,
          a,
          Qi,
          l
        ), xh(t, a);
      else if (cy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (xh(t, a), e & 4 && -1 < iy.indexOf(t)) {
        for (; n !== null; ) {
          var u = _a(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = na(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - Me(c);
                      s.entanglements[1] |= o, c &= ~o;
                    }
                    cl(u), (Dt & 6) === 0 && (zi = Te() + 500, nu(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = ra(u, 2), s !== null && Ee(s, u, 2), _i(), Rr(u, 2);
            }
          if (u = Hr(a), u === null && gr(
            t,
            e,
            a,
            Qi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        gr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Hr(t) {
    return t = Sc(t), Br(t);
  }
  var Qi = null;
  function Br(t) {
    if (Qi = null, t = ua(t), t !== null) {
      var e = O(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = q(e), t !== null) return t;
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
    return Qi = t, null;
  }
  function bh(t) {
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
        switch (p0()) {
          case lf:
            return 2;
          case af:
            return 8;
          case ju:
          case b0:
            return 32;
          case nf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Yr = !1, $l = null, Il = null, Pl = null, du = /* @__PURE__ */ new Map(), mu = /* @__PURE__ */ new Map(), ta = [], iy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function xh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        $l = null;
        break;
      case "dragenter":
      case "dragleave":
        Il = null;
        break;
      case "mouseover":
      case "mouseout":
        Pl = null;
        break;
      case "pointerover":
      case "pointerout":
        du.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mu.delete(e.pointerId);
    }
  }
  function hu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = _a(e), e !== null && yh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function cy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return $l = hu(
          $l,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Il = hu(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Pl = hu(
          Pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return du.set(
          u,
          hu(
            du.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, mu.set(
          u,
          hu(
            mu.get(u) || null,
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
  function Sh(t) {
    var e = ua(t.target);
    if (e !== null) {
      var l = O(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = q(l), e !== null) {
            t.blockedOn = e, df(t.priority, function() {
              ph(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = B(l), e !== null) {
            t.blockedOn = e, df(t.priority, function() {
              ph(l);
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
  function Vi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Hr(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        xc = a, l.target.dispatchEvent(a), xc = null;
      } else
        return e = _a(l), e !== null && yh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function jh(t, e, l) {
    Vi(t) && l.delete(e);
  }
  function sy() {
    Yr = !1, $l !== null && Vi($l) && ($l = null), Il !== null && Vi(Il) && (Il = null), Pl !== null && Vi(Pl) && (Pl = null), du.forEach(jh), mu.forEach(jh);
  }
  function Zi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Yr || (Yr = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      sy
    )));
  }
  var Ki = null;
  function Eh(t) {
    Ki !== t && (Ki = t, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Ki === t && (Ki = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Br(a || l) === null)
              continue;
            break;
          }
          var u = _a(l);
          u !== null && (t.splice(e, 3), e -= 3, bs(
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
  function bn(t) {
    function e(o) {
      return Zi(o, t);
    }
    $l !== null && Zi($l, t), Il !== null && Zi(Il, t), Pl !== null && Zi(Pl, t), du.forEach(e), mu.forEach(e);
    for (var l = 0; l < ta.length; l++) {
      var a = ta[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ta.length && (l = ta[0], l.blockedOn === null); )
      Sh(l), l.blockedOn === null && ta.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], c = n[pe] || null;
        if (typeof u == "function")
          c || Eh(l);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[pe] || null)
              s = c.formAction;
            else if (Br(n) !== null) continue;
          } else s = c.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), Eh(l);
        }
      }
  }
  function Th() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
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
  function Lr(t) {
    this._internalRoot = t;
  }
  Ji.prototype.render = Lr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, a = we();
    vh(l, a, t, e, null, null);
  }, Ji.prototype.unmount = Lr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      vh(t.current, 2, null, t, null, null), _i(), e[Ca] = null;
    }
  };
  function Ji(t) {
    this._internalRoot = t;
  }
  Ji.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = of();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ta.length && e !== 0 && e < ta[l].priority; l++) ;
      ta.splice(l, 0, t), l === 0 && Sh(t);
    }
  };
  var Nh = h.version;
  if (Nh !== "19.3.1")
    throw Error(
      f(
        527,
        Nh,
        "19.3.1"
      )
    );
  ot.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = U(e), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var ry = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ki = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ki.isDisabled && ki.supportsFiber)
      try {
        jn = ki.inject(
          ry
        ), Ne = ki;
      } catch {
      }
  }
  return gu.createRoot = function(t, e) {
    if (!N(t)) throw Error(f(299));
    var l = !1, a = "", n = hd, u = vd, c = gd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = mh(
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
      c,
      Th
    ), t[Ca] = e.current, vr(t), new Lr(e);
  }, gu.hydrateRoot = function(t, e, l) {
    if (!N(t)) throw Error(f(299));
    var a = !1, n = "", u = hd, c = vd, s = gd, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = mh(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      o,
      u,
      c,
      s,
      Th
    ), e.context = hh(null), l = e.current, a = we(), a = hc(a), n = Yl(a), n.callback = null, Ll(l, n, a), l = a, e.current.lanes = l, Tn(e, l), cl(e), t[Ca] = e.current, vr(t), new Ji(e);
  }, gu.version = "19.3.1", gu;
}
var Uh;
function py() {
  if (Uh) return Xr.exports;
  Uh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (h) {
        console.error(h);
      }
  }
  return r(), Xr.exports = yy(), Xr.exports;
}
var by = py();
const yu = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Hh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function xy({ paused: r }) {
  const h = w.useRef(null), y = w.useRef(null), [f, N] = w.useState(!1), [O, q] = w.useState(0);
  w.useEffect(() => {
    const C = new IntersectionObserver(
      (U) => {
        for (const z of U)
          z.isIntersecting && (z.target.classList.add("seen"), z.target === y.current && N(!0), C.unobserve(z.target));
      },
      { threshold: 0.15 }
    );
    return h.current?.querySelectorAll("section").forEach((U) => C.observe(U)), () => C.disconnect();
  }, []), w.useEffect(() => {
    const C = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (r || C) {
      q(yu.length);
      return;
    }
    if (!f) return;
    let U = 0;
    const z = window.setInterval(() => {
      U = Math.min(yu.length, U + 4), q(U), U >= yu.length && clearInterval(z);
    }, 32);
    return () => clearInterval(z);
  }, [f, r]);
  const B = O >= yu.length;
  return /* @__PURE__ */ i.jsx("section", { className: "guide", ref: h, "data-paused": r, children: /* @__PURE__ */ i.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ i.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((C) => /* @__PURE__ */ i.jsx("li", { children: C }, C)) }),
    /* @__PURE__ */ i.jsxs("section", { ref: y, className: "story-section", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "story-head", children: [
        /* @__PURE__ */ i.jsx("span", { className: "demo-badge", children: "Demo · Sample battle" }),
        /* @__PURE__ */ i.jsxs("h2", { children: [
          "Practice DSA, race a friend, ",
          /* @__PURE__ */ i.jsx("span", { children: "trade hints." })
        ] }),
        /* @__PURE__ */ i.jsx("p", { children: "Same problem, same clock. Watch a sample round play out from first keystroke to finish." })
      ] }),
      /* @__PURE__ */ i.jsxs(
        "div",
        {
          className: "story-stage",
          "data-active": f,
          "data-done": B,
          children: [
            /* @__PURE__ */ i.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ i.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                yu.slice(0, O),
                !B && !r && /* @__PURE__ */ i.jsx("span", { className: "caret-block" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "story-side", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "story-hint panel", children: [
                /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "2 · Hint in flight (Demo)" }),
                /* @__PURE__ */ i.jsxs("div", { className: "plane-lane", "aria-hidden": "true", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "You" }),
                  /* @__PURE__ */ i.jsx("div", { className: "plane-wire", children: /* @__PURE__ */ i.jsx(
                    "svg",
                    {
                      className: "paper-plane",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: /* @__PURE__ */ i.jsx(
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
                  /* @__PURE__ */ i.jsx("span", { children: "Akira" })
                ] }),
                /* @__PURE__ */ i.jsx("p", { className: "bubble", children: "Akira · Try keeping seen numbers in a map." })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "story-race panel", children: [
                /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "3 · Live race progress (Demo)" }),
                /* @__PURE__ */ i.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "You" }),
                  /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx("span", { className: "story-train lead", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ i.jsx(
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
                    /* @__PURE__ */ i.jsx(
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
                /* @__PURE__ */ i.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "Akira" }),
                  /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx("span", { className: "story-train", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ i.jsx(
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
                    /* @__PURE__ */ i.jsx(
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
      /* @__PURE__ */ i.jsxs("div", { className: "story-cta", children: [
        /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#battles", children: "Try a sample battle →" }),
        /* @__PURE__ */ i.jsx("a", { className: "action secondary", href: "#tournaments", children: "Explore tournaments" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "metro-section", children: [
      /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "25 original problems" }),
      /* @__PURE__ */ i.jsx("h2", { children: "Topics on the practice line" }),
      /* @__PURE__ */ i.jsx("p", { children: "Follow the metro line from fundamentals to dynamic programming. Every problem includes examples, constraints, and five-language starters." }),
      /* @__PURE__ */ i.jsx("div", { className: "metro-wrap", children: /* @__PURE__ */ i.jsxs(
        "svg",
        {
          className: "metro-map",
          viewBox: "0 0 860 220",
          role: "img",
          "aria-label": "Metro map of 8 DSA problem topics",
          children: [
            /* @__PURE__ */ i.jsx(
              "path",
              {
                className: "metro-line main",
                d: "M70 70 H770",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ i.jsx(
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
            Hh.map((C) => /* @__PURE__ */ i.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ i.jsx(
                "circle",
                {
                  cx: C.x,
                  cy: C.y,
                  r: "10",
                  className: "station-dot " + C.line
                }
              ),
              /* @__PURE__ */ i.jsx(
                "text",
                {
                  x: C.x,
                  y: C.y + (C.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: C.name
                }
              )
            ] }, C.name))
          ]
        }
      ) }),
      /* @__PURE__ */ i.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Hh.map((C) => /* @__PURE__ */ i.jsx("li", { children: /* @__PURE__ */ i.jsx("a", { href: "#problems", children: C.name }) }, C.name)) })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { children: [
      /* @__PURE__ */ i.jsx("h2", { children: "FAQ" }),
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
      ].map(([C, U]) => /* @__PURE__ */ i.jsxs("details", { children: [
        /* @__PURE__ */ i.jsx("summary", { children: C }),
        /* @__PURE__ */ i.jsx("p", { children: U })
      ] }, C))
    ] }),
    /* @__PURE__ */ i.jsxs("section", { children: [
      /* @__PURE__ */ i.jsx("h2", { children: "One problem closer." }),
      /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problems", children: "Start practicing →" })
    ] }),
    /* @__PURE__ */ i.jsxs("footer", { children: [
      /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ i.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ i.jsx(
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
function Sy(r, h, y) {
  const f = r.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let O = !1, q = !1, B, C, U = 0;
  const z = [0, 1].map((L) => Array.from({ length: L ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function m(L, ft) {
    const X = ft === 1;
    f.strokeStyle = X ? "#aadfff55" : "#86bfff33", f.lineWidth = X ? 1.7 : 1, f.beginPath();
    for (const [H, Z, Et] of z[ft]) {
      const K = (Z + L * ((X ? 750 : 330) + Et * 130)) % 1e3, it = H - K * 0.21, _ = (X ? 25 : 10) + Et * 9;
      f.moveTo(it, K), f.lineTo(it - _ * 0.21, K + _);
    }
    if (f.stroke(), f.lineWidth = 1, !!X)
      for (let H = 0; H < 16; H++) {
        const Z = (L * 2.8 + H * 0.731) % 1;
        if (Z > 0.56) continue;
        const Et = 154 + H * 67 % 352, K = 854 - (Et - 154) * 0.035;
        for (const it of [-1, 1]) Y(Et + it * Z * 12, K - 65 * Z * (0.56 - Z), 3, 2, "#c1eaff99");
      }
  }
  function T(L) {
    for (let ft = 0; ft < 26; ft++) {
      const X = 26 + ft % 5 * 7, H = L * 1.6 + ft * 3, Z = (ft * 173 + L * X) % 980, Et = (ft * 719 + L * X * 1.5) % 1760 + Math.sin(H) * 13 - 44, K = 2 + Math.abs(Math.cos(H)) * 6;
      Y(Et, Z, K, 4, "#ea7586bb"), Y(Et + 2, Z - 2, K * 0.6, 3, "#ffced3");
    }
  }
  let Q = -1;
  function Y(L, ft, X, H, Z) {
    f.fillStyle = Z, f.fillRect(Math.round(L), Math.round(ft), Math.round(X), Math.round(H));
  }
  function k(L, ft, X, H) {
    const Z = f.createRadialGradient(L, ft, 0, L, ft, X);
    Z.addColorStop(0, H), Z.addColorStop(1, "transparent"), f.fillStyle = Z, f.fillRect(L - X, ft - X, X * 2, X * 2);
  }
  function ut(L, ft, X, H, Z) {
    const Et = Math.floor(L * 12) % 6, K = Math.max(0, 1 - Math.abs(Z - Math.round(Z)) * 6), it = K * (2 - K) * 6, _ = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Et], R = "#080e21", J = "#8296b9", ct = "#253755";
    f.save(), f.translate(ft, X), f.scale(H / 34, H / 34), Y(-6, -1, 12, 1, "#0008"), f.translate(0, -it - (Et % 3 === 0 ? 1 : 0));
    function et(yt, vt, mt, d, D) {
      const at = Math.max(Math.abs(mt - yt), Math.abs(d - vt));
      for (let lt = 0; lt <= at; lt++) Y(yt + (mt - yt) * lt / at, vt + (d - vt) * lt / at, 3, 3, D);
    }
    for (const yt of [0, 2]) {
      const vt = _[yt], mt = Math.round(vt / 2) + 1, d = yt ? R : ct;
      et(-2, -8, mt, -6, d), et(mt, -6, vt, _[yt + 1] - 3, d), Y(vt, _[yt + 1] - 1, 4, 1, J);
    }
    et(-2, -9, 1, -13, R), et(1, -12, -6, -10, ct), Y(-3, -9, 6, 2, "#c23322"), Y(0, -18, 7, 6, R), Y(1, -19, 5, 1, J), Y(1, -16, 6, 2, "#f4a55c"), Y(4, -16, 2, 1, "white"), Y(-1, -13, 6, 2, "#ff492a");
    for (let yt = 0; yt < 13; yt++) {
      const vt = -13 - yt * 0.21 + Math.sin(L * 10 - yt * 0.6) * yt * 0.11;
      Y(-yt, vt, 1, 2, yt < 7 ? "#ff5531" : "#dc2814");
    }
    et(2, -11, 5, -9, ct), Y(6, -11, 2, 3, R), f.restore();
  }
  function g(L, ft) {
    const X = (L + 8) % 24, H = Math.floor((L + 8) / 24);
    h && X >= 6 && Q !== H && (Q = H, y(H));
    const Z = 3.04 - X * 0.19;
    if (Z < -1.65) return;
    const Et = (R) => 590 + 940 / Math.max(0.77, R), K = (R) => 710 + (R - 590) * 0.051, it = (R) => (R - 590) * 0.205;
    function _(R, J, ct, et, yt) {
      f.fillStyle = yt, f.beginPath(), f.moveTo(R, K(R) - it(R) * ct), f.lineTo(J, K(J) - it(J) * ct), f.lineTo(J, K(J) - it(J) * et), f.lineTo(R, K(R) - it(R) * et), f.closePath(), f.fill();
    }
    f.save(), f.beginPath(), f.rect(590, 440, 903, 330), f.clip(), f.globalAlpha = Math.min(1, X / 2);
    for (let R = 8; R >= 0; R--) {
      const J = Z + R * 0.31, ct = Et(J), et = Et(J + 0.305);
      if (et >= 1493) continue;
      const yt = (vt) => et + (ct - et) * vt;
      _(et, ct, 1, 0, ft ? "#acb9be" : "#475568"), _(et, ct, 1, 0.97, "#bec7ce"), _(et, ct, 0.94, 0.88, "#253040"), _(et, ct, 0.25, 0.18, "#ec4931"), _(et, ct, 0.1, 0, "#142331");
      for (let vt = 0; vt < 9; vt++) {
        const mt = yt((vt + 0.14) / 9), d = yt((vt + 0.92) / 9);
        vt % 3 === 0 && _(mt, d, 0.86, 0.12, "#273648"), _(mt, d, 0.78, 0.41, "#0c1625"), _(mt + 1, d - 1, 0.75, 0.44, ft ? "#485c74" : vt % 2 ? "#ffda98" : "#ffba77"), _(mt, d, 0.56, 0.53, "#533c4477"), _((mt + d) / 2, (mt + d) / 2 + 1, 0.77, 0.42, "#242733"), !ft && vt % 3 === 1 && _(mt + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (R === 0) {
        const vt = it(ct), mt = vt * 0.72, d = K(ct) - vt;
        Y(ct, d, mt, vt, "#253340"), Y(ct + 2, d + 3, mt - 4, vt * 0.69, "#080f1c"), Y(ct + mt * 0.21, d + vt * 0.065, mt * 0.58, vt * 0.067, "#fa603f"), Y(ct, d + vt * 0.73, mt, vt * 0.09, "#fa4425");
        for (const D of [0.07, 0.57])
          Y(ct + D * mt, d + vt * 0.2, mt * 0.36, vt * 0.37, "#18283b"), Y(ct + D * mt, d + vt * 0.7, mt * 0.24, vt * 0.09, "#fff1cf"), k(ct + (D + 0.12) * mt, d + vt * 0.75, mt * 0.38, "#ff9556cc");
      }
    }
    if (h) {
      const R = 4.25 - X * 0.31, J = Et(Z + R * 0.31);
      R > 0 && J < 1470 && ut(L, J, K(J) - it(J), it(J), R);
    }
    f.restore();
  }
  function P(L, ft) {
    if (ft) return;
    const X = 520 + (L + 6) % 27 * 34, H = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      f.save(), f.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let Z = 0; Z < 12; Z++) Y(X - 9 - Z * 5, H + 2 + Z * 0.8, 5, 1, "#d2e5ff" + (85 - Z * 6).toString(16).padStart(2, "0"));
      Y(X - 10, H, 21, 3, "#111e32"), Y(X - 9, H - 4, 3, 5, "#111e32"), Y(X - 3, H - 3, 5, 9, "#111e32"), Y(X + 9, H, 3, 2, "#ffeed5"), L % 1.8 < 0.24 && (Y(X - 10, H - 5, 3, 3, "#ff5037"), k(X - 9, H - 4, 12, "#ff5037bb")), f.restore();
    }
  }
  function nt(L) {
    const ft = document.documentElement.dataset.theme === "light";
    f.clearRect(0, 0, 1672, 941), h && P(L, ft), ft || m(L, 0), g(L, ft);
    for (let X = 0; X < 17; X++) {
      const H = 739 + Math.sin(X * 0.27 - L * 3) * X * 0.42;
      Y(208 - X * 2, H, 2, 12 - X * 0.6, ft ? "#cc2716" : "#b92114"), Y(208 - X * 2, H, 2, 2, "#ff4627");
    }
    if (ft) {
      T(L);
      for (let X = 0; X < 5; X++) {
        const H = (L * 38 + 710 + X * 25) % 1800, Z = 145 + Math.abs(X - 2) * 12, Et = Math.sin(L * 6 + X) * 6;
        f.strokeStyle = "#2f4567", f.lineWidth = 2, f.beginPath(), f.moveTo(H - 8, Z + Et), f.lineTo(H, Z), f.lineTo(H + 8, Z + Et), f.stroke(), f.lineWidth = 1;
      }
    } else {
      f.globalAlpha = 0.68 + 0.23 * Math.sin(L * 2.4) + 0.08 * Math.sin(L * 13), k(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const H = 745 + X * 76, Z = 741 + (H - 745) * 0.082;
        f.globalAlpha = 0.25 + 0.2 * Math.sin(L * 3 + X * 1.7), Y(H, Z, 7, 5, "#ffc496"), Y(H - 2, Z + 8, 11, 2, "#ff835c");
      }
      f.globalAlpha = 0.45 + 0.3 * Math.cos(L * 2.3), k(307, 627, 32, "#ff472f"), k(1233, 29, 18, "#ff4828"), f.globalAlpha = 1, m(L, 1);
    }
  }
  function tt(L) {
    L - C >= 30 && (U += Math.min(L - C, 90) / 1e3 * (h ? 1 : 0.5), C = L, nt(U)), B = requestAnimationFrame(tt);
  }
  function rt() {
    cancelAnimationFrame(B);
    const L = O || N.matches || !q || document.hidden;
    nt(U), C = performance.now(), L || (B = requestAnimationFrame(tt));
  }
  const Ot = new IntersectionObserver(([L]) => {
    q = L.isIntersecting, rt();
  });
  Ot.observe(r);
  const W = new MutationObserver(rt);
  return W.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", rt), N.addEventListener("change", rt), rt(), { pause(L) {
    O = L, rt();
  }, dispose() {
    cancelAnimationFrame(B), Ot.disconnect(), W.disconnect(), document.removeEventListener("visibilitychange", rt), N.removeEventListener("change", rt);
  } };
}
var jy = Wh();
function kr(r) {
  const h = (r % 24 + 24) % 24;
  return h >= 5 && h < 8 ? "sunrise" : h >= 8 && h < 17 ? "day" : h >= 17 && h < 19 ? "sunset" : "night";
}
function $h(r) {
  try {
    return localStorage.getItem("codekar:" + r);
  } catch {
    return null;
  }
}
const Wi = kr((/* @__PURE__ */ new Date()).getHours()), Ii = $h("theme");
let pu = Ii === "light" ? "light" : Ii === "dark" || Wi === "night" ? "dark" : "light", Ih = Ii === "light" ? Wi === "night" ? "day" : Wi : Ii === "dark" ? "night" : Wi;
const Fr = /* @__PURE__ */ new Set();
function Ph(r) {
  return Fr.add(r), () => Fr.delete(r);
}
function t0() {
  return w.useSyncExternalStore(Ph, () => pu);
}
function Ey() {
  return w.useSyncExternalStore(Ph, () => Ih);
}
function Ty() {
  const r = t0(), h = Ey(), [y, f] = w.useState(() => $h("dissolve") !== "false"), N = w.useRef(!1);
  w.useLayoutEffect(() => {
    document.documentElement.dataset.theme = r, document.documentElement.dataset.phase = h;
    try {
      localStorage.setItem("codekar:dissolve", String(y));
    } catch {
    }
  }, [r, h, y]);
  async function O(q) {
    if (N.current) return;
    const B = () => {
      pu = pu === "light" ? "dark" : "light", Ih = pu === "dark" ? "night" : kr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : kr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", pu);
      } catch {
      }
      Fr.forEach((z) => z());
    };
    if (!y || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      B();
      return;
    }
    N.current = !0;
    const C = Ny(q.getBoundingClientRect()), U = document.startViewTransition(() => jy.flushSync(B));
    try {
      await U.ready, document.documentElement.animate(C, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await U.finished;
      } finally {
        N.current = !1;
      }
    }
  }
  return [r, O, y, f];
}
function Ny(r) {
  const h = innerWidth, y = innerHeight, f = Math.max(18, Math.ceil(Math.max(h, y) / 52)), N = r.left + r.width / 2, O = r.top + r.height / 2, q = Math.hypot(Math.max(N, h - N), Math.max(O, y - O)), B = 26, C = Array.from(
    { length: Math.ceil(y / f) },
    (U, z) => Array.from({ length: Math.ceil(h / f) }, (m, T) => {
      const Q = Math.hypot(
        (T + 0.5) * f - N,
        (z + 0.5) * f - O
      );
      return Math.min(1, 0.74 * Q / q + 0.26 * Math.random());
    })
  );
  return Array.from({ length: B + 1 }, (U, z) => {
    let m = "M0 0Z";
    return C.forEach((T, Q) => {
      let Y = -1;
      for (let k = 0; k <= T.length; k++)
        k < T.length && T[k] <= z / B ? Y < 0 && (Y = k) : Y >= 0 && (m += "M" + Y * f + " " + Q * f + "H" + k * f + "v" + f + "H" + Y * f + "Z", Y = -1);
    }), { clipPath: 'path("' + m + '")', easing: "steps(1, end)" };
  });
}
const Bh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function e0({
  home: r,
  paused: h,
  toggle: y
}) {
  const f = t0(), N = w.useRef(null), O = w.useRef(null), [q, B] = w.useState(0), [C, U, z] = Bh[q % Bh.length];
  w.useEffect(() => {
    const T = Sy(N.current, r, B);
    return O.current = T, () => {
      T.dispose(), O.current = null;
    };
  }, [r]), w.useEffect(() => O.current?.pause(h), [h]);
  const m = h ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx(
        "img",
        {
          className: f === "light" ? "day" : "night",
          src: f === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      r && /* @__PURE__ */ i.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ i.jsx("canvas", { ref: N, id: "world", width: "1672", height: "941" })
    ] }),
    r && /* @__PURE__ */ i.jsx("a", { href: "#problem/" + C, className: "departure", children: /* @__PURE__ */ i.jsxs("span", { children: [
      "Next stop: ",
      U,
      " · ",
      z
    ] }, q) }),
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": m,
        title: m,
        onClick: y,
        children: h ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Yh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function My({ paused: r }) {
  const [h, y] = w.useState(0), [f, N] = w.useState(!1);
  return w.useEffect(() => {
    if (r) return;
    const O = matchMedia("(prefers-reduced-motion: reduce)");
    let q;
    const B = window.setInterval(() => {
      document.hidden || O.matches || (N(!0), q = window.setTimeout(() => {
        O.matches || y((C) => (C + 1) % Yh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(B), clearTimeout(q), N(!1);
    };
  }, [r]), /* @__PURE__ */ i.jsx("b", { id: "motivation", style: { opacity: f ? 0 : 1 }, children: Yh[h] });
}
let za = "", lc = "", Pr = 0, l0, a0;
function n0() {
  za && (ac(), window.dispatchEvent(new Event("signed-out")));
}
function Aa() {
  za && Date.now() >= Pr && n0();
}
function Ay(r) {
  try {
    const h = r.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: y } = JSON.parse(atob(h));
    if (Number.isSafeInteger(y) && y * 1e3 > Date.now()) return y * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function ac() {
  clearTimeout(l0), clearTimeout(a0), Pr = 0, za = "", lc = "";
}
async function Nl(r, h, y = !0, f = "") {
  y && Aa();
  const N = za, O = { Accept: "application/json, text/plain" };
  if (y) {
    if (!N) throw Error("Log in to continue.");
    O.Authorization = "Bearer " + N;
  }
  f && (O["X-Demo"] = f), h && (O["Content-Type"] = "application/json");
  let q;
  try {
    q = await fetch("/api/" + r, {
      method: h ? "POST" : "GET",
      body: JSON.stringify(h),
      headers: O,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(r === "arena" && h?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(r === "arena" ? "Local arena unavailable." : h && y ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (y && N !== za) throw Error("Session changed.");
  if (!q.ok)
    throw y && q.status === 401 && n0(), Error({
      400: "Check the fields and try again.",
      401: y ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[q.status] || "The server could not complete this request.");
  if (r === "auth/logout") return;
  if (h && r !== "auth/login" && r !== "arena") {
    if (q.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!q.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let B;
  try {
    B = await q.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (y && N !== za) throw Error("Session changed.");
  return B;
}
async function zy(r, h) {
  const y = await Nl("arena", r, !h, h);
  if (y.error) throw Error(y.error);
  return y;
}
async function u0(r, h, y = () => !0) {
  const f = await Nl("auth/login", { username: r, password: h }, !1);
  if (typeof f?.token != "string" || typeof f.username != "string" || !f.username)
    throw Error("Incomplete login response.");
  if (!y()) return;
  const N = Ay(f.token);
  ac(), Pr = N;
  const O = N - Date.now();
  l0 = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, O - 12e4)), a0 = setTimeout(Aa, O + 10), za = f.token, lc = f.username;
}
const i0 = (r) => Nl("auth/register", r, !1), c0 = () => Nl("auth/logout", {});
function nc(r) {
  if (!r) throw Error("Unexpected data from CodeKar. Try again.");
}
const s0 = (r) => Number.isSafeInteger(r) && r > 0, r0 = (r) => xu(r?.slug) && typeof r.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(r.difficulty);
async function Oy() {
  const r = await Nl("problems");
  return nc(Array.isArray(r) && r.every(r0)), r;
}
async function Cy() {
  const r = await Nl("users/me/submissions");
  return nc(Array.isArray(r) && r.every((h) => s0(h?.id) && typeof h.language == "string" && typeof h.verdict == "string")), r;
}
async function _y(r) {
  if (!s0(r)) throw Error("Invalid submission.");
  const h = await Nl("submissions/" + r);
  return nc(h?.id === r && xu(h.problemSlug) && typeof h.code == "string"), h;
}
function xu(r) {
  return typeof r == "string" && /^[a-z0-9-]{1,220}$/i.test(r);
}
async function Dy(r) {
  if (!xu(r)) throw Error("Invalid problem link.");
  const h = await Nl("problems/" + r);
  return nc(r0(h) && h.slug === r && typeof h.statement == "string"), h;
}
async function wy(r, h, y) {
  if (!xu(r)) throw Error("Invalid problem.");
  await Nl("problems/" + r + "/submissions", { language: h, code: y });
}
const Ry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: zy,
  checkExpiry: Aa,
  clearSession: ac,
  history: Cy,
  listProblems: Oy,
  login: u0,
  logout: c0,
  problem: Dy,
  register: i0,
  submission: _y,
  submit: wy,
  get username() {
    return lc;
  },
  validSlug: xu
}, Symbol.toStringTag, { value: "Module" })), $i = document.documentElement.dataset.preview === "true";
function Uy({ motion: r }) {
  return /* @__PURE__ */ i.jsxs("section", { className: r.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ i.jsx(e0, { home: !0, ...r }),
    /* @__PURE__ */ i.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(My, { paused: r.paused })
      ] }),
      /* @__PURE__ */ i.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ i.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ i.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: "hero-description", children: $i ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ i.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ i.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ i.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function Hy({
  signup: r,
  motion: h,
  notice: y,
  done: f
}) {
  const [N, O] = w.useState(!1), [q, B] = w.useState(!1), [C, U] = w.useState(y), z = w.useRef(!0);
  w.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function m(T) {
    if (T.preventDefault(), N || $i) return;
    const Q = Object.fromEntries(new FormData(T.currentTarget)), Y = String(Q.password);
    if (!Y.trim() || Y.length < 8 || Y.length > 24 || new TextEncoder().encode(Y).length > 72) {
      U(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), T.currentTarget.querySelector("#password")?.focus();
      return;
    }
    O(!0), U("");
    try {
      r ? await i0(Q) : await u0(Q.username, Y, () => z.current), z.current && f(r);
    } catch (k) {
      z.current && U(String(k));
    } finally {
      z.current && O(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ i.jsx(e0, { home: !1, ...h }),
    /* @__PURE__ */ i.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ i.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ i.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ i.jsx("h1", { id: "auth-title", children: r ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ i.jsx("p", { id: "intro", children: $i ? "Sign-in is unavailable on this preview. Continue as a guest." : r ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ i.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ i.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ i.jsxs("form", { onSubmit: m, method: "post", id: "credentials", children: [
        /* @__PURE__ */ i.jsxs("fieldset", { disabled: $i || N, children: [
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ i.jsx(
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
          r && /* @__PURE__ */ i.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ i.jsx(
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
          /* @__PURE__ */ i.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ i.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                id: "password",
                type: q ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: r ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => B(!q),
                "aria-label": q ? "Hide password" : "Show password",
                children: q ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : r ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ i.jsx("p", { role: "status", id: "auth-status", children: C })
      ] }),
      /* @__PURE__ */ i.jsx("span", { id: "prompt", children: r ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ i.jsx("a", { id: "switch", href: r ? "#login" : "#signup", children: r ? "Log in" : "Create account" }),
      /* @__PURE__ */ i.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const By = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Yy({
  page: r,
  session: h
}) {
  const [y, f] = w.useState(
    null
  ), [N, O, q, B] = Ty(), C = w.useRef(null), U = w.useRef(null), z = w.useRef(null), m = w.useRef(null), [T, Q] = w.useState({
    x: 0,
    visible: !1
  }), { username: Y, guest: k, onLogout: ut } = h, g = y === "profile" || y === "settings", P = r === "studio" ? "problems" : r, nt = () => f(null);
  return w.useEffect(nt, [r, Y]), w.useLayoutEffect(() => {
    const tt = U.current;
    if (!tt) return;
    const rt = () => {
      const W = tt.querySelector(
        'a[aria-current="page"]'
      );
      if (!W || tt.offsetParent === null) {
        Q((ft) => ft.visible ? { x: 0, visible: !1 } : ft);
        return;
      }
      const L = Math.round(W.offsetLeft + W.offsetWidth / 2);
      Q({ x: L, visible: !0 });
    };
    rt();
    const Ot = new ResizeObserver(rt);
    return Ot.observe(tt), () => Ot.disconnect();
  }, [P]), w.useEffect(() => {
    if (!y) return;
    function tt(W) {
      C.current?.contains(W.target) || nt();
    }
    function rt(W) {
      W.key === "Escape" && (nt(), (y === "mobile" ? z : m).current?.focus());
    }
    const Ot = matchMedia("(max-width: 1020px)");
    return Ot.addEventListener("change", nt), document.addEventListener("pointerdown", tt), document.addEventListener("focusin", tt), document.addEventListener("keydown", rt), () => {
      Ot.removeEventListener("change", nt), document.removeEventListener("pointerdown", tt), document.removeEventListener("focusin", tt), document.removeEventListener("keydown", rt);
    };
  }, [y]), /* @__PURE__ */ i.jsx("header", { className: "shell", children: /* @__PURE__ */ i.jsxs(
    "nav",
    {
      ref: C,
      "aria-label": "Main",
      onClick: (tt) => {
        tt.target instanceof Element && tt.target.closest("a") && nt();
      },
      children: [
        /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            ref: z,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": y === "mobile",
            onClick: () => f(y === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(
              "path",
              {
                d: y === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "div",
          {
            id: "destinations",
            ref: U,
            className: "links",
            "data-open": y === "mobile",
            children: [
              By.map(([tt, rt]) => /* @__PURE__ */ i.jsx(
                "a",
                {
                  href: "#" + tt,
                  "aria-current": P === tt ? "page" : void 0,
                  children: rt
                },
                tt
              )),
              /* @__PURE__ */ i.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": T.visible,
                  style: { transform: `translateX(${T.x}px)` },
                  children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                    /* @__PURE__ */ i.jsx(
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
                    /* @__PURE__ */ i.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "14", y: "4", width: "4", height: "2", fill: "var(--peach)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "19", y: "5", width: "3", height: "3", fill: "var(--signal)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "5", y: "9", width: "3", height: "2", fill: "var(--mute)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "14", y: "9", width: "3", height: "2", fill: "var(--mute)" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (tt) => {
                nt(), O(tt.currentTarget);
              },
              children: /* @__PURE__ */ i.jsxs(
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
                    /* @__PURE__ */ i.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ i.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ i.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ i.jsx(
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
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              ref: m,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (Y || "signed out"),
              "aria-expanded": g,
              "aria-controls": "profile-panel",
              onClick: () => f(g ? null : "profile"),
              children: [
                /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ i.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ i.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ i.jsx("span", { children: k ? "Guest" : Y || "Account" }),
                /* @__PURE__ */ i.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { id: "profile-panel", hidden: !g, children: [
            /* @__PURE__ */ i.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": r === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !Y && /* @__PURE__ */ i.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": y === "settings",
                onClick: () => f(y === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", children: y === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ i.jsxs("div", { id: "preferences", hidden: y !== "settings", children: [
              /* @__PURE__ */ i.jsxs("label", { children: [
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: q,
                    onChange: (tt) => B(tt.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ i.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!Y || k) && /* @__PURE__ */ i.jsx("a", { href: "#login", children: "Log in" }),
            !Y && /* @__PURE__ */ i.jsx("a", { href: "#signup", children: "Create account" }),
            Y && /* @__PURE__ */ i.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  nt(), ut();
                },
                children: k ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Lh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function Ly({
  trigger: r,
  paused: h
}) {
  const y = w.useRef(null);
  return w.useEffect(() => {
    if (!r || h) return;
    const f = matchMedia("(prefers-reduced-motion: reduce)");
    if (f.matches) return;
    const N = y.current;
    if (!N) return;
    const O = N.getContext("2d");
    if (!O) return;
    const q = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    q(), window.addEventListener("resize", q);
    const B = [], C = 5;
    for (let T = 0; T < C; T++) {
      const Q = N.width * (0.2 + 0.6 * Math.random()), Y = N.height * (0.18 + 0.35 * Math.random()), k = Lh[T % Lh.length];
      for (let ut = 0; ut < 24; ut++) {
        const g = Math.PI * 2 * ut / 24 + (Math.random() - 0.5) * 0.2, P = 2.2 + Math.random() * 4.2;
        B.push({
          x: Q,
          y: Y,
          vx: Math.cos(g) * P,
          vy: Math.sin(g) * P - 1,
          color: k,
          life: 1 + T * 0.14
        });
      }
    }
    let U = 0, z = performance.now();
    function m(T) {
      if (h || f.matches) {
        O.clearRect(0, 0, N.width, N.height);
        return;
      }
      const Q = Math.min(0.05, (T - z) / 1e3);
      z = T, O.clearRect(0, 0, N.width, N.height);
      let Y = !1;
      for (const k of B) {
        if (k.life > 1) {
          k.life -= Q, Y = !0;
          continue;
        }
        k.life <= 0 || (Y = !0, k.x += k.vx * 60 * Q, k.y += k.vy * 60 * Q, k.vy += 4.5 * Q, k.life -= Q * 0.72, O.globalAlpha = Math.max(0, Math.min(1, k.life)), O.fillStyle = k.color, O.fillRect(Math.round(k.x / 3) * 3, Math.round(k.y / 3) * 3, 4, 4));
      }
      O.globalAlpha = 1, Y ? U = requestAnimationFrame(m) : O.clearRect(0, 0, N.width, N.height);
    }
    return U = requestAnimationFrame(m), () => {
      cancelAnimationFrame(U), window.removeEventListener("resize", q), O.clearRect(0, 0, N.width, N.height);
    };
  }, [r, h]), !r || h ? null : /* @__PURE__ */ i.jsx(
    "canvas",
    {
      ref: y,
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
function bu({ label: r, title: h }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r }),
    /* @__PURE__ */ i.jsx("h1", { children: h })
  ] });
}
function qy({
  rows: r,
  guest: h,
  ready: y
}) {
  const [f, N] = w.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [O, q] = w.useState("Number"), B = w.useRef(null), C = r.map((m, T) => ({ ...m, n: T + 1 })).filter(
    (m) => m.title.toLowerCase().includes(f.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (T) => !f[T] || m[T] === f[T]
    )
  ), U = ["EASY", "MEDIUM", "HARD"];
  O === "Title" && C.sort((m, T) => m.title.localeCompare(T.title)), O === "Difficulty" && C.sort(
    (m, T) => U.indexOf(m.difficulty) - U.indexOf(T.difficulty)
  );
  const z = (m) => /* @__PURE__ */ i.jsx(i.Fragment, { children: ["topic", "difficulty", "status"].map((T) => /* @__PURE__ */ i.jsxs("fieldset", { disabled: T === "status" && !y, children: [
    /* @__PURE__ */ i.jsx("legend", { className: "capitalize font-bold", children: T }),
    ["", ...new Set(r.map((Q) => Q[T]))].map((Q) => /* @__PURE__ */ i.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "radio",
          name: m + T,
          checked: f[T] === Q,
          onChange: () => N({ ...f, [T]: Q })
        }
      ),
      Q || "All"
    ] }, Q))
  ] }, T)) });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("p", { children: h ? "Guest mode · Sample progress and ungraded attempts" : y ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    y && /* @__PURE__ */ i.jsxs("p", { className: "my-4", children: [
      r.filter((m) => m.status === "Solved").length,
      " / ",
      r.length,
      " ",
      "solved · ",
      r.filter((m) => m.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ i.jsx("aside", { className: "panel hidden lg:block self-start", children: z("desktop") }),
      /* @__PURE__ */ i.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search",
              "aria-label": "Search problems",
              value: f.query,
              onChange: (m) => N({ ...f, query: m.target.value })
            }
          ),
          /* @__PURE__ */ i.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: O,
              onChange: (m) => q(m.target.value),
              children: ["Number", "Title", "Difficulty"].map((m) => /* @__PURE__ */ i.jsx("option", { children: m }, m))
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => B.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: B, children: [
          /* @__PURE__ */ i.jsxs("button", { className: "action", onClick: () => B.current?.close(), children: [
            "Show ",
            C.length,
            " results"
          ] }),
          z("drawer")
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          C.length,
          " of ",
          r.length,
          " problems",
          Object.entries(f).map(
            ([m, T]) => T && /* @__PURE__ */ i.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...f, [m]: "" }),
                children: [
                  T,
                  " ×"
                ]
              },
              m
            )
          ),
          Object.values(f).some(Boolean) && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => N({ query: "", topic: "", difficulty: "", status: "" }),
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("table", { className: "w-full text-left", children: [
          /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("th", { "aria-label": "Status", children: "✓" }),
            /* @__PURE__ */ i.jsx("th", { children: "#" }),
            /* @__PURE__ */ i.jsx("th", { children: "Title" }),
            /* @__PURE__ */ i.jsx("th", { className: "hidden md:table-cell", children: "Topic" }),
            /* @__PURE__ */ i.jsx("th", { children: "Difficulty" })
          ] }) }),
          /* @__PURE__ */ i.jsx("tbody", { children: C.map((m) => /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("td", { "aria-label": m.status, title: m.status, children: m.status === "Solved" ? "✓" : m.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ i.jsx("td", { children: m.n }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("a", { href: "#problem/" + m.slug, children: m.title }),
              /* @__PURE__ */ i.jsx("small", { className: "block md:hidden", children: m.topic })
            ] }),
            /* @__PURE__ */ i.jsx("td", { className: "hidden md:table-cell", children: m.topic }),
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsx("span", { className: m.difficulty, children: m.difficulty }) })
          ] }, m.slug)) })
        ] }),
        !C.length && /* @__PURE__ */ i.jsx("p", { children: r.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Gy = (r, h, y) => "codekar:draft:" + JSON.stringify([r, h, y]), Pi = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, tc = /* @__PURE__ */ new Map();
function qh(r, h) {
  if (tc.has(r)) return tc.get(r);
  try {
    return localStorage.getItem(r) ?? h;
  } catch {
    return h;
  }
}
function Xy(r, h) {
  tc.set(r, h);
  try {
    return localStorage.setItem(r, h), tc.delete(r), !0;
  } catch {
    return !1;
  }
}
function f0({ api: r, slug: h }) {
  const [y, f] = w.useState(""), [N, O] = w.useState(""), [q, B] = w.useState(""), [C, U] = w.useState(), [z, m] = w.useState(), [T, Q] = w.useState(""), [Y, k] = w.useState(0);
  if (w.useEffect(() => {
    let g = !0;
    async function P() {
      const nt = (await r.history()).slice().sort((rt, Ot) => Ot.id - rt.id), tt = [];
      for (let rt = 0; rt < nt.length; rt += 4) {
        if (!g) return;
        const Ot = await Promise.all(
          nt.slice(rt, rt + 4).map(async (W) => W.problemSlug && W.code !== void 0 ? W : { ...W, ...await r.submission(W.id) })
        );
        tt.push(...Ot.filter((W) => !h || W.problemSlug === h)), g && tt.length && m([...tt]);
      }
      g && m(tt);
    }
    return P().catch((nt) => {
      g && Q(nt.message);
    }), () => {
      g = !1;
    };
  }, [r, h, Y]), T)
    return /* @__PURE__ */ i.jsxs("p", { role: "alert", children: [
      T,
      " ",
      /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            Q(""), k(Y + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ i.jsx("p", { role: "status", children: "Loading submissions…" });
  const ut = z.filter(
    (g) => (!y || g.language === y) && (!N || g.verdict === N) && g.problemSlug?.replaceAll("-", " ").toLowerCase().includes(q.trim().toLowerCase())
  );
  return /* @__PURE__ */ i.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !h && /* @__PURE__ */ i.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: q,
          onChange: (g) => B(g.target.value)
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: y,
          onChange: (g) => f(g.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((g) => g.language))].map((g) => /* @__PURE__ */ i.jsx("option", { value: g, children: Pi[g]?.[0] || g }, g))
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (g) => O(g.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(z.map((g) => g.verdict))].map((g) => /* @__PURE__ */ i.jsx("option", { children: g }, g))
          ]
        }
      )
    ] }),
    ut.length ? /* @__PURE__ */ i.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ i.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
        /* @__PURE__ */ i.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ i.jsx("th", { children: "Language" }),
        /* @__PURE__ */ i.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ i.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ i.jsx("tbody", { children: ut.map((g) => /* @__PURE__ */ i.jsxs(w.Fragment, { children: [
        /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": g.id === C,
              onClick: () => U(C === g.id ? void 0 : g.id),
              children: [
                "#",
                g.id,
                " ",
                g.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ i.jsx("td", { children: Pi[g.language]?.[0] || g.language }),
          /* @__PURE__ */ i.jsx("td", { children: g.verdict }),
          /* @__PURE__ */ i.jsx("td", { children: g.createdAt ? new Date(g.createdAt).toLocaleString() : "—" })
        ] }),
        g.id === C && /* @__PURE__ */ i.jsx("tr", { children: /* @__PURE__ */ i.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ i.jsx("a", { href: "#problem/" + g.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ i.jsx("pre", { children: g.code })
        ] }) })
      ] }, g.id)) })
    ] }) }) : /* @__PURE__ */ i.jsxs("p", { className: "empty-state", children: [
      z.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const la = {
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
}, Qy = {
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
}, Vy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Gh(r, h) {
  const { args: y } = la[r];
  if (h === "JS") return "function solve(" + y + `) {
    
}`;
  if (h === "PYTHON") return "def solve(" + y + `):
    pass`;
  const [f, ...N] = Qy[r], O = h === "JAVA", q = h === "C", B = Vy[h], C = y.split(", ").map((U, z) => {
    const m = N[z];
    return q && m === "array" ? "int *" + U + ", int length" : (B[m] || m) + " " + U;
  }).join(", ");
  return (O ? "public static " : "") + (B[f] || f) + " solve(" + C + `) {
    
}`;
}
let Xh;
function Zy() {
  return Xh ??= new Promise((r, h) => {
    const y = document.createElement("link");
    y.rel = "stylesheet", y.href = "assets/monaco.css", y.onload = () => r(), y.onerror = () => {
      Xh = void 0, y.remove(), h(Error("Styles unavailable"));
    }, document.head.append(y);
  });
}
function Ky(r) {
  const h = Math.floor(r / 60), y = r % 60;
  return String(h).padStart(2, "0") + ":" + String(y).padStart(2, "0");
}
function Jy({
  item: r,
  catalog: h = [],
  user: y,
  guest: f,
  api: N,
  children: O,
  submit: q
}) {
  const { slug: B } = r, [C, U] = w.useState(!1), [z, m] = w.useState(
    "code"
  ), [T, Q] = w.useState(44), [Y, k] = w.useState(62), [ut, g] = w.useState(!1), [P, nt] = w.useState("JS"), [tt, rt] = w.useState(
    "cases"
  ), [Ot, W] = w.useState(0), [L, ft] = w.useState(""), [X, H] = w.useState(!1), [Z, Et] = w.useState(0), [K, it] = w.useState(null), _ = w.useRef(null), R = w.useRef(0), J = Gy(f ? "guest" : "account:" + y, B, P), ct = () => Object.hasOwn(la, B) ? Gh(B, P) : "", [et, yt] = w.useState(() => qh(J, ct())), [vt, mt] = w.useState(
    f ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), d = w.useRef(et), D = w.useRef(null);
  w.useEffect(() => {
    const G = Object.hasOwn(la, B) ? Gh(B, P) : "", gt = qh(J, G);
    d.current = gt, yt(gt), D.current?.(gt);
  }, [J, B, P]), w.useEffect(() => {
    _.current?.focus({ preventScroll: !0 });
    let G = Date.now();
    const gt = () => {
      G = Date.now();
    }, Bt = ["keydown", "pointerdown", "wheel", "input"];
    Bt.forEach((ae) => document.addEventListener(ae, gt));
    const ye = setInterval(() => {
      !document.hidden && Date.now() - G < 6e4 && (R.current++, Et((ae) => ae + 1));
    }, 1e3);
    return () => {
      clearInterval(ye), Bt.forEach((ae) => document.removeEventListener(ae, gt));
    };
  }, []), w.useEffect(() => {
    if (!ut) return;
    const G = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    G.forEach((Bt) => Bt.inert = !0);
    const gt = (Bt) => {
      Bt.key === "Escape" && !Bt.defaultPrevented && g(!1);
    };
    return document.addEventListener("keydown", gt), () => {
      document.removeEventListener("keydown", gt), G.forEach((Bt) => Bt.inert = !1);
    };
  }, [ut]);
  const at = (G) => Q(Math.max(26, Math.min(62, Math.round(G)))), lt = (G) => k(Math.max(32, Math.min(78, Math.round(G)))), St = la[B], jt = St?.example || "", [Mt, $] = jt.includes(" → ") ? jt.split(" → ") : [jt, ""], ot = h.findIndex((G) => G.slug === B), ge = ot > 0 ? h[ot - 1] : null, Ml = ot >= 0 && ot < h.length - 1 ? h[ot + 1] : null;
  function Al(G) {
    d.current = G, yt(G), mt(
      Xy(J, G) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function Ue() {
    if (!et.trim() || et.length > 5e4)
      return rt("results"), m("result"), mt("Enter 1–50,000 characters.");
    const G = tt === "custom" && L.trim() ? L.trim() : Mt;
    if (tt === "custom" && L.trim())
      try {
        JSON.parse(L);
      } catch {
        return rt("results"), m("result"), mt("Custom input must be valid JSON.");
      }
    if (rt("results"), m("result"), f) {
      it({
        status: "preview",
        input: G || "—",
        output: "Preview: code isn't graded here",
        expected: $ || "—"
      }), mt("Preview: code isn't graded here.");
      return;
    }
    H(!0), mt("Running…");
    const gt = performance.now();
    try {
      const Bt = await q(et, P, R.current), ye = Math.max(1, Math.round(performance.now() - gt));
      R.current = 0;
      const ae = Bt.toUpperCase().includes("ACCEPTED"), sl = Bt.match(/(\d+)\s*\/\s*(\d+)/);
      it({
        status: ae ? "pass" : "fail",
        input: G || "—",
        output: Bt,
        expected: $ || "All tests pass",
        runtimeMs: ye,
        passedCount: sl ? Number(sl[1]) : void 0,
        totalCount: sl ? Number(sl[2]) : void 0
      }), mt(Bt);
    } catch (Bt) {
      it({
        status: "fail",
        input: G || "—",
        output: String(Bt),
        expected: $ || "—"
      }), mt(String(Bt));
    } finally {
      H(!1);
    }
  }
  async function $t() {
    if (!et.trim() || et.length > 5e4)
      return rt("results"), m("result"), mt("Enter 1–50,000 characters.");
    H(!0), rt("results"), m("result"), mt("Submitting…");
    const G = performance.now();
    try {
      const gt = await q(et, P, R.current), Bt = Math.max(1, Math.round(performance.now() - G));
      if (R.current = 0, U(!1), f)
        it({
          status: "preview",
          input: Mt || "—",
          output: "Preview: code isn't graded here",
          expected: $ || "—"
        });
      else {
        const ye = gt.toUpperCase().includes("ACCEPTED"), ae = gt.match(/(\d+)\s*\/\s*(\d+)/);
        it({
          status: ye ? "pass" : "fail",
          input: Mt || "—",
          output: gt,
          expected: $ || "All tests pass",
          runtimeMs: Bt,
          passedCount: ae ? Number(ae[1]) : void 0,
          totalCount: ae ? Number(ae[2]) : void 0
        });
      }
      mt(
        gt + (d.current !== et ? " Submitted the previous draft." : "")
      );
    } catch (gt) {
      mt(String(gt));
    } finally {
      H(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ i.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ i.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          ge ? /* @__PURE__ */ i.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + ge.slug,
              "aria-label": "Previous problem: " + ge.title,
              title: "Prev: " + ge.title,
              children: "←"
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          Ml ? /* @__PURE__ */ i.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Ml.slug,
              "aria-label": "Next problem: " + Ml.title,
              title: "Next: " + Ml.title,
              children: "→"
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "action secondary",
            id: "run",
            disabled: X,
            onClick: Ue,
            children: "Run"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: X,
            onClick: $t,
            children: f ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ i.jsx("span", { children: Ky(Z) }) })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([G, gt]) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": z === G,
        onClick: () => m(G),
        children: gt
      },
      G
    )) }),
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": z,
        style: {
          "--left": T + "%",
          "--editor-h": Y + "%"
        },
        children: [
          /* @__PURE__ */ i.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ i.jsx("div", { className: "tools compact-tabs", children: ["Description", "Submissions"].map((G, gt) => /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": C === !!gt,
                onClick: () => U(!!gt),
                children: G
              },
              G
            )) }),
            /* @__PURE__ */ i.jsx("h1", { ref: _, tabIndex: -1, id: "title", children: r.title }),
            C ? /* @__PURE__ */ i.jsx(f0, { api: N, slug: B }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ i.jsx("span", { className: r.difficulty, children: r.difficulty }),
                St?.topic && /* @__PURE__ */ i.jsx("span", { className: "topic-pill", children: St.topic }),
                /* @__PURE__ */ i.jsxs("span", { id: "limits", children: [
                  r.timeLimitMs,
                  " ms · ",
                  r.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("div", { id: "statement", children: r.statement }),
              r.examples && /* @__PURE__ */ i.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ i.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ i.jsx("pre", { children: r.examples })
              ] }),
              r.constraints && /* @__PURE__ */ i.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ i.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ i.jsx("pre", { children: r.constraints })
              ] }),
              jt && !r.examples && /* @__PURE__ */ i.jsxs("p", { id: "example", children: [
                "Example · ",
                jt
              ] })
            ] }),
            /* @__PURE__ */ i.jsx("div", { id: "match", children: O })
          ] }),
          /* @__PURE__ */ i.jsx(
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
                const gt = G.currentTarget.parentElement.getBoundingClientRect();
                at(100 * (G.clientX - gt.left) / gt.width);
              },
              onKeyDown: (G) => {
                ["ArrowLeft", "ArrowRight"].includes(G.key) && (G.preventDefault(), at(T + (G.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ i.jsx("section", { id: "editor", className: "panel" + (ut ? " full" : ""), children: /* @__PURE__ */ i.jsx(
              ky,
              {
                lang: P,
                language: nt,
                slug: B,
                full: ut,
                expand: g,
                busy: X,
                code: et,
                edit: Al,
                initial: ct,
                current: d,
                sync: D,
                notify: mt
              },
              P
            ) }),
            /* @__PURE__ */ i.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": Y,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
                onPointerMove: (G) => {
                  if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                  const gt = G.currentTarget.parentElement.getBoundingClientRect();
                  lt(100 * (G.clientY - gt.top) / gt.height);
                },
                onKeyDown: (G) => {
                  ["ArrowUp", "ArrowDown"].includes(G.key) && (G.preventDefault(), lt(Y + (G.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ i.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "tools compact-tabs", children: [
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "cases",
                    onClick: () => rt("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "custom",
                    onClick: () => rt("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "results",
                    onClick: () => rt("results"),
                    children: "Results"
                  }
                ),
                f && /* @__PURE__ */ i.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ i.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              tt === "cases" ? /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ i.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Ot === 0,
                    onClick: () => W(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: Mt || "—" })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: $ || "—" })
                  ] })
                ] })
              ] }) : tt === "custom" ? /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ i.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  St?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ i.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: L,
                    onChange: (G) => ft(G.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                K && /* @__PURE__ */ i.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ i.jsx("span", { className: "verdict-pill " + K.status, children: K.status === "pass" ? "Passed" : K.status === "fail" ? "Needs fix" : "Preview" }),
                  K.runtimeMs !== void 0 && /* @__PURE__ */ i.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    K.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ i.jsx("p", { id: "result", role: "status", children: vt }),
                !f && K?.totalCount !== void 0 && K.totalCount > 0 && /* @__PURE__ */ i.jsxs(
                  "div",
                  {
                    className: "signal-track",
                    "aria-label": `Test signals: ${K.passedCount ?? 0} of ${K.totalCount} passed`,
                    children: [
                      /* @__PURE__ */ i.jsx("span", { className: "signal-train", "aria-hidden": "true", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                        /* @__PURE__ */ i.jsx(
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
                        /* @__PURE__ */ i.jsx(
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
                      /* @__PURE__ */ i.jsx("div", { className: "signal-lamps", children: Array.from(
                        { length: K.totalCount },
                        (G, gt) => {
                          const Bt = gt < (K.passedCount ?? 0);
                          return /* @__PURE__ */ i.jsx(
                            "span",
                            {
                              className: Bt ? "signal-lamp pass" : "signal-lamp fail",
                              title: Bt ? `Test ${gt + 1}: passed` : `Test ${gt + 1}: failed`
                            },
                            gt
                          );
                        }
                      ) })
                    ]
                  }
                ),
                K && /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: K.input })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ i.jsx("pre", { children: K.output })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: K.expected })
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
function ky({
  lang: r,
  language: h,
  slug: y,
  full: f,
  expand: N,
  busy: O,
  code: q,
  edit: B,
  initial: C,
  current: U,
  sync: z,
  notify: m
}) {
  const [T, Q] = w.useState(!1), Y = w.useRef(null), k = w.useRef(null);
  w.useEffect(() => {
    let g = !0, P;
    const nt = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        nt
      ),
      Zy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([tt]) => {
      if (!g) return;
      const rt = tt.mount(
        Y.current,
        U.current,
        r,
        B,
        () => k.current?.click()
      );
      z.current = rt.set, P = rt.dispose, Q(!0);
    }).catch(() => {
      g && m("Basic editor active. Download and submit still work.");
    }), () => {
      g = !1, P?.();
    };
  }, []);
  const ut = Pi[r][1];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ i.jsx(
        "select",
        {
          id: "lang",
          disabled: O,
          "aria-label": "Programming language",
          value: r,
          onChange: (g) => h(g.target.value),
          children: Object.entries(Pi).map(([g, P]) => /* @__PURE__ */ i.jsx("option", { value: g, children: P[0] }, g))
        }
      ),
      /* @__PURE__ */ i.jsxs("span", { id: "filename", children: [
        "solution.",
        ut
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "icon-group", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Copy code",
            title: "Copy code",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(q), m("Code copied.");
              } catch {
                m("Clipboard unavailable. Copy manually.");
              }
            },
            children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i.jsx("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
              /* @__PURE__ */ i.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
            ] })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Reset to starter code",
            title: "Reset code",
            onClick: () => {
              confirm("Replace this draft with starter code?") && (B(C()), z.current?.(C()));
            },
            children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
              /* @__PURE__ */ i.jsx("path", { d: "M3 3v5h5" })
            ] })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            ref: k,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const g = document.createElement("a");
              g.download = y + "." + ut, g.href = URL.createObjectURL(
                new Blob([q], { type: "text/plain" })
              ), g.click(), setTimeout(() => URL.revokeObjectURL(g.href), 1e4);
            },
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": f ? "Exit fullscreen" : "Fullscreen editor",
            title: f ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": f,
            onClick: () => N(!f),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: f ? /* @__PURE__ */ i.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ i.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("div", { ref: Y, id: "monaco", hidden: !T }),
    /* @__PURE__ */ i.jsx(
      "textarea",
      {
        id: "source",
        hidden: T,
        "aria-label": "Solution",
        spellCheck: !1,
        value: q,
        maxLength: 5e4,
        onChange: (g) => B(g.target.value)
      }
    )
  ] });
}
function Qh({
  name: r,
  self: h,
  winner: y,
  sample: f
}) {
  return /* @__PURE__ */ i.jsxs("details", { children: [
    /* @__PURE__ */ i.jsxs("summary", { children: [
      r,
      h ? " (you)" : ""
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ i.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ i.jsx("strong", { children: r }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        f ? "Sample badges" : "Match badges",
        " ·",
        " ",
        y ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Vh({ count: r }) {
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${r} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((h) => /* @__PURE__ */ i.jsx(
          "span",
          {
            className: h < r ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: h < r ? "●" : "×"
          },
          h
        )),
        /* @__PURE__ */ i.jsxs("small", { children: [
          r,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function Zh({
  seconds: r,
  overtime: h
}) {
  const y = String(Math.floor(r / 60)).padStart(2, "0"), f = String(r % 60).padStart(2, "0");
  return /* @__PURE__ */ i.jsxs("div", { className: "flip-board", "aria-label": `Time left ${y}:${f}`, children: [
    h && /* @__PURE__ */ i.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ i.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: y[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: y[1] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: f[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: f[1] })
    ] })
  ] });
}
function Kh({ accent: r }) {
  return /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("rect", { x: "2", y: "2", width: "18", height: "7", rx: "1", fill: "currentColor" }),
    /* @__PURE__ */ i.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ i.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ i.jsx(
      "rect",
      {
        x: "14",
        y: "4",
        width: "4",
        height: "2",
        fill: r ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ i.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: r ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function Jh({
  room: r,
  request: h,
  update: y,
  compact: f
}) {
  const [N, O] = w.useState(""), [q, B] = w.useState(""), [C, U] = w.useState(!1), [z, m] = w.useState(!1), T = r.rounds.length - 1, Q = r.rounds.findLastIndex(
    (H) => H.some((Z) => Z.seat >= 0)
  ), [Y, k] = w.useState(null);
  w.useEffect(() => k(null), [T, r.code]);
  const ut = Y ?? Q, g = r.rounds[ut]?.find((H) => H.seat >= 0), P = Math.max(0, Math.ceil(((g?.end || 0) - r.now) / 1e3)), nt = g && !g.finished && T === ut, tt = g?.tickets ?? [3, 3], rt = g && g.seat >= 0 ? g.seat : 0, Ot = tt[rt] ?? 3;
  async function W(H) {
    if (!C) {
      U(!0);
      try {
        y(
          await h({
            action: "chat",
            room: r.code,
            round: ut,
            help: H,
            text: H ? "Could I get a hint?" : N
          })
        ), H || O((Z) => Z === N ? "" : Z), B("");
      } catch (Z) {
        B(String(Z));
      } finally {
        U(!1);
      }
    }
  }
  const L = g ? Math.max(4, ...g.scores) : 4, ft = (H) => g ? g.winner === g.players[H] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(g.scores[H] / L * 84) + 8)
  ) : 8, X = g && /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ i.jsx("h3", { children: nt ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ i.jsx(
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
    /* @__PURE__ */ i.jsxs("p", { className: "chat-subtitle", children: [
      r.sample ? "Simulated chat · " : "",
      nt ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      g.messages.length === 0 && /* @__PURE__ */ i.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      g.messages.map((H, Z) => /* @__PURE__ */ i.jsxs("p", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: H.from }),
        " ",
        H.help ? " · Hint request · " : " · ",
        H.text
      ] }, Z))
    ] }),
    /* @__PURE__ */ i.jsxs(
      "form",
      {
        onSubmit: (H) => {
          H.preventDefault(), N.trim() && W(!1);
        },
        children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: nt ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: N,
              onChange: (H) => O(H.target.value)
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ i.jsx("button", { className: "action", disabled: C || !N.trim(), children: "Send" }),
            nt && /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: C || Ot <= 0,
                onClick: (H) => {
                  H.detail < 2 && W(!0);
                },
                children: Ot <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    q && /* @__PURE__ */ i.jsx("p", { role: "alert", children: q })
  ] });
  return f && g ? /* @__PURE__ */ i.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: g.players.map((H, Z) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
        H,
        g.seat === Z ? " (you)" : "",
        " · ",
        g.scores[Z],
        " ·",
        " ",
        tt[Z] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ft(Z) + "%" },
          children: /* @__PURE__ */ i.jsx(Kh, { accent: g.seat === Z })
        }
      ) })
    ] }, H)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "match-strip-actions", children: [
      nt && /* @__PURE__ */ i.jsx(Zh, { seconds: P, overtime: g.overtime }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": z,
          onClick: () => m((H) => !H),
          children: [
            "Hint chat (",
            g.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ i.jsx("a", { href: r.size > 2 ? "#tournaments" : "#battles", children: r.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    z && /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X })
  ] }) : /* @__PURE__ */ i.jsxs("div", { className: "match", children: [
    !f && /* @__PURE__ */ i.jsx(
      bu,
      {
        label: (r.size > 2 ? "Tournament" : "1v1 battle") + " · " + (r.sample ? "Guest preview · Simulated opponent" : "Local room"),
        title: r.title || "Battle room"
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ i.jsxs("strong", { children: [
        r.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ i.jsx("code", { children: r.code })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
        g && /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": z,
            onClick: () => m((H) => !H),
            children: [
              nt ? "Hint chat" : "Discussion",
              " (",
              g.messages.length,
              ")"
            ]
          }
        ),
        !f && /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => y(null), children: "Leave view" })
      ] })
    ] }),
    g ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.finished && /* @__PURE__ */ i.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ i.jsx("h2", { children: r.champion ? r.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ i.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ i.jsx(
            Qh,
            {
              name: g.players[0],
              sample: !!r.sample,
              self: g.seat === 0,
              winner: g.winner === g.players[0]
            }
          ),
          /* @__PURE__ */ i.jsx(Vh, { count: tt[0] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            g.scores[0],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            g.tries[0],
            " ",
            g.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ i.jsx(
            Zh,
            {
              seconds: nt ? P : 0,
              overtime: g.overtime
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: nt ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ i.jsx(
            Qh,
            {
              name: g.players[1],
              sample: !!r.sample,
              self: g.seat === 1,
              winner: g.winner === g.players[1]
            }
          ),
          /* @__PURE__ */ i.jsx(Vh, { count: tt[1] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            g.scores[1],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            g.tries[1],
            " ",
            g.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: g.players.map((H, Z) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
          H,
          g.seat === Z ? " (you)" : "",
          " · ",
          g.scores[Z],
          " ",
          r.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ft(Z) + "%" },
            children: /* @__PURE__ */ i.jsx(Kh, { accent: g.seat === Z })
          }
        ) })
      ] }, H)) }),
      r.size > 2 && !f && r.rounds.map((H, Z) => /* @__PURE__ */ i.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ i.jsxs("h3", { children: [
          "Round ",
          Z + 1,
          " / ",
          Math.log2(r.size),
          " ·",
          " ",
          H.length === 1 ? "Final" : H.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        H.map((Et, K) => /* @__PURE__ */ i.jsxs("p", { children: [
          Et.players.join(" vs "),
          " ·",
          " ",
          Et.winner ? Et.winner + (H.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          Et.seat >= 0 && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => k(Z),
              "aria-pressed": ut === Z,
              children: "View round"
            }
          )
        ] }, K))
      ] }, Z)),
      nt && !f && /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problem/" + g.slug, children: "Solve problem →" }),
      z ? /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X }) : /* @__PURE__ */ i.jsx("section", { className: "panel match-chat-inline", children: X })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs("h2", { children: [
        "Waiting for players · ",
        r.players.length,
        "/",
        r.size
      ] }),
      /* @__PURE__ */ i.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ i.jsx("p", { children: r.players.join("  /  ") })
    ] })
  ] });
}
function Fy({
  tournament: r,
  request: h,
  catalog: y,
  stats: f,
  join: N,
  recent: O
}) {
  const [q, B] = w.useState(""), [C, U] = w.useState(!1);
  async function z(T) {
    U(!0), B("");
    try {
      N(await h({ action: "event", series: T }));
    } catch (Q) {
      B(String(Q));
    } finally {
      U(!1);
    }
  }
  async function m(T) {
    T.preventDefault();
    const Q = Object.fromEntries(new FormData(T.currentTarget));
    U(!0), B("");
    try {
      N(
        await h(
          Q.room ? { action: "join", room: String(Q.room).trim().toUpperCase() } : {
            ...Q,
            action: "create",
            size: Number(Q.size),
            minutes: Number(Q.minutes)
          }
        )
      );
    } catch (Y) {
      B(String(Y));
    } finally {
      U(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      bu,
      {
        label: (r ? "Knockout series" : "Head to head") + " · " + f.name,
        title: r ? "Tournaments" : "1v1 battles"
      }
    ),
    f.sample && /* @__PURE__ */ i.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ i.jsx("p", { children: r ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !r && /* @__PURE__ */ i.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "1. Create or join" }),
        /* @__PURE__ */ i.jsx("span", { children: "Start a room or enter a friend's code." })
      ] }),
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "2. Solve" }),
        /* @__PURE__ */ i.jsx("span", { children: "Race on the same problem and clock." })
      ] }),
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "3. Trade hints" }),
        /* @__PURE__ */ i.jsx("span", { children: "Ask for a nudge mid-match and compare after." })
      ] })
    ] }),
    !r && /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "action primary",
        disabled: C,
        onClick: () => z("quick"),
        children: f.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    r && /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        f.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        f.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: C,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: C,
            onClick: () => z("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: m, children: [
        /* @__PURE__ */ i.jsx("h2", { children: r ? "Host a private cup" : "Challenge a friend" }),
        r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "title",
                required: !0,
                maxLength: 50,
                placeholder: "Friday campus cup"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ i.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ i.jsx("option", { children: "4" }),
              /* @__PURE__ */ i.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ i.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ i.jsx("select", { name: "slug", children: y.filter((T) => Object.hasOwn(la, T.slug)).map((T) => /* @__PURE__ */ i.jsxs("option", { value: T.slug, children: [
            T.title,
            " · ",
            T.difficulty
          ] }, T.slug)) })
        ] }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ i.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((T) => /* @__PURE__ */ i.jsxs("option", { value: T, children: [
            T,
            " minutes"
          ] }, T)) })
        ] }),
        /* @__PURE__ */ i.jsx("button", { className: "action primary", disabled: C, children: "Create room →" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: m, children: [
          /* @__PURE__ */ i.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ i.jsx(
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
          /* @__PURE__ */ i.jsx("button", { className: "action", disabled: C, children: "Join room →" }),
          /* @__PURE__ */ i.jsx("p", { children: f.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ i.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ i.jsxs("p", { children: [
            f.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            r ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    q && /* @__PURE__ */ i.jsx("p", { role: "alert", children: q }),
    /* @__PURE__ */ i.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      f.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    O.some((T) => T.size > 2 === r) ? O.filter((T) => T.size > 2 === r).map((T) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: C,
        onClick: async () => {
          U(!0);
          try {
            N(await h({ action: "state", room: T.code }));
          } catch (Q) {
            B(String(Q));
          } finally {
            U(!1);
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
    )) : /* @__PURE__ */ i.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ i.jsx("h2", { children: f.sample ? "Sample standings" : "Standings" }),
    f.ranking.length ? f.ranking.map((T, Q) => /* @__PURE__ */ i.jsxs("div", { className: "timeRow", children: [
      "#",
      Q + 1,
      " ",
      T.name,
      /* @__PURE__ */ i.jsxs("span", { children: [
        T.wins,
        " wins"
      ] }),
      Q === 0 ? "Champion" : ""
    ] }, Q)) : /* @__PURE__ */ i.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Kr = (r) => Math.floor(r / 60) + "m " + Math.floor(r % 60) + "s", xn = (r) => new Date(r).toLocaleDateString("sv-SE"), Wy = (r, h) => h ? Math.round(100 * r / h) + "%" : "—", Jr = (r) => r.verdict === "ACCEPTED";
function $y({ stats: r, catalog: h }) {
  const y = r.attempts.filter((g) => g.verdict !== "SAVED"), f = new Set(y.filter(Jr).map((g) => g.slug)), N = new Set(y.map((g) => g.slug)), O = (g) => g.reduce((P, nt) => P + nt.seconds, 0), q = /* @__PURE__ */ new Date(), B = /* @__PURE__ */ new Map();
  for (const g of y) B.set(xn(g.at), (B.get(xn(g.at)) || 0) + 1);
  let C = 0;
  for (B.has(xn(q)) || q.setDate(q.getDate() - 1); B.has(xn(q)); )
    C++, q.setDate(q.getDate() - 1);
  const U = h.reduce((g, P) => {
    const nt = la[P.slug]?.topic || "Other";
    return (g[nt] ??= []).push(P), g;
  }, {}), z = Object.entries(U).map(([g, P]) => {
    const nt = y.filter((tt) => P.some((rt) => rt.slug === tt.slug));
    return {
      name: g,
      items: P,
      attempts: nt,
      rate: nt.filter(Jr).length / (nt.length || 1)
    };
  }), m = z.filter((g) => g.attempts.length && g.rate < 1).sort((g, P) => g.rate - P.rate)[0], T = /* @__PURE__ */ new Date(), Q = Array.from(
    { length: 14 },
    (g, P) => xn(
      new Date(T.getFullYear(), T.getMonth(), T.getDate() - 13 + P)
    )
  ), Y = (g) => Wy(g.filter(Jr).length, g.length), k = (g) => Y(
    y.filter((P) => Q.slice(g, g + 7).includes(xn(P.at)))
  ), ut = [
    ["Solved", f.size + " / " + h.length],
    ["Success rate", Y(y)],
    [
      "Avg. per problem",
      N.size ? Kr(O(y) / N.size) : "—"
    ],
    ["Active streak", C + (C === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(bu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      y.length ? y.length + (y.length === 1 ? " graded submission · " : " graded submissions · ") + Kr(O(y)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      r.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ut.map(([g, P]) => /* @__PURE__ */ i.jsxs("div", { children: [
      g,
      /* @__PURE__ */ i.jsx("strong", { children: P })
    ] }, g)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ i.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ i.jsx("div", { className: "bars", children: Q.map((g) => /* @__PURE__ */ i.jsxs("div", { title: g + " · " + (B.get(g) || 0), children: [
          /* @__PURE__ */ i.jsx("small", { children: B.get(g) || "" }),
          /* @__PURE__ */ i.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (B.get(g) || 0) / Math.max(1, ...B.values())
                )
              }
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: g.slice(-2) })
        ] }, g)) }),
        /* @__PURE__ */ i.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          k(0),
          " → latest 7 days",
          " ",
          k(7)
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Topic accuracy" }),
        z.map((g) => /* @__PURE__ */ i.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ i.jsx("span", { children: g.name }),
          /* @__PURE__ */ i.jsx("progress", { max: 1, value: g.rate }),
          Y(g.attempts)
        ] }, g.name)),
        m && /* @__PURE__ */ i.jsxs(
          "a",
          {
            href: "#problem/" + (m.items.find((g) => !f.has(g.slug)) || m.items[0]).slug,
            children: [
              "Review ",
              m.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ i.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ i.jsx("p", { children: [
      f.size && "First solve",
      C >= 3 && "Three-day streak",
      r.wins && "Match winner",
      r.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ i.jsx("h2", { children: "Time by problem" }),
    h.map((g) => /* @__PURE__ */ i.jsxs("a", { className: "timeRow", href: "#problem/" + g.slug, children: [
      g.title,
      /* @__PURE__ */ i.jsx("span", { children: f.has(g.slug) ? "Solved" : N.has(g.slug) ? "Attempted" : "Unsolved" }),
      Kr(O(y.filter((P) => P.slug === g.slug)))
    ] }, g.slug)),
    /* @__PURE__ */ i.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Iy = (r) => r.verdict === "ACCEPTED";
function Py({ stats: r, catalog: h }) {
  const y = r.custom || {}, [f, N] = w.useState(r.sample && y.name || r.name), [O, q] = w.useState(r.sample && y.icon || "byte"), B = new Set(r.attempts.filter(Iy).map((U) => U.slug)), C = [
    ["terminal", "First commit", "Submit a solution", r.attempts.length],
    ["mountain", "Summit", "Solve three problems", B.size >= 3],
    ["byte", "Duelist", "Win a match", r.wins],
    ["disk", "Cup holder", "Win a tournament", r.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      h.length && B.size === h.length
    ]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ i.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + O + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: f.trim() || "Guest" }),
        /* @__PURE__ */ i.jsxs("span", { children: [
          B.size,
          " solved · ",
          r.wins,
          " wins · ",
          r.cups,
          " ",
          r.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    r.sample && /* @__PURE__ */ i.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ i.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ i.jsx(
          "input",
          {
            maxLength: 22,
            value: f,
            onChange: (U) => {
              N(U.target.value), y.name = U.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((U) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + U,
          "aria-pressed": U === O,
          onClick: () => {
            q(U), y.icon = U;
          },
          children: /* @__PURE__ */ i.jsx("img", { alt: "", width: "26", src: "assets/" + U + ".svg" })
        },
        U
      ))
    ] }),
    /* @__PURE__ */ i.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ i.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ i.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ i.jsx("img", { src: "assets/" + O + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ i.jsx("strong", { children: f.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        r.sample ? "Sample badges · " : "",
        C.filter((U) => U[3]).map((U) => U[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ i.jsxs("h2", { children: [
      "Badge collection · ",
      C.filter((U) => U[3]).length,
      "/",
      C.length
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "awards", children: C.map(([U, z, m, T]) => /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + U + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: z }),
      /* @__PURE__ */ i.jsx("p", { children: m }),
      /* @__PURE__ */ i.jsx("strong", { children: T ? "Unlocked" : "Locked" })
    ] }, z)) }),
    /* @__PURE__ */ i.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function kh(r, { code: h, title: y, size: f, champion: N, finished: O }) {
  return [
    { code: h, title: y, size: f, champion: N, finished: O },
    ...r.filter((q) => q.code !== h)
  ].slice(0, 12);
}
const t1 = [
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
function e1(r) {
  const h = r.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(h) ? h : t1.find((y) => y === h) ?? "home";
}
let uc = "";
const aa = [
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
function o0() {
  uc = "Guest", r1(), Wr("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Wr("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Wr(r, h, y, f = !1) {
  Sn.unshift({
    id: Sn.length + 1,
    problemSlug: r,
    language: h,
    code: y,
    verdict: f ? "SAMPLE" : "GUEST",
    createdAt: f ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const l1 = async () => aa, a1 = (r) => aa.some((h) => h.slug === r);
async function d0(r) {
  const h = aa.find((y) => y.slug === r);
  if (!h) throw Error("This problem is unavailable in guest mode.");
  return h;
}
async function m0(r, h, y, f = "GUEST") {
  await d0(r), Wr(r, h, y), Sn[0].verdict = f;
}
const n1 = async () => Sn.slice(), u1 = async (r) => Sn.find((h) => h.id === r), i1 = () => {
}, c1 = async () => {
};
function $r() {
  uc = "", Sn = [], ec.clear(), Tl = null;
}
let Tl;
const ec = /* @__PURE__ */ new Map(), s1 = [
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
function r1() {
  ec.clear();
  const r = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((h, y) => ({
    slug: aa[h].slug,
    seconds: 180 + y * 34,
    at: Date.now() - (13 - y) * 864e5,
    verdict: h === 3 || y % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Tl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: r,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function h0(r, h, y) {
  r.rounds.push(Array.from({ length: h.length / 2 }, (f, N) => {
    const O = h.slice(N * 2, N * 2 + 2);
    return {
      players: O,
      seat: N ? -1 : 0,
      slug: y,
      end: Date.now() + r.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: N ? O[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: O[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Fh(r, h) {
  const y = r.rounds.at(-1), f = y[0];
  if (f.finished = !0, f.winner = f.players[h ? 0 : 1], h && y.length > 1) {
    const N = (aa.findIndex((O) => O.slug === f.slug) + 1) % aa.length;
    h0(r, y.map((O) => O.winner), aa[N].slug);
  } else
    r.finished = !0, r.champion = h ? "Guest" : f.winner, h && (Tl.wins++, r.size > 2 && Tl.cups++, Tl.ranking.find((N) => N.name === "Guest").wins++, Tl.ranking.sort((N, O) => O.wins - N.wins));
}
function f1(r) {
  if (r.action === "stats") return { ...structuredClone(Tl), custom: Tl.custom };
  let h = ec.get(r.room);
  if (r.action === "join" && !h && r.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(r.action) || r.action === "join" && !h) {
    const y = r.size || (r.series === "monthly" ? 8 : r.series === "weekly" ? 4 : 2), f = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, y), N = r.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    h = {
      sample: !0,
      size: y,
      code: N,
      players: f,
      title: r.title || (y === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (r.minutes || 15) * 6e4
    }, h0(h, f, r.slug || "mirror-check"), ec.set(N, h);
  }
  if (h && !h.finished && Date.now() >= h.rounds.at(-1)[0].end && Fh(h, !1), r.action === "attempt") {
    const y = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (h) {
      const f = h.rounds.at(-1)[0];
      if (h.finished || r.round !== h.rounds.length - 1 || r.slug !== f.slug) throw Error("Round ended. Open the bracket.");
      f.tries[0]++, f.scores[0] = 4, Fh(h, !0);
    }
    return Tl.attempts.push({ slug: r.slug, at: Date.now(), seconds: r.seconds, verdict: "SAVED" }), y;
  }
  if (!h) throw Error("Guest room expired.");
  if (r.action === "chat") {
    const y = h.rounds[r.round][0];
    if (y.tickets ??= [3, 3], r.help) {
      if (y.tickets[0] <= 0) throw Error("No hint tickets left.");
      y.tickets[0] = Math.max(0, y.tickets[0] - 1);
    }
    y.messages.push({ from: "Guest", text: r.text, help: r.help }, {
      from: y.players[1],
      text: r.help ? s1[aa.findIndex((f) => f.slug === y.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...h, now: Date.now() });
}
const o1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: f1,
  checkExpiry: i1,
  clearSession: $r,
  history: n1,
  listProblems: l1,
  logout: c1,
  problem: d0,
  startGuest: o0,
  submission: u1,
  submit: m0,
  get username() {
    return uc;
  },
  validSlug: a1
}, Symbol.toStringTag, { value: "Module" }));
function d1(r) {
  return window.addEventListener("hashchange", r), () => window.removeEventListener("hashchange", r);
}
const Fi = () => e1(location.hash), m1 = {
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
function h1() {
  const r = w.useSyncExternalStore(d1, Fi), h = r.startsWith("problem/") ? "studio" : r, [y, f] = w.useState(!1), [N, O] = w.useState(0), q = { paused: y, toggle: () => f((nt) => !nt) }, [B, C] = w.useState("visitor"), [U, z] = w.useState(""), [m, T] = w.useState(!1), Q = w.useRef("problems"), Y = w.useRef(null), k = h === "signup" || h === "login", ut = !k && h !== "home";
  w.useEffect(() => {
    B === "visitor" && ut && r === Fi() && (o0(), C("guest")), (h === "guest" || k && B === "account") && location.replace("#problems"), document.title = (m1[h] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), Y.current?.focus({ preventScroll: !0 });
  }, [r, h, ut, k, B]), w.useEffect(() => {
    const nt = () => {
      Q.current = ["login", "signup", "guest", "home"].includes(Fi()) ? "problems" : Fi(), T(!1), z("Your session expired. Log in again to continue."), C("visitor"), location.replace("#login");
    }, tt = () => T(!0);
    return window.addEventListener("signed-out", nt), window.addEventListener("session-warning", tt), window.addEventListener("pageshow", Aa), document.addEventListener("visibilitychange", Aa), () => {
      window.removeEventListener("signed-out", nt), window.removeEventListener("session-warning", tt), window.removeEventListener("pageshow", Aa), document.removeEventListener("visibilitychange", Aa);
    };
  }, []);
  const g = B === "guest";
  function P() {
    g && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (g ? $r() : (c0().catch(() => {
    }), ac()), C("visitor"), z(""), T(!1), Q.current = "problems", location.replace(g ? "#home" : "#login"));
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (nt) => {
          nt.preventDefault(), Y.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ i.jsx(
      Yy,
      {
        page: h,
        session: {
          username: g ? uc : lc,
          guest: g,
          onLogout: P
        }
      }
    ),
    /* @__PURE__ */ i.jsxs("main", { ref: Y, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ i.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      h === "home" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx(Uy, { motion: q }),
        /* @__PURE__ */ i.jsx(xy, { paused: y })
      ] }),
      k && /* @__PURE__ */ i.jsx(
        Hy,
        {
          motion: q,
          signup: h === "signup",
          notice: U,
          done: (nt) => {
            if (nt) {
              z("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            $r(), C("account"), z(""), location.hash = Q.current, Q.current = "problems";
          }
        },
        h
      ),
      B !== "visitor" && /* @__PURE__ */ i.jsx(
        v1,
        {
          sample: g,
          route: r,
          page: h,
          onCelebrate: () => O((nt) => nt + 1)
        },
        B
      )
    ] }),
    /* @__PURE__ */ i.jsx(Ly, { trigger: N, paused: y })
  ] });
}
function v1({
  sample: r,
  route: h,
  page: y,
  onCelebrate: f
}) {
  const N = r ? o1 : Ry, [O, q] = w.useState(null), [B, C] = w.useState([]), [U, z] = w.useState(""), [m, T] = w.useState(""), [Q, Y] = w.useState(0), [k, ut] = w.useState(), g = w.useRef(!0), P = w.useRef(/* @__PURE__ */ new Set()), nt = w.useRef(!0), tt = w.useRef(null);
  w.useEffect(
    () => () => {
      nt.current = !1;
    },
    []
  );
  const rt = async (K) => {
    const it = await N.arena(K, "");
    if (!nt.current) throw Error("Session ended.");
    return it;
  };
  function Ot(K) {
    const it = K?.rounds.at(-1)?.find((R) => R.seat >= 0), _ = tt.current?.rounds.at(-1)?.find((R) => R.seat >= 0);
    K && it?.finished && it.winner === N.username && (tt.current?.code !== K.code || !_?.finished) && f(), tt.current = K, q(K), z(""), K && C((R) => kh(R, K));
  }
  w.useEffect(() => {
    if (!O) return;
    let K = !0, it;
    async function _() {
      try {
        const R = await rt({ action: "state", room: O.code });
        K && Ot(R);
      } catch (R) {
        K && (z(String(R)), it = window.setTimeout(_, 3e3));
      }
    }
    return it = window.setTimeout(_, O.finished ? 2500 : 1e3), () => {
      K = !1, clearTimeout(it);
    };
  }, [O]), w.useEffect(() => {
    let K = !0;
    T(""), ut(void 0);
    async function it() {
      if (y === "studio") {
        const [_, R] = await Promise.all([
          N.problem(h.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        K && ut({ route: h, item: _, catalog: R });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        y
      )) {
        const [_, R] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((J) => {
            if (y !== "problems") throw J;
          })
        ]);
        K && (g.current = !!R, ut({ route: h, catalog: _, stats: R }));
      }
    }
    return it().catch((_) => {
      K && T(String(_));
    }), () => {
      K = !1;
    };
  }, [y, h, Q, N]);
  const W = O?.rounds.at(-1)?.find((K) => K.seat >= 0);
  async function L(K, it, _) {
    const R = h.slice(8), J = O && W && !W.finished && W.slug === R;
    if (Object.hasOwn(la, R) && (g.current || J)) {
      const ct = await N.arena(
        {
          action: "attempt",
          slug: R,
          code: K,
          language: it,
          seconds: _,
          ...J ? { room: O.code, round: O.rounds.length - 1 } : {}
        },
        ""
      );
      if (!nt.current) throw Error("Session ended.");
      if (r && await m0(R, it, K, "UNGRADED"), J)
        try {
          const et = await rt({ action: "state", room: O.code });
          q(
            (yt) => yt?.code === et.code && yt.now <= et.now ? et : yt
          ), C((yt) => kh(yt, et));
        } catch {
          z("Waiting for a room update…");
        }
      return r ? J ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (ct.verdict === "ACCEPTED" && f(), ct.verdict.replaceAll("_", " ") + " · " + ct.passed + "/" + ct.total + " tests passed.");
    }
    return await N.submit(R, it, K), P.current.add(R), "Saved without grading.";
  }
  if (y === "history")
    return /* @__PURE__ */ i.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ i.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ i.jsx(bu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ i.jsx("p", { children: r ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ i.jsx(f0, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(y)) return null;
  if (m)
    return /* @__PURE__ */ i.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => Y(Q + 1), children: "Retry" })
    ] });
  if (!k || k.route !== h)
    return /* @__PURE__ */ i.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ft, stats: X, item: H } = k, Z = { request: rt, update: Ot };
  if (H)
    return /* @__PURE__ */ i.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ i.jsx(
      Jy,
      {
        item: H,
        catalog: ft,
        api: N,
        guest: r,
        user: N.username,
        submit: L,
        children: O && W?.slug === H.slug && /* @__PURE__ */ i.jsx(Jh, { room: O, compact: !0, ...Z })
      },
      h
    ) });
  if (y === "problems")
    return /* @__PURE__ */ i.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ i.jsx(bu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ i.jsx(
        qy,
        {
          guest: r,
          ready: !!X,
          rows: ft.map((K) => {
            const it = X?.attempts.filter((_) => _.slug === K.slug);
            return {
              ...K,
              topic: la[K.slug]?.topic || "Other",
              status: it ? it.some((_) => _.verdict === "ACCEPTED") ? "Solved" : it.length || P.current.has(K.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!X) return null;
  const Et = y === "tournaments";
  return /* @__PURE__ */ i.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ i.jsx("div", { id: "connection", role: "status", children: U }),
    y === "dashboard" ? /* @__PURE__ */ i.jsx($y, { stats: X, catalog: ft }) : y === "profile" ? /* @__PURE__ */ i.jsx(Py, { stats: X, catalog: ft }) : O && O.size > 2 === Et ? /* @__PURE__ */ i.jsx(Jh, { room: O, ...Z }) : /* @__PURE__ */ i.jsx(
      Fy,
      {
        request: rt,
        recent: B,
        tournament: Et,
        stats: X,
        catalog: ft,
        join: (K) => {
          Ot(K), location.hash = K.size > 2 ? "tournaments" : "battles";
        }
      },
      y
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : by.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ i.jsx(h1, {}));
