var Bs = { exports: {} }, du = {};
var ph;
function Fg() {
  if (ph) return du;
  ph = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function v(o, N, D) {
    var H = null;
    if (D !== void 0 && (H = "" + D), N.key !== void 0 && (H = "" + N.key), "key" in N) {
      D = {};
      for (var q in N)
        q !== "key" && (D[q] = N[q]);
    } else D = N;
    return N = D.ref, {
      $$typeof: s,
      type: o,
      key: H,
      ref: N !== void 0 ? N : null,
      props: D
    };
  }
  return du.Fragment = y, du.jsx = v, du.jsxs = v, du;
}
var Eh;
function kg() {
  return Eh || (Eh = 1, Bs.exports = Fg()), Bs.exports;
}
var c = kg(), Ys = { exports: {} }, rt = {};
var Th;
function Wg() {
  if (Th) return rt;
  Th = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), v = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), D = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), q = /* @__PURE__ */ Symbol.for("react.forward_ref"), w = /* @__PURE__ */ Symbol.for("react.suspense"), U = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), C = Symbol.iterator;
  function L(h) {
    return h === null || typeof h != "object" ? null : (h = C && h[C] || h["@@iterator"], typeof h == "function" ? h : null);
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
  }, at = Object.assign, x = {};
  function et(h, R, I) {
    this.props = h, this.context = R, this.refs = x, this.updater = I || K;
  }
  et.prototype.isReactComponent = {}, et.prototype.setState = function(h, R) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, R, "setState");
  }, et.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function F() {
  }
  F.prototype = et.prototype;
  function $(h, R, I) {
    this.props = h, this.context = R, this.refs = x, this.updater = I || K;
  }
  var k = $.prototype = new F();
  k.constructor = $, at(k, et.prototype), k.isPureReactComponent = !0;
  var gt = Array.isArray;
  function z() {
  }
  var V = { H: null, A: null, T: null, S: null }, X = Object.prototype.hasOwnProperty;
  function ut(h, R, I) {
    var nt = I.ref;
    return {
      $$typeof: s,
      type: h,
      key: R,
      ref: nt !== void 0 ? nt : null,
      props: I
    };
  }
  function tt(h, R) {
    return ut(h.type, R, h.props);
  }
  function W(h) {
    return typeof h == "object" && h !== null && h.$$typeof === s;
  }
  function dt(h) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(I) {
      return R[I];
    });
  }
  var yt = /\/+/g;
  function it(h, R) {
    return typeof h == "object" && h !== null && h.key != null ? dt("" + h.key) : R.toString(36);
  }
  function _(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(z, z) : (h.status = "pending", h.then(
          function(R) {
            h.status === "pending" && (h.status = "fulfilled", h.value = R);
          },
          function(R) {
            h.status === "pending" && (h.status = "rejected", h.reason = R);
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
  function Q(h, R, I, nt, Nt) {
    var zt = typeof h;
    (zt === "undefined" || zt === "boolean") && (h = null);
    var Ot = !1;
    if (h === null) Ot = !0;
    else
      switch (zt) {
        case "bigint":
        case "string":
        case "number":
          Ot = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case s:
            case y:
              Ot = !0;
              break;
            case M:
              return Ot = h._init, Q(
                Ot(h._payload),
                R,
                I,
                nt,
                Nt
              );
          }
      }
    if (Ot)
      return Nt = Nt(h), Ot = nt === "" ? "." + it(h, 0) : nt, gt(Nt) ? (I = "", Ot != null && (I = Ot.replace(yt, "$&/") + "/"), Q(Nt, R, I, "", function(nl) {
        return nl;
      })) : Nt != null && (W(Nt) && (Nt = tt(
        Nt,
        I + (Nt.key == null || h && h.key === Nt.key ? "" : ("" + Nt.key).replace(
          yt,
          "$&/"
        ) + "/") + Ot
      )), R.push(Nt)), 1;
    Ot = 0;
    var P = nt === "" ? "." : nt + ":";
    if (gt(h))
      for (var ot = 0; ot < h.length; ot++)
        nt = h[ot], zt = P + it(nt, ot), Ot += Q(
          nt,
          R,
          I,
          zt,
          Nt
        );
    else if (ot = L(h), typeof ot == "function")
      for (h = ot.call(h), ot = 0; !(nt = h.next()).done; )
        nt = nt.value, zt = P + it(nt, ot++), Ot += Q(
          nt,
          R,
          I,
          zt,
          Nt
        );
    else if (zt === "object") {
      if (typeof h.then == "function")
        return Q(
          _(h),
          R,
          I,
          nt,
          Nt
        );
      throw R = String(h), Error(
        "Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function G(h, R, I) {
    if (h == null) return h;
    var nt = [], Nt = 0;
    return Q(h, nt, "", "", function(zt) {
      return R.call(I, zt, Nt++);
    }), nt;
  }
  function ft(h) {
    if (h._status === -1) {
      var R = h._result, I = R();
      I.then(
        function(nt) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = nt, I.status === void 0 && (I.status = "fulfilled", I.value = nt));
        },
        function(nt) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = nt, I.status === void 0 && (I.status = "rejected", I.reason = nt));
        }
      ), h._status === -1 && (h._status = 0, h._result = I);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var ct = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var R = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(R)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function mt(h) {
    var R = V.T, I = {};
    I.types = R !== null ? R.types : null, V.T = I;
    try {
      var nt = h(), Nt = V.S;
      Nt !== null && Nt(I, nt), typeof nt == "object" && nt !== null && typeof nt.then == "function" && nt.then(z, ct);
    } catch (zt) {
      ct(zt);
    } finally {
      R !== null && I.types !== null && (R.types = I.types), V.T = R;
    }
  }
  function xt(h) {
    var R = V.T;
    if (R !== null) {
      var I = R.types;
      I === null ? R.types = [h] : I.indexOf(h) === -1 && I.push(h);
    } else mt(xt.bind(null, h));
  }
  var Ct = {
    map: G,
    forEach: function(h, R, I) {
      G(
        h,
        function() {
          R.apply(this, arguments);
        },
        I
      );
    },
    count: function(h) {
      var R = 0;
      return G(h, function() {
        R++;
      }), R;
    },
    toArray: function(h) {
      return G(h, function(R) {
        return R;
      }) || [];
    },
    only: function(h) {
      if (!W(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return rt.Activity = d, rt.Children = Ct, rt.Component = et, rt.Fragment = v, rt.Profiler = N, rt.PureComponent = $, rt.StrictMode = o, rt.Suspense = w, rt.ViewTransition = j, rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, rt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return V.H.useMemoCache(h);
    }
  }, rt.addTransitionType = xt, rt.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, rt.cacheSignal = function() {
    return null;
  }, rt.cloneElement = function(h, R, I) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var nt = at({}, h.props), Nt = h.key;
    if (R != null)
      for (zt in R.key !== void 0 && (Nt = "" + R.key), R)
        !X.call(R, zt) || zt === "key" || zt === "__self" || zt === "__source" || zt === "ref" && R.ref === void 0 || (nt[zt] = R[zt]);
    var zt = arguments.length - 2;
    if (zt === 1) nt.children = I;
    else if (1 < zt) {
      for (var Ot = Array(zt), P = 0; P < zt; P++)
        Ot[P] = arguments[P + 2];
      nt.children = Ot;
    }
    return ut(h.type, Nt, nt);
  }, rt.createContext = function(h) {
    return h = {
      $$typeof: H,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: D,
      _context: h
    }, h;
  }, rt.createElement = function(h, R, I) {
    var nt, Nt = {}, zt = null;
    if (R != null)
      for (nt in R.key !== void 0 && (zt = "" + R.key), R)
        X.call(R, nt) && nt !== "key" && nt !== "__self" && nt !== "__source" && (Nt[nt] = R[nt]);
    var Ot = arguments.length - 2;
    if (Ot === 1) Nt.children = I;
    else if (1 < Ot) {
      for (var P = Array(Ot), ot = 0; ot < Ot; ot++)
        P[ot] = arguments[ot + 2];
      Nt.children = P;
    }
    if (h && h.defaultProps)
      for (nt in Ot = h.defaultProps, Ot)
        Nt[nt] === void 0 && (Nt[nt] = Ot[nt]);
    return ut(h, zt, Nt);
  }, rt.createRef = function() {
    return { current: null };
  }, rt.forwardRef = function(h) {
    return { $$typeof: q, render: h };
  }, rt.isValidElement = W, rt.lazy = function(h) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: h },
      _init: ft
    };
  }, rt.memo = function(h, R) {
    return {
      $$typeof: U,
      type: h,
      compare: R === void 0 ? null : R
    };
  }, rt.startTransition = mt, rt.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, rt.use = function(h) {
    return V.H.use(h);
  }, rt.useActionState = function(h, R, I) {
    return V.H.useActionState(h, R, I);
  }, rt.useCallback = function(h, R) {
    return V.H.useCallback(h, R);
  }, rt.useContext = function(h) {
    return V.H.useContext(h);
  }, rt.useDebugValue = function() {
  }, rt.useDeferredValue = function(h, R) {
    return V.H.useDeferredValue(h, R);
  }, rt.useEffect = function(h, R) {
    return V.H.useEffect(h, R);
  }, rt.useEffectEvent = function(h) {
    return V.H.useEffectEvent(h);
  }, rt.useId = function() {
    return V.H.useId();
  }, rt.useImperativeHandle = function(h, R, I) {
    return V.H.useImperativeHandle(h, R, I);
  }, rt.useInsertionEffect = function(h, R) {
    return V.H.useInsertionEffect(h, R);
  }, rt.useLayoutEffect = function(h, R) {
    return V.H.useLayoutEffect(h, R);
  }, rt.useMemo = function(h, R) {
    return V.H.useMemo(h, R);
  }, rt.useOptimistic = function(h, R) {
    return V.H.useOptimistic(h, R);
  }, rt.useReducer = function(h, R, I) {
    return V.H.useReducer(h, R, I);
  }, rt.useRef = function(h) {
    return V.H.useRef(h);
  }, rt.useState = function(h) {
    return V.H.useState(h);
  }, rt.useSyncExternalStore = function(h, R, I) {
    return V.H.useSyncExternalStore(
      h,
      R,
      I
    );
  }, rt.useTransition = function() {
    return V.H.useTransition();
  }, rt.version = "19.3.1", rt;
}
var xh;
function Js() {
  return xh || (xh = 1, Ys.exports = Wg()), Ys.exports;
}
var B = Js(), qs = { exports: {} }, mu = {}, Gs = { exports: {} }, Ls = {};
var jh;
function $g() {
  return jh || (jh = 1, (function(s) {
    function y(_, Q) {
      var G = _.length;
      _.push(Q);
      t: for (; 0 < G; ) {
        var ft = G - 1 >>> 1, ct = _[ft];
        if (0 < N(ct, Q))
          _[ft] = Q, _[G] = ct, G = ft;
        else break t;
      }
    }
    function v(_) {
      return _.length === 0 ? null : _[0];
    }
    function o(_) {
      if (_.length === 0) return null;
      var Q = _[0], G = _.pop();
      if (G !== Q) {
        _[0] = G;
        t: for (var ft = 0, ct = _.length, mt = ct >>> 1; ft < mt; ) {
          var xt = 2 * (ft + 1) - 1, Ct = _[xt], h = xt + 1, R = _[h];
          if (0 > N(Ct, G))
            h < ct && 0 > N(R, Ct) ? (_[ft] = R, _[h] = G, ft = h) : (_[ft] = Ct, _[xt] = G, ft = xt);
          else if (h < ct && 0 > N(R, G))
            _[ft] = R, _[h] = G, ft = h;
          else break t;
        }
      }
      return Q;
    }
    function N(_, Q) {
      var G = _.sortIndex - Q.sortIndex;
      return G !== 0 ? G : _.id - Q.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var D = performance;
      s.unstable_now = function() {
        return D.now();
      };
    } else {
      var H = Date, q = H.now();
      s.unstable_now = function() {
        return H.now() - q;
      };
    }
    var w = [], U = [], M = 1, d = null, j = 3, C = !1, L = !1, K = !1, at = !1, x = typeof setTimeout == "function" ? setTimeout : null, et = typeof clearTimeout == "function" ? clearTimeout : null, F = typeof setImmediate < "u" ? setImmediate : null;
    function $(_) {
      for (var Q = v(U); Q !== null; ) {
        if (Q.callback === null) o(U);
        else if (Q.startTime <= _)
          o(U), Q.sortIndex = Q.expirationTime, y(w, Q);
        else break;
        Q = v(U);
      }
    }
    function k(_) {
      if (K = !1, $(_), !L)
        if (v(w) !== null)
          L = !0, gt || (gt = !0, W());
        else {
          var Q = v(U);
          Q !== null && it(k, Q.startTime - _);
        }
    }
    var gt = !1, z = -1, V = 5, X = -1;
    function ut() {
      return at ? !0 : !(s.unstable_now() - X < V);
    }
    function tt() {
      if (at = !1, gt) {
        var _ = s.unstable_now();
        X = _;
        var Q = !0;
        try {
          t: {
            L = !1, K && (K = !1, et(z), z = -1), C = !0;
            var G = j;
            try {
              e: {
                for ($(_), d = v(w); d !== null && !(d.expirationTime > _ && ut()); ) {
                  var ft = d.callback;
                  if (typeof ft == "function") {
                    d.callback = null, j = d.priorityLevel;
                    var ct = ft(
                      d.expirationTime <= _
                    );
                    if (_ = s.unstable_now(), typeof ct == "function") {
                      d.callback = ct, $(_), Q = !0;
                      break e;
                    }
                    d === v(w) && o(w), $(_);
                  } else o(w);
                  d = v(w);
                }
                if (d !== null) Q = !0;
                else {
                  var mt = v(U);
                  mt !== null && it(
                    k,
                    mt.startTime - _
                  ), Q = !1;
                }
              }
              break t;
            } finally {
              d = null, j = G, C = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? W() : gt = !1;
        }
      }
    }
    var W;
    if (typeof F == "function")
      W = function() {
        F(tt);
      };
    else if (typeof MessageChannel < "u") {
      var dt = new MessageChannel(), yt = dt.port2;
      dt.port1.onmessage = tt, W = function() {
        yt.postMessage(null);
      };
    } else
      W = function() {
        x(tt, 0);
      };
    function it(_, Q) {
      z = x(function() {
        _(s.unstable_now());
      }, Q);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, s.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, s.unstable_next = function(_) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = j;
      }
      var G = j;
      j = Q;
      try {
        return _();
      } finally {
        j = G;
      }
    }, s.unstable_requestPaint = function() {
      at = !0;
    }, s.unstable_runWithPriority = function(_, Q) {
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
      var G = j;
      j = _;
      try {
        return Q();
      } finally {
        j = G;
      }
    }, s.unstable_scheduleCallback = function(_, Q, G) {
      var ft = s.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? ft + G : ft) : G = ft, _) {
        case 1:
          var ct = -1;
          break;
        case 2:
          ct = 250;
          break;
        case 5:
          ct = 1073741823;
          break;
        case 4:
          ct = 1e4;
          break;
        default:
          ct = 5e3;
      }
      return ct = G + ct, _ = {
        id: M++,
        callback: Q,
        priorityLevel: _,
        startTime: G,
        expirationTime: ct,
        sortIndex: -1
      }, G > ft ? (_.sortIndex = G, y(U, _), v(w) === null && _ === v(U) && (K ? (et(z), z = -1) : K = !0, it(k, G - ft))) : (_.sortIndex = ct, y(w, _), L || C || (L = !0, gt || (gt = !0, W()))), _;
    }, s.unstable_shouldYield = ut, s.unstable_wrapCallback = function(_) {
      var Q = j;
      return function() {
        var G = j;
        j = Q;
        try {
          return _.apply(this, arguments);
        } finally {
          j = G;
        }
      };
    };
  })(Ls)), Ls;
}
var Nh;
function Ig() {
  return Nh || (Nh = 1, Gs.exports = $g()), Gs.exports;
}
var Xs = { exports: {} }, ce = {};
var zh;
function Pg() {
  if (zh) return ce;
  zh = 1;
  var s = Js();
  function y(M) {
    var d = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        d += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + M + "; visit " + d + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), D = /* @__PURE__ */ Symbol.for("react.recoverable"), H = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function q(M, d, j) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: C == null ? null : C === H ? H : "" + C,
      children: M,
      containerInfo: d,
      implementation: j
    };
  }
  var w = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(M, d) {
    if (M === "font") return "";
    if (typeof d == "string")
      return d === "use-credentials" ? d : "";
  }
  return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ce.browser = function(M) {
    return { $$typeof: D, _reason: M };
  }, ce.createPortal = function(M, d) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!d || d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11)
      throw Error(y(299));
    return q(M, d, null, j);
  }, ce.flushSync = function(M) {
    var d = w.T, j = o.p;
    try {
      if (w.T = null, o.p = 2, M) return M();
    } finally {
      w.T = d, o.p = j, o.d.f();
    }
  }, ce.preconnect = function(M, d) {
    typeof M == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, o.d.C(M, d));
  }, ce.prefetchDNS = function(M) {
    typeof M == "string" && o.d.D(M);
  }, ce.preinit = function(M, d) {
    if (typeof M == "string" && d && typeof d.as == "string") {
      var j = d.as, C = U(j, d.crossOrigin), L = typeof d.integrity == "string" ? d.integrity : void 0, K = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      j === "style" ? o.d.S(
        M,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: C,
          integrity: L,
          fetchPriority: K
        }
      ) : j === "script" && o.d.X(M, {
        crossOrigin: C,
        integrity: L,
        fetchPriority: K,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0
      });
    }
  }, ce.preinitModule = function(M, d) {
    if (typeof M == "string")
      if (typeof d == "object" && d !== null) {
        if (d.as == null || d.as === "script") {
          var j = U(
            d.as,
            d.crossOrigin
          );
          o.d.M(M, {
            crossOrigin: j,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
            nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
          });
        }
      } else d == null && o.d.M(M);
  }, ce.preload = function(M, d) {
    if (typeof M == "string" && typeof d == "object" && d !== null && typeof d.as == "string") {
      var j = d.as, C = U(j, d.crossOrigin);
      o.d.L(M, j, {
        crossOrigin: C,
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
  }, ce.preloadModule = function(M, d) {
    if (typeof M == "string")
      if (d) {
        var j = U(d.as, d.crossOrigin);
        o.d.m(M, {
          as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
          crossOrigin: j,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          nonce: typeof d.nonce == "string" ? d.nonce : void 0,
          fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
        });
      } else o.d.m(M);
  }, ce.requestFormReset = function(M) {
    o.d.r(M);
  }, ce.unstable_batchedUpdates = function(M, d) {
    return M(d);
  }, ce.useFormState = function(M, d, j) {
    return w.H.useFormState(M, d, j);
  }, ce.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
  }, ce.version = "19.3.1", ce;
}
var Ah;
function Bh() {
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
  return s(), Xs.exports = Pg(), Xs.exports;
}
var Oh;
function ty() {
  if (Oh) return mu;
  Oh = 1;
  var s = Ig(), y = Js(), v = Bh();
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
  function D(t) {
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
  function q(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function w(t) {
    if (D(t) !== t)
      throw Error(o(188));
  }
  function U(t) {
    var e = t.alternate;
    if (!e) {
      if (e = D(t), e === null) throw Error(o(188));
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
  function M(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = M(t), e !== null) return e;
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
  function C(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function L(t) {
    var e = [null, null], l = j(t);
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
  function at(t) {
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
  var x = null, et = null;
  function F(t, e, l) {
    return t === l ? !0 : t === e ? (x = t, !0) : !1;
  }
  function $(t, e, l) {
    return t === l ? (et = t, !1) : t === e ? (et !== null && (x = t), !0) : !1;
  }
  function k(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function gt(t, e, l) {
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
  var z = Object.assign, V = /* @__PURE__ */ Symbol.for("react.element"), X = /* @__PURE__ */ Symbol.for("react.transitional.element"), ut = /* @__PURE__ */ Symbol.for("react.portal"), tt = /* @__PURE__ */ Symbol.for("react.fragment"), W = /* @__PURE__ */ Symbol.for("react.strict_mode"), dt = /* @__PURE__ */ Symbol.for("react.profiler"), yt = /* @__PURE__ */ Symbol.for("react.consumer"), it = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), Q = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.suspense_list"), ft = /* @__PURE__ */ Symbol.for("react.memo"), ct = /* @__PURE__ */ Symbol.for("react.lazy"), mt = /* @__PURE__ */ Symbol.for("react.activity"), xt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ct = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), R = /* @__PURE__ */ Symbol.for("react.recoverable"), I = Symbol.iterator;
  function nt(t) {
    return t === null || typeof t != "object" ? null : (t = I && t[I] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Nt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function zt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Nt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case tt:
        return "Fragment";
      case dt:
        return "Profiler";
      case W:
        return "StrictMode";
      case Q:
        return "Suspense";
      case G:
        return "SuspenseList";
      case mt:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case ut:
          return "Portal";
        case it:
          return t.displayName || "Context";
        case yt:
          return (t._context.displayName || "Context") + ".Consumer";
        case _:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ft:
          return e = t.displayName || null, e !== null ? e : zt(t.type) || "Memo";
        case ct:
          e = t._payload, t = t._init;
          try {
            return zt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ot = Array.isArray, P = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ot = v.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nl = {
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
  var Ke = Ze(null), Sn = Ze(null), Tl = Ze(null), gu = Ze(null);
  function yu(t, e) {
    switch (Bt(Tl, e), Bt(Sn, t), Bt(Ke, null), e.nodeType) {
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
    te(Ke), Bt(Ke, t);
  }
  function Na() {
    te(Ke), te(Sn), te(Tl);
  }
  function lc(t) {
    var e = t.memoizedState;
    e !== null && (mn._currentValue = e.memoizedState, Bt(gu, t)), e = Ke.current;
    var l = Mm(e, t.type);
    e !== l && (Bt(Sn, t), Bt(Ke, l));
  }
  function Su(t) {
    Sn.current === t && (te(Ke), te(Sn)), gu.current === t && (te(gu), mn._currentValue = nl);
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
                } catch (Y) {
                  var g = Y;
                }
                Reflect.construct(t, [], O);
              } else {
                try {
                  O.call();
                } catch (Y) {
                  g = Y;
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
              } catch (Y) {
                g = Y;
              }
              (O = t()) && typeof O.catch == "function" && O.catch(function() {
              });
            }
          } catch (Y) {
            if (Y && g && typeof Y.stack == "string")
              return [Y.stack, g.stack];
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
                  var T = `
` + r[a].replace(" at new ", " at ");
                  return t.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", t.displayName)), T;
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
  function Ih(t, e) {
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
        e += Ih(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ic = Object.prototype.hasOwnProperty, cc = s.unstable_scheduleCallback, fc = s.unstable_cancelCallback, Ph = s.unstable_shouldYield, t0 = s.unstable_requestPaint, be = s.unstable_now, e0 = s.unstable_getCurrentPriorityLevel, $s = s.unstable_ImmediatePriority, Is = s.unstable_UserBlockingPriority, bu = s.unstable_NormalPriority, l0 = s.unstable_LowPriority, Ps = s.unstable_IdlePriority, a0 = s.log, n0 = s.unstable_setDisableYieldValue, bn = null, pe = null;
  function jl(t) {
    if (typeof a0 == "function" && n0(t), pe && typeof pe.setStrictMode == "function")
      try {
        pe.setStrictMode(bn, t);
      } catch {
      }
  }
  var Ee = Math.clz32 ? Math.clz32 : c0, u0 = Math.log, i0 = Math.LN2;
  function c0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (u0(t) / i0 | 0) | 0;
  }
  var pu = 256, Eu = 262144, Tu = 4194304;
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
  function xu(t, e, l) {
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
        var a = 31 - Ee(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function f0(t, e) {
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
    var t = Tu;
    return Tu <<= 1, (Tu & 62914560) === 0 && (Tu = 4194304), t;
  }
  function sc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function En(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function s0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var f = t.entanglements, r = t.expirationTimes, b = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var T = 31 - Ee(l), O = 1 << T;
      f[T] = 0, r[T] = -1;
      var g = b[T];
      if (g !== null)
        for (b[T] = null, T = 0; T < g.length; T++) {
          var E = g[T];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~O;
    }
    a !== 0 && lo(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function lo(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ee(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ao(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ee(l), n = 1 << a;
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
    var t = ot.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : mh(t.type));
  }
  function io(t, e) {
    var l = ot.p;
    try {
      return ot.p = t, e();
    } finally {
      ot.p = l;
    }
  }
  var ul = Math.random().toString(36).slice(2), ee = "__reactFiber$" + ul, me = "__reactProps$" + ul, za = "__reactContainer$" + ul, co = "__reactEvents$" + ul, o0 = "__reactListeners$" + ul, r0 = "__reactHandles$" + ul, fo = "__reactResources$" + ul, Tn = "__reactMarker$" + ul, ju = "__reactLoad$" + ul;
  function Nu(t) {
    delete t[ee], delete t[me], delete t[o0], delete t[r0];
  }
  function Pl(t) {
    var e;
    if (e = t[ee]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[za] || l[ee]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Jm(t); t !== null; ) {
            if (l = t[ee]) return l;
            t = Jm(t);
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
  function xn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Oa(t) {
    var e = t[fo];
    return e || (e = t[fo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Wt(t) {
    t[Tn] = !0;
  }
  function so(t) {
    t[ju] = void 0;
  }
  var oo = /* @__PURE__ */ new Set(), ro = {};
  function ta(t, e) {
    _a(t, e), _a(t + "Capture", e);
  }
  function _a(t, e) {
    for (ro[t] = e, t = 0; t < e.length; t++)
      oo.add(e[t]);
  }
  var d0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), mo = {}, ho = {};
  function m0(t) {
    return ic.call(ho, t) ? !0 : ic.call(mo, t) ? !1 : d0.test(t) ? ho[t] = !0 : (mo[t] = !0, !1);
  }
  var At = !1;
  function vo() {
    var t = At;
    return At = !1, t;
  }
  function zu(t, e, l) {
    if (m0(e))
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
  function Te(t) {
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
  function h0(t, e, l) {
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
      t._valueTracker = h0(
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
  var v0 = /[\n"\\]/g;
  function Me(t) {
    return t.replace(
      v0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mc(t, e, l, a, n, u, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Te(e)) : t.value !== "" + Te(e) && (t.value = "" + Te(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? hc(t, Te(t.value)) : hc(t, Te(e)) : l != null ? hc(t, Te(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Te(f) : t.removeAttribute("name");
  }
  function So(t, e, l, a, n, u, i, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        dc(t);
        return;
      }
      l = l != null ? "" + Te(l) : "", e = e != null ? "" + Te(e) : l, f || e === t.value || (t.value = e), t.defaultValue = e;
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
      for (l = "" + Te(l), e = null, n = 0; n < t.length; n++) {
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
    if (e != null && (e = "" + Te(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Te(l) : "";
  }
  function po(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (Ot(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Te(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), dc(t);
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
  var g0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Eo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || g0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function To(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", At = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Eo(t, n, a), At = !0);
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
  var y0 = /* @__PURE__ */ new Map([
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
  ]), S0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ou(t) {
    return S0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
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
              'input[name="' + Me(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[me] || null;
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
      if (Sc = !1, (Da !== null || Ra !== null) && (Oi(), Da && (e = Da, t = Ra, Ra = Da = null, xo(e), t)))
        for (e = 0; e < t.length; e++) xo(t[e]);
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
  var Nl = null, pc = null, _u = null;
  function No() {
    if (_u) return _u;
    var t, e = pc, l = e.length, a, n = "value" in Nl ? Nl.value : Nl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return _u = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Mu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Cu() {
    return !0;
  }
  function zo() {
    return !1;
  }
  function se(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (l = t[f], this[f] = l ? l(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Cu : zo, this.isPropagationStopped = zo, this;
    }
    return z(e.prototype, {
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
  }, Du = se(zl), zn = z({}, zl, { view: 0, detail: 0 }), b0 = se(zn), Ec, Tc, An, Ru = z({}, zn, {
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
  }), Ao = se(Ru), p0 = z({}, Ru, { dataTransfer: 0 }), E0 = se(p0), T0 = z({}, zn, { relatedTarget: 0 }), xc = se(T0), x0 = z({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), j0 = se(x0), N0 = z({}, zl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), z0 = se(N0), A0 = z({}, zl, { data: 0 }), Oo = se(A0), O0 = {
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
  }, _0 = {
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
  }, M0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function C0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = M0[t]) ? !!e[t] : !1;
  }
  function jc() {
    return C0;
  }
  var D0 = z({}, zn, {
    key: function(t) {
      if (t.key) {
        var e = O0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Mu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? _0[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? Mu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Mu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), R0 = se(D0), U0 = z({}, Ru, {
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
  }), _o = se(U0), H0 = z({}, zl, { submitter: 0 }), w0 = se(H0), B0 = z({}, zn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), Y0 = se(B0), q0 = z({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G0 = se(q0), L0 = z({}, Ru, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), X0 = se(L0), Q0 = z({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), V0 = se(Q0), Z0 = [9, 13, 27, 32], Nc = cl && "CompositionEvent" in window, On = null;
  cl && "documentMode" in document && (On = document.documentMode);
  var K0 = cl && "TextEvent" in window && !On, Mo = cl && (!Nc || On && 8 < On && 11 >= On), Co = " ", Do = !1;
  function Ro(t, e) {
    switch (t) {
      case "keyup":
        return Z0.indexOf(e.keyCode) !== -1;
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
  function J0(t, e) {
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
  function F0(t, e) {
    if (Ua)
      return t === "compositionend" || !Nc && Ro(t, e) ? (t = No(), _u = pc = Nl = null, Ua = !1, t) : null;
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
  var k0 = {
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
    return e === "input" ? !!k0[t.type] : e === "textarea";
  }
  function wo(t, e, l, a) {
    Da ? Ra ? Ra.push(a) : Ra = [a] : Da = a, e = Ui(e, "onChange"), 0 < e.length && (l = new Du(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var _n = null, Mn = null;
  function W0(t) {
    xm(t, 0);
  }
  function Uu(t) {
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
    if (t.propertyName === "value" && Uu(Mn)) {
      var e = [];
      wo(
        e,
        Mn,
        t,
        yc(t)
      ), jo(W0, e);
    }
  }
  function $0(t, e, l) {
    t === "focusin" ? (Go(), _n = e, Mn = l, _n.attachEvent("onpropertychange", Lo)) : t === "focusout" && Go();
  }
  function I0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Uu(Mn);
  }
  function P0(t, e) {
    if (t === "click") return Uu(e);
  }
  function tv(t, e) {
    if (t === "input" || t === "change")
      return Uu(e);
  }
  function ev(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var xe = typeof Object.is == "function" ? Object.is : ev;
  function Cn(t, e) {
    if (xe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ic.call(e, n) || !xe(t[n], e[n]))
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
  var lv = cl && "documentMode" in document && 11 >= document.documentMode, Ha = null, Mc = null, Dn = null, Cc = !1;
  function Ko(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Cc || Ha == null || Ha !== Oc(a) || (a = Ha, "selectionStart" in a && _c(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Dn && Cn(Dn, a) || (Dn = a, a = Ui(Mc, "onSelect"), 0 < a.length && (e = new Du(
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
  var Fo = la("animationend"), ko = la("animationiteration"), Wo = la("animationstart"), av = la("transitionrun"), nv = la("transitionstart"), uv = la("transitioncancel"), $o = la("transitionend"), Io = /* @__PURE__ */ new Map(), Rc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rc.push("scrollEnd");
  function qe(t, e) {
    Io.set(t, e), ta(e, [t]);
  }
  var iv = 0;
  function fl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Qe.identifierPrefix;
    var l = iv++;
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
  function wu() {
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
  function Bu(t, e, l, a) {
    Ce[Ba++] = t, Ce[Ba++] = e, Ce[Ba++] = l, Ce[Ba++] = a, Uc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Hc(t, e, l, a) {
    return Bu(t, e, l, a), Yu(t);
  }
  function aa(t, e) {
    return Bu(t, null, null, e), Yu(t);
  }
  function tr(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Ee(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Yu(t) {
    if (50 < tu)
      throw tu = 0, Ai = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ya = {};
  function cv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function he(t, e, l, a) {
    return new cv(t, e, l, a);
  }
  function wc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ol(t, e) {
    var l = t.alternate;
    return l === null ? (l = he(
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
  function qu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") wc(a) && (i = 1);
    else if (typeof a == "string")
      i = Hg(
        t,
        l,
        Ke.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case mt:
          return t = he(31, l, e, n), t.elementType = mt, t.lanes = u, t;
        case tt:
          return na(l.children, n, u, e);
        case W:
          i = 8, n |= 24;
          break;
        case dt:
          return t = he(12, l, e, n | 2), t.elementType = dt, t.lanes = u, t;
        case Q:
          return t = he(13, l, e, n), t.elementType = Q, t.lanes = u, t;
        case G:
          return t = he(19, l, e, n), t.elementType = G, t.lanes = u, t;
        case xt:
        case h:
          return t = n | 32, t = he(30, l, e, t), t.elementType = h, t.lanes = u, t.stateNode = {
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
              case yt:
                i = 9;
                break t;
              case _:
                i = 11;
                break t;
              case ft:
                i = 14;
                break t;
              case ct:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = he(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function na(t, e, l, a) {
    return t = he(7, t, a, e), t.lanes = l, t;
  }
  function Bc(t, e, l) {
    return t = he(6, t, null, e), t.lanes = l, t;
  }
  function lr(t) {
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
  var qa = [], Ga = 0, Gu = null, Rn = 0, Re = [], Ue = 0, Al = null, Fe = 1, ke = "";
  function rl(t, e) {
    qa[Ga++] = Rn, qa[Ga++] = Gu, Gu = t, Rn = e;
  }
  function nr(t, e, l) {
    Re[Ue++] = Fe, Re[Ue++] = ke, Re[Ue++] = Al, Al = t;
    var a = Fe;
    t = ke;
    var n = 32 - Ee(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Ee(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Fe = 1 << 32 - Ee(e) + n | l << n | a, ke = u + t;
    } else
      Fe = 1 << u | l << n | a, ke = t;
  }
  function Lu(t) {
    t.return !== null && (rl(t, 1), nr(t, 1, 0));
  }
  function qc(t) {
    for (; t === Gu; )
      Gu = qa[--Ga], qa[Ga] = null, Rn = qa[--Ga], qa[Ga] = null;
    for (; t === Al; )
      Al = Re[--Ue], Re[Ue] = null, ke = Re[--Ue], Re[Ue] = null, Fe = Re[--Ue], Re[Ue] = null;
  }
  function ur(t, e) {
    Re[Ue++] = Fe, Re[Ue++] = ke, Re[Ue++] = Al, Fe = e.id, ke = e.overflow, Al = t;
  }
  var $t = null, Yt = null, St = !1, Ol = null, He = !1, Gc = Error(o(519));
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
    switch (e[ee] = t, e[me] = a, l) {
      case "dialog":
        pt("cancel", e), pt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        pt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < lu.length; l++)
          pt(lu[l], e);
        break;
      case "source":
        pt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        pt("error", e), pt("load", e);
        break;
      case "details":
        pt("toggle", e);
        break;
      case "input":
        pt("invalid", e), So(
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
        pt("invalid", e);
        break;
      case "textarea":
        pt("invalid", e), po(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Am(e.textContent, l) ? (a.popover != null && (pt("beforetoggle", e), pt("toggle", e)), a.onScroll != null && pt("scroll", e), a.onScrollEnd != null && pt("scrollend", e), a.onClick != null && (e.onclick = Je), e = !0) : e = !1, e || _l(t, !0);
  }
  function Xu(t) {
    for ($t = t.return; $t; )
      switch ($t.tag) {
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
          $t = $t.return;
      }
  }
  function La(t) {
    if (t !== $t) return !1;
    if (!St) return Xu(t), St = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || ys(t.type, t.memoizedProps)), l = !l), l && Yt && _l(t), Xu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Yt = Km(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Yt = Km(t);
    } else
      e === 27 ? (e = Yt, Zl(t.type) ? (t = zs, zs = null, Yt = t) : Yt = e) : Yt = $t ? Be(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ua() {
    Yt = $t = null, St = !1;
  }
  function Lc() {
    var t = Ol;
    return t !== null && (ye === null ? ye = t : ye.push.apply(
      ye,
      t
    ), Ol = null), t;
  }
  function Un(t) {
    Ol === null ? Ol = [t] : Ol.push(t);
  }
  var Xc = Ze(null), ia = null, dl = null;
  function Ml(t, e, l) {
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
          var f = u;
          u = n;
          for (var r = 0; r < e.length; r++)
            if (f.context === e[r]) {
              u.lanes |= l, f = u.alternate, f !== null && (f.lanes |= l), Qu(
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
          xe(n.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (n === gu.current) {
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
  function Vu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!xe(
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
  function le(t) {
    return cr(ia, t);
  }
  function Zu(t, e) {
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
  var fv = typeof AbortController < "u" ? AbortController : function() {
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
  }, sv = s.unstable_scheduleCallback, ov = s.unstable_NormalPriority, Zt = {
    $$typeof: it,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Vc() {
    return {
      controller: new fv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hn(t) {
    t.refCount--, t.refCount === 0 && sv(ov, function() {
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
  function rv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Bn = null, Zc = 0, sa = 0, Xa = null;
  function dv(t, e) {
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
  function mv(t, e) {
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
  var or = P.S;
  P.S = function(t, e) {
    if (lm = be(), typeof e == "object" && e !== null && typeof e.then == "function" && dv(t, e), wn !== null)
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
    return t !== null ? t : wt.pooledCache;
  }
  function Ku(t, e) {
    e === null ? Bt(oa, oa.current) : Bt(oa, e.pool);
  }
  function rr() {
    var t = Kc();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Qa = Error(o(460)), Jc = Error(o(474)), Ju = Error(o(542)), Fu = { then: function() {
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
          if (t = wt, t !== null && 100 < t.shellSuspendCounter)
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
    if (t === Qa || t === Ju)
      throw Error(o(483));
  }
  var Va = null, Yn = 0;
  function ku(t) {
    var e = Yn;
    return Yn += 1, Va === null && (Va = []), mr(Va, t, e);
  }
  function Cl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Wu(t, e) {
    throw e.$$typeof === V ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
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
      var Z = p.type;
      return Z === tt ? (S = T(
        S,
        m,
        p.props.children,
        A,
        p.key
      ), Cl(S, p), S) : m !== null && (m.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === ct && ra(Z) === m.type) ? (m = n(m, p.props), Cl(m, p), m.return = S, m) : (m = qu(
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
    function T(S, m, p, A, Z) {
      return m === null || m.tag !== 7 ? (m = na(
        p,
        S.mode,
        A,
        Z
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
          case X:
            return p = qu(
              m.type,
              m.key,
              m.props,
              null,
              S.mode,
              p
            ), Cl(p, m), p.return = S, p;
          case ut:
            return m = Yc(
              m,
              S.mode,
              p
            ), m.return = S, m;
          case ct:
            return m = ra(m), O(S, m, p);
        }
        if (Ot(m) || nt(m))
          return m = na(
            m,
            S.mode,
            p,
            null
          ), m.return = S, m;
        if (typeof m.then == "function")
          return O(S, ku(m), p);
        if (m.$$typeof === it)
          return O(
            S,
            Zu(S, m),
            p
          );
        Wu(S, m);
      }
      return null;
    }
    function g(S, m, p, A) {
      var Z = m !== null ? m.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return Z !== null ? null : f(S, m, "" + p, A);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case X:
            return p.key === Z ? r(S, m, p, A) : null;
          case ut:
            return p.key === Z ? b(S, m, p, A) : null;
          case ct:
            return p = ra(p), g(S, m, p, A);
        }
        if (Ot(p) || nt(p))
          return Z !== null ? null : T(S, m, p, A, null);
        if (typeof p.then == "function")
          return g(
            S,
            m,
            ku(p),
            A
          );
        if (p.$$typeof === it)
          return g(
            S,
            m,
            Zu(S, p),
            A
          );
        Wu(S, p);
      }
      return null;
    }
    function E(S, m, p, A, Z) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return S = S.get(p) || null, f(m, S, "" + A, Z);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case X:
            return S = S.get(
              A.key === null ? p : A.key
            ) || null, r(m, S, A, Z);
          case ut:
            return S = S.get(
              A.key === null ? p : A.key
            ) || null, b(m, S, A, Z);
          case ct:
            return A = ra(A), E(
              S,
              m,
              p,
              A,
              Z
            );
        }
        if (Ot(A) || nt(A))
          return S = S.get(p) || null, T(m, S, A, Z, null);
        if (typeof A.then == "function")
          return E(
            S,
            m,
            p,
            ku(A),
            Z
          );
        if (A.$$typeof === it)
          return E(
            S,
            m,
            p,
            Zu(m, A),
            Z
          );
        Wu(m, A);
      }
      return null;
    }
    function Y(S, m, p, A) {
      for (var Z = null, Tt = null, lt = m, st = m = 0, Ft = null; lt !== null && st < p.length; st++) {
        lt.index > st ? (Ft = lt, lt = null) : Ft = lt.sibling;
        var jt = g(
          S,
          lt,
          p[st],
          A
        );
        if (jt === null) {
          lt === null && (lt = Ft);
          break;
        }
        t && lt && jt.alternate === null && e(S, lt), m = u(jt, m, st), Tt === null ? Z = jt : Tt.sibling = jt, Tt = jt, lt = Ft;
      }
      if (st === p.length)
        return l(S, lt), St && rl(S, st), Z;
      if (lt === null) {
        for (; st < p.length; st++)
          lt = O(S, p[st], A), lt !== null && (m = u(
            lt,
            m,
            st
          ), Tt === null ? Z = lt : Tt.sibling = lt, Tt = lt);
        return St && rl(S, st), Z;
      }
      for (lt = a(lt); st < p.length; st++)
        Ft = E(
          lt,
          S,
          st,
          p[st],
          A
        ), Ft !== null && (t && (jt = Ft.alternate, jt !== null && lt.delete(jt.key === null ? st : jt.key)), m = u(
          Ft,
          m,
          st
        ), Tt === null ? Z = Ft : Tt.sibling = Ft, Tt = Ft);
      return t && lt.forEach(function(Wl) {
        return e(S, Wl);
      }), St && rl(S, st), Z;
    }
    function J(S, m, p, A) {
      if (p == null) throw Error(o(151));
      for (var Z = null, Tt = null, lt = m, st = m = 0, Ft = null, jt = p.next(); lt !== null && !jt.done; st++, jt = p.next()) {
        lt.index > st ? (Ft = lt, lt = null) : Ft = lt.sibling;
        var Wl = g(S, lt, jt.value, A);
        if (Wl === null) {
          lt === null && (lt = Ft);
          break;
        }
        t && lt && Wl.alternate === null && e(S, lt), m = u(Wl, m, st), Tt === null ? Z = Wl : Tt.sibling = Wl, Tt = Wl, lt = Ft;
      }
      if (jt.done)
        return l(S, lt), St && rl(S, st), Z;
      if (lt === null) {
        for (; !jt.done; st++, jt = p.next())
          jt = O(S, jt.value, A), jt !== null && (m = u(jt, m, st), Tt === null ? Z = jt : Tt.sibling = jt, Tt = jt);
        return St && rl(S, st), Z;
      }
      for (lt = a(lt); !jt.done; st++, jt = p.next())
        jt = E(lt, S, st, jt.value, A), jt !== null && (t && (Ft = jt.alternate, Ft !== null && lt.delete(
          Ft.key === null ? st : Ft.key
        )), m = u(jt, m, st), Tt === null ? Z = jt : Tt.sibling = jt, Tt = jt);
      return t && lt.forEach(function(Jg) {
        return e(S, Jg);
      }), St && rl(S, st), Z;
    }
    function vt(S, m, p, A) {
      if (typeof p == "object" && p !== null && p.type === tt && p.key === null && p.props.ref === void 0 && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case X:
            t: {
              for (var Z = p.key; m !== null; ) {
                if (m.key === Z) {
                  if (Z = p.type, Z === tt) {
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
                  } else if (m.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === ct && ra(Z) === m.type) {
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
              p.type === tt ? (A = na(
                p.props.children,
                S.mode,
                A,
                p.key
              ), Cl(A, p), A.return = S, S = A) : (A = qu(
                p.type,
                p.key,
                p.props,
                null,
                S.mode,
                A
              ), Cl(A, p), A.return = S, S = A);
            }
            return i(S);
          case ut:
            t: {
              for (Z = p.key; m !== null; ) {
                if (m.key === Z)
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
          case ct:
            return p = ra(p), vt(
              S,
              m,
              p,
              A
            );
        }
        if (Ot(p))
          return Y(
            S,
            m,
            p,
            A
          );
        if (nt(p)) {
          if (Z = nt(p), typeof Z != "function") throw Error(o(150));
          return p = Z.call(p), J(
            S,
            m,
            p,
            A
          );
        }
        if (typeof p.then == "function")
          return vt(
            S,
            m,
            ku(p),
            A
          );
        if (p.$$typeof === it)
          return vt(
            S,
            m,
            Zu(S, p),
            A
          );
        Wu(S, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint" ? (p = "" + p, m !== null && m.tag === 6 ? (l(S, m.sibling), A = n(m, p), A.return = S, S = A) : (l(S, m), A = Bc(p, S.mode, A), A.return = S, S = A), i(S)) : l(S, m);
    }
    return function(S, m, p, A) {
      try {
        Yn = 0;
        var Z = vt(
          S,
          m,
          p,
          A
        );
        return Va = null, Z;
      } catch (lt) {
        if (lt === Qa || lt === Ju) throw lt;
        var Tt = he(29, lt, null, S.mode);
        return Tt.lanes = A, Tt.return = S, Tt;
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
    if (a = a.shared, (_t & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Yu(t), tr(t, null, l), e;
    }
    return Bu(t, a, e, l), Yu(t);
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
      var T = t.alternate;
      T !== null && (T = T.updateQueue, f = T.lastBaseUpdate, f !== i && (f === null ? T.firstBaseUpdate = b : f.next = b, T.lastBaseUpdate = r));
    }
    if (u !== null) {
      var O = n.baseState;
      i = 0, T = b = r = null, f = u;
      do {
        var g = f.lane & -536870913, E = g !== f.lane;
        if (E ? (Et & g) === g : (a & g) === g) {
          g !== 0 && g === sa && ($c = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var Y = t, J = f;
            g = e;
            var vt = l;
            switch (J.tag) {
              case 1:
                if (Y = J.payload, typeof Y == "function") {
                  O = Y.call(vt, O, g);
                  break t;
                }
                O = Y;
                break t;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = J.payload, g = typeof Y == "function" ? Y.call(vt, O, g) : Y, g == null) break t;
                O = z({}, O, g);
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
          }, T === null ? (b = T = E, r = O) : T = T.next = E, i |= g;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          E = f, f = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      T === null && (r = O), n.baseState = r, n.firstBaseUpdate = b, n.lastBaseUpdate = T, u === null && (n.shared.lanes = 0), Ll |= i, t.lanes = i, t.memoizedState = O;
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
  var Hl = Ze(null), $u = Ze(0);
  function pr(t, e) {
    t = Sl, Bt($u, t), Bt(Hl, e), Sl = t | e.baseLanes;
  }
  function Ic() {
    Bt($u, Sl), Bt(Hl, Hl.current);
  }
  function Pc() {
    Sl = $u.current, te(Hl), te($u);
  }
  var ae = Ze(null), fe = null;
  function wl(t) {
    var e = t.alternate;
    Bt(ne, ne.current & 1), Bt(ae, t), fe === null && (e === null || Hl.current !== null || e.memoizedState !== null) && (fe = t);
  }
  function tf(t) {
    Bt(ne, ne.current), Bt(ae, t), fe === null && (fe = t);
  }
  function Er(t) {
    t.tag === 22 ? (Bt(ne, ne.current), Bt(ae, t), fe === null && (fe = t)) : Bl();
  }
  function Bl() {
    Bt(ne, ne.current), Bt(ae, ae.current);
  }
  function je(t) {
    te(ae), fe === t && (fe = null), te(ne);
  }
  var ne = Ze(0);
  function Xn(t, e) {
    Bt(ae, ae.current), Bt(ne, e);
  }
  function ef(t) {
    te(ne), te(ae), fe === t && (fe = null);
  }
  function Iu(t) {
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
  var hl = 0, ht = null, Ht = null, Kt = null, Pu = !1, Za = !1, ha = !1, ti = 0, Qn = 0, Ka = null, hv = 0;
  function Xt() {
    throw Error(o(321));
  }
  function lf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!xe(t[l], e[l])) return !1;
    return !0;
  }
  function af(t, e, l, a, n, u) {
    return hl = u, ht = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? nd : ud, ha = !1, u = l(a, n), ha = !1, Za && (u = xr(
      e,
      l,
      a,
      n
    )), Tr(t), u;
  }
  function Tr(t) {
    P.H = ci;
    var e = Ht !== null && Ht.next !== null;
    if (hl = 0, Kt = Ht = ht = null, Pu = !1, Qn = 0, Ka = null, e) throw Error(o(300));
    t === null || Jt || (t = t.dependencies, t !== null && Vu(t) && (Jt = !0));
  }
  function xr(t, e, l, a) {
    ht = t;
    var n = 0;
    do {
      if (Za && (Ka = null), Qn = 0, Za = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Kt = Ht = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      P.H = Tv, u = e(l, a);
    } while (Za);
    return u;
  }
  function vv() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vn(e) : e, t = t.useState()[0], (Ht !== null ? Ht.memoizedState : null) !== t && (ht.flags |= 1024), e;
  }
  function nf() {
    var t = ti !== 0;
    return ti = 0, t;
  }
  function uf(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function cf(t) {
    if (Pu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Pu = !1;
    }
    hl = 0, Kt = Ht = ht = null, Za = !1, Qn = ti = 0, Ka = null;
  }
  function oe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Kt === null ? ht.memoizedState = Kt = t : Kt = Kt.next = t, Kt;
  }
  function Vt() {
    if (Ht === null) {
      var t = ht.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ht.next;
    var e = Kt === null ? ht.memoizedState : Kt.next;
    if (e !== null)
      Kt = e, Ht = t;
    else {
      if (t === null)
        throw ht.alternate === null ? Error(o(467)) : Error(o(310));
      Ht = t, t = {
        memoizedState: Ht.memoizedState,
        baseState: Ht.baseState,
        baseQueue: Ht.baseQueue,
        queue: Ht.queue,
        next: null
      }, Kt === null ? ht.memoizedState = Kt = t : Kt = Kt.next = t;
    }
    return Kt;
  }
  function ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vn(t) {
    var e = Qn;
    return Qn += 1, Ka === null && (Ka = []), t = mr(Ka, t, e), e = ht, (Kt === null ? e.memoizedState : Kt.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? nd : ud), t;
  }
  function li(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vn(t);
      if (t.$$typeof === R) return;
      if (t.$$typeof === it) return le(t);
    }
    throw Error(o(438, String(t)));
  }
  function ff(t) {
    var e = null, l = ht.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = ht.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ei(), ht.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Ct;
    return e.index++, l;
  }
  function vl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ai(t) {
    var e = Vt();
    return sf(e, Ht, t);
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
      var f = i = null, r = null, b = e, T = !1;
      do {
        var O = b.lane & -536870913;
        if (O !== b.lane ? (Et & O) === O : (hl & O) === O) {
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
            }), O === sa && (T = !0);
          else if ((hl & g) === g) {
            b = b.next, g === sa && (T = !0);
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
            }, r === null ? (f = r = O, i = u) : r = r.next = O, ht.lanes |= g, Ll |= g;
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
          }, r === null ? (f = r = g, i = u) : r = r.next = g, ht.lanes |= O, Ll |= O;
        b = b.next;
      } while (b !== null && b !== e);
      if (r === null ? i = u : r.next = f, !xe(u, t.memoizedState) && (Jt = !0, T && (l = Xa, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = r, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function of(t) {
    var e = Vt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      xe(u, e.memoizedState) || (Jt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function jr(t, e, l) {
    var a = ht, n = Vt(), u = St;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !xe(
      (Ht || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Jt = !0), n = n.queue, mf(Ar.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Kt !== null && (Kt.memoizedState.tag & 1) !== 0, Ja(
      t ? 9 : 8,
      { destroy: void 0 },
      zr.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, wt === null) throw Error(o(349));
      u || (hl & 127) !== 0 || Nr(a, e, l);
    }
    return l;
  }
  function Nr(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ht.updateQueue, e === null ? (e = ei(), ht.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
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
      return !xe(t, l);
    } catch {
      return !0;
    }
  }
  function _r(t) {
    var e = aa(t, 2);
    e !== null && Se(e, t, 2);
  }
  function rf(t) {
    var e = oe();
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
      Ht,
      typeof a == "function" ? a : vl
    );
  }
  function gv(t, e, l, a, n) {
    if (ii(t)) throw Error(o(485));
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
      P.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Cr(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Cr(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = P.T, i = {};
      i.types = u !== null ? u.types : null, P.T = i;
      try {
        var f = l(n, a), r = P.S;
        r !== null && r(i, f), Dr(t, e, f);
      } catch (b) {
        df(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), P.T = u;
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
    if (St) {
      var l = wt.formState;
      if (l !== null) {
        t: {
          var a = ht;
          if (St) {
            if (Yt) {
              e: {
                for (var n = Yt, u = He; n.nodeType !== 8; ) {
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
            _l(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = oe(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hr,
      lastRenderedState: e
    }, l.queue = a, l = ed.bind(
      null,
      ht,
      a
    ), a.dispatch = l, a = rf(!1), u = Sf.bind(
      null,
      ht,
      !1,
      a.queue
    ), a = oe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = gv.bind(
      null,
      ht,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Br(t) {
    var e = Vt();
    return Yr(e, Ht, t);
  }
  function Yr(t, e, l) {
    if (e = sf(
      t,
      e,
      Hr
    )[0], t = ai(vl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Vn(e);
      } catch (i) {
        throw i === Qa ? Ju : i;
      }
    else a = e;
    e = Vt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (ht.flags |= 2048, Ja(
      9,
      { destroy: void 0 },
      yv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function yv(t, e) {
    t.action = e;
  }
  function qr(t) {
    var e = Vt(), l = Ht;
    if (l !== null)
      return Yr(e, l, t);
    Vt(), e = e.memoizedState, l = Vt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ja(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ht.updateQueue, e === null && (e = ei(), ht.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Gr() {
    return Vt().memoizedState;
  }
  function ni(t, e, l, a) {
    var n = oe();
    ht.flags |= t, n.memoizedState = Ja(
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
    Ht !== null && a !== null && lf(a, Ht.memoizedState.deps) ? n.memoizedState = Ja(e, u, l, a) : (ht.flags |= t, n.memoizedState = Ja(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Lr(t, e) {
    ni(8390656, 8, t, e);
  }
  function mf(t, e) {
    ui(2048, 8, t, e);
  }
  function Sv(t) {
    ht.flags |= 4;
    var e = ht.updateQueue;
    if (e === null)
      e = ei(), ht.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Xr(t) {
    var e = Vt().memoizedState;
    return Sv({ ref: e, nextImpl: t }), function() {
      if ((_t & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Qr(t, e) {
    return ui(4, 2, t, e);
  }
  function Vr(t, e) {
    return ui(4, 4, t, e);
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
    l = l != null ? l.concat([t]) : null, ui(4, 4, Zr.bind(null, e, t), l);
  }
  function hf() {
  }
  function Jr(t, e) {
    var l = Vt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && lf(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Fr(t, e) {
    var l = Vt();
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
    return l === void 0 || (hl & 1073741824) !== 0 && (Et & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = nm(), ht.lanes |= t, Ll |= t, l);
  }
  function kr(t, e, l, a) {
    return xe(l, e) ? l : Hl.current !== null ? (t = vf(t, l, a), xe(t, e) || (Jt = !0), t) : (hl & 106) === 0 || (hl & 1073741824) !== 0 && (Et & 261930) === 0 ? (Jt = !0, t.memoizedState = l) : (t = nm(), ht.lanes |= t, Ll |= t, e);
  }
  function Wr(t, e, l, a, n) {
    var u = ot.p;
    ot.p = u !== 0 && 8 > u ? u : 8;
    var i = P.T, f = {};
    f.types = i !== null ? i.types : null, P.T = f, Sf(t, !1, e, l);
    try {
      var r = n(), b = P.S;
      if (b !== null && b(f, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var T = mv(
          r,
          a
        );
        Zn(
          t,
          e,
          T,
          Oe(t)
        );
      } else
        Zn(
          t,
          e,
          a,
          Oe(t)
        );
    } catch (O) {
      Zn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: O },
        Oe()
      );
    } finally {
      ot.p = u, i !== null && f.types !== null && (i.types = f.types), P.T = i;
    }
  }
  function bv() {
  }
  function gf(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = $r(t).queue;
    Wr(
      t,
      n,
      e,
      nl,
      l === null ? bv : function() {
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
      Oe()
    );
  }
  function yf() {
    return le(mn);
  }
  function Pr() {
    return Vt().memoizedState;
  }
  function td() {
    return Vt().memoizedState;
  }
  function pv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Oe();
          t = Rl(l);
          var a = Ul(e, t, l);
          a !== null && (Se(a, e, l), qn(a, e, l)), e = { cache: Vc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Ev(t, e, l) {
    var a = Oe();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ii(t) ? ld(e, l) : (l = Hc(t, e, l, a), l !== null && (Se(l, t, a), ad(l, e, a)));
  }
  function ed(t, e, l) {
    var a = Oe();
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
    if (ii(t)) ld(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, f = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = f, xe(f, i))
            return Bu(t, e, n, 0), wt === null && wu(), !1;
        } catch {
        }
      if (l = Hc(t, e, n, a), l !== null)
        return Se(l, t, a), ad(l, e, a), !0;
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
    }, ii(t)) {
      if (e) throw Error(o(479));
    } else
      e = Hc(
        t,
        l,
        a,
        2
      ), e !== null && Se(e, t, 2);
  }
  function ii(t) {
    var e = t.alternate;
    return t === ht || e !== null && e === ht;
  }
  function ld(t, e) {
    Za = Pu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ad(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ao(t, l);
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
  }, nd = {
    readContext: le,
    use: li,
    useCallback: function(t, e) {
      return oe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: le,
    useEffect: Lr,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ni(
        4194308,
        4,
        Zr.bind(null, e, t),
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
      var l = oe();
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
      var a = oe();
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
      }, a.queue = t, t = t.dispatch = Ev.bind(
        null,
        ht,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = oe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rf(t);
      var e = t.queue, l = ed.bind(null, ht, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: hf,
    useDeferredValue: function(t, e) {
      var l = oe();
      return vf(l, t, e);
    },
    useTransition: function() {
      var t = rf(!1);
      return t = Wr.bind(
        null,
        ht,
        t.queue,
        !0,
        !1
      ), oe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = ht, n = oe();
      if (St) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), wt === null)
          throw Error(o(349));
        (Et & 127) !== 0 || Nr(a, e, l);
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
      var t = oe(), e = wt.identifierPrefix;
      if (St) {
        var l = ke, a = Fe;
        l = (a & ~(1 << 32 - Ee(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ti++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = hv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: yf,
    useFormState: wr,
    useActionState: wr,
    useOptimistic: function(t) {
      var e = oe();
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
        ht,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ff,
    useCacheRefresh: function() {
      return oe().memoizedState = pv.bind(
        null,
        ht
      );
    },
    useEffectEvent: function(t) {
      var e = oe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((_t & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, ud = {
    readContext: le,
    use: li,
    useCallback: Jr,
    useContext: le,
    useEffect: mf,
    useImperativeHandle: Kr,
    useInsertionEffect: Qr,
    useLayoutEffect: Vr,
    useMemo: Fr,
    useReducer: ai,
    useRef: Gr,
    useState: function() {
      return ai(vl);
    },
    useDebugValue: hf,
    useDeferredValue: function(t, e) {
      var l = Vt();
      return kr(
        l,
        Ht.memoizedState,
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
    useSyncExternalStore: jr,
    useId: Pr,
    useHostTransitionStatus: yf,
    useFormState: Br,
    useActionState: Br,
    useOptimistic: function(t, e) {
      var l = Vt();
      return Mr(l, Ht, t, e);
    },
    useMemoCache: ff,
    useCacheRefresh: td,
    useEffectEvent: Xr
  }, Tv = {
    readContext: le,
    use: li,
    useCallback: Jr,
    useContext: le,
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
      var l = Vt();
      return Ht === null ? vf(l, t, e) : kr(
        l,
        Ht.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = of(vl)[0], e = Vt().memoizedState;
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
      var l = Vt();
      return Ht !== null ? Mr(l, Ht, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ff,
    useCacheRefresh: td,
    useEffectEvent: Xr
  };
  function bf(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : z({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var pf = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Oe(), n = Rl(a);
      n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (Se(e, t, a), qn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Oe(), n = Rl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (Se(e, t, a), qn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Oe(), a = Rl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ul(t, a, l), e !== null && (Se(e, t, l), qn(e, t, l));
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
      l === e && (l = z({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function fd(t) {
    Hu(t);
  }
  function sd(t) {
    console.error(t);
  }
  function od(t) {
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
      fi(t, e);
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
  function xv(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ca(
        e,
        l,
        n,
        !0
      ), l = ae.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return fe === null ? _i() : l.alternate === null && Qt === 0 && (Qt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), us(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), us(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return us(t, a, n), _i(), !1;
    }
    if (St)
      return e = ae.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Gc && (t = Error(o(422), { cause: a }), Un(De(t, l)))) : (a !== Gc && (e = Error(o(423), {
        cause: a
      }), Un(
        De(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = De(a, l), n = Ef(
        t.stateNode,
        a,
        n
      ), Wc(t, n), Qt !== 4 && (Qt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = De(u, l), Pn === null ? Pn = [u] : Pn.push(u), Qt !== 4 && (Qt = 2), e === null) return !0;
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
  var Tf = Error(o(461)), Jt = !1;
  function kt(t, e, l, a) {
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
    ), f = nf(), t !== null && !Jt ? (uf(t, e, n), gl(t, e, n)) : (St && f && Lu(e), e.flags |= 1, kt(t, e, a, n), e.child);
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
      )) : (t = qu(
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
        if (Jt = !1, e.pendingProps = a = u, Mf(t, n))
          (t.flags & 131072) !== 0 && (Jt = !0);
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
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ku(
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
      u !== null ? (Ku(e, u.cachePool), pr(e, u), Bl(), e.memoizedState = null) : (t !== null && Ku(e, null), Ic(), Bl());
    return kt(t, e, n, l), e.child;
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
    return u = u === null ? null : { parent: Zt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ku(e, null), Ic(), Er(e), t !== null && ca(t, e, a, !0), e.childLanes = n, null;
  }
  function si(t, e) {
    return e = oi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function bd(t, e, l) {
    return ma(e, t.child, null, l), t = si(e, e.pendingProps), t.flags |= 2, je(e), e.memoizedState = null, t;
  }
  function jv(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (St) {
        if (a.mode === "hidden")
          return t = si(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Kn(null, t);
        if (tf(e), (t = Yt) ? (t = Zm(
          t,
          He
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: ke } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = lr(t), l.return = e, e.child = l, $t = e, Yt = null)) : t = null, t === null) throw _l(e);
        return e.lanes = 536870912, null;
      }
      return si(e, a);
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
      else if (Jt || ca(t, e, l, !1), n = (l & t.childLanes) !== 0, Jt || n) {
        if (Hl.current === null) {
          if (a = wt, a !== null && (i = no(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, aa(t, i), Se(a, t, i), Tf;
          _i();
        }
        e = bd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Yt = Be(i.nextSibling), $t = e, St = !0, Ol = null, He = !1, t !== null && ur(e, t), e = si(e, a), e.flags |= 134221824;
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
    ), a = nf(), t !== null && !Jt ? (uf(t, e, n), gl(t, e, n)) : (St && a && Lu(e), e.flags |= 1, kt(t, e, l, n), e.child);
  }
  function pd(t, e, l, a, n, u) {
    return fa(e), e.updateQueue = null, l = xr(
      e,
      a,
      l,
      n
    ), Tr(t), a = nf(), t !== null && !Jt ? (uf(t, e, u), gl(t, e, u)) : (St && a && Lu(e), e.flags |= 1, kt(t, e, l, u), e.child);
  }
  function Ed(t, e, l, a, n) {
    if (fa(e), e.stateNode === null) {
      var u = Ya, i = l.contextType;
      typeof i == "object" && i !== null && (u = le(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = pf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Fc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? le(i) : Ya, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (bf(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && pf.enqueueReplaceState(u, u.state, null), Ln(e, a, u, n), Gn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, r = va(l, f);
      u.props = r;
      var b = u.context, T = l.contextType;
      i = Ya, typeof T == "object" && T !== null && (i = le(T));
      var O = l.getDerivedStateFromProps;
      T = typeof O == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, T || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || b !== i) && cd(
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
      )) ? (T || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, kc(t, e), i = e.memoizedProps, T = va(l, i), u.props = T, O = e.pendingProps, g = u.context, b = l.contextType, r = Ya, typeof b == "object" && b !== null && (r = le(b)), f = l.getDerivedStateFromProps, (b = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== O || g !== r) && cd(
        e,
        u,
        a,
        r
      ), Dl = !1, g = e.memoizedState, u.state = g, Ln(e, a, u, n), Gn();
      var E = e.memoizedState;
      i !== O || g !== E || Dl || t !== null && t.dependencies !== null && Vu(t.dependencies) ? (typeof f == "function" && (bf(
        e,
        l,
        f,
        a
      ), E = e.memoizedState), (T = Dl || id(
        e,
        l,
        T,
        a,
        g,
        E,
        r
      ) || t !== null && t.dependencies !== null && Vu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, E, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        E,
        r
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = E), u.props = a, u.state = E, u.context = r, a = T) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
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
    )) : kt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = gl(
      t,
      e,
      n
    ), t;
  }
  function Td(t, e, l, a) {
    return ua(), e.flags |= 256, kt(t, e, l, a), e.child;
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
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ae), t;
  }
  function xd(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ne.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (St) {
        if (n ? wl(e) : Bl(), (t = Yt) ? (t = Zm(
          t,
          He
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: ke } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = lr(t), l.return = e, e.child = l, $t = e, Yt = null)) : t = null, t === null) throw _l(e);
        return Ns(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Bl(), n = e.mode, u = oi(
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
        return Nv(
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
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Nf(l) : (u = n.cachePool, u !== null ? (f = Zt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = rr(), n = {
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
    return e = oi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function oi(t, e) {
    return t = he(22, t, null, e), t.lanes = 0, t;
  }
  function ri(t, e, l) {
    return ma(e, t.child, null, l), t = Af(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Nv(t, e, l, a, n, u, i, f) {
    if (l)
      return e.flags & 256 ? (wl(e), e.flags &= -257, ri(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (Bl(), e.child = t.child, e.flags |= 128, null) : (Bl(), u = n.fallback, i = e.mode, n = oi(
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
      return a = r, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Un({ value: n, source: null, stack: null })), ri(
        t,
        e,
        f
      );
    }
    if (Jt || ca(t, e, f, !1), a = (f & t.childLanes) !== 0, Jt || a) {
      if (Hl.current !== null)
        return ri(
          t,
          e,
          f
        );
      if (a = wt, a !== null && (n = no(
        a,
        f
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, aa(t, n), Se(a, t, n), Tf;
      return js(u) || _i(), ri(
        t,
        e,
        f
      );
    }
    return js(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Yt = Be(u.nextSibling), $t = e, St = !0, Ol = null, He = !1, t !== null && ur(e, t), e = Af(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function jd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Qu(t.return, e, l);
  }
  function Nd(t) {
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
    var i = ne.current;
    if (e.flags & 128)
      return Xn(e, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Xn(e, i), n === "backwards" && t !== null ? (Of(t), kt(t, e, a, l), Of(t)) : kt(t, e, a, l), a = St ? Rn : 0, !f && t !== null && (t.flags & 128) !== 0)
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
        l = Nd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Of(e)), di(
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
        l = Nd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), di(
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
    return Ml(e, e.type, a.value), kt(t, e, a.children, l), e.child;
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
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Vu(t)));
  }
  function zv(t, e, l) {
    switch (e.tag) {
      case 3:
        yu(e, e.stateNode.containerInfo), Ml(e, Zt, t.memoizedState.cache), ua();
        break;
      case 27:
      case 5:
        lc(e);
        break;
      case 4:
        yu(e, e.stateNode.containerInfo);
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
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Xn(e, ne.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Ml(e, Zt, t.memoizedState.cache);
    }
    return gl(t, e, l);
  }
  function Ad(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Jt = !0;
      else {
        if (!Mf(t, l) && (e.flags & 128) === 0)
          return Jt = !1, zv(
            t,
            e,
            l
          );
        Jt = (t.flags & 131072) !== 0;
      }
    else
      Jt = !1, St && (e.flags & 1048576) !== 0 && nr(e, Rn, e.index);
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
              if (n === _) {
                e.tag = 11, e = hd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ft) {
                e.tag = 14, e = vd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === it) {
                e.tag = 10, e.type = t, e = zd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = zt(t) || t, Error(o(306, e, ""));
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
          if (yu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, kc(t, e), Ln(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Ml(e, Zt, a), a !== u.cache && Qc(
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
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Yt = Be(t.firstChild), $t = e, St = !0, Ol = null, He = !0, l = yr(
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
            kt(t, e, a, l);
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
        )) ? e.memoizedState = l : St || (e.stateNode = Cm(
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
        return lc(e), t === null && St && (a = e.stateNode = Fm(
          e.type,
          e.pendingProps,
          Tl.current
        ), $t = e, He = !0, n = Yt, Zl(e.type) ? (zs = n, Yt = Be(a.firstChild)) : Yt = n), kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), Fa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && St && ((n = a = Yt) && (a = pg(
          a,
          e.type,
          e.pendingProps,
          He
        ), a !== null ? (e.stateNode = a, $t = e, Yt = Be(a.firstChild), He = !1, n = !0) : n = !1), n || _l(e)), lc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, ys(n, u) ? a = null : i !== null && ys(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = af(
          t,
          e,
          vv,
          null,
          null,
          l
        ), mn._currentValue = n), Fa(t, e), kt(t, e, a, l), e.child;
      case 6:
        return t === null && St && ((t = l = Yt) && (l = Eg(
          l,
          e.pendingProps,
          He
        ), l !== null ? (e.stateNode = l, $t = e, Yt = null, t = !0) : t = !1), t || _l(e)), null;
      case 13:
        return xd(t, e, l);
      case 4:
        return yu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ma(
          e,
          null,
          a,
          l
        ) : kt(t, e, a, l), e.child;
      case 11:
        return hd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Fa(t, e), kt(t, e, a, l), e.child;
      case 8:
        return kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return zd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, fa(e), n = le(n), a = a(n), e.flags |= 1, kt(t, e, a, l), e.child;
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
        return jv(t, e, l);
      case 22:
        return yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return fa(e), a = le(Zt), t === null ? (n = Kc(), n === null && (n = wt, u = Vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Fc(e), Ml(e, Zt, n)) : ((t.lanes & l) !== 0 && (kc(t, e), Ln(e, null, null, l), Gn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ml(e, Zt, a)) : (a = u.cache, Ml(e, Zt, a), a !== n.cache && Qc(
          e,
          [Zt],
          l,
          !0
        ))), kt(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : St && Lu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Fa(t, e), kt(t, e, a.children, l), e.child;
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
          throw da = Fu, Jc;
    } else t.flags &= -16777217;
  }
  function Od(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ah(e))
      if (fm()) t.flags |= 8192;
      else
        throw da = Fu, Jc;
  }
  function mi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? eo() : 536870912, t.lanes |= e, Pa |= e);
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
  function Av(t, e, l) {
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
        return qt(e), null;
      case 1:
        return qt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ml(Zt), Na(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (La(e) ? yl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Lc())), qt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (yl(e), u !== null ? (qt(e), Od(e, u)) : (qt(e), Cf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (yl(e), qt(e), Od(e, u)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && yl(e), qt(e), Cf(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Su(e), l = Tl.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ke.current, La(e) ? ir(e) : (t = Fm(n, a, l), e.stateNode = t, yl(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Su(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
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
        return qt(e), e.subtreeFlags &= -33554433, Cf(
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
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = $t, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ee] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Am(t.nodeValue, l)), t || _l(e, !0);
          } else
            t = nu(t).createTextNode(
              a
            ), t[ee] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = La(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ee] = e;
            } else
              ua(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            l = Lc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return qt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = La(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[ee] = e;
            } else
              ua(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), n = !1;
          } else
            n = Lc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
        }
        return je(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), mi(e, e.updateQueue), qt(e), null);
      case 4:
        return Na(), t === null && ds(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return ml(e.type), qt(e), null;
      case 19:
        if (ef(e), a = e.memoizedState, a === null) return qt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Jn(a, !1);
          else {
            if (Qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Iu(t), u !== null) {
                  for (e.flags |= 128, Jn(a, !1), t = u.updateQueue, e.updateQueue = t, mi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    er(l, t), l = l.sibling;
                  return Xn(
                    e,
                    ne.current & 1 | 2
                  ), St && rl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && be() > Ni && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Iu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, mi(e, t), Jn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !St)
                return qt(e), null;
            } else
              2 * be() - a.renderingStartTime > Ni && l !== 536870912 && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = be(), t.sibling = null, u = ne.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || St ? Xn(e, u) : (l = u, Bt(ae, e), Bt(ne, l), fe === null && (fe = e)), St && rl(e, a.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return je(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && mi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && te(oa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ml(Zt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Ov(t, e) {
    switch (qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ml(Zt), Na(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Su(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (je(e), e.alternate === null)
            throw Error(o(340));
          ua();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (je(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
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
        return je(e), Pc(), t !== null && te(oa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ml(Zt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function _d(t, e) {
    switch (qc(e), e.tag) {
      case 3:
        ml(Zt), Na();
        break;
      case 26:
      case 27:
      case 5:
        Su(e);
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
        ef(e);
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
      Rt(e, e.return, f);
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
              } catch (T) {
                Rt(
                  n,
                  r,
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
  function Md(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        br(e, l);
      } catch (a) {
        Rt(t, t.return, a);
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
            var n = t.stateNode, u = fl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Ym(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new _e(t);
              d(
                t.child,
                !1,
                Sg,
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
      Rt(t, e, f);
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
    for (var e = t.return; e !== null && (Rf(e) && bg(t.stateNode, e.stateNode), !Df(e)); )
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
      Rt(t, t.return, n);
    }
  }
  function Hf(t, e, l) {
    try {
      var a = t.stateNode;
      tg(a, t.type, l, e), a[me] = e;
    } catch (n) {
      Rt(t, t.return, n);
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
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Je)), hi(t, a), At = !0;
    else if (n !== 4 && (n === 27 && (hi(t, a), a = null, Zl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
  function vi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), hi(t, a), At = !0;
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
  function Ud(t) {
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
  function Hd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (gi = !0);
  }
  var $e = null;
  function wd() {
    var t = $e;
    return $e = null, t;
  }
  var ve = 0;
  function ka(t, e, l, a, n) {
    return ve = 0, Bd(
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
        gi = !0, wm(
          i,
          ve === 0 ? e : e + "_" + ve,
          l
        ), ve++;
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
  function yi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (yi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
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
      u !== "none" ? ka(t, n, u, null, !1) ? (yi(t), l.paired || e || an(t, a.onEnter)) : Ie(t.child, !1) : yi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Yf(t, e), t = t.sibling;
    else yi(t);
  }
  function qf(t) {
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
      var e = t.memoizedProps, l = fl(e, t.stateNode), a = Ne !== null ? Ne.get(l) : void 0, n = sl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (ka(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Ne.delete(l), an(t, e.onShare)) : an(t, e.onExit) : Ie(t.child, !1)), Ne !== null && qf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gf(t), t = t.sibling;
    else
      Ne !== null && qf(t);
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
  function Si(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ie(t.child, !1), Lf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Si(t), t = t.sibling;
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
        if (u !== null && ve < u.length) {
          var b = u[ve], T = ps(r);
          (b.view || T.view) && (f = !0);
          var O;
          if (O = (t.flags & 4) === 0)
            if (T.clip) O = !0;
            else {
              O = b.rect;
              var g = T.rect;
              O = O.y !== g.y || O.x !== g.x || O.height !== g.height || O.width !== g.width;
            }
          O && (t.flags |= 4), T.abs ? T = !b.abs : (b = b.rect, T = T.rect, T = b.height !== T.height || b.width !== T.width), T && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && wm(
          r,
          ve === 0 ? l : l + "_" + ve,
          n
        ), f && (t.flags & 4) !== 0 || ($e === null && ($e = []), $e.push(
          r,
          ve === 0 ? a : a + "_" + ve,
          e.memoizedProps
        )), ve++;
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
        ve = 0, n = Xf(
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
  var It = !1, Mt = !1, Pe = !1, Qf = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, Pt = null, tl = !1, Wn = !1, bi = !1, Vf = !1;
  function _v(t, e, l) {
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
            var f = 0, r = -1, b = -1, T = 0, O = 0, g = t, E = null;
            e: for (; ; ) {
              for (var Y; g !== a || u !== 0 && g.nodeType !== 3 || (r = f + u), g !== i || n !== 0 && g.nodeType !== 3 || (b = f + n), g.nodeType === 3 && (f += g.nodeValue.length), (Y = g.firstChild) !== null; )
                E = g, g = Y;
              for (; ; ) {
                if (g === t) break e;
                if (E === a && ++T === u && (r = f), E === i && ++O === n && (b = f), (Y = g.nextSibling) !== null) break;
                g = E, E = g.parentNode;
              }
              g = Y;
            }
            a = r === -1 || b === -1 ? null : { start: r, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gs = { focusedElem: t, selectionRange: a }, hn = !1, l = (l & 335544064) === l, Pt = e, e = l ? 9270 : 1024; Pt !== null; ) {
      if (t = Pt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Gf(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Hd(t), pi(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Gf(a), pi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Hd(t), pi(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Pt = a) : (l && Yd(t), pi(l));
      }
    }
    Ne = null;
  }
  function pi(t) {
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
              var i = va(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (f) {
              Rt(e, e.return, f);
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
        a.return = e.return, Pt = a;
        break;
      }
      Pt = e.return;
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
              Rt(l, l.return, i);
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
              Rt(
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
            Rt(l, l.return, i);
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
        el(t, l), a & 4 && Jd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Lv.bind(
          null,
          l
        ), Tg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || It, !a) {
          var u = e !== null && e.memoizedState !== null || Mt;
          e = It, n = Mt, It = a, (Mt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xe(
            t,
            l,
            a
          )) : el(t, l), It = e, Mt = n;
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
          Rt(t, t.return, r);
        }
        Kf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, At = !0;
        } catch (r) {
          Rt(t, t.return, r);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? Hm(f, !0) : Hm(t.stateNode, !1);
        } catch (r) {
          Rt(t, t.return, r);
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
    e !== null && (t.alternate = null, Vd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Nu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Gt = null, ge = !1;
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      Zd(t, e, l), l = l.sibling;
  }
  function Zd(t, e, l) {
    if (pe && typeof pe.onCommitFiberUnmount == "function")
      try {
        pe.onCommitFiberUnmount(bn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Mt || ue(l, e), Ge(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Mt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Mt || ue(l, e), kn(l);
        var a = Gt, n = ge;
        Zl(l.type) && (Gt = l.stateNode, ge = !1), Ge(
          t,
          e,
          l
        ), km(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Gt = a, ge = n;
        break;
      case 5:
        Mt || ue(l, e), kn(l);
      case 6:
        if (l.tag === 6 && kn(l), a = Gt, n = ge, Gt = null, Ge(
          t,
          e,
          l
        ), Gt = a, ge = n, Gt !== null)
          if (ge)
            try {
              (Gt.nodeType === 9 ? Gt.body : Gt.nodeName === "HTML" ? Gt.ownerDocument.body : Gt).removeChild(l.stateNode), At = !0;
            } catch (u) {
              Rt(
                l,
                e,
                u
              );
            }
          else
            try {
              Gt.removeChild(l.stateNode), At = !0;
            } catch (u) {
              Rt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Gt !== null && (ge ? (t = Gt, Um(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), vn(t)) : Um(Gt, l.stateNode));
        break;
      case 4:
        a = Gt, n = ge, Gt = l.stateNode.containerInfo, ge = !0, Ge(
          t,
          e,
          l
        ), Gt = a, ge = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yl(2, l, e), Mt || Yl(4, l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 1:
        Mt || (ue(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Cd(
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
        Mt = (a = Mt) || l.memoizedState !== null, Ge(
          t,
          e,
          l
        ), Mt = a;
        break;
      case 30:
        ue(l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 7:
        Mt || ue(l, e), Ge(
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
        Rt(e, e.return, l);
      }
    }
  }
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        vn(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
  }
  function Mv(t) {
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
  function Ei(t, e) {
    var l = Mv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Xv.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function re(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, f = e, r = f;
        t: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (Zl(r.type)) {
                Gt = r.stateNode, ge = !1;
                break t;
              }
              break;
            case 5:
              Gt = r.stateNode, ge = !1;
              break t;
            case 3:
            case 4:
              Gt = r.stateNode.containerInfo, ge = !0;
              break t;
          }
          r = r.return;
        }
        if (Gt === null) throw Error(o(160));
        Zd(i, f, u), Gt = null, ge = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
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
        re(e, t, l), de(t), n & 4 && (Yl(3, t, t.return), Fn(3, t), Yl(5, t, t.return));
        break;
      case 1:
        re(e, t, l), de(t), n & 512 && (Mt || a === null || ue(a, a.return)), n & 64 && It && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Le, re(e, t, l), de(t), n & 512 && (Mt || a === null || ue(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (It)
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Tn] || a[ee] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ie(a, e, l), a[ee] = t, Wt(a), e = a;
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
                        a = n.createElement(e), ie(a, e, l), n.head.appendChild(a);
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
                        a = n.createElement(e), ie(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[ee] = t, Wt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                It || Ms(u, t.type, t.stateNode);
            else
              t.stateNode = th(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : n.count--, l === null ? It || Ms(u, t.type, t.stateNode) : th(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Hf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        re(e, t, l), de(t), n & 512 && (Mt || a === null || ue(a, a.return)), a !== null && n & 4 && Hf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Pe, Pe = !1, re(e, t, l), Pe = u, de(t), n & 512 && (Mt || a === null || ue(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ca(e, ""), At = !0;
          } catch (T) {
            Rt(t, t.return, T);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Hf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Qf = !0);
        break;
      case 6:
        if (re(e, t, l), de(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, At = !0;
          } catch (T) {
            Rt(t, t.return, T);
          }
        }
        break;
      case 3:
        if (At = !1, wi = null, u = Le, Le = uu(e.containerInfo), re(e, t, l), Le = u, de(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vn(e.containerInfo);
          } catch (T) {
            Rt(t, t.return, T);
          }
        Qf && (Qf = !1, kd(t)), At = !1;
        break;
      case 4:
        n = Pe, Pe = It, a = vo(), u = Le, Le = uu(
          t.stateNode.containerInfo
        ), re(e, t, l), de(t), Le = u, At && Wn && (bi = !0), At = a, Pe = n;
        break;
      case 12:
        re(e, t, l), de(t);
        break;
      case 31:
        re(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 13:
        re(e, t, l), de(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ji = be()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = It, r = Mt, b = Pe;
        It = f || u, Pe = b || u, Mt = r || i, re(e, t, l), Mt = r, Pe = b, It = f, de(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || It || Mt || (e = i || Mt, l = It, a = Mt, It = u || It, Mt = e, ql(t, 2), It = l, Mt = a), !u && Pe || Zf(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ei(t, l))));
        break;
      case 19:
        re(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 30:
        n & 512 && (Mt || a === null || ue(a, a.return)), n = vo(), u = Wn, i = (l & 335544064) === l, f = t.memoizedProps, Wn = i && sl(
          f.default,
          f.update
        ) !== "none", re(e, t, l), de(t), i && a !== null && At && (t.flags |= 4), Wn = u, At = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Mt || a === null || ue(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        re(e, t, l), de(t);
    }
  }
  function de(t) {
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
            vi(
              t,
              r,
              f,
              i
            );
            break;
          case 5:
            var b = l.stateNode;
            l.flags & 32 && (Ca(b, ""), l.flags &= -33);
            var T = wf(t);
            vi(
              t,
              T,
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
        Rt(t, t.return, E);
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
          if (Vf = tl = !1, wd(), Wa(e, t), !tl && !bi) {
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
          a = tl, tl = !1, Wa(e, t), tl && (bi = !0), tl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Yf(t, !1) : Wa(e, t));
          break;
        case 30:
          a = tl, n = wd(), tl = !1, Wa(e, t), tl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = fl(u, i), i = fl(l.memoizedProps, i);
          var f = sl(u.default, u.update);
          f === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, ve = 0, e = Xf(
            t,
            l,
            e,
            i,
            f,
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
          ue(l, l.return);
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
          ue(l, l.return), l.tag !== 5 && l.tag !== 27 || kn(l), ql(
            l,
            a
          );
          break;
        case 6:
          kn(l);
          break;
        case 26:
          ue(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Mt || n.parentNode.removeChild(n), ql(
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
          ue(l, l.return), ql(
            l,
            a
          );
          break;
        case 7:
          ue(l, l.return);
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
            } catch (T) {
              Rt(a, a.return, T);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var r = a.stateNode;
            try {
              var b = n.shared.hiddenCallbacks;
              if (b !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < b.length; n++)
                  Sr(b[n], r);
            } catch (T) {
              Rt(a, a.return, T);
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
          r = u.stateNode, u.memoizedState !== null || r === null || It || Ms(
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
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Si(e);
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
            Rt(e, e.return, b);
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
        i = e.stateNode, f = e.alternate, e.memoizedState !== null ? (n && f !== null && f.memoizedState === null && Si(f), i._visibility & 2 ? we(
          t,
          e,
          l,
          a
        ) : $n(
          t,
          e
        )) : (n && f !== null && f.memoizedState !== null && Si(e), i._visibility & 2 ? we(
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
          var T = i.stateNode;
          i.memoizedState !== null ? T._visibility & 2 ? $a(
            u,
            i,
            f,
            r,
            n
          ) : $n(
            u,
            i
          ) : (T._visibility |= 2, $a(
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
        ), t.flags & ga && (t.memoizedState !== null ? wg(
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
          n.paired = null, Ne === null && (Ne = /* @__PURE__ */ new Map()), Ne.set(a, n);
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
          Pt = a, em(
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
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ti(t)) : In(t);
        break;
      default:
        In(t);
    }
  }
  function Ti(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Pt = a, em(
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
          Yl(8, e, e.return), Ti(e);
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
  function em(t, e) {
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
          Hn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Pt = a;
      else
        t: for (l = t; Pt !== null; ) {
          a = Pt;
          var n = a.sibling, u = a.return;
          if (Vd(a), a === l) {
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
  var Cv = {
    getCacheForType: function(t) {
      var e = le(Zt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return le(Zt).controller.signal;
    }
  }, Dv = typeof WeakMap == "function" ? WeakMap : Map, _t = 0, wt = null, bt = null, Et = 0, Dt = 0, ze = null, Gl = !1, Ia = !1, kf = !1, Sl = 0, Qt = 0, Ll = 0, Sa = 0, xi = 0, Ae = 0, Pa = 0, Pn = null, ye = null, Wf = !1, ji = 0, lm = 0, Ni = 1 / 0, zi = null, Xl = null, Lt = 0, Qe = null, ba = null, ll = 0, $f = 0, If = null, am = null, tn = null, en = null, ln = null, tu = 0, Ai = null;
  function Oe() {
    return (_t & 2) !== 0 && Et !== 0 ? Et & -Et : P.T !== null ? fs() : uo();
  }
  function nm() {
    if (Ae === 0)
      if ((Et & 536870912) === 0 || St) {
        var t = Eu;
        Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), Ae = t;
      } else Ae = 536870912;
    return t = ae.current, t !== null && (t.flags |= 32), Ae;
  }
  function an(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Ym(
        fl(t.memoizedProps, l)
      )), en === null && (en = []), en.push(e.bind(null, a));
    }
  }
  function Se(t, e, l) {
    (t === wt && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (nn(t, 0), Ql(
      t,
      Et,
      Ae,
      !1
    )), En(t, l), ((_t & 2) === 0 || t !== wt) && (t === wt && ((_t & 2) === 0 && (Sa |= l), Qt === 4 && Ql(
      t,
      Et,
      Ae,
      !1
    )), al(t));
  }
  function um(t, e, l) {
    if ((_t & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || pn(t, e), n = a ? Hv(t, e) : ts(t, e, !0), u = a;
    do {
      if (n === 0) {
        Ia && !a && Ql(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Rv(l)) {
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
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Ql(
                a,
                e,
                Ae,
                !Gl
              );
              break t;
            case 2:
              ye = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = ji + 300 - be(), 10 < n)) {
            if (Ql(
              a,
              e,
              Ae,
              !Gl
            ), xu(a, 0, !0) !== 0) break t;
            ll = e, a.timeoutHandle = bs(
              im.bind(
                null,
                a,
                l,
                ye,
                zi,
                Wf,
                e,
                Ae,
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
            ye,
            zi,
            Wf,
            e,
            Ae,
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
  function im(t, e, l, a, n, u, i, f, r, b, T, O, g, E) {
    t.timeoutHandle = -1;
    var Y = e.subtreeFlags, J = (u & 335544064) === u;
    if (O = null, (J || Y & 8192 || (Y & 16785408) === 16785408) && (O = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Je
    }, Ne = null, Id(
      e,
      u,
      O
    ), J && (Y = O, J = t.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (Y.count++, Y.waitingForViewTransition = !0, Y = fu.bind(Y), J.finished.then(Y, Y))), Y = (u & 62914560) === u ? ji - be() : (u & 4194048) === u ? lm - be() : 0, Y = Bg(
      O,
      Y
    ), Y !== null)) {
      ll = u, t.cancelPendingCommit = Y(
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
          T,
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
      T,
      O
    );
  }
  function Rv(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!xe(u(), n)) return !1;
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
    e = to(t, e), e &= ~xi, e &= ~Sa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Ee(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && lo(t, l, e);
  }
  function Oi() {
    return (_t & 6) === 0 ? (eu(0), !1) : !0;
  }
  function Pf() {
    if (bt !== null) {
      if (Dt === 0)
        var t = bt.return;
      else
        t = bt, dl = ia = null, cf(t), Va = null, Yn = 0, t = bt;
      for (; t !== null; )
        _d(t.alternate, t), t = t.return;
      bt = null;
    }
  }
  function nn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, ag(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ll = 0, Pf(), wt = t, bt = l = ol(t.current, null), Et = e, Dt = 0, ze = null, Gl = !1, Ia = pn(t, e), kf = !1, Pa = Ae = xi = Sa = Ll = Qt = 0, ye = Pn = null, Wf = !1, Sl = to(t, e), wu(), l;
  }
  function cm(t, e) {
    ht = null, P.H = ci, e === Qa || e === Ju ? (e = hr(), Dt = 3) : e === Jc ? (e = hr(), Dt = 4) : Dt = e === Tf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ze = e, bt === null && (Qt = 1, fi(
      t,
      De(e, t.current)
    ));
  }
  function fm() {
    var t = ae.current;
    return t === null ? !0 : (Et & 4194048) === Et ? fe === null : (Et & 62914560) === Et || (Et & 536870912) !== 0 ? t === fe : !1;
  }
  function sm() {
    var t = P.H;
    return P.H = ci, t === null ? ci : t;
  }
  function om() {
    var t = P.A;
    return P.A = Cv, t;
  }
  function _i() {
    Qt = 4, Gl || (Et & 4194048) !== Et && ae.current !== null || (Ia = !0), (Ll & 134217727) === 0 && (Sa & 134217727) === 0 || wt === null || Ql(
      wt,
      Et,
      Ae,
      !1
    );
  }
  function ts(t, e, l) {
    var a = _t;
    _t |= 2;
    var n = sm(), u = om();
    (wt !== t || Et !== e) && (zi = null, nn(t, e)), e = !1;
    var i = Qt;
    t: do
      try {
        if (Dt !== 0 && bt !== null) {
          var f = bt, r = ze;
          switch (Dt) {
            case 8:
              Pf(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var b = Dt;
              if (Dt = 0, ze = null, un(t, f, r, b), l && Ia) {
                i = 0;
                break t;
              }
              break;
            default:
              b = Dt, Dt = 0, ze = null, un(t, f, r, b);
          }
        }
        Uv(), i = Qt;
        break;
      } catch (T) {
        cm(t, T);
      }
    while (!0);
    return e && t.shellSuspendCounter++, dl = ia = null, _t = a, P.H = n, P.A = u, bt === null && (wt = null, Et = 0, wu()), i;
  }
  function Uv() {
    for (; bt !== null; ) rm(bt);
  }
  function Hv(t, e) {
    var l = _t;
    _t |= 2;
    var a = sm(), n = om();
    wt !== t || Et !== e ? (zi = null, Ni = be() + 500, nn(t, e)) : Ia = pn(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && bt !== null) {
          e = bt;
          var u = ze;
          e: switch (Dt) {
            case 1:
              Dt = 0, ze = null, un(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (dr(u)) {
                Dt = 0, ze = null, dm(e);
                break;
              }
              e = function() {
                Dt !== 2 && Dt !== 9 || wt !== t || (Dt = 7), al(t);
              }, u.then(e, e);
              break t;
            case 3:
              Dt = 7;
              break t;
            case 4:
              Dt = 5;
              break t;
            case 7:
              dr(u) ? (Dt = 0, ze = null, dm(e)) : (Dt = 0, ze = null, un(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (bt.tag) {
                case 26:
                  i = bt.memoizedState;
                case 5:
                case 27:
                  var f = bt;
                  if (i ? ah(i) : f.stateNode.complete) {
                    Dt = 0, ze = null;
                    var r = f.sibling;
                    if (r !== null) bt = r;
                    else {
                      var b = f.return;
                      b !== null ? (bt = b, Mi(b)) : bt = null;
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
              Pf(), Qt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        wv();
        break;
      } catch (T) {
        cm(t, T);
      }
    while (!0);
    return dl = ia = null, P.H = a, P.A = n, _t = l, bt !== null ? 0 : (wt = null, Et = 0, wu(), Qt);
  }
  function wv() {
    for (; bt !== null && !Ph(); )
      rm(bt);
  }
  function rm(t) {
    var e = Ad(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Mi(t) : bt = e;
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
          Et
        );
        break;
      case 11:
        e = pd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Et
        );
        break;
      case 5:
        cf(e);
        var a = e;
        a === $t && (St ? (Xu(a), a.tag === 5 && a.stateNode != null && (Yt = a.stateNode)) : (Xu(a), St = !0));
      default:
        _d(l, e), e = bt = er(e, Sl), e = Ad(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Mi(t) : bt = e;
  }
  function un(t, e, l, a) {
    dl = ia = null, cf(e), Va = null, Yn = 0;
    var n = e.return;
    try {
      if (xv(
        t,
        n,
        e,
        l,
        Et
      )) {
        Qt = 1, fi(
          t,
          De(l, t.current)
        ), bt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw bt = n, u;
      Qt = 1, fi(
        t,
        De(l, t.current)
      ), bt = null;
      return;
    }
    e.flags & 32768 ? (St || a === 1 ? t = !0 : Ia || (Et & 536870912) !== 0 ? t = !1 : (Gl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ae.current, a !== null && a.tag === 13 && (a.flags |= 16384))), mm(e, t)) : Mi(e);
  }
  function Mi(t) {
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
      var l = Av(
        e.alternate,
        e,
        Sl
      );
      if (l !== null) {
        bt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        bt = e;
        return;
      }
      bt = e = t;
    } while (e !== null);
    Qt === 0 && (Qt = 5);
  }
  function mm(t, e) {
    do {
      var l = Ov(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, bt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        bt = t;
        return;
      }
      bt = t = l;
    } while (t !== null);
    Qt = 6, bt = null;
  }
  function hm(t, e, l, a, n, u, i, f, r, b, T, O) {
    t.cancelPendingCommit = null;
    do
      Ci();
    while (Lt !== 0);
    if ((_t & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === wt && (bt = wt = null, Et = 0), ba = e, Qe = t, ll = l, If = n, am = a, Bv(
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
  function Bv(t, e, l, a, n, u, i) {
    var f = e.lanes | e.childLanes;
    if ($f = f, f |= Uc, s0(
      t,
      l,
      f,
      a,
      n,
      u
    ), en = null, (l & 335544064) === l ? (ln = rv(t), a = 10262) : (ln = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Qv(bu, function() {
      return ns(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), gi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = P.T, P.T = null, n = ot.p, ot.p = 2, u = _t, _t |= 4;
      try {
        _v(t, e, l);
      } finally {
        _t = u, ot.p = n, P.T = a;
      }
    }
    Lt = 1, gi ? tn = sg(
      i,
      t.containerInfo,
      ln,
      es,
      ls,
      qv,
      as,
      ns,
      Yv
    ) : (es(), ls(), as());
  }
  function Yv(t) {
    if (Lt !== 0) {
      var e = Qe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function qv() {
    Lt === 3 && (Lt = 0, Wd(ba, Qe), Lt = 4);
  }
  function es() {
    if (Lt === 1) {
      Lt = 0;
      var t = Qe, e = ba, l = ll, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = P.T, P.T = null;
        var n = ot.p;
        ot.p = 2;
        var u = _t;
        _t |= 4;
        try {
          Wn = bi = !1, Fd(e, t, l), l = gs;
          var i = Zo(t.containerInfo), f = l.focusedElem, r = l.selectionRange;
          if (i !== f && f && f.ownerDocument && Vo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (r !== null && _c(f)) {
              var b = r.start, T = r.end;
              if (T === void 0 && (T = b), "selectionStart" in f)
                f.selectionStart = b, f.selectionEnd = Math.min(
                  T,
                  f.value.length
                );
              else {
                var O = f.ownerDocument || document, g = O && O.defaultView || window;
                if (g.getSelection) {
                  var E = g.getSelection(), Y = f.textContent.length, J = Math.min(r.start, Y), vt = r.end === void 0 ? J : Math.min(r.end, Y);
                  !E.extend && J > vt && (i = vt, vt = J, J = i);
                  var S = Qo(
                    f,
                    J
                  ), m = Qo(
                    f,
                    vt
                  );
                  if (S && m && (E.rangeCount !== 1 || E.anchorNode !== S.node || E.anchorOffset !== S.offset || E.focusNode !== m.node || E.focusOffset !== m.offset)) {
                    var p = O.createRange();
                    p.setStart(S.node, S.offset), E.removeAllRanges(), J > vt ? (E.addRange(p), E.extend(m.node, m.offset)) : (p.setEnd(m.node, m.offset), E.addRange(p));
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
          _t = u, ot.p = n, P.T = a;
        }
      }
      t.current = e, Lt = 2;
    }
  }
  function ls() {
    if (Lt === 2) {
      Lt = 0;
      var t = Qe, e = ba, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var a = ot.p;
        ot.p = 2;
        var n = _t;
        _t |= 4;
        try {
          Xd(t, e.alternate, e);
        } finally {
          _t = n, ot.p = a, P.T = l;
        }
      }
      Lt = 3;
    }
  }
  function as() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = tn;
      tn = null, t0();
      var e = Qe, l = ba, a = ll, n = am, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Lt = 5 : (Lt = 0, ba = Qe = null, vm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Xl = null), rc(a), l = l.stateNode, pe && typeof pe.onCommitFiberRoot == "function")
        try {
          pe.onCommitFiberRoot(
            bn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = P.T, u = ot.p, ot.p = 2, P.T = null;
        try {
          for (var i = e.onRecoverableError, f = 0; f < n.length; f++) {
            var r = n[f];
            i(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          P.T = l, ot.p = u;
        }
      }
      if (n = en, i = ln, ln = null, n !== null && (en = null, i === null && (i = []), t !== null))
        for (r = 0; r < n.length; r++)
          l = (0, n[r])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (ll & 3) !== 0 && Ci(), al(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ai ? tu++ : (tu = 0, Ai = e) : (tu = 0, Ai = null), eu(0);
    }
  }
  function vm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Hn(e)));
  }
  function Ci() {
    return tn !== null && (tn.skipTransition(), tn = null), es(), ls(), as(), ns();
  }
  function ns() {
    if (Lt !== 5) return !1;
    var t = Qe, e = $f;
    $f = 0;
    var l = rc(ll), a = P.T, n = ot.p;
    try {
      ot.p = 32 > l ? 32 : l, P.T = null, l = If, If = null;
      var u = Qe, i = ll;
      if (Lt = 0, ba = Qe = null, ll = 0, (_t & 6) !== 0) throw Error(o(331));
      var f = _t;
      if (_t |= 4, tm(u.current), $d(
        u,
        u.current,
        i,
        l
      ), _t = f, eu(0, !1), pe && typeof pe.onPostCommitFiberRoot == "function")
        try {
          pe.onPostCommitFiberRoot(bn, u);
        } catch {
        }
      return !0;
    } finally {
      ot.p = n, P.T = a, vm(t, e);
    }
  }
  function gm(t, e, l) {
    e = De(l, e), e = Ef(t.stateNode, e, 2), t = Ul(t, e, 2), t !== null && (En(t, 2), al(t));
  }
  function Rt(t, e, l) {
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
      a = t.pingCache = new Dv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (kf = !0, n.add(l), t = Gv.bind(null, t, e, l), e.then(t, t));
  }
  function Gv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, wt === t && (Et & l) === l && ((Qt === 4 || Qt === 3 && (Et & 62914560) === Et && 300 > be() - ji) && (_t & 2) === 0 ? nn(t, 0) : xi |= l, Pa === Et && (Pa = 0)), al(t);
  }
  function ym(t, e) {
    e === 0 && (e = eo()), t = aa(t, e), t !== null && (En(t, e), al(t));
  }
  function Lv(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), ym(t, l);
  }
  function Xv(t, e) {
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
  function Qv(t, e) {
    return cc(t, e);
  }
  var cn = null, fn = null, is = !1, Di = !1, cs = !1, Vl = 0;
  function al(t) {
    t !== fn && t.next === null && (fn === null ? cn = fn = t : fn = fn.next = t), Di = !0, is || (is = !0, Zv());
  }
  function eu(t, e) {
    if (!cs && Di) {
      cs = !0;
      do
        for (var l = !1, a = cn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              u = (1 << 31 - Ee(42 | t) + 1) - 1, u &= n & ~(i & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Em(a, u));
          } else
            u = Et, u = xu(
              a,
              a === wt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || pn(a, u) || (l = !0, Em(a, u));
          a = a.next;
        }
      while (l);
      cs = !1;
    }
  }
  function Vv() {
    Sm();
  }
  function Sm() {
    Di = is = !1;
    var t = 0;
    Vl !== 0 && lg() && (t = Vl);
    for (var e = be(), l = null, a = cn; a !== null; ) {
      var n = a.next, u = bm(a, e);
      u === 0 ? (a.next = null, l === null ? cn = n : l.next = n, n === null && (fn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Di = !0)), a = n;
    }
    Lt !== 0 && Lt !== 5 || eu(t), Vl !== 0 && (Vl = 0);
  }
  function bm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Ee(u), f = 1 << i, r = n[i];
      r === -1 ? ((f & l) === 0 || (f & a) !== 0) && (n[i] = f0(f, e)) : r <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = wt, l = Et, l = xu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && fc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || pn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && fc(a), rc(l)) {
        case 2:
        case 8:
          l = Is;
          break;
        case 32:
          l = bu;
          break;
        case 268435456:
          l = Ps;
          break;
        default:
          l = bu;
      }
      return a = pm.bind(null, t), l = cc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && fc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function pm(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ci() && t.callbackNode !== l)
      return null;
    var a = Et;
    return a = xu(
      t,
      t === wt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (um(t, a, e), bm(t, be()), t.callbackNode != null && t.callbackNode === l ? pm.bind(null, t) : null);
  }
  function Em(t, e) {
    if (Ci()) return null;
    um(t, e, !0);
  }
  function Zv() {
    ng(function() {
      (_t & 6) !== 0 ? cc(
        $s,
        Vv
      ) : Sm();
    });
  }
  function fs() {
    if (Vl === 0) {
      var t = sa;
      t === 0 && (t = pu, pu <<= 1, (pu & 261888) === 0 && (pu = 256)), Vl = t;
    }
    return Vl;
  }
  function Tm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ou(t);
  }
  function Kv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Tm(
        (n[me] || null).action
      ), i = a.submitter;
      i && (e = (e = i[me] || null) ? Tm(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var f = new Du(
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
    var os = Rc[ss], Jv = os.toLowerCase(), Fv = os[0].toUpperCase() + os.slice(1);
    qe(
      Jv,
      "on" + Fv
    );
  }
  qe(Fo, "onAnimationEnd"), qe(ko, "onAnimationIteration"), qe(Wo, "onAnimationStart"), qe("dblclick", "onDoubleClick"), qe("focusin", "onFocus"), qe("focusout", "onBlur"), qe(av, "onTransitionRun"), qe(nv, "onTransitionStart"), qe(uv, "onTransitionCancel"), qe($o, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), ta(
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
  ), kv = new Set(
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
            } catch (T) {
              Hu(T);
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
            } catch (T) {
              Hu(T);
            }
            n.currentTarget = null, u = r;
          }
      }
    }
  }
  function pt(t, e) {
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
  var Ri = "_reactListening" + Math.random().toString(36).slice(2);
  function ds(t) {
    if (!t[Ri]) {
      t[Ri] = !0, oo.forEach(function(l) {
        l !== "selectionchange" && (kv.has(l) || rs(l, !1, t), rs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ri] || (e[Ri] = !0, rs("selectionchange", !1, e));
    }
  }
  function jm(t, e, l, a) {
    switch (mh(e)) {
      case 2:
        var n = Lg;
        break;
      case 8:
        n = Xg;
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
      var b = u, T = yc(l), O = [];
      t: {
        var g = Io.get(t);
        if (g !== void 0) {
          var E = Du, Y = t;
          switch (t) {
            case "keypress":
              if (Mu(l) === 0) break t;
            case "keydown":
            case "keyup":
              E = R0;
              break;
            case "focusin":
              Y = "focus", E = xc;
              break;
            case "focusout":
              Y = "blur", E = xc;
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
              E = E0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = Y0;
              break;
            case Fo:
            case ko:
            case Wo:
              E = j0;
              break;
            case $o:
              E = G0;
              break;
            case "scroll":
            case "scrollend":
              E = b0;
              break;
            case "wheel":
              E = X0;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = z0;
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
              E = w0;
              break;
            case "toggle":
            case "beforetoggle":
              E = V0;
          }
          var J = (e & 4) !== 0, vt = !J && (t === "scroll" || t === "scrollend"), S = J ? g !== null ? g + "Capture" : null : g;
          J = [];
          for (var m = b, p; m !== null; ) {
            var A = m;
            if (p = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || p === null || S === null || (A = jn(m, S), A != null && J.push(
              au(m, A, p)
            )), vt) break;
            m = m.return;
          }
          0 < J.length && (g = new E(
            g,
            Y,
            null,
            l,
            T
          ), O.push({ event: g, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", E && l !== gc && (Y = l.relatedTarget || l.fromElement) && (Pl(Y) || Y[za]))
            break t;
          (g || E) && (Y = T.window === T ? T : (E = T.ownerDocument) ? E.defaultView || E.parentWindow : window, g ? (E = l.relatedTarget || l.toElement, g = b, E = E ? Pl(E) : null, E !== null && (vt = D(E), J = E.tag, E !== vt || J !== 5 && J !== 27 && J !== 6) && (E = null)) : (g = null, E = b), g !== E && (J = Ao, A = "onMouseLeave", S = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (J = _o, A = "onPointerLeave", S = "onPointerEnter", m = "pointer"), vt = g == null ? Y : xn(g), p = E == null ? Y : xn(E), Y = new J(
            A,
            m + "leave",
            g,
            l,
            T
          ), Y.target = vt, Y.relatedTarget = p, A = null, Pl(T) === b && (J = new J(
            S,
            m + "enter",
            E,
            l,
            T
          ), J.target = p, J.relatedTarget = vt, A = J), vt = A, J = g && E ? gt(
            g,
            E,
            Wv
          ) : null, g !== null && Nm(
            O,
            Y,
            g,
            J,
            !1
          ), E !== null && vt !== null && Nm(
            O,
            vt,
            E,
            J,
            !0
          )));
        }
        t: {
          if (g = b ? xn(b) : window, E = g.nodeName && g.nodeName.toLowerCase(), E === "select" || E === "input" && g.type === "file")
            var Z = Bo;
          else if (Ho(g))
            if (Yo)
              Z = tv;
            else {
              Z = I0;
              var Tt = $0;
            }
          else
            E = g.nodeName, !E || E.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? b && vc(b.elementType) && (Z = Bo) : Z = P0;
          if (Z && (Z = Z(t, b))) {
            wo(
              O,
              Z,
              l,
              T
            );
            break t;
          }
          Tt && Tt(t, g, b);
        }
        switch (Tt = b ? xn(b) : window, t) {
          case "focusin":
            (Ho(Tt) || Tt.contentEditable === "true") && (Ha = Tt, Mc = b, Dn = null);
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
            Cc = !1, Ko(O, l, T);
            break;
          case "selectionchange":
            if (lv) break;
          case "keydown":
          case "keyup":
            Ko(O, l, T);
        }
        var lt;
        if (Nc)
          t: {
            switch (t) {
              case "compositionstart":
                var st = "onCompositionStart";
                break t;
              case "compositionend":
                st = "onCompositionEnd";
                break t;
              case "compositionupdate":
                st = "onCompositionUpdate";
                break t;
            }
            st = void 0;
          }
        else
          Ua ? Ro(t, l) && (st = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (st = "onCompositionStart");
        st && (Mo && l.locale !== "ko" && (Ua || st !== "onCompositionStart" ? st === "onCompositionEnd" && Ua && (lt = No()) : (Nl = T, pc = "value" in Nl ? Nl.value : Nl.textContent, Ua = !0)), Tt = Ui(b, st), 0 < Tt.length && (st = new Oo(
          st,
          t,
          null,
          l,
          T
        ), O.push({ event: st, listeners: Tt }), lt ? st.data = lt : (lt = Uo(l), lt !== null && (st.data = lt)))), (lt = K0 ? J0(t, l) : F0(t, l)) && (st = Ui(b, "onBeforeInput"), 0 < st.length && (Tt = new Oo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), O.push({
          event: Tt,
          listeners: st
        }), Tt.data = lt)), Kv(
          O,
          t,
          b,
          l,
          T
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
  function Wv(t) {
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
  var $v = /\r\n?/g, Iv = /\u0000|\uFFFD/g;
  function zm(t) {
    return (typeof t == "string" ? t : "" + t).replace($v, `
`).replace(Iv, "");
  }
  function Am(t, e) {
    return e = zm(e), zm(t) === e;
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
        To(t, a, u);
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
        a != null && (t.onclick = Je);
        return;
      case "onScroll":
        a != null && pt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && pt("scrollend", t);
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
        pt("beforetoggle", t), pt("toggle", t), zu(t, "popover", a);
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
          l = y0.get(l) || l, zu(t, l, a);
        else return;
    }
    At = !0;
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
        a != null && pt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && pt("scrollend", t);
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
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[me] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            At = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : zu(t, l, a);
          }
        return;
    }
    At = !0;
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
        pt("error", t), pt("load", t);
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
                  Ut(t, e, u, i, l, null);
              }
          }
        n && Ut(t, e, "srcSet", l.srcSet, l, null), a && Ut(t, e, "src", l.src, l, null);
        return;
      case "input":
        pt("invalid", t);
        var f = u = i = n = null, r = null, b = null;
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
                  r = T;
                  break;
                case "defaultChecked":
                  b = T;
                  break;
                case "value":
                  u = T;
                  break;
                case "defaultValue":
                  f = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ut(t, e, a, T, l, null);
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
        pt("invalid", t), a = i = u = null;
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
                Ut(t, e, n, f, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ma(t, !!a, e, !1) : l != null && Ma(t, !!a, l, !0);
        return;
      case "textarea":
        pt("invalid", t), u = n = a = null;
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
                Ut(t, e, i, f, l, null);
            }
        po(t, a, n, u);
        return;
      case "option":
        for (r in l)
          l.hasOwnProperty(r) && (a = l[r], a != null) && (r === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ut(t, e, r, a, l, null));
        return;
      case "dialog":
        pt("beforetoggle", t), pt("toggle", t), pt("cancel", t), pt("close", t);
        break;
      case "iframe":
      case "object":
        pt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < lu.length; a++)
          pt(lu[a], t);
        break;
      case "image":
        pt("error", t), pt("load", t);
        break;
      case "details":
        pt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        pt("error", t), pt("load", t);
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
                Ut(t, e, b, a, l, null);
            }
        return;
      default:
        if (vc(e)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && hs(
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
    for (f in l)
      l.hasOwnProperty(f) && (a = l[f], a != null && Ut(t, e, f, a, l, null));
  }
  var Pv = {};
  function tg(t, e, l, a) {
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
        var n = null, u = null, i = null, f = null, r = null, b = null, T = null;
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
                a.hasOwnProperty(E) || Ut(t, e, E, null, a, O);
            }
        }
        for (var g in a) {
          var E = a[g];
          if (O = l[g], a.hasOwnProperty(g) && (E != null || O != null))
            switch (g) {
              case "type":
                E !== O && (At = !0), u = E;
                break;
              case "name":
                E !== O && (At = !0), n = E;
                break;
              case "checked":
                E !== O && (At = !0), b = E;
                break;
              case "defaultChecked":
                E !== O && (At = !0), T = E;
                break;
              case "value":
                E !== O && (At = !0), i = E;
                break;
              case "defaultValue":
                E !== O && (At = !0), f = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, e));
                break;
              default:
                E !== O && Ut(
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
          T,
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
                a.hasOwnProperty(u) || Ut(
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
                u !== r && (At = !0), g = u;
                break;
              case "defaultValue":
                u !== r && (At = !0), f = u;
                break;
              case "multiple":
                u !== r && (At = !0), i = u;
              default:
                u !== r && Ut(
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
                Ut(t, e, f, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (At = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (At = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Ut(t, e, i, n, a, u);
            }
        bo(t, g, E);
        return;
      case "option":
        for (var Y in l)
          g = l[Y], l.hasOwnProperty(Y) && g != null && !a.hasOwnProperty(Y) && (Y === "selected" ? t.selected = !1 : Ut(
            t,
            e,
            Y,
            null,
            a,
            g
          ));
        for (r in a)
          g = a[r], E = l[r], a.hasOwnProperty(r) && g !== E && (g != null || E != null) && (r === "selected" ? (g !== E && (At = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ut(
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
        for (var J in l)
          g = l[J], l.hasOwnProperty(J) && g != null && !a.hasOwnProperty(J) && Ut(t, e, J, null, a, g);
        for (b in a)
          if (g = a[b], E = l[b], a.hasOwnProperty(b) && g !== E && (g != null || E != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(o(137, e));
                break;
              default:
                Ut(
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
          for (var vt in l)
            g = l[vt], l.hasOwnProperty(vt) && g !== void 0 && !a.hasOwnProperty(vt) && hs(
              t,
              e,
              vt,
              void 0,
              a,
              g
            );
          for (T in a)
            g = a[T], E = l[T], !a.hasOwnProperty(T) || g === E || g === void 0 && E === void 0 || hs(
              t,
              e,
              T,
              g,
              a,
              E
            );
          return;
        }
    }
    for (var S in l)
      g = l[S], l.hasOwnProperty(S) && g != null && !a.hasOwnProperty(S) && Ut(t, e, S, null, a, g);
    for (O in a)
      g = a[O], E = l[O], !a.hasOwnProperty(O) || g === E || g == null && E == null || Ut(t, e, O, g, a, E);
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
  function eg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, f = n.duration;
        if (u && f && Om(i)) {
          for (i = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], b = r.startTime;
            if (b > f) break;
            var T = r.transferSize, O = r.initiatorType;
            T && Om(O) && (r = r.responseEnd, i += T * (r < f ? 1 : (f - b) / (r - b)));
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
    ).createElement(t), l[ee] = a, l[me] = e, ie(l, t, e), Wt(l), l;
  }
  function ys(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Ss = null;
  function lg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ss ? !1 : (Ss = t, !0) : (Ss = null, !1);
  }
  var bs = typeof setTimeout == "function" ? setTimeout : void 0, ag = typeof clearTimeout == "function" ? clearTimeout : void 0, Dm = typeof Promise == "function" ? Promise : void 0, Rm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bs, ng = typeof queueMicrotask == "function" ? queueMicrotask : typeof Dm < "u" ? function(t) {
    return Dm.resolve(null).then(t).catch(ug);
  } : bs;
  function ug(t) {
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
  function ig(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function ps(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return ig(e, l, t);
  }
  function cg(t) {
    return t.documentElement.clientHeight;
  }
  function fg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function sg(t, e, l, a, n, u, i, f, r) {
    var b = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var T = b.startViewTransition({
        update: function() {
          var g = b.defaultView, E = g.navigation && g.navigation.transition, Y = b.fonts.status;
          a();
          var J = [];
          if (Y === "loaded" && (cg(b), b.fonts.status === "loading" && J.push(b.fonts.ready)), Y = J.length, t !== null)
            for (var vt = t.suspenseyImages, S = 0, m = 0; m < vt.length; m++) {
              var p = vt[m];
              if (!p.complete) {
                var A = p.getBoundingClientRect();
                if (0 < A.bottom && 0 < A.right && A.top < g.innerHeight && A.left < g.innerWidth) {
                  if (S += nh(p), S > Bi) {
                    J.length = Y;
                    break;
                  }
                  p = new Promise(
                    fg.bind(p)
                  ), J.push(p);
                }
              }
            }
          if (0 < J.length)
            return g = Promise.race([
              Promise.all(J),
              new Promise(function(Z) {
                return setTimeout(Z, 500);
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
      b.__reactViewTransition = T;
      var O = [];
      return T.ready.then(
        function() {
          for (var g = b.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < g.length; E++) {
            var Y = g[E], J = Y.effect, vt = J.pseudoElement;
            if (vt != null && vt.startsWith("::view-transition")) {
              O.push(Y), Y = J.getKeyframes();
              for (var S = vt = void 0, m = !0, p = 0; p < Y.length; p++) {
                var A = Y[p], Z = A.width;
                if (vt === void 0) vt = Z;
                else if (vt !== Z) {
                  m = !1;
                  break;
                }
                if (Z = A.height, S === void 0) S = Z;
                else if (S !== Z) {
                  m = !1;
                  break;
                }
                delete A.width, delete A.height, A.transform === "none" && delete A.transform;
              }
              m && vt !== void 0 && S !== void 0 && (J.setKeyframes(Y), m = getComputedStyle(
                J.target,
                J.pseudoElement
              ), m.width !== vt || m.height !== S) && (m = Y[0], m.width = vt, m.height = S, m = Y[Y.length - 1], m.width = vt, m.height = S, J.setKeyframes(Y));
            }
          }
          i();
        },
        function(g) {
          b.__reactViewTransition === T && (b.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && r(g);
          } finally {
            a(), n(), i();
          }
        }
      ), T.finished.finally(function() {
        for (var g = 0; g < O.length; g++)
          O[g].cancel();
        b.__reactViewTransition === T && (b.__reactViewTransition = null), f();
      }), T;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function pa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  pa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : z({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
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
  function _e(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  _e.prototype.addEventListener = function(t, e, l) {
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
          og,
          t,
          f,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function og(t, e, l, a) {
    return at(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  _e.prototype.removeEventListener = function(t, e, l) {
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
        rg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function rg(t, e, l, a) {
    return at(t).removeEventListener(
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
  _e.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = at(e);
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
  }, _e.prototype.focus = function(t) {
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
    return t.tag === 6 ? !1 : (t = at(t), xg(t, e));
  }
  _e.prototype.focusLast = function(t) {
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
  _e.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = at(t), t = nu(t).activeElement, t !== null && d(
      this._fragmentFiber.child,
      !1,
      dg,
      t,
      void 0,
      void 0
    ));
  };
  function dg(t, e) {
    return t.tag === 6 ? !1 : (t = at(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  _e.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), d(
      this._fragmentFiber.child,
      !1,
      mg,
      t,
      void 0,
      void 0
    );
  };
  function mg(t, e) {
    return t.tag === 6 || (t = at(t), e.observe(t)), !1;
  }
  _e.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), d(
        this._fragmentFiber.child,
        !1,
        hg,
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
  function hg(t, e) {
    return t.tag === 6 || (t = at(t), e.unobserve(t)), !1;
  }
  var Ve = [], Ts = !1;
  function vg(t, e, l) {
    Ve.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ts || (Ts = !0, jg(function() {
      Ts = !1;
      var a = Ve;
      Ve = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  _e.prototype.getClientRects = function() {
    var t = [];
    return d(
      this._fragmentFiber.child,
      !1,
      gg,
      t,
      void 0,
      void 0
    ), t;
  };
  function gg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = at(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  _e.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : at(e).getRootNode(t);
  }, _e.prototype.compareDocumentPosition = function(t) {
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
    var a = at(e);
    if (l.length === 0) {
      if (l = a, C(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = L(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = at(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = at(l[0]), n = at(l[l.length - 1]);
    var u = C(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), f = n.compareDocumentPosition(t), r = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || r || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || yg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function yg(t, e, l, a, n) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = gt(
      l,
      u,
      k
    ), e === null ? e = !1 : (d(
      e,
      !0,
      F,
      u,
      l
    ), u = x, x = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = gt(
      a,
      u,
      k
    ), e === null ? e = !1 : (d(
      e,
      !0,
      $,
      u,
      a
    ), u = x, et = x = null, e = u !== null)), e) : !1;
  }
  function Xm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  _e.prototype.scrollIntoView = function(t) {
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
      var a = L(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = at(a), Xm(t, l);
        return;
      }
      if (a = at(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = at(n), Xm(n, l)) : at(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Sg(t, e) {
    return t = at(t), Qm(t, e), !1;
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
  function bg(t, e) {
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
      typeof u.rootMargin == "string" ? vg(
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
          xs(l), Nu(l);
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
  function pg(t, e, l, a) {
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
  function Eg(t, e, l) {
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
  function Tg(t, e) {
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
  function xg(t, e) {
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
  function jg(t) {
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
      l.hasOwnProperty(a) && n != null && Ut(t, e, a, null, Pv, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Je && (t.onclick = null), Nu(t);
  }
  function As(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Nu(t);
  }
  var Ye = /* @__PURE__ */ new Map(), Wm = /* @__PURE__ */ new Set();
  function uu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var bl = ot.d;
  ot.d = {
    f: Ng,
    r: zg,
    D: Ag,
    C: Og,
    L: _g,
    m: Mg,
    X: Dg,
    S: Cg,
    M: Rg
  };
  function Ng() {
    var t = bl.f(), e = Oi();
    return t || e;
  }
  function zg(t) {
    var e = Aa(t);
    e !== null && e.tag === 5 && e.type === "form" ? Ir(e) : bl.r(t);
  }
  var on = typeof document > "u" ? null : document;
  function $m(t, e, l) {
    var a = on;
    if (a && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Wm.has(n) || (Wm.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ie(e, "link", t), Wt(e), a.head.appendChild(e)));
    }
  }
  function Ag(t) {
    bl.D(t), $m("dns-prefetch", t, null);
  }
  function Og(t, e) {
    bl.C(t, e), $m("preconnect", t, e);
  }
  function _g(t, e, l) {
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
      if (!(Ye.has(u) || (t = z(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(iu(u)) || e === "script" && a.querySelector(cu(u))))) {
        var i = a.createElement("link");
        ie(i, "link", t), e === "style" && (i[ju] = !0, i.onload = i.onerror = function() {
          so(i);
        }), Wt(i), a.head.appendChild(i);
      }
    }
  }
  function Mg(t, e) {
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
      if (!Ye.has(u) && (t = z({ rel: "modulepreload", href: t }, e), Ye.set(u, t), l.querySelector(n) === null)) {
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
  function Cg(t, e, l) {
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
          t = z(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(u)) && Os(t, l);
          var r = i = a.createElement("link");
          Wt(r), ie(r, "link", t), r._p = new Promise(function(b, T) {
            r.onload = b, r.onerror = T;
          }), r.addEventListener("load", function() {
            f.loading |= 1;
          }), r.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Hi(i, e, a);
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
  function Dg(t, e) {
    bl.X(t, e);
    var l = on;
    if (l && t) {
      var a = Oa(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = z({ src: t, async: !0 }, e), (e = Ye.get(n)) && _s(t, e), u = l.createElement("script"), Wt(u), ie(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Rg(t, e) {
    bl.M(t, e);
    var l = on;
    if (l && t) {
      var a = Oa(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = z({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && _s(t, e), u = l.createElement("script"), Wt(u), ie(u, "link", t), l.head.appendChild(u)), u = {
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
          }, Ye.set(t, u)), Ug(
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
    return z({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Ug(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ju] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ju] = !0, e.onload = e.onerror = so.bind(null, e), ie(e, "link", l), Wt(e), t.head.appendChild(e);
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
            return e.instance = a, Wt(a), a;
          var n = z({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Wt(a), ie(a, "style", n), Hi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = rn(l.href);
          var u = t.querySelector(
            iu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Wt(u), u;
          a = Pm(l), (n = Ye.get(n)) && Os(a, n), u = (t.ownerDocument || t).createElement("link"), Wt(u);
          var i = u;
          return i._p = new Promise(function(f, r) {
            i.onload = f, i.onerror = r;
          }), ie(u, "link", a), e.state.loading |= 4, Hi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = dn(l.src), (n = t.querySelector(
            cu(u)
          )) ? (e.instance = n, Wt(n), n) : (a = l, (n = Ye.get(u)) && (a = z({}, l), _s(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Wt(n), ie(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Hi(a, l.precedence, t));
    return e.instance;
  }
  function Hi(t, e, l) {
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
  var wi = null;
  function eh(t, e, l) {
    if (wi === null) {
      var a = /* @__PURE__ */ new Map(), n = wi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = wi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Tn] || u[ee] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function Hg(t, e, l) {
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
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += nh(e), t.suspenseyImages.push(e)), t = Yg.bind(t), e.decode().then(t, t));
  }
  function wg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = rn(a.href), u = e.querySelector(
          iu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = fu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Wt(u);
          return;
        }
        u = e.ownerDocument || e, a = Pm(a), (n = Ye.get(n)) && Os(a, n), u = u.createElement("link"), Wt(u);
        var i = u;
        i._p = new Promise(function(f, r) {
          i.onload = f, i.onerror = r;
        }), ie(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = fu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Bi = 0;
  function Bg(t, e) {
    return t.stylesheets && t.count === 0 && qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && qi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Bi === 0 && (Bi = 62500 * eg());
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
  function ih(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) qi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function fu() {
    this.count--, ih(this);
  }
  function Yg() {
    this.imgCount--, ih(this);
  }
  var Yi = null;
  function qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Yi = /* @__PURE__ */ new Map(), e.forEach(qg, t), Yi = null, fu.call(t));
  }
  function qg(t, e) {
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
  function Gg(t, e, l, a, n, u, i, f, r) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = sc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = sc(0), this.hiddenUpdates = sc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ch(t, e, l, a, n, u, i, f, r, b, T, O) {
    return t = new Gg(
      t,
      e,
      l,
      i,
      r,
      b,
      T,
      O,
      f
    ), e = 1, u === !0 && (e |= 24), u = he(3, null, null, e), t.current = u, u.stateNode = t, e = Vc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Fc(u), t;
  }
  function fh(t) {
    return t ? (t = Ya, t) : Ya;
  }
  function sh(t, e, l, a, n, u) {
    n = fh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Rl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ul(t, a, e), l !== null && (Se(l, t, e), qn(l, t, e));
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
      e !== null && Se(e, t, 67108864), Cs(t, 67108864);
    }
  }
  function dh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Oe();
      e = oc(e);
      var l = aa(t, e);
      l !== null && Se(l, t, e), Cs(t, e);
    }
  }
  var hn = !0;
  function Lg(t, e, l, a) {
    var n = P.T;
    P.T = null;
    var u = ot.p;
    try {
      ot.p = 2, Ds(t, e, l, a);
    } finally {
      ot.p = u, P.T = n;
    }
  }
  function Xg(t, e, l, a) {
    var n = P.T;
    P.T = null;
    var u = ot.p;
    try {
      ot.p = 8, Ds(t, e, l, a);
    } finally {
      ot.p = u, P.T = n;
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
          Gi,
          l
        ), hh(t, a);
      else if (Vg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (hh(t, a), e & 4 && -1 < Qg.indexOf(t)) {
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
                      var r = 1 << 31 - Ee(i);
                      f.entanglements[1] |= r, i &= ~r;
                    }
                    al(u), (_t & 6) === 0 && (Ni = be() + 500, eu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = aa(u, 2), f !== null && Se(f, u, 2), Oi(), Cs(u, 2);
            }
          if (u = Rs(a), u === null && ms(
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
  var Gi = null;
  function Us(t) {
    if (Gi = null, t = Pl(t), t !== null) {
      var e = D(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = H(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = q(e), t !== null) return t;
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
        switch (e0()) {
          case $s:
            return 2;
          case Is:
            return 8;
          case bu:
          case l0:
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
  var Hs = !1, Kl = null, Jl = null, Fl = null, su = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Map(), kl = [], Qg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
  function Vg(t, e, l, a, n) {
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
      var l = D(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = H(l), e !== null) {
            t.blockedOn = e, io(t.priority, function() {
              dh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = q(l), e !== null) {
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
  function Li(t) {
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
    Li(t) && l.delete(e);
  }
  function Zg() {
    Hs = !1, Kl !== null && Li(Kl) && (Kl = null), Jl !== null && Li(Jl) && (Jl = null), Fl !== null && Li(Fl) && (Fl = null), su.forEach(gh), ou.forEach(gh);
  }
  function Xi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Hs || (Hs = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Zg
    )));
  }
  var Qi = null;
  function yh(t) {
    Qi !== t && (Qi = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Qi === t && (Qi = null);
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
      return Xi(r, t);
    }
    Kl !== null && Xi(Kl, t), Jl !== null && Xi(Jl, t), Fl !== null && Xi(Fl, t), su.forEach(e), ou.forEach(e);
    for (var l = 0; l < kl.length; l++) {
      var a = kl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < kl.length && (l = kl[0], l.blockedOn === null); )
      vh(l), l.blockedOn === null && kl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[me] || null;
        if (typeof u == "function")
          i || yh(l);
        else if (i) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[me] || null)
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
  Vi.prototype.render = ws.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Oe();
    sh(l, a, t, e, null, null);
  }, Vi.prototype.unmount = ws.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      sh(t.current, 2, null, t, null, null), Oi(), e[za] = null;
    }
  };
  function Vi(t) {
    this._internalRoot = t;
  }
  Vi.prototype.unstable_scheduleHydration = function(t) {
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
  ot.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = U(e), t = t !== null ? M(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Kg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zi.isDisabled && Zi.supportsFiber)
      try {
        bn = Zi.inject(
          Kg
        ), pe = Zi;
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
    ), e.context = fh(null), l = e.current, a = Oe(), a = oc(a), n = Rl(a), n.callback = null, Ul(l, n, a), l = a, e.current.lanes = l, En(e, l), al(e), t[za] = e.current, ds(t), new Vi(e);
  }, mu.version = "19.3.1", mu;
}
var _h;
function ey() {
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
  return s(), qs.exports = ty(), qs.exports;
}
var ly = ey();
const ay = [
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
function ny({ paused: s }) {
  const y = B.useRef(null);
  return B.useEffect(() => {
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
    ay.map(([v, o, N], D) => /* @__PURE__ */ c.jsxs(
      "section",
      {
        className: "grid items-center gap-8 md:grid-cols-2",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: D === 1 ? "md:order-last" : "", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "kicker", children: [
              "0",
              D + 1,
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
function uy(s, y, v) {
  const o = s.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let D = !1, H = !1, q, w, U = 0;
  const M = [0, 1].map((z) => Array.from({ length: z ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function d(z, V) {
    const X = V === 1;
    o.strokeStyle = X ? "#aadfff55" : "#86bfff33", o.lineWidth = X ? 1.7 : 1, o.beginPath();
    for (const [ut, tt, W] of M[V]) {
      const dt = (tt + z * ((X ? 750 : 330) + W * 130)) % 1e3, yt = ut - dt * 0.21, it = (X ? 25 : 10) + W * 9;
      o.moveTo(yt, dt), o.lineTo(yt - it * 0.21, dt + it);
    }
    if (o.stroke(), o.lineWidth = 1, !!X)
      for (let ut = 0; ut < 16; ut++) {
        const tt = (z * 2.8 + ut * 0.731) % 1;
        if (tt > 0.56) continue;
        const W = 154 + ut * 67 % 352, dt = 854 - (W - 154) * 0.035;
        for (const yt of [-1, 1]) C(W + yt * tt * 12, dt - 65 * tt * (0.56 - tt), 3, 2, "#c1eaff99");
      }
  }
  let j = -1;
  function C(z, V, X, ut, tt) {
    o.fillStyle = tt, o.fillRect(Math.round(z), Math.round(V), Math.round(X), Math.round(ut));
  }
  function L(z, V, X, ut) {
    const tt = o.createRadialGradient(z, V, 0, z, V, X);
    tt.addColorStop(0, ut), tt.addColorStop(1, "transparent"), o.fillStyle = tt, o.fillRect(z - X, V - X, X * 2, X * 2);
  }
  function K(z, V, X, ut, tt) {
    const W = Math.floor(z * 12) % 6, dt = Math.max(0, 1 - Math.abs(tt - Math.round(tt)) * 6), yt = dt * (2 - dt) * 6, it = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][W], _ = "#080e21", Q = "#8296b9", G = "#253755";
    o.save(), o.translate(V, X), o.scale(ut / 34, ut / 34), C(-6, -1, 12, 1, "#0008"), o.translate(0, -yt - (W % 3 === 0 ? 1 : 0));
    function ft(ct, mt, xt, Ct, h) {
      const R = Math.max(Math.abs(xt - ct), Math.abs(Ct - mt));
      for (let I = 0; I <= R; I++) C(ct + (xt - ct) * I / R, mt + (Ct - mt) * I / R, 3, 3, h);
    }
    for (const ct of [0, 2]) {
      const mt = it[ct], xt = Math.round(mt / 2) + 1, Ct = ct ? _ : G;
      ft(-2, -8, xt, -6, Ct), ft(xt, -6, mt, it[ct + 1] - 3, Ct), C(mt, it[ct + 1] - 1, 4, 1, Q);
    }
    ft(-2, -9, 1, -13, _), ft(1, -12, -6, -10, G), C(-3, -9, 6, 2, "#c23322"), C(0, -18, 7, 6, _), C(1, -19, 5, 1, Q), C(1, -16, 6, 2, "#f4a55c"), C(4, -16, 2, 1, "white"), C(-1, -13, 6, 2, "#ff492a");
    for (let ct = 0; ct < 13; ct++) {
      const mt = -13 - ct * 0.21 + Math.sin(z * 10 - ct * 0.6) * ct * 0.11;
      C(-ct, mt, 1, 2, ct < 7 ? "#ff5531" : "#dc2814");
    }
    ft(2, -11, 5, -9, G), C(6, -11, 2, 3, _), o.restore();
  }
  function at(z, V) {
    const X = (z + 8) % 24, ut = Math.floor((z + 8) / 24);
    y && X >= 6 && j !== ut && (j = ut, v(ut));
    const tt = 3.04 - X * 0.19;
    if (tt < -1.65) return;
    const W = (_) => 590 + 940 / Math.max(0.77, _), dt = (_) => 710 + (_ - 590) * 0.051, yt = (_) => (_ - 590) * 0.205;
    function it(_, Q, G, ft, ct) {
      o.fillStyle = ct, o.beginPath(), o.moveTo(_, dt(_) - yt(_) * G), o.lineTo(Q, dt(Q) - yt(Q) * G), o.lineTo(Q, dt(Q) - yt(Q) * ft), o.lineTo(_, dt(_) - yt(_) * ft), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, X / 2);
    for (let _ = 8; _ >= 0; _--) {
      const Q = tt + _ * 0.31, G = W(Q), ft = W(Q + 0.305);
      if (ft >= 1493) continue;
      const ct = (mt) => ft + (G - ft) * mt;
      it(ft, G, 1, 0, V ? "#acb9be" : "#475568"), it(ft, G, 1, 0.97, "#bec7ce"), it(ft, G, 0.94, 0.88, "#253040"), it(ft, G, 0.25, 0.18, "#ec4931"), it(ft, G, 0.1, 0, "#142331");
      for (let mt = 0; mt < 9; mt++) {
        const xt = ct((mt + 0.14) / 9), Ct = ct((mt + 0.92) / 9);
        mt % 3 === 0 && it(xt, Ct, 0.86, 0.12, "#273648"), it(xt, Ct, 0.78, 0.41, "#0c1625"), it(xt + 1, Ct - 1, 0.75, 0.44, V ? "#485c74" : mt % 2 ? "#ffda98" : "#ffba77"), it(xt, Ct, 0.56, 0.53, "#533c4477"), it((xt + Ct) / 2, (xt + Ct) / 2 + 1, 0.77, 0.42, "#242733"), !V && mt % 3 === 1 && it(xt + 2, Ct - 2, 0.53, 0.44, "#6c4540");
      }
      if (_ === 0) {
        const mt = yt(G), xt = mt * 0.72, Ct = dt(G) - mt;
        C(G, Ct, xt, mt, "#253340"), C(G + 2, Ct + 3, xt - 4, mt * 0.69, "#080f1c"), C(G + xt * 0.21, Ct + mt * 0.065, xt * 0.58, mt * 0.067, "#fa603f"), C(G, Ct + mt * 0.73, xt, mt * 0.09, "#fa4425");
        for (const h of [0.07, 0.57])
          C(G + h * xt, Ct + mt * 0.2, xt * 0.36, mt * 0.37, "#18283b"), C(G + h * xt, Ct + mt * 0.7, xt * 0.24, mt * 0.09, "#fff1cf"), L(G + (h + 0.12) * xt, Ct + mt * 0.75, xt * 0.38, "#ff9556cc");
      }
    }
    if (y) {
      const _ = 4.25 - X * 0.31, Q = W(tt + _ * 0.31);
      _ > 0 && Q < 1470 && K(z, Q, dt(Q) - yt(Q), yt(Q), _);
    }
    o.restore();
  }
  function x(z, V) {
    if (V) {
      for (let tt = 0; tt < 24; tt++) {
        const W = 26 + tt % 5 * 7, dt = z * 1.6 + tt * 3, yt = (tt * 173 + z * W) % 980, it = (tt * 719 + z * W * 1.5) % 1760 + Math.sin(dt) * 13 - 44, _ = 2 + Math.abs(Math.cos(dt)) * 6;
        C(it, yt, _, 4, "#ea7586bb"), C(it + 2, yt - 2, _ * 0.6, 3, "#ffced3");
      }
      return;
    }
    const X = 520 + (z + 6) % 27 * 34, ut = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let tt = 0; tt < 12; tt++) C(X - 9 - tt * 5, ut + 2 + tt * 0.8, 5, 1, "#d2e5ff" + (85 - tt * 6).toString(16).padStart(2, "0"));
      C(X - 10, ut, 21, 3, "#111e32"), C(X - 9, ut - 4, 3, 5, "#111e32"), C(X - 3, ut - 3, 5, 9, "#111e32"), C(X + 9, ut, 3, 2, "#ffeed5"), z % 1.8 < 0.24 && (C(X - 10, ut - 5, 3, 3, "#ff5037"), L(X - 9, ut - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function et(z) {
    const V = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), y && x(z, V), V || d(z, 0), at(z, V);
    for (let X = 0; X < 17; X++) {
      const ut = 739 + Math.sin(X * 0.27 - z * 3) * X * 0.42;
      C(208 - X * 2, ut, 2, 12 - X * 0.6, V ? "#cc2716" : "#b92114"), C(208 - X * 2, ut, 2, 2, "#ff4627");
    }
    if (V)
      for (let X = 0; X < 5; X++) {
        const ut = (z * 38 + 710 + X * 25) % 1800, tt = 145 + Math.abs(X - 2) * 12, W = Math.sin(z * 6 + X) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(ut - 8, tt + W), o.lineTo(ut, tt), o.lineTo(ut + 8, tt + W), o.stroke(), o.lineWidth = 1;
      }
    else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(z * 2.4) + 0.08 * Math.sin(z * 13), L(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const ut = 745 + X * 76, tt = 741 + (ut - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(z * 3 + X * 1.7), C(ut, tt, 7, 5, "#ffc496"), C(ut - 2, tt + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(z * 2.3), L(307, 627, 32, "#ff472f"), L(1233, 29, 18, "#ff4828"), o.globalAlpha = 1, d(z, 1);
    }
  }
  function F(z) {
    z - w >= 30 && (U += Math.min(z - w, 90) / 1e3 * (y ? 1 : 0.5), w = z, et(U)), q = requestAnimationFrame(F);
  }
  function $() {
    cancelAnimationFrame(q);
    const z = D || N.matches || !H || document.hidden;
    et(U), w = performance.now(), z || (q = requestAnimationFrame(F));
  }
  const k = new IntersectionObserver(([z]) => {
    H = z.isIntersecting, $();
  });
  k.observe(s);
  const gt = new MutationObserver($);
  return gt.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", $), N.addEventListener("change", $), $(), { pause(z) {
    D = z, $();
  }, dispose() {
    cancelAnimationFrame(q), k.disconnect(), gt.disconnect(), document.removeEventListener("visibilitychange", $), N.removeEventListener("change", $);
  } };
}
const Mh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function Yh({
  home: s,
  paused: y,
  toggle: v
}) {
  const o = B.useRef(null), N = B.useRef(null), [D, H] = B.useState(0), [q, w, U] = Mh[D % Mh.length];
  B.useEffect(() => {
    const d = uy(o.current, s, H);
    return N.current = d, () => {
      d.dispose(), N.current = null;
    };
  }, [s]), B.useEffect(() => N.current?.pause(y), [y]);
  const M = y ? "Play animation" : "Pause animation";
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
      s && /* @__PURE__ */ c.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ c.jsx("canvas", { ref: o, id: "world", width: "1672", height: "941" })
    ] }),
    s && /* @__PURE__ */ c.jsx("a", { href: "#problem/" + q, className: "departure", children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Next stop: ",
      w,
      " · ",
      U
    ] }, D) }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": M,
        title: M,
        onClick: v,
        children: y ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Ch = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function iy({ paused: s }) {
  const [y, v] = B.useState(0), [o, N] = B.useState(!1);
  return B.useEffect(() => {
    if (s) return;
    const D = matchMedia("(prefers-reduced-motion: reduce)");
    let H;
    const q = window.setInterval(() => {
      document.hidden || D.matches || (N(!0), H = window.setTimeout(() => {
        D.matches || v((w) => (w + 1) % Ch.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(q), clearTimeout(H), N(!1);
    };
  }, [s]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: Ch[y] });
}
let Ta = "", $i = "", Fs = 0, qh, Gh;
function Lh() {
  Ta && (Ii(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= Fs && Lh();
}
function cy(s) {
  try {
    const y = s.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: v } = JSON.parse(atob(y));
    if (Number.isSafeInteger(v) && v * 1e3 > Date.now()) return v * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function Ii() {
  clearTimeout(qh), clearTimeout(Gh), Fs = 0, Ta = "", $i = "";
}
async function El(s, y, v = !0, o = "") {
  v && Ea();
  const N = Ta, D = { Accept: "application/json, text/plain" };
  if (v) {
    if (!N) throw Error("Log in to continue.");
    D.Authorization = "Bearer " + N;
  }
  o && (D["X-Demo"] = o), y && (D["Content-Type"] = "application/json");
  let H;
  try {
    H = await fetch("/api/" + s, {
      method: y ? "POST" : "GET",
      body: JSON.stringify(y),
      headers: D,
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
    throw v && H.status === 401 && Lh(), Error({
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
  let q;
  try {
    q = await H.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (v && N !== Ta) throw Error("Session changed.");
  return q;
}
async function fy(s, y) {
  const v = await El("arena", s, !y, y);
  if (v.error) throw Error(v.error);
  return v;
}
async function Xh(s, y, v = () => !0) {
  const o = await El("auth/login", { username: s, password: y }, !1);
  if (typeof o?.token != "string" || typeof o.username != "string" || !o.username)
    throw Error("Incomplete login response.");
  if (!v()) return;
  const N = cy(o.token);
  Ii(), Fs = N;
  const D = N - Date.now();
  qh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, D - 12e4)), Gh = setTimeout(Ea, D + 10), Ta = o.token, $i = o.username;
}
const Qh = (s) => El("auth/register", s, !1), Vh = () => El("auth/logout", {});
function Pi(s) {
  if (!s) throw Error("Unexpected data from CodeKar. Try again.");
}
const Zh = (s) => Number.isSafeInteger(s) && s > 0, Kh = (s) => vu(s?.slug) && typeof s.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(s.difficulty);
async function sy() {
  const s = await El("problems");
  return Pi(Array.isArray(s) && s.every(Kh)), s;
}
async function oy() {
  const s = await El("users/me/submissions");
  return Pi(Array.isArray(s) && s.every((y) => Zh(y?.id) && typeof y.language == "string" && typeof y.verdict == "string")), s;
}
async function ry(s) {
  if (!Zh(s)) throw Error("Invalid submission.");
  const y = await El("submissions/" + s);
  return Pi(y?.id === s && vu(y.problemSlug) && typeof y.code == "string"), y;
}
function vu(s) {
  return typeof s == "string" && /^[a-z0-9-]{1,220}$/i.test(s);
}
async function dy(s) {
  if (!vu(s)) throw Error("Invalid problem link.");
  const y = await El("problems/" + s);
  return Pi(Kh(y) && y.slug === s && typeof y.statement == "string"), y;
}
async function my(s, y, v) {
  if (!vu(s)) throw Error("Invalid problem.");
  await El("problems/" + s + "/submissions", { language: y, code: v });
}
const hy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: fy,
  checkExpiry: Ea,
  clearSession: Ii,
  history: oy,
  listProblems: sy,
  login: Xh,
  logout: Vh,
  problem: dy,
  register: Qh,
  submission: ry,
  submit: my,
  get username() {
    return $i;
  },
  validSlug: vu
}, Symbol.toStringTag, { value: "Module" })), Ji = document.documentElement.dataset.preview === "true";
function vy({ motion: s }) {
  return /* @__PURE__ */ c.jsxs("section", { className: s.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ c.jsx(Yh, { home: !0, ...s }),
    /* @__PURE__ */ c.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(iy, { paused: s.paused })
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
function gy({
  signup: s,
  motion: y,
  notice: v,
  done: o
}) {
  const [N, D] = B.useState(!1), [H, q] = B.useState(!1), [w, U] = B.useState(v), M = B.useRef(!0);
  B.useEffect(
    () => () => {
      M.current = !1;
    },
    []
  );
  async function d(j) {
    if (j.preventDefault(), N || Ji) return;
    const C = Object.fromEntries(new FormData(j.currentTarget)), L = String(C.password);
    if (!L.trim() || L.length < 8 || L.length > 24 || new TextEncoder().encode(L).length > 72) {
      U(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), j.currentTarget.querySelector("#password")?.focus();
      return;
    }
    D(!0), U("");
    try {
      s ? await Qh(C) : await Xh(C.username, L, () => M.current), M.current && o(s);
    } catch (K) {
      M.current && U(String(K));
    } finally {
      M.current && D(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ c.jsx(Yh, { home: !1, ...y }),
    /* @__PURE__ */ c.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ c.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ c.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ c.jsx("h1", { id: "auth-title", children: s ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ c.jsx("p", { id: "intro", children: Ji ? "Sign-in is unavailable on this preview. Continue as a guest." : s ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ c.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ c.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { onSubmit: d, method: "post", id: "credentials", children: [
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
                onClick: () => q(!H),
                "aria-label": H ? "Hide password" : "Show password",
                children: H ? "Hide" : "Show"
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
var yy = Bh();
function Dh(s) {
  try {
    return localStorage.getItem("codekar:" + s);
  } catch {
    return null;
  }
}
function Sy() {
  const [s, y] = B.useState(
    () => Dh("theme") === "light" ? "light" : "dark"
  ), [v, o] = B.useState(() => Dh("dissolve") !== "false"), N = B.useRef(!1);
  B.useLayoutEffect(() => {
    document.documentElement.dataset.theme = s;
    try {
      localStorage.setItem("codekar:theme", s), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [s, v]);
  async function D(H) {
    if (N.current) return;
    const q = () => y((M) => M === "light" ? "dark" : "light");
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      q();
      return;
    }
    N.current = !0;
    const w = by(H.getBoundingClientRect()), U = document.startViewTransition(() => yy.flushSync(q));
    try {
      await U.ready, document.documentElement.animate(w, {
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
  return [s, D, v, o];
}
function by(s) {
  const y = innerWidth, v = innerHeight, o = Math.max(18, Math.ceil(Math.max(y, v) / 52)), N = s.left + s.width / 2, D = s.top + s.height / 2, H = Math.hypot(Math.max(N, y - N), Math.max(D, v - D)), q = 26, w = Array.from(
    { length: Math.ceil(v / o) },
    (U, M) => Array.from({ length: Math.ceil(y / o) }, (d, j) => {
      const C = Math.hypot(
        (j + 0.5) * o - N,
        (M + 0.5) * o - D
      );
      return Math.min(1, 0.74 * C / H + 0.26 * Math.random());
    })
  );
  return Array.from({ length: q + 1 }, (U, M) => {
    let d = "M0 0Z";
    return w.forEach((j, C) => {
      let L = -1;
      for (let K = 0; K <= j.length; K++)
        K < j.length && j[K] <= M / q ? L < 0 && (L = K) : L >= 0 && (d += "M" + L * o + " " + C * o + "H" + K * o + "v" + o + "H" + L * o + "Z", L = -1);
    }), { clipPath: 'path("' + d + '")', easing: "steps(1, end)" };
  });
}
const py = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Ey({
  page: s,
  session: y
}) {
  const [v, o] = B.useState(
    null
  ), [N, D, H, q] = Sy(), w = B.useRef(null), U = B.useRef(null), M = B.useRef(null), { username: d, guest: j, onLogout: C } = y, L = v === "profile" || v === "settings", K = s === "studio" ? "problems" : s, at = () => o(null);
  return B.useEffect(at, [s, d]), B.useEffect(() => {
    if (!v) return;
    function x($) {
      w.current?.contains($.target) || at();
    }
    function et($) {
      $.key === "Escape" && (at(), (v === "mobile" ? U : M).current?.focus());
    }
    const F = matchMedia("(max-width: 1020px)");
    return F.addEventListener("change", at), document.addEventListener("pointerdown", x), document.addEventListener("focusin", x), document.addEventListener("keydown", et), () => {
      F.removeEventListener("change", at), document.removeEventListener("pointerdown", x), document.removeEventListener("focusin", x), document.removeEventListener("keydown", et);
    };
  }, [v]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: w,
      "aria-label": "Main",
      onClick: (x) => {
        x.target instanceof Element && x.target.closest("a") && at();
      },
      children: [
        /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ c.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            ref: U,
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
        /* @__PURE__ */ c.jsx("div", { id: "destinations", className: "links", "data-open": v === "mobile", children: py.map(([x, et]) => /* @__PURE__ */ c.jsx(
          "a",
          {
            href: "#" + x,
            "aria-current": K === x ? "page" : void 0,
            children: et
          },
          x
        )) }),
        /* @__PURE__ */ c.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (x) => {
                at(), D(x.currentTarget);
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
              ref: M,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (d || "signed out"),
              "aria-expanded": L,
              "aria-controls": "profile-panel",
              onClick: () => o(L ? null : "profile"),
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
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !L, children: [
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
                    onChange: (x) => q(x.target.checked)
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
                  at(), C();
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
function hu({ label: s, title: y }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: s }),
    /* @__PURE__ */ c.jsx("h1", { children: y })
  ] });
}
function Ty({
  rows: s,
  guest: y,
  ready: v
}) {
  const [o, N] = B.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [D, H] = B.useState("Number"), q = B.useRef(null), w = s.map((d, j) => ({ ...d, n: j + 1 })).filter(
    (d) => d.title.toLowerCase().includes(o.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (j) => !o[j] || d[j] === o[j]
    )
  ), U = ["EASY", "MEDIUM", "HARD"];
  D === "Title" && w.sort((d, j) => d.title.localeCompare(j.title)), D === "Difficulty" && w.sort(
    (d, j) => U.indexOf(d.difficulty) - U.indexOf(j.difficulty)
  );
  const M = (d) => /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((j) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: j === "status" && !v, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: j }),
    ["", ...new Set(s.map((C) => C[j]))].map((C) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          name: d + j,
          checked: o[j] === C,
          onChange: () => N({ ...o, [j]: C })
        }
      ),
      C || "All"
    ] }, C))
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
      /* @__PURE__ */ c.jsx("aside", { className: "panel hidden lg:block self-start", children: M("desktop") }),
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
              value: D,
              onChange: (d) => H(d.target.value),
              children: ["Number", "Title", "Difficulty"].map((d) => /* @__PURE__ */ c.jsx("option", { children: d }, d))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => q.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: q, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => q.current?.close(), children: [
            "Show ",
            w.length,
            " results"
          ] }),
          M("drawer")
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
const xy = (s, y, v) => "codekar:draft:" + JSON.stringify([s, y, v]), Fi = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, ki = /* @__PURE__ */ new Map();
function jy(s, y) {
  if (ki.has(s)) return ki.get(s);
  try {
    return localStorage.getItem(s) ?? y;
  } catch {
    return y;
  }
}
function Ny(s, y) {
  ki.set(s, y);
  try {
    return localStorage.setItem(s, y), ki.delete(s), !0;
  } catch {
    return !1;
  }
}
function Jh({ api: s, slug: y }) {
  const [v, o] = B.useState(""), [N, D] = B.useState(""), [H, q] = B.useState(""), [w, U] = B.useState(), [M, d] = B.useState(), [j, C] = B.useState(""), [L, K] = B.useState(0);
  if (B.useEffect(() => {
    let x = !0;
    async function et() {
      const F = (await s.history()).slice().sort((k, gt) => gt.id - k.id), $ = [];
      for (let k = 0; k < F.length; k += 4) {
        if (!x) return;
        const gt = await Promise.all(
          F.slice(k, k + 4).map(async (z) => z.problemSlug && z.code !== void 0 ? z : { ...z, ...await s.submission(z.id) })
        );
        $.push(...gt.filter((z) => !y || z.problemSlug === y)), x && $.length && d([...$]);
      }
      x && d($);
    }
    return et().catch((F) => {
      x && C(F.message);
    }), () => {
      x = !1;
    };
  }, [s, y, L]), j)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      j,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            C(""), K(L + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!M) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const at = M.filter(
    (x) => (!v || x.language === v) && (!N || x.verdict === N) && x.problemSlug?.replaceAll("-", " ").toLowerCase().includes(H.trim().toLowerCase())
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
          onChange: (x) => q(x.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: v,
          onChange: (x) => o(x.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(M.map((x) => x.language))].map((x) => /* @__PURE__ */ c.jsx("option", { value: x, children: Fi[x]?.[0] || x }, x))
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (x) => D(x.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(M.map((x) => x.verdict))].map((x) => /* @__PURE__ */ c.jsx("option", { children: x }, x))
          ]
        }
      )
    ] }),
    at.length ? /* @__PURE__ */ c.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ c.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ c.jsx("th", { children: "Language" }),
        /* @__PURE__ */ c.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ c.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: at.map((x) => /* @__PURE__ */ c.jsxs(B.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": x.id === w,
              onClick: () => U(w === x.id ? void 0 : x.id),
              children: [
                "#",
                x.id,
                " ",
                x.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: Fi[x.language]?.[0] || x.language }),
          /* @__PURE__ */ c.jsx("td", { children: x.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: x.createdAt ? new Date(x.createdAt).toLocaleString() : "—" })
        ] }),
        x.id === w && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + x.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: x.code })
        ] }) })
      ] }, x.id)) })
    ] }) }) : /* @__PURE__ */ c.jsxs("p", { children: [
      M.length ? "No matching submissions." : "No submissions yet.",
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
}, zy = {
  "two-sum": ["pair", "array", "int"],
  "mirror-check": ["bool", "string"],
  "coin-change": ["int", "array", "int"],
  "minimum-window": ["string", "string", "string"],
  "path-exists": ["bool", "int", "edges", "int", "int"],
  "tree-depth": ["int", "tree"]
}, Ay = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", edges: "vector<vector<int>>", tree: "Node*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", edges: "int (*edges)[2]", tree: "Node*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", edges: "int[][]", tree: "Node" }
};
function Oy(s, y) {
  const { args: v } = xa[s];
  if (y === "JS") return "function solve(" + v + `) {
    
}`;
  if (y === "PYTHON") return "def solve(" + v + `):
    pass`;
  const [o, ...N] = zy[s], D = y === "JAVA", H = y === "C", q = Ay[y], w = v.split(", ").map((j, C) => {
    const L = N[C];
    return H && L === "array" ? "int *" + j + ", int length" : H && L === "edges" ? "int edges[][2], int edgeCount" : (q[L] || L) + " " + j;
  }).join(", "), U = D ? `import java.util.*;
class Solution {
` : H ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, M = s === "tree-depth" ? `// Provided Node fields: int val, left and right child nodes.
` : H && o === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", d = D ? "    " : "";
  return U + M + d + (D ? "public static " : "") + (q[o] || o) + " solve(" + w + `) {
` + d + `    
` + d + "}" + (D ? `
}` : "");
}
let Rh;
function _y() {
  return Rh ??= new Promise((s, y) => {
    const v = document.createElement("link");
    v.rel = "stylesheet", v.href = "assets/monaco.css", v.onload = () => s(), v.onerror = () => {
      Rh = void 0, v.remove(), y(Error("Styles unavailable"));
    }, document.head.append(v);
  });
}
function My({ item: s, user: y, guest: v, api: o, children: N, submit: D }) {
  const { slug: H } = s, [q, w] = B.useState(!1), [U, M] = B.useState(40), [d, j] = B.useState(!1), [C, L] = B.useState("JS"), K = B.useRef(null), at = B.useRef(0);
  B.useEffect(() => {
    K.current?.focus({ preventScroll: !0 });
    let k = Date.now();
    const gt = () => {
      k = Date.now();
    }, z = ["keydown", "pointerdown", "wheel", "input"];
    z.forEach((X) => document.addEventListener(X, gt));
    const V = setInterval(() => {
      !document.hidden && Date.now() - k < 6e4 && at.current++;
    }, 1e3);
    return () => {
      clearInterval(V), z.forEach((X) => document.removeEventListener(X, gt));
    };
  }, []), B.useEffect(() => {
    if (!d) return;
    const k = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#studio > a"
    );
    k.forEach((z) => z.inert = !0);
    const gt = (z) => {
      z.key === "Escape" && !z.defaultPrevented && j(!1);
    };
    return document.addEventListener("keydown", gt), () => {
      document.removeEventListener("keydown", gt), k.forEach((z) => z.inert = !1);
    };
  }, [d]);
  const x = (k) => M(Math.max(28, Math.min(60, Math.round(k)))), et = xa[H]?.example, [F, $] = B.useState(!1);
  return /* @__PURE__ */ c.jsxs("div", { id: "split", style: { "--left": U + "%" }, children: [
    /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "tools", children: ["Description", "Submissions"].map((k, gt) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": q === !!gt,
          onClick: () => w(!!gt),
          children: k
        },
        k
      )) }),
      /* @__PURE__ */ c.jsx("h1", { ref: K, tabIndex: -1, id: "title", children: s.title }),
      q ? /* @__PURE__ */ c.jsx(Jh, { api: o, slug: H }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("span", { className: s.difficulty, children: s.difficulty }),
        /* @__PURE__ */ c.jsxs("p", { id: "limits", children: [
          s.timeLimitMs,
          " ms · ",
          s.memoryLimitMb,
          " MB"
        ] }),
        /* @__PURE__ */ c.jsx("div", { id: "statement", children: s.statement }),
        et && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
          "Example · ",
          et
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
        "aria-valuenow": U,
        id: "divider",
        "aria-label": "Resize problem panel",
        onPointerDown: (k) => k.currentTarget.setPointerCapture(k.pointerId),
        onPointerMove: (k) => {
          if (!k.currentTarget.hasPointerCapture(k.pointerId)) return;
          const gt = k.currentTarget.parentElement.getBoundingClientRect();
          x(100 * (k.clientX - gt.left) / gt.width);
        },
        onKeyDown: (k) => {
          ["ArrowLeft", "ArrowRight"].includes(k.key) && (k.preventDefault(), x(U + (k.key === "ArrowLeft" ? -2 : 2)));
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("section", { id: "editor", className: "panel" + (d ? " full" : ""), children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Code editor" }),
      /* @__PURE__ */ c.jsx(
        Cy,
        {
          lang: C,
          language: L,
          slug: H,
          user: y,
          guest: v,
          full: d,
          expand: j,
          busy: F,
          submit: async (k) => {
            $(!0);
            try {
              const gt = await D(k, C, at.current);
              return at.current = 0, w(!1), gt;
            } finally {
              $(!1);
            }
          }
        },
        C
      )
    ] })
  ] });
}
function Cy({
  lang: s,
  language: y,
  slug: v,
  user: o,
  guest: N,
  full: D,
  expand: H,
  busy: q,
  submit: w
}) {
  const U = xy(N ? "guest" : "account:" + o, v, s), M = () => Object.hasOwn(xa, v) ? Oy(v, s) : "", [d, j] = B.useState(() => jy(U, M())), [C, L] = B.useState(
    N ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), [K, at] = B.useState(!1), x = B.useRef(null), et = B.useRef(null), F = B.useRef(d), $ = B.useRef(null);
  function k(z) {
    F.current = z, j(z), L(
      Ny(U, z) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  B.useEffect(() => {
    let z = !0, V;
    const X = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        X
      ),
      _y(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([ut]) => {
      if (!z) return;
      const tt = ut.mount(
        x.current,
        F.current,
        s,
        k,
        () => et.current?.click()
      );
      $.current = tt.set, V = tt.dispose, at(!0);
    }).catch(() => {
      z && L("Basic editor active. Download and submit still work.");
    }), () => {
      z = !1, V?.();
    };
  }, []);
  const gt = Fi[s][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: q,
          "aria-label": "Programming language",
          value: s,
          onChange: (z) => y(z.target.value),
          children: Object.entries(Fi).map(([z, V]) => /* @__PURE__ */ c.jsx("option", { value: z, children: V[0] }, z))
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(d), L("Code copied.");
            } catch {
              L("Clipboard unavailable. Copy manually.");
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
            confirm("Replace this draft with starter code?") && (k(M()), $.current?.(M()));
          },
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          ref: et,
          onClick: () => {
            const z = document.createElement("a");
            z.download = v + "." + gt, z.href = URL.createObjectURL(
              new Blob([d], { type: "text/plain" })
            ), z.click(), setTimeout(() => URL.revokeObjectURL(z.href), 1e4);
          },
          children: "Download"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": D,
          onClick: () => H(!D),
          children: D ? "Exit fullscreen" : "Fullscreen"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "file-bar", children: [
      /* @__PURE__ */ c.jsxs("span", { id: "filename", children: [
        "solution.",
        gt
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        d.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: x, id: "monaco", hidden: !K }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: K,
        "aria-label": "Solution",
        spellCheck: !1,
        value: d,
        maxLength: 5e4,
        onChange: (z) => k(z.target.value)
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "primary action",
          id: "submit",
          disabled: q,
          onClick: async () => {
            if (!d.trim() || d.length > 5e4)
              return L("Enter 1–50,000 characters.");
            L("Submitting…");
            try {
              const z = await w(d);
              L(
                z + (F.current !== d ? " Submitted the previous draft." : "")
              );
            } catch (z) {
              L(String(z));
            }
          },
          children: N ? "Save attempt" : "Submit solution"
        }
      ),
      /* @__PURE__ */ c.jsx("a", { href: "#history", children: "My submissions →" })
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: C })
  ] });
}
function Dy({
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
function Uh({
  room: s,
  request: y,
  update: v,
  compact: o
}) {
  const [N, D] = B.useState(""), [H, q] = B.useState(""), [w, U] = B.useState(!1), M = s.rounds.length - 1, d = s.rounds.findLastIndex(
    (F) => F.some(($) => $.seat >= 0)
  ), [j, C] = B.useState(null);
  B.useEffect(() => C(null), [M, s.code]);
  const L = j ?? d, K = s.rounds[L]?.find((F) => F.seat >= 0), at = Math.max(0, Math.ceil(((K?.end || 0) - s.now) / 1e3)), x = K && !K.finished && M === L;
  async function et(F) {
    if (!w) {
      U(!0);
      try {
        v(
          await y({
            action: "chat",
            room: s.code,
            round: L,
            help: F,
            text: F ? "Could I get a hint?" : N
          })
        ), F || D(($) => $ === N ? "" : $), q("");
      } catch ($) {
        q(String($));
      } finally {
        U(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
    !o && /* @__PURE__ */ c.jsx(
      hu,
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
      x && /* @__PURE__ */ c.jsxs("b", { children: [
        K.overtime ? "Overtime · " : "",
        String(Math.floor(at / 60)).padStart(2, "0"),
        ":",
        String(at % 60).padStart(2, "0")
      ] }),
      !o && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => v(null), children: "Leave view" })
    ] }),
    K ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      s.finished && /* @__PURE__ */ c.jsx("h2", { children: s.champion ? s.champion + " wins!" : "Draw" }),
      s.size > 2 && !o && s.rounds.map((F, $) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          $ + 1,
          " / ",
          Math.log2(s.size),
          " ·",
          " ",
          F.length === 1 ? "Final" : F.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        F.map((k, gt) => /* @__PURE__ */ c.jsxs("p", { children: [
          k.players.join(" vs "),
          " ·",
          " ",
          k.winner ? k.winner + (F.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          k.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => C($),
              "aria-pressed": L === $,
              children: "View round"
            }
          )
        ] }, gt))
      ] }, $)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: K.players.map((F, $) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          Dy,
          {
            name: F,
            sample: !!s.sample,
            self: K.seat === $,
            winner: K.winner === F
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        K.scores[$],
        " ",
        s.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        K.tries[$],
        " ",
        K.tries[$] === 1 ? "try" : "tries"
      ] }, $)) }),
      x && !o && /* @__PURE__ */ c.jsxs("a", { className: "action primary", href: "#problem/" + K.slug, children: [
        "Open ",
        K.slug.replaceAll("-", " "),
        " →"
      ] }),
      o && /* @__PURE__ */ c.jsx("a", { href: s.size > 2 ? "#tournaments" : "#battles", children: s.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ c.jsx("h3", { children: x ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        s.sample ? "Simulated chat · " : "",
        x ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: K.messages.map((F, $) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: F.from }),
        " ",
        F.help ? " · Hint request · " : " · ",
        F.text
      ] }, $)) }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: (F) => {
            F.preventDefault(), N.trim() && et(!1);
          },
          children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                "aria-label": "Message opponent",
                placeholder: x ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: N,
                onChange: (F) => D(F.target.value)
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
              /* @__PURE__ */ c.jsx("button", { className: "action", disabled: w || !N.trim(), children: "Send" }),
              x && /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: "action",
                  disabled: w,
                  onClick: (F) => {
                    F.detail < 2 && et(!0);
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
        s.players.length,
        "/",
        s.size
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ c.jsx("p", { children: s.players.join("  /  ") })
    ] })
  ] });
}
function Ry({
  tournament: s,
  request: y,
  catalog: v,
  stats: o,
  join: N,
  recent: D
}) {
  const [H, q] = B.useState(""), [w, U] = B.useState(!1);
  async function M(j) {
    U(!0), q("");
    try {
      N(await y({ action: "event", series: j }));
    } catch (C) {
      q(String(C));
    } finally {
      U(!1);
    }
  }
  async function d(j) {
    j.preventDefault();
    const C = Object.fromEntries(new FormData(j.currentTarget));
    U(!0), q("");
    try {
      N(
        await y(
          C.room ? { action: "join", room: String(C.room).trim().toUpperCase() } : {
            ...C,
            action: "create",
            size: Number(C.size),
            minutes: Number(C.minutes)
          }
        )
      );
    } catch (L) {
      q(String(L));
    } finally {
      U(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      hu,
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
        onClick: () => M("quick"),
        children: o.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    s && /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        o.sample ? "Play a simulated bracket." : "Join the next open bracket.",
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
            onClick: () => M("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: w,
            onClick: () => M("monthly"),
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
    H && /* @__PURE__ */ c.jsx("p", { role: "alert", children: H }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    D.some((j) => j.size > 2 === s) ? D.filter((j) => j.size > 2 === s).map((j) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: w,
        onClick: async () => {
          U(!0);
          try {
            N(await y({ action: "state", room: j.code }));
          } catch (C) {
            q(String(C));
          } finally {
            U(!1);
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
    /* @__PURE__ */ c.jsx("h2", { children: o.sample ? "Sample standings" : "Standings" }),
    o.ranking.length ? o.ranking.map((j, C) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      C + 1,
      " ",
      j.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        j.wins,
        " wins"
      ] }),
      C === 0 ? "Champion" : ""
    ] }, C)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Qs = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s", gn = (s) => new Date(s).toLocaleDateString("sv-SE"), Uy = (s, y) => y ? Math.round(100 * s / y) + "%" : "—", Vs = (s) => s.verdict === "ACCEPTED";
function Hy({ stats: s, catalog: y }) {
  const v = s.attempts.filter((x) => x.verdict !== "SAVED"), o = new Set(v.filter(Vs).map((x) => x.slug)), N = new Set(v.map((x) => x.slug)), D = (x) => x.reduce((et, F) => et + F.seconds, 0), H = /* @__PURE__ */ new Date(), q = /* @__PURE__ */ new Map();
  for (const x of v) q.set(gn(x.at), (q.get(gn(x.at)) || 0) + 1);
  let w = 0;
  for (q.has(gn(H)) || H.setDate(H.getDate() - 1); q.has(gn(H)); )
    w++, H.setDate(H.getDate() - 1);
  const U = y.reduce((x, et) => {
    const F = xa[et.slug]?.topic || "Other";
    return (x[F] ??= []).push(et), x;
  }, {}), M = Object.entries(U).map(([x, et]) => {
    const F = v.filter(($) => et.some((k) => k.slug === $.slug));
    return {
      name: x,
      items: et,
      attempts: F,
      rate: F.filter(Vs).length / (F.length || 1)
    };
  }), d = M.filter((x) => x.attempts.length && x.rate < 1).sort((x, et) => x.rate - et.rate)[0], j = /* @__PURE__ */ new Date(), C = Array.from(
    { length: 14 },
    (x, et) => gn(
      new Date(j.getFullYear(), j.getMonth(), j.getDate() - 13 + et)
    )
  ), L = (x) => Uy(x.filter(Vs).length, x.length), K = (x) => L(
    v.filter((et) => C.slice(x, x + 7).includes(gn(et.at)))
  ), at = [
    ["Solved", o.size + " / " + y.length],
    ["Success rate", L(v)],
    [
      "Avg. per problem",
      N.size ? Qs(D(v) / N.size) : "—"
    ],
    ["Active streak", w + (w === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(hu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      v.length ? v.length + (v.length === 1 ? " graded submission · " : " graded submissions · ") + Qs(D(v)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      s.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: at.map(([x, et]) => /* @__PURE__ */ c.jsxs("div", { children: [
      x,
      /* @__PURE__ */ c.jsx("strong", { children: et })
    ] }, x)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: C.map((x) => /* @__PURE__ */ c.jsxs("div", { title: x + " · " + (q.get(x) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: q.get(x) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (q.get(x) || 0) / Math.max(1, ...q.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: x.slice(-2) })
        ] }, x)) }),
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
        M.map((x) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: x.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: x.rate }),
          L(x.attempts)
        ] }, x.name)),
        d && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (d.items.find((x) => !o.has(x.slug)) || d.items[0]).slug,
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
    y.map((x) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + x.slug, children: [
      x.title,
      /* @__PURE__ */ c.jsx("span", { children: o.has(x.slug) ? "Solved" : N.has(x.slug) ? "Attempted" : "Unsolved" }),
      Qs(D(v.filter((et) => et.slug === x.slug)))
    ] }, x.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const wy = (s) => s.verdict === "ACCEPTED";
function By({ stats: s, catalog: y }) {
  const v = s.custom || {}, [o, N] = B.useState(s.sample && v.name || s.name), [D, H] = B.useState(s.sample && v.icon || "byte"), q = new Set(s.attempts.filter(wy).map((U) => U.slug)), w = [
    ["terminal", "First commit", "Submit a solution", s.attempts.length],
    ["mountain", "Summit", "Solve three problems", q.size >= 3],
    ["byte", "Duelist", "Win a match", s.wins],
    ["disk", "Cup holder", "Win a tournament", s.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      y.length && q.size === y.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: s.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + D + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: o.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          q.size,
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
            onChange: (U) => {
              N(U.target.value), v.name = U.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((U) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + U,
          "aria-pressed": U === D,
          onClick: () => {
            H(U), v.icon = U;
          },
          children: /* @__PURE__ */ c.jsx("img", { alt: "", width: "26", src: "assets/" + U + ".svg" })
        },
        U
      ))
    ] }),
    /* @__PURE__ */ c.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ c.jsx("img", { src: "assets/" + D + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ c.jsx("strong", { children: o.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        s.sample ? "Sample badges · " : "",
        w.filter((U) => U[3]).map((U) => U[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      w.filter((U) => U[3]).length,
      "/",
      w.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: w.map(([U, M, d, j]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + U + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: M }),
      /* @__PURE__ */ c.jsx("p", { children: d }),
      /* @__PURE__ */ c.jsx("strong", { children: j ? "Unlocked" : "Locked" })
    ] }, M)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Hh(s, { code: y, title: v, size: o, champion: N, finished: D }) {
  return [
    { code: y, title: v, size: o, champion: N, finished: D },
    ...s.filter((H) => H.code !== y)
  ].slice(0, 12);
}
const Yy = [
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
function qy(s) {
  const y = s.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(y) ? y : Yy.find((v) => v === y) ?? "home";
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
function Fh() {
  tc = "Guest", Jy(), Zs("mirror-check", "PYTHON", `def solve(word):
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
const Gy = async () => $l, Ly = (s) => $l.some((y) => y.slug === s);
async function kh(s) {
  const y = $l.find((v) => v.slug === s);
  if (!y) throw Error("This problem is unavailable in guest mode.");
  return y;
}
async function Wh(s, y, v, o = "GUEST") {
  await kh(s), Zs(s, y, v), yn[0].verdict = o;
}
const Xy = async () => yn.slice(), Qy = async (s) => yn.find((y) => y.id === s), Vy = () => {
}, Zy = async () => {
};
function Ks() {
  tc = "", yn = [], Wi.clear(), pl = null;
}
let pl;
const Wi = /* @__PURE__ */ new Map(), Ky = ["Store earlier values in a map and look up the complement.", "Compare characters from opposite ends.", "Build answers from amount zero up.", "Shrink the window once every required character is present.", "Mark visited vertices before adding their neighbors.", "Take the larger subtree depth and add one."];
function Jy() {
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
function $h(s, y, v) {
  s.rounds.push(Array.from({ length: y.length / 2 }, (o, N) => {
    const D = y.slice(N * 2, N * 2 + 2);
    return {
      players: D,
      seat: N ? -1 : 0,
      slug: v,
      end: Date.now() + s.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      winner: N ? D[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: D[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function wh(s, y) {
  const v = s.rounds.at(-1), o = v[0];
  if (o.finished = !0, o.winner = o.players[y ? 0 : 1], y && v.length > 1) {
    const N = ($l.findIndex((D) => D.slug === o.slug) + 1) % $l.length;
    $h(s, v.map((D) => D.winner), $l[N].slug);
  } else
    s.finished = !0, s.champion = y ? "Guest" : o.winner, y && (pl.wins++, s.size > 2 && pl.cups++, pl.ranking.find((N) => N.name === "Guest").wins++, pl.ranking.sort((N, D) => D.wins - N.wins));
}
function Fy(s) {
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
    }, $h(y, o, s.slug || "mirror-check"), Wi.set(N, y);
  }
  if (y && !y.finished && Date.now() >= y.rounds.at(-1)[0].end && wh(y, !1), s.action === "attempt") {
    const v = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (y) {
      const o = y.rounds.at(-1)[0];
      if (y.finished || s.round !== y.rounds.length - 1 || s.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, wh(y, !0);
    }
    return pl.attempts.push({ slug: s.slug, at: Date.now(), seconds: s.seconds, verdict: "SAVED" }), v;
  }
  if (!y) throw Error("Guest room expired.");
  if (s.action === "chat") {
    const v = y.rounds[s.round][0];
    v.messages.push({ from: "Guest", text: s.text, help: s.help }, {
      from: v.players[1],
      text: s.help ? Ky[$l.findIndex((o) => o.slug === v.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...y, now: Date.now() });
}
const ky = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Fy,
  checkExpiry: Vy,
  clearSession: Ks,
  history: Xy,
  listProblems: Gy,
  logout: Zy,
  problem: kh,
  startGuest: Fh,
  submission: Qy,
  submit: Wh,
  get username() {
    return tc;
  },
  validSlug: Ly
}, Symbol.toStringTag, { value: "Module" }));
function Wy(s) {
  return window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
}
const Ki = () => qy(location.hash), $y = {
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
  const s = B.useSyncExternalStore(Wy, Ki), y = s.startsWith("problem/") ? "studio" : s, [v, o] = B.useState(!1), N = { paused: v, toggle: () => o((x) => !x) }, [D, H] = B.useState("visitor"), [q, w] = B.useState(""), [U, M] = B.useState(!1), d = B.useRef("problems"), j = B.useRef(null), C = y === "signup" || y === "login", L = !C && y !== "home";
  B.useEffect(() => {
    D === "visitor" && L && s === Ki() && (Fh(), H("guest")), (y === "guest" || C && D === "account") && location.replace("#problems"), document.title = ($y[y] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), j.current?.focus({ preventScroll: !0 });
  }, [s, y, L, C, D]), B.useEffect(() => {
    const x = () => {
      d.current = ["login", "signup", "guest", "home"].includes(Ki()) ? "problems" : Ki(), M(!1), w("Your session expired. Log in again to continue."), H("visitor"), location.replace("#login");
    }, et = () => M(!0);
    return window.addEventListener("signed-out", x), window.addEventListener("session-warning", et), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", x), window.removeEventListener("session-warning", et), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const K = D === "guest";
  function at() {
    K && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (K ? Ks() : (Vh().catch(() => {
    }), Ii()), H("visitor"), w(""), M(!1), d.current = "problems", location.replace(K ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (x) => {
          x.preventDefault(), j.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      Ey,
      {
        page: y,
        session: {
          username: K ? tc : $i,
          guest: K,
          onLogout: at
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("main", { ref: j, id: "main", tabIndex: -1, children: [
      U && /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      y === "home" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(vy, { motion: N }),
        /* @__PURE__ */ c.jsx(ny, { paused: v })
      ] }),
      C && /* @__PURE__ */ c.jsx(
        gy,
        {
          motion: N,
          signup: y === "signup",
          notice: q,
          done: (x) => {
            if (x) {
              w("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            Ks(), H("account"), w(""), location.hash = d.current, d.current = "problems";
          }
        },
        y
      ),
      D !== "visitor" && /* @__PURE__ */ c.jsx(Py, { sample: K, route: s, page: y }, D)
    ] })
  ] });
}
function Py({
  sample: s,
  route: y,
  page: v
}) {
  const o = s ? ky : hy, [N, D] = B.useState(null), [H, q] = B.useState([]), [w, U] = B.useState(""), [M, d] = B.useState(""), [j, C] = B.useState(0), [L, K] = B.useState(), at = B.useRef(!0), x = B.useRef(/* @__PURE__ */ new Set()), et = B.useRef(!0);
  B.useEffect(
    () => () => {
      et.current = !1;
    },
    []
  );
  const F = async (W) => {
    const dt = await o.arena(W, "");
    if (!et.current) throw Error("Session ended.");
    return dt;
  };
  function $(W) {
    D(W), U(""), W && q((dt) => Hh(dt, W));
  }
  B.useEffect(() => {
    if (!N) return;
    let W = !0, dt;
    async function yt() {
      try {
        const it = await F({ action: "state", room: N.code });
        W && $(it);
      } catch (it) {
        W && (U(String(it)), dt = window.setTimeout(yt, 3e3));
      }
    }
    return dt = window.setTimeout(yt, N.finished ? 2500 : 1e3), () => {
      W = !1, clearTimeout(dt);
    };
  }, [N]), B.useEffect(() => {
    let W = !0;
    d(""), K(void 0);
    async function dt() {
      if (v === "studio") {
        const yt = await o.problem(y.slice(8));
        W && K({ route: y, item: yt, catalog: [] });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        v
      )) {
        const [yt, it] = await Promise.all([
          o.listProblems(),
          Promise.resolve().then(() => o.arena({ action: "stats" }, "")).catch((_) => {
            if (v !== "problems") throw _;
          })
        ]);
        W && (at.current = !!it, K({ route: y, catalog: yt, stats: it }));
      }
    }
    return dt().catch((yt) => {
      W && d(String(yt));
    }), () => {
      W = !1;
    };
  }, [v, y, j, o]);
  const k = N?.rounds.at(-1)?.find((W) => W.seat >= 0);
  async function gt(W, dt, yt) {
    const it = y.slice(8), _ = N && k && !k.finished && k.slug === it;
    if (Object.hasOwn(xa, it) && (at.current || _)) {
      const Q = await o.arena(
        {
          action: "attempt",
          slug: it,
          code: W,
          language: dt,
          seconds: yt,
          ..._ ? { room: N.code, round: N.rounds.length - 1 } : {}
        },
        ""
      );
      if (!et.current) throw Error("Session ended.");
      if (s && await Wh(it, dt, W, "UNGRADED"), _)
        try {
          const G = await F({ action: "state", room: N.code });
          D(
            (ft) => ft?.code === G.code && ft.now <= G.now ? G : ft
          ), q((ft) => Hh(ft, G));
        } catch {
          U("Waiting for a room update…");
        }
      return s ? _ ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : Q.verdict.replaceAll("_", " ") + " · " + Q.passed + "/" + Q.total + " tests passed.";
    }
    return await o.submit(it, dt, W), x.current.add(it), "Saved without grading.";
  }
  if (v === "history")
    return /* @__PURE__ */ c.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ c.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ c.jsx(hu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ c.jsx("p", { children: s ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ c.jsx(Jh, { api: o })
    ] });
  if (["home", "login", "signup", "guest"].includes(v)) return null;
  if (M)
    return /* @__PURE__ */ c.jsxs("p", { className: "page", role: "alert", children: [
      M,
      " ",
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => C(j + 1), children: "Retry" })
    ] });
  if (!L || L.route !== y)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: z, stats: V, item: X } = L, ut = { request: F, update: $ };
  if (X)
    return /* @__PURE__ */ c.jsxs("section", { id: "studio", className: "page", children: [
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
      /* @__PURE__ */ c.jsx(
        My,
        {
          item: X,
          api: o,
          guest: s,
          user: o.username,
          submit: gt,
          children: N && k?.slug === X.slug && /* @__PURE__ */ c.jsx(Uh, { room: N, compact: !0, ...ut })
        },
        y
      )
    ] });
  if (v === "problems")
    return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ c.jsx(hu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ c.jsx(
        Ty,
        {
          guest: s,
          ready: !!V,
          rows: z.map((W) => {
            const dt = V?.attempts.filter((yt) => yt.slug === W.slug);
            return {
              ...W,
              topic: xa[W.slug]?.topic || "Other",
              status: dt ? dt.some((yt) => yt.verdict === "ACCEPTED") ? "Solved" : dt.length || x.current.has(W.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!V) return null;
  const tt = v === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: w }),
    v === "dashboard" ? /* @__PURE__ */ c.jsx(Hy, { stats: V, catalog: z }) : v === "profile" ? /* @__PURE__ */ c.jsx(By, { stats: V, catalog: z }) : N && N.size > 2 === tt ? /* @__PURE__ */ c.jsx(Uh, { room: N, ...ut }) : /* @__PURE__ */ c.jsx(
      Ry,
      {
        request: F,
        recent: H,
        tournament: tt,
        stats: V,
        catalog: z,
        join: (W) => {
          $(W), location.hash = W.size > 2 ? "tournaments" : "battles";
        }
      },
      v
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : ly.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx(Iy, {}));
