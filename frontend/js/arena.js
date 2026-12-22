function gy(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ns = { exports: {} }, un = {};
var ih;
function Sy() {
  if (ih) return un;
  ih = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.fragment");
  function N(m, B, Y) {
    var Z = null;
    if (Y !== void 0 && (Z = "" + Y), B.key !== void 0 && (Z = "" + B.key), "key" in B) {
      Y = {};
      for (var G in B)
        G !== "key" && (Y[G] = B[G]);
    } else Y = B;
    return B = Y.ref, {
      $$typeof: r,
      type: m,
      key: Z,
      ref: B !== void 0 ? B : null,
      props: Y
    };
  }
  return un.Fragment = O, un.jsx = N, un.jsxs = N, un;
}
var ch;
function by() {
  return ch || (ch = 1, Ns.exports = Sy()), Ns.exports;
}
var f = by();
const Ty = [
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
function ag(r) {
  const O = r.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(O) ? O : Ty.find((N) => N === O) ?? "home";
}
var ps = { exports: {} }, I = {};
var fh;
function Ey() {
  if (fh) return I;
  fh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.fragment"), m = /* @__PURE__ */ Symbol.for("react.strict_mode"), B = /* @__PURE__ */ Symbol.for("react.profiler"), Y = /* @__PURE__ */ Symbol.for("react.consumer"), Z = /* @__PURE__ */ Symbol.for("react.context"), G = /* @__PURE__ */ Symbol.for("react.forward_ref"), M = /* @__PURE__ */ Symbol.for("react.suspense"), R = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), o = /* @__PURE__ */ Symbol.for("react.activity"), p = /* @__PURE__ */ Symbol.for("react.view_transition"), w = Symbol.iterator;
  function F(h) {
    return h === null || typeof h != "object" ? null : (h = w && h[w] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var sl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, x = {};
  function Q(h, j, L) {
    this.props = h, this.context = j, this.refs = x, this.updater = L || sl;
  }
  Q.prototype.isReactComponent = {}, Q.prototype.setState = function(h, j) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, j, "setState");
  }, Q.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function Nl() {
  }
  Nl.prototype = Q.prototype;
  function Al(h, j, L) {
    this.props = h, this.context = j, this.refs = x, this.updater = L || sl;
  }
  var el = Al.prototype = new Nl();
  el.constructor = Al, $(el, Q.prototype), el.isPureReactComponent = !0;
  var yl = Array.isArray;
  function C() {
  }
  var ul = { H: null, A: null, T: null, S: null }, Pl = Object.prototype.hasOwnProperty;
  function it(h, j, L) {
    var V = L.ref;
    return {
      $$typeof: r,
      type: h,
      key: j,
      ref: V !== void 0 ? V : null,
      props: L
    };
  }
  function tt(h, j) {
    return it(h.type, j, h.props);
  }
  function mt(h) {
    return typeof h == "object" && h !== null && h.$$typeof === r;
  }
  function ge(h) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(L) {
      return j[L];
    });
  }
  var Je = /\/+/g;
  function Xl(h, j) {
    return typeof h == "object" && h !== null && h.key != null ? ge("" + h.key) : j.toString(36);
  }
  function D(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(C, C) : (h.status = "pending", h.then(
          function(j) {
            h.status === "pending" && (h.status = "fulfilled", h.value = j);
          },
          function(j) {
            h.status === "pending" && (h.status = "rejected", h.reason = j);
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
  function J(h, j, L, V, rl) {
    var dl = typeof h;
    (dl === "undefined" || dl === "boolean") && (h = null);
    var hl = !1;
    if (h === null) hl = !0;
    else
      switch (dl) {
        case "bigint":
        case "string":
        case "number":
          hl = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case r:
            case O:
              hl = !0;
              break;
            case _:
              return hl = h._init, J(
                hl(h._payload),
                j,
                L,
                V,
                rl
              );
          }
      }
    if (hl)
      return rl = rl(h), hl = V === "" ? "." + Xl(h, 0) : V, yl(rl) ? (L = "", hl != null && (L = hl.replace(Je, "$&/") + "/"), J(rl, j, L, "", function(te) {
        return te;
      })) : rl != null && (mt(rl) && (rl = tt(
        rl,
        L + (rl.key == null || h && h.key === rl.key ? "" : ("" + rl.key).replace(
          Je,
          "$&/"
        ) + "/") + hl
      )), j.push(rl)), 1;
    hl = 0;
    var q = V === "" ? "." : V + ":";
    if (yl(h))
      for (var k = 0; k < h.length; k++)
        V = h[k], dl = q + Xl(V, k), hl += J(
          V,
          j,
          L,
          dl,
          rl
        );
    else if (k = F(h), typeof k == "function")
      for (h = k.call(h), k = 0; !(V = h.next()).done; )
        V = V.value, dl = q + Xl(V, k++), hl += J(
          V,
          j,
          L,
          dl,
          rl
        );
    else if (dl === "object") {
      if (typeof h.then == "function")
        return J(
          D(h),
          j,
          L,
          V,
          rl
        );
      throw j = String(h), Error(
        "Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return hl;
  }
  function W(h, j, L) {
    if (h == null) return h;
    var V = [], rl = 0;
    return J(h, V, "", "", function(dl) {
      return j.call(L, dl, rl++);
    }), V;
  }
  function pl(h) {
    if (h._status === -1) {
      var j = h._result, L = j();
      L.then(
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = V, L.status === void 0 && (L.status = "fulfilled", L.value = V));
        },
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = V, L.status === void 0 && (L.status = "rejected", L.reason = V));
        }
      ), h._status === -1 && (h._status = 0, h._result = L);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var gl = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var j = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(j)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function Rt(h) {
    var j = ul.T, L = {};
    L.types = j !== null ? j.types : null, ul.T = L;
    try {
      var V = h(), rl = ul.S;
      rl !== null && rl(L, V), typeof V == "object" && V !== null && typeof V.then == "function" && V.then(C, gl);
    } catch (dl) {
      gl(dl);
    } finally {
      j !== null && L.types !== null && (j.types = L.types), ul.T = j;
    }
  }
  function le(h) {
    var j = ul.T;
    if (j !== null) {
      var L = j.types;
      L === null ? j.types = [h] : L.indexOf(h) === -1 && L.push(h);
    } else Rt(le.bind(null, h));
  }
  var Fe = {
    map: W,
    forEach: function(h, j, L) {
      W(
        h,
        function() {
          j.apply(this, arguments);
        },
        L
      );
    },
    count: function(h) {
      var j = 0;
      return W(h, function() {
        j++;
      }), j;
    },
    toArray: function(h) {
      return W(h, function(j) {
        return j;
      }) || [];
    },
    only: function(h) {
      if (!mt(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return I.Activity = o, I.Children = Fe, I.Component = Q, I.Fragment = N, I.Profiler = B, I.PureComponent = Al, I.StrictMode = m, I.Suspense = M, I.ViewTransition = p, I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ul, I.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return ul.H.useMemoCache(h);
    }
  }, I.addTransitionType = le, I.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, I.cacheSignal = function() {
    return null;
  }, I.cloneElement = function(h, j, L) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var V = $({}, h.props), rl = h.key;
    if (j != null)
      for (dl in j.key !== void 0 && (rl = "" + j.key), j)
        !Pl.call(j, dl) || dl === "key" || dl === "__self" || dl === "__source" || dl === "ref" && j.ref === void 0 || (V[dl] = j[dl]);
    var dl = arguments.length - 2;
    if (dl === 1) V.children = L;
    else if (1 < dl) {
      for (var hl = Array(dl), q = 0; q < dl; q++)
        hl[q] = arguments[q + 2];
      V.children = hl;
    }
    return it(h.type, rl, V);
  }, I.createContext = function(h) {
    return h = {
      $$typeof: Z,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: Y,
      _context: h
    }, h;
  }, I.createElement = function(h, j, L) {
    var V, rl = {}, dl = null;
    if (j != null)
      for (V in j.key !== void 0 && (dl = "" + j.key), j)
        Pl.call(j, V) && V !== "key" && V !== "__self" && V !== "__source" && (rl[V] = j[V]);
    var hl = arguments.length - 2;
    if (hl === 1) rl.children = L;
    else if (1 < hl) {
      for (var q = Array(hl), k = 0; k < hl; k++)
        q[k] = arguments[k + 2];
      rl.children = q;
    }
    if (h && h.defaultProps)
      for (V in hl = h.defaultProps, hl)
        rl[V] === void 0 && (rl[V] = hl[V]);
    return it(h, dl, rl);
  }, I.createRef = function() {
    return { current: null };
  }, I.forwardRef = function(h) {
    return { $$typeof: G, render: h };
  }, I.isValidElement = mt, I.lazy = function(h) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: h },
      _init: pl
    };
  }, I.memo = function(h, j) {
    return {
      $$typeof: R,
      type: h,
      compare: j === void 0 ? null : j
    };
  }, I.startTransition = Rt, I.unstable_useCacheRefresh = function() {
    return ul.H.useCacheRefresh();
  }, I.use = function(h) {
    return ul.H.use(h);
  }, I.useActionState = function(h, j, L) {
    return ul.H.useActionState(h, j, L);
  }, I.useCallback = function(h, j) {
    return ul.H.useCallback(h, j);
  }, I.useContext = function(h) {
    return ul.H.useContext(h);
  }, I.useDebugValue = function() {
  }, I.useDeferredValue = function(h, j) {
    return ul.H.useDeferredValue(h, j);
  }, I.useEffect = function(h, j) {
    return ul.H.useEffect(h, j);
  }, I.useEffectEvent = function(h) {
    return ul.H.useEffectEvent(h);
  }, I.useId = function() {
    return ul.H.useId();
  }, I.useImperativeHandle = function(h, j, L) {
    return ul.H.useImperativeHandle(h, j, L);
  }, I.useInsertionEffect = function(h, j) {
    return ul.H.useInsertionEffect(h, j);
  }, I.useLayoutEffect = function(h, j) {
    return ul.H.useLayoutEffect(h, j);
  }, I.useMemo = function(h, j) {
    return ul.H.useMemo(h, j);
  }, I.useOptimistic = function(h, j) {
    return ul.H.useOptimistic(h, j);
  }, I.useReducer = function(h, j, L) {
    return ul.H.useReducer(h, j, L);
  }, I.useRef = function(h) {
    return ul.H.useRef(h);
  }, I.useState = function(h) {
    return ul.H.useState(h);
  }, I.useSyncExternalStore = function(h, j, L) {
    return ul.H.useSyncExternalStore(
      h,
      j,
      L
    );
  }, I.useTransition = function() {
    return ul.H.useTransition();
  }, I.version = "19.3.1", I;
}
var sh;
function Us() {
  return sh || (sh = 1, ps.exports = Ey()), ps.exports;
}
var P = Us();
const zy = /* @__PURE__ */ gy(P);
var xs = { exports: {} }, nn = {}, js = { exports: {} }, Os = {};
var oh;
function Ny() {
  return oh || (oh = 1, (function(r) {
    function O(D, J) {
      var W = D.length;
      D.push(J);
      l: for (; 0 < W; ) {
        var pl = W - 1 >>> 1, gl = D[pl];
        if (0 < B(gl, J))
          D[pl] = J, D[W] = gl, W = pl;
        else break l;
      }
    }
    function N(D) {
      return D.length === 0 ? null : D[0];
    }
    function m(D) {
      if (D.length === 0) return null;
      var J = D[0], W = D.pop();
      if (W !== J) {
        D[0] = W;
        l: for (var pl = 0, gl = D.length, Rt = gl >>> 1; pl < Rt; ) {
          var le = 2 * (pl + 1) - 1, Fe = D[le], h = le + 1, j = D[h];
          if (0 > B(Fe, W))
            h < gl && 0 > B(j, Fe) ? (D[pl] = j, D[h] = W, pl = h) : (D[pl] = Fe, D[le] = W, pl = le);
          else if (h < gl && 0 > B(j, W))
            D[pl] = j, D[h] = W, pl = h;
          else break l;
        }
      }
      return J;
    }
    function B(D, J) {
      var W = D.sortIndex - J.sortIndex;
      return W !== 0 ? W : D.id - J.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Y = performance;
      r.unstable_now = function() {
        return Y.now();
      };
    } else {
      var Z = Date, G = Z.now();
      r.unstable_now = function() {
        return Z.now() - G;
      };
    }
    var M = [], R = [], _ = 1, o = null, p = 3, w = !1, F = !1, sl = !1, $ = !1, x = typeof setTimeout == "function" ? setTimeout : null, Q = typeof clearTimeout == "function" ? clearTimeout : null, Nl = typeof setImmediate < "u" ? setImmediate : null;
    function Al(D) {
      for (var J = N(R); J !== null; ) {
        if (J.callback === null) m(R);
        else if (J.startTime <= D)
          m(R), J.sortIndex = J.expirationTime, O(M, J);
        else break;
        J = N(R);
      }
    }
    function el(D) {
      if (sl = !1, Al(D), !F)
        if (N(M) !== null)
          F = !0, yl || (yl = !0, mt());
        else {
          var J = N(R);
          J !== null && Xl(el, J.startTime - D);
        }
    }
    var yl = !1, C = -1, ul = 5, Pl = -1;
    function it() {
      return $ ? !0 : !(r.unstable_now() - Pl < ul);
    }
    function tt() {
      if ($ = !1, yl) {
        var D = r.unstable_now();
        Pl = D;
        var J = !0;
        try {
          l: {
            F = !1, sl && (sl = !1, Q(C), C = -1), w = !0;
            var W = p;
            try {
              t: {
                for (Al(D), o = N(M); o !== null && !(o.expirationTime > D && it()); ) {
                  var pl = o.callback;
                  if (typeof pl == "function") {
                    o.callback = null, p = o.priorityLevel;
                    var gl = pl(
                      o.expirationTime <= D
                    );
                    if (D = r.unstable_now(), typeof gl == "function") {
                      o.callback = gl, Al(D), J = !0;
                      break t;
                    }
                    o === N(M) && m(M), Al(D);
                  } else m(M);
                  o = N(M);
                }
                if (o !== null) J = !0;
                else {
                  var Rt = N(R);
                  Rt !== null && Xl(
                    el,
                    Rt.startTime - D
                  ), J = !1;
                }
              }
              break l;
            } finally {
              o = null, p = W, w = !1;
            }
            J = void 0;
          }
        } finally {
          J ? mt() : yl = !1;
        }
      }
    }
    var mt;
    if (typeof Nl == "function")
      mt = function() {
        Nl(tt);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), Je = ge.port2;
      ge.port1.onmessage = tt, mt = function() {
        Je.postMessage(null);
      };
    } else
      mt = function() {
        x(tt, 0);
      };
    function Xl(D, J) {
      C = x(function() {
        D(r.unstable_now());
      }, J);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, r.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ul = 0 < D ? Math.floor(1e3 / D) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return p;
    }, r.unstable_next = function(D) {
      switch (p) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = p;
      }
      var W = p;
      p = J;
      try {
        return D();
      } finally {
        p = W;
      }
    }, r.unstable_requestPaint = function() {
      $ = !0;
    }, r.unstable_runWithPriority = function(D, J) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var W = p;
      p = D;
      try {
        return J();
      } finally {
        p = W;
      }
    }, r.unstable_scheduleCallback = function(D, J, W) {
      var pl = r.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? pl + W : pl) : W = pl, D) {
        case 1:
          var gl = -1;
          break;
        case 2:
          gl = 250;
          break;
        case 5:
          gl = 1073741823;
          break;
        case 4:
          gl = 1e4;
          break;
        default:
          gl = 5e3;
      }
      return gl = W + gl, D = {
        id: _++,
        callback: J,
        priorityLevel: D,
        startTime: W,
        expirationTime: gl,
        sortIndex: -1
      }, W > pl ? (D.sortIndex = W, O(R, D), N(M) === null && D === N(R) && (sl ? (Q(C), C = -1) : sl = !0, Xl(el, W - pl))) : (D.sortIndex = gl, O(M, D), F || w || (F = !0, yl || (yl = !0, mt()))), D;
    }, r.unstable_shouldYield = it, r.unstable_wrapCallback = function(D) {
      var J = p;
      return function() {
        var W = p;
        p = J;
        try {
          return D.apply(this, arguments);
        } finally {
          p = W;
        }
      };
    };
  })(Os)), Os;
}
var rh;
function py() {
  return rh || (rh = 1, js.exports = Ny()), js.exports;
}
var _s = { exports: {} }, Il = {};
var dh;
function xy() {
  if (dh) return Il;
  dh = 1;
  var r = Us();
  function O(_) {
    var o = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      o += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var p = 2; p < arguments.length; p++)
        o += "&args[]=" + encodeURIComponent(arguments[p]);
    }
    return "Minified React error #" + _ + "; visit " + o + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N() {
  }
  var m = {
    d: {
      f: N,
      r: function() {
        throw Error(O(522));
      },
      D: N,
      C: N,
      L: N,
      m: N,
      X: N,
      S: N,
      M: N
    },
    p: 0,
    findDOMNode: null
  }, B = /* @__PURE__ */ Symbol.for("react.portal"), Y = /* @__PURE__ */ Symbol.for("react.recoverable"), Z = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function G(_, o, p) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: B,
      key: w == null ? null : w === Z ? Z : "" + w,
      children: _,
      containerInfo: o,
      implementation: p
    };
  }
  var M = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(_, o) {
    if (_ === "font") return "";
    if (typeof o == "string")
      return o === "use-credentials" ? o : "";
  }
  return Il.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = m, Il.browser = function(_) {
    return { $$typeof: Y, _reason: _ };
  }, Il.createPortal = function(_, o) {
    var p = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!o || o.nodeType !== 1 && o.nodeType !== 9 && o.nodeType !== 11)
      throw Error(O(299));
    return G(_, o, null, p);
  }, Il.flushSync = function(_) {
    var o = M.T, p = m.p;
    try {
      if (M.T = null, m.p = 2, _) return _();
    } finally {
      M.T = o, m.p = p, m.d.f();
    }
  }, Il.preconnect = function(_, o) {
    typeof _ == "string" && (o ? (o = o.crossOrigin, o = typeof o == "string" ? o === "use-credentials" ? o : "" : void 0) : o = null, m.d.C(_, o));
  }, Il.prefetchDNS = function(_) {
    typeof _ == "string" && m.d.D(_);
  }, Il.preinit = function(_, o) {
    if (typeof _ == "string" && o && typeof o.as == "string") {
      var p = o.as, w = R(p, o.crossOrigin), F = typeof o.integrity == "string" ? o.integrity : void 0, sl = typeof o.fetchPriority == "string" ? o.fetchPriority : void 0;
      p === "style" ? m.d.S(
        _,
        typeof o.precedence == "string" ? o.precedence : void 0,
        {
          crossOrigin: w,
          integrity: F,
          fetchPriority: sl
        }
      ) : p === "script" && m.d.X(_, {
        crossOrigin: w,
        integrity: F,
        fetchPriority: sl,
        nonce: typeof o.nonce == "string" ? o.nonce : void 0
      });
    }
  }, Il.preinitModule = function(_, o) {
    if (typeof _ == "string")
      if (typeof o == "object" && o !== null) {
        if (o.as == null || o.as === "script") {
          var p = R(
            o.as,
            o.crossOrigin
          );
          m.d.M(_, {
            crossOrigin: p,
            integrity: typeof o.integrity == "string" ? o.integrity : void 0,
            nonce: typeof o.nonce == "string" ? o.nonce : void 0,
            fetchPriority: typeof o.fetchPriority == "string" ? o.fetchPriority : void 0
          });
        }
      } else o == null && m.d.M(_);
  }, Il.preload = function(_, o) {
    if (typeof _ == "string" && typeof o == "object" && o !== null && typeof o.as == "string") {
      var p = o.as, w = R(p, o.crossOrigin);
      m.d.L(_, p, {
        crossOrigin: w,
        integrity: typeof o.integrity == "string" ? o.integrity : void 0,
        nonce: typeof o.nonce == "string" ? o.nonce : void 0,
        type: typeof o.type == "string" ? o.type : void 0,
        fetchPriority: typeof o.fetchPriority == "string" ? o.fetchPriority : void 0,
        referrerPolicy: typeof o.referrerPolicy == "string" ? o.referrerPolicy : void 0,
        imageSrcSet: typeof o.imageSrcSet == "string" ? o.imageSrcSet : void 0,
        imageSizes: typeof o.imageSizes == "string" ? o.imageSizes : void 0,
        media: typeof o.media == "string" ? o.media : void 0
      });
    }
  }, Il.preloadModule = function(_, o) {
    if (typeof _ == "string")
      if (o) {
        var p = R(o.as, o.crossOrigin);
        m.d.m(_, {
          as: typeof o.as == "string" && o.as !== "script" ? o.as : void 0,
          crossOrigin: p,
          integrity: typeof o.integrity == "string" ? o.integrity : void 0,
          nonce: typeof o.nonce == "string" ? o.nonce : void 0,
          fetchPriority: typeof o.fetchPriority == "string" ? o.fetchPriority : void 0
        });
      } else m.d.m(_);
  }, Il.requestFormReset = function(_) {
    m.d.r(_);
  }, Il.unstable_batchedUpdates = function(_, o) {
    return _(o);
  }, Il.useFormState = function(_, o, p) {
    return M.H.useFormState(_, o, p);
  }, Il.useFormStatus = function() {
    return M.H.useHostTransitionStatus();
  }, Il.version = "19.3.1", Il;
}
var mh;
function bh() {
  if (mh) return _s.exports;
  mh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (O) {
        console.error(O);
      }
  }
  return r(), _s.exports = xy(), _s.exports;
}
var hh;
function jy() {
  if (hh) return nn;
  hh = 1;
  var r = py(), O = Us(), N = bh();
  function m(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function B(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Y(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Z(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function G(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function M(l) {
    if (Y(l) !== l)
      throw Error(m(188));
  }
  function R(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Y(l), t === null) throw Error(m(188));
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
          if (n === e) return M(u), l;
          if (n === a) return M(u), t;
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
  function _(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = _(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function o(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && o(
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
  function p(l) {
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
  function F(l) {
    var t = [null, null], e = p(l);
    return e === null || sl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function sl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && sl(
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
  function $(l) {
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
  var x = null, Q = null;
  function Nl(l, t, e) {
    return l === e ? !0 : l === t ? (x = l, !0) : !1;
  }
  function Al(l, t, e) {
    return l === e ? (Q = l, !1) : l === t ? (Q !== null && (x = l), !0) : !1;
  }
  function el(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function yl(l, t, e) {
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
  var C = Object.assign, ul = /* @__PURE__ */ Symbol.for("react.element"), Pl = /* @__PURE__ */ Symbol.for("react.transitional.element"), it = /* @__PURE__ */ Symbol.for("react.portal"), tt = /* @__PURE__ */ Symbol.for("react.fragment"), mt = /* @__PURE__ */ Symbol.for("react.strict_mode"), ge = /* @__PURE__ */ Symbol.for("react.profiler"), Je = /* @__PURE__ */ Symbol.for("react.consumer"), Xl = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), W = /* @__PURE__ */ Symbol.for("react.suspense_list"), pl = /* @__PURE__ */ Symbol.for("react.memo"), gl = /* @__PURE__ */ Symbol.for("react.lazy"), Rt = /* @__PURE__ */ Symbol.for("react.activity"), le = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Fe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), j = /* @__PURE__ */ Symbol.for("react.recoverable"), L = Symbol.iterator;
  function V(l) {
    return l === null || typeof l != "object" ? null : (l = L && l[L] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var rl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function dl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === rl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case tt:
        return "Fragment";
      case ge:
        return "Profiler";
      case mt:
        return "StrictMode";
      case J:
        return "Suspense";
      case W:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case it:
          return "Portal";
        case Xl:
          return l.displayName || "Context";
        case Je:
          return (l._context.displayName || "Context") + ".Consumer";
        case D:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case pl:
          return t = l.displayName || null, t !== null ? t : dl(l.type) || "Memo";
        case gl:
          t = l._payload, l = l._init;
          try {
            return dl(l(t));
          } catch {
          }
      }
    return null;
  }
  var hl = Array.isArray, q = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, te = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Qi = [], Sa = -1;
  function Qt(l) {
    return { current: l };
  }
  function wl(l) {
    0 > Sa || (l.current = Qi[Sa], Qi[Sa] = null, Sa--);
  }
  function jl(l, t) {
    Sa++, Qi[Sa] = l.current, l.current = t;
  }
  var Lt = Qt(null), ou = Qt(null), Se = Qt(null), sn = Qt(null);
  function on(l, t) {
    switch (jl(Se, t), jl(ou, l), jl(Lt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? vm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = vm(t), l = ym(t, l);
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
    wl(Lt), jl(Lt, l);
  }
  function ba() {
    wl(Lt), wl(ou), wl(Se);
  }
  function Li(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, jl(sn, l)), t = Lt.current;
    var e = ym(t, l.type);
    t !== e && (jl(ou, l), jl(Lt, e));
  }
  function rn(l) {
    ou.current === l && (wl(Lt), wl(ou)), sn.current === l && (wl(sn), iu._currentValue = te);
  }
  var Vi, Hs;
  function be(l) {
    if (Vi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Vi = t && t[1] || "", Hs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Vi + l + Hs;
  }
  var Zi = !1;
  function wi(l, t) {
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
                } catch (A) {
                  var v = A;
                }
                Reflect.construct(l, [], z);
              } else {
                try {
                  z.call();
                } catch (A) {
                  v = A;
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
              } catch (A) {
                v = A;
              }
              (z = l()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (A) {
            if (A && v && typeof A.stack == "string")
              return [A.stack, v.stack];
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
`), g = c.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < g.length && !g[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === g.length)
          for (a = s.length - 1, u = g.length - 1; 1 <= a && 0 <= u && s[a] !== g[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== g[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== g[u]) {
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
  function Eh(l, t) {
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
        return wi(l.type, !1);
      case 11:
        return wi(l.type.render, !1);
      case 1:
        return wi(l.type, !0);
      case 31:
        return be("Activity");
      case 30:
        return be("ViewTransition");
      default:
        return "";
    }
  }
  function Bs(l) {
    try {
      var t = "", e = null;
      do
        t += Eh(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Ki = Object.prototype.hasOwnProperty, Ji = r.unstable_scheduleCallback, Fi = r.unstable_cancelCallback, zh = r.unstable_shouldYield, Nh = r.unstable_requestPaint, ht = r.unstable_now, ph = r.unstable_getCurrentPriorityLevel, qs = r.unstable_ImmediatePriority, Ys = r.unstable_UserBlockingPriority, dn = r.unstable_NormalPriority, xh = r.unstable_LowPriority, Gs = r.unstable_IdlePriority, jh = r.log, Oh = r.unstable_setDisableYieldValue, ru = null, vt = null;
  function Te(l) {
    if (typeof jh == "function" && Oh(l), vt && typeof vt.setStrictMode == "function")
      try {
        vt.setStrictMode(ru, l);
      } catch {
      }
  }
  var yt = Math.clz32 ? Math.clz32 : Mh, _h = Math.log, Ah = Math.LN2;
  function Mh(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (_h(l) / Ah | 0) | 0;
  }
  var mn = 256, hn = 262144, vn = 4194304;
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
  function yn(l, t, e) {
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
  function Xs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - yt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function Dh(l, t) {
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
  function Qs() {
    var l = vn;
    return vn <<= 1, (vn & 62914560) === 0 && (vn = 4194304), l;
  }
  function Wi(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function mu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Ch(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, s = l.expirationTimes, g = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var T = 31 - yt(e), z = 1 << T;
      c[T] = 0, s[T] = -1;
      var v = g[T];
      if (v !== null)
        for (g[T] = null, T = 0; T < v.length; T++) {
          var b = v[T];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~z;
    }
    a !== 0 && Ls(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ls(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - yt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Vs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - yt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Zs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : $i(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function $i(l) {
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
  function ki(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ws() {
    var l = k.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Pm(l.type));
  }
  function Ks(l, t) {
    var e = k.p;
    try {
      return k.p = l, t();
    } finally {
      k.p = e;
    }
  }
  var ee = Math.random().toString(36).slice(2), Kl = "__reactFiber$" + ee, ct = "__reactProps$" + ee, Ta = "__reactContainer$" + ee, Js = "__reactEvents$" + ee, Uh = "__reactListeners$" + ee, Rh = "__reactHandles$" + ee, Fs = "__reactResources$" + ee, hu = "__reactMarker$" + ee, gn = "__reactLoad$" + ee;
  function Sn(l) {
    delete l[Kl], delete l[ct], delete l[Uh], delete l[Rh];
  }
  function $e(l) {
    var t;
    if (t = l[Kl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Kl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Um(l); l !== null; ) {
            if (e = l[Kl]) return e;
            l = Um(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Ea(l) {
    if (l = l[Kl] || l[Ta]) {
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
    var t = l[Fs];
    return t || (t = l[Fs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ql(l) {
    l[hu] = !0;
  }
  function Ws(l) {
    l[gn] = void 0;
  }
  var $s = /* @__PURE__ */ new Set(), ks = {};
  function ke(l, t) {
    Na(l, t), Na(l + "Capture", t);
  }
  function Na(l, t) {
    for (ks[l] = t, l = 0; l < t.length; l++)
      $s.add(t[l]);
  }
  var Hh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Is = {}, Ps = {};
  function Bh(l) {
    return Ki.call(Ps, l) ? !0 : Ki.call(Is, l) ? !1 : Hh.test(l) ? Ps[l] = !0 : (Is[l] = !0, !1);
  }
  var ml = !1;
  function lo() {
    var l = ml;
    return ml = !1, l;
  }
  function bn(l, t, e) {
    if (Bh(t))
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
  function Tn(l, t, e) {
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
  function gt(l) {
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
  function to(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qh(l, t, e) {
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
  function Ii(l) {
    if (!l._valueTracker) {
      var t = to(l) ? "checked" : "value";
      l._valueTracker = qh(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function eo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = to(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var Yh = /[\n"\\]/g;
  function xt(l) {
    return l.replace(
      Yh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Pi(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + gt(t)) : l.value !== "" + gt(t) && (l.value = "" + gt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? lc(l, gt(l.value)) : lc(l, gt(t)) : e != null ? lc(l, gt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + gt(c) : l.removeAttribute("name");
  }
  function ao(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ii(l);
        return;
      }
      e = e != null ? "" + gt(e) : "", t = t != null ? "" + gt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Ii(l);
  }
  function lc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function pa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + gt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function uo(l, t, e) {
    if (t != null && (t = "" + gt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + gt(e) : "";
  }
  function no(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(m(92));
        if (hl(a)) {
          if (1 < a.length) throw Error(m(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = gt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Ii(l);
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
  var Gh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function io(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Gh.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function co(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(m(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ml = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (io(l, u, a), ml = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && io(l, n, t[n]);
  }
  function tc(l) {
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
  var Xh = /* @__PURE__ */ new Map([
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
  ]), Qh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function En(l) {
    return Qh.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var ec = null;
  function ac(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var ja = null, Oa = null;
  function fo(l) {
    var t = Ea(l);
    if (t && (l = t.stateNode)) {
      var e = l[ct] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Pi(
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
              'input[name="' + xt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[ct] || null;
                if (!u) throw Error(m(90));
                Pi(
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
              a = e[t], a.form === l.form && eo(a);
          }
          break l;
        case "textarea":
          uo(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && pa(l, !!e.multiple, t, !1);
      }
    }
  }
  var uc = !1;
  function so(l, t, e) {
    if (uc) return l(t, e);
    uc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (uc = !1, (ja !== null || Oa !== null) && (Ei(), ja && (t = ja, l = Oa, Oa = ja = null, fo(t), l)))
        for (t = 0; t < l.length; t++) fo(l[t]);
    }
  }
  function yu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[ct] || null;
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
  var ue = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nc = !1;
  if (ue)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          nc = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      nc = !1;
    }
  var Ee = null, ic = null, zn = null;
  function oo() {
    if (zn) return zn;
    var l, t = ic, e = t.length, a, u = "value" in Ee ? Ee.value : Ee.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return zn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Nn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function pn() {
    return !0;
  }
  function ro() {
    return !1;
  }
  function et(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? pn : ro, this.isPropagationStopped = ro, this;
    }
    return C(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = pn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = pn);
      },
      persist: function() {
      },
      isPersistent: pn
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
  }, xn = et(ze), Su = C({}, ze, { view: 0, detail: 0 }), Lh = et(Su), cc, fc, bu, jn = C({}, Su, {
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
    getModifierState: oc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (cc = l.screenX - bu.screenX, fc = l.screenY - bu.screenY) : fc = cc = 0, bu = l), cc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : fc;
    }
  }), mo = et(jn), Vh = C({}, jn, { dataTransfer: 0 }), Zh = et(Vh), wh = C({}, Su, { relatedTarget: 0 }), sc = et(wh), Kh = C({}, ze, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Jh = et(Kh), Fh = C({}, ze, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Wh = et(Fh), $h = C({}, ze, { data: 0 }), ho = et($h), kh = {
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
  }, Ih = {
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
  }, Ph = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function lv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Ph[l]) ? !!t[l] : !1;
  }
  function oc() {
    return lv;
  }
  var tv = C({}, Su, {
    key: function(l) {
      if (l.key) {
        var t = kh[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Nn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Ih[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oc,
    charCode: function(l) {
      return l.type === "keypress" ? Nn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Nn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), ev = et(tv), av = C({}, jn, {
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
  }), vo = et(av), uv = C({}, ze, { submitter: 0 }), nv = et(uv), iv = C({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oc
  }), cv = et(iv), fv = C({}, ze, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), sv = et(fv), ov = C({}, jn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rv = et(ov), dv = C({}, ze, {
    newState: 0,
    oldState: 0,
    source: 0
  }), mv = et(dv), hv = [9, 13, 27, 32], rc = ue && "CompositionEvent" in window, Tu = null;
  ue && "documentMode" in document && (Tu = document.documentMode);
  var vv = ue && "TextEvent" in window && !Tu, yo = ue && (!rc || Tu && 8 < Tu && 11 >= Tu), go = " ", So = !1;
  function bo(l, t) {
    switch (l) {
      case "keyup":
        return hv.indexOf(t.keyCode) !== -1;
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
  function To(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var _a = !1;
  function yv(l, t) {
    switch (l) {
      case "compositionend":
        return To(t);
      case "keypress":
        return t.which !== 32 ? null : (So = !0, go);
      case "textInput":
        return l = t.data, l === go && So ? null : l;
      default:
        return null;
    }
  }
  function gv(l, t) {
    if (_a)
      return l === "compositionend" || !rc && bo(l, t) ? (l = oo(), zn = ic = Ee = null, _a = !1, l) : null;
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
        return yo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Sv = {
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
  function Eo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Sv[l.type] : t === "textarea";
  }
  function zo(l, t, e, a) {
    ja ? Oa ? Oa.push(a) : Oa = [a] : ja = a, t = Oi(t, "onChange"), 0 < t.length && (e = new xn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Eu = null, zu = null;
  function bv(l) {
    sm(l, 0);
  }
  function On(l) {
    var t = vu(l);
    if (eo(t)) return l;
  }
  function No(l, t) {
    if (l === "change") return t;
  }
  var po = !1;
  if (ue) {
    var dc;
    if (ue) {
      var mc = "oninput" in document;
      if (!mc) {
        var xo = document.createElement("div");
        xo.setAttribute("oninput", "return;"), mc = typeof xo.oninput == "function";
      }
      dc = mc;
    } else dc = !1;
    po = dc && (!document.documentMode || 9 < document.documentMode);
  }
  function jo() {
    Eu && (Eu.detachEvent("onpropertychange", Oo), zu = Eu = null);
  }
  function Oo(l) {
    if (l.propertyName === "value" && On(zu)) {
      var t = [];
      zo(
        t,
        zu,
        l,
        ac(l)
      ), so(bv, t);
    }
  }
  function Tv(l, t, e) {
    l === "focusin" ? (jo(), Eu = t, zu = e, Eu.attachEvent("onpropertychange", Oo)) : l === "focusout" && jo();
  }
  function Ev(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(zu);
  }
  function zv(l, t) {
    if (l === "click") return On(t);
  }
  function Nv(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function pv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var St = typeof Object.is == "function" ? Object.is : pv;
  function Nu(l, t) {
    if (St(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Ki.call(t, u) || !St(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function hc(l) {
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
  function Ao(l, t) {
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
  function Mo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Do(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = hc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = hc(l.document);
    }
    return t;
  }
  function vc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var xv = ue && "documentMode" in document && 11 >= document.documentMode, Aa = null, yc = null, pu = null, gc = !1;
  function Co(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    gc || Aa == null || Aa !== hc(a) || (a = Aa, "selectionStart" in a && vc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), pu && Nu(pu, a) || (pu = a, a = Oi(yc, "onSelect"), 0 < a.length && (t = new xn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Aa)));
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
  }, Sc = {}, Uo = {};
  ue && (Uo = document.createElement("div").style, "AnimationEvent" in window || (delete Ma.animationend.animation, delete Ma.animationiteration.animation, delete Ma.animationstart.animation), "TransitionEvent" in window || delete Ma.transitionend.transition);
  function Pe(l) {
    if (Sc[l]) return Sc[l];
    if (!Ma[l]) return l;
    var t = Ma[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Uo)
        return Sc[l] = t[e];
    return l;
  }
  var Ro = Pe("animationend"), Ho = Pe("animationiteration"), Bo = Pe("animationstart"), jv = Pe("transitionrun"), Ov = Pe("transitionstart"), _v = Pe("transitioncancel"), qo = Pe("transitionend"), Yo = /* @__PURE__ */ new Map(), bc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bc.push("scrollEnd");
  function Ht(l, t) {
    Yo.set(l, t), ke(t, [l]);
  }
  var Av = 0;
  function ne(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Gt.identifierPrefix;
    var e = Av++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Go(l) {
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
    return l = Go(l), t = Go(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var _n = typeof reportError == "function" ? reportError : function(l) {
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
  }, jt = [], Da = 0, Tc = 0;
  function An() {
    for (var l = Da, t = Tc = Da = 0; t < l; ) {
      var e = jt[t];
      jt[t++] = null;
      var a = jt[t];
      jt[t++] = null;
      var u = jt[t];
      jt[t++] = null;
      var n = jt[t];
      if (jt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Xo(e, u, n);
    }
  }
  function Mn(l, t, e, a) {
    jt[Da++] = l, jt[Da++] = t, jt[Da++] = e, jt[Da++] = a, Tc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ec(l, t, e, a) {
    return Mn(l, t, e, a), Dn(l);
  }
  function la(l, t) {
    return Mn(l, null, null, t), Dn(l);
  }
  function Xo(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - yt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Dn(l) {
    if (50 < Ku)
      throw Ku = 0, Ti = null, Error(m(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ca = {};
  function Mv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ft(l, t, e, a) {
    return new Mv(l, t, e, a);
  }
  function zc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function ce(l, t) {
    var e = l.alternate;
    return e === null ? (e = ft(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Qo(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Cn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") zc(a) && (i = 1);
    else if (typeof a == "string")
      i = uy(
        l,
        e,
        Lt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = ft(31, e, t, u), l.elementType = Rt, l.lanes = n, l;
        case tt:
          return ta(e.children, u, n, t);
        case mt:
          i = 8, u |= 24;
          break;
        case ge:
          return l = ft(12, e, t, u | 2), l.elementType = ge, l.lanes = n, l;
        case J:
          return l = ft(13, e, t, u), l.elementType = J, l.lanes = n, l;
        case W:
          return l = ft(19, e, t, u), l.elementType = W, l.lanes = n, l;
        case le:
        case h:
          return l = u | 32, l = ft(30, e, t, l), l.elementType = h, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Xl:
                i = 10;
                break l;
              case Je:
                i = 9;
                break l;
              case D:
                i = 11;
                break l;
              case pl:
                i = 14;
                break l;
              case gl:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            m(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = ft(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ta(l, t, e, a) {
    return l = ft(7, l, a, t), l.lanes = e, l;
  }
  function Nc(l, t, e) {
    return l = ft(6, l, null, t), l.lanes = e, l;
  }
  function Lo(l) {
    var t = ft(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function pc(l, t, e) {
    return t = ft(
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
  var Vo = /* @__PURE__ */ new WeakMap();
  function Ot(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Vo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Bs(t)
      }, Vo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Bs(t)
    };
  }
  var Ua = [], Ra = 0, Un = null, xu = 0, _t = [], At = 0, Ne = null, Zt = 1, wt = "";
  function fe(l, t) {
    Ua[Ra++] = xu, Ua[Ra++] = Un, Un = l, xu = t;
  }
  function Zo(l, t, e) {
    _t[At++] = Zt, _t[At++] = wt, _t[At++] = Ne, Ne = l;
    var a = Zt;
    l = wt;
    var u = 32 - yt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - yt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Zt = 1 << 32 - yt(t) + u | e << u | a, wt = n + l;
    } else
      Zt = 1 << n | e << u | a, wt = l;
  }
  function Rn(l) {
    l.return !== null && (fe(l, 1), Zo(l, 1, 0));
  }
  function xc(l) {
    for (; l === Un; )
      Un = Ua[--Ra], Ua[Ra] = null, xu = Ua[--Ra], Ua[Ra] = null;
    for (; l === Ne; )
      Ne = _t[--At], _t[At] = null, wt = _t[--At], _t[At] = null, Zt = _t[--At], _t[At] = null;
  }
  function wo(l, t) {
    _t[At++] = Zt, _t[At++] = wt, _t[At++] = Ne, Zt = t.id, wt = t.overflow, Ne = l;
  }
  var Ll = null, Ol = null, al = !1, pe = null, Mt = !1, jc = Error(m(519));
  function xe(l) {
    var t = Error(
      m(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ju(Ot(t, l)), jc;
  }
  function Ko(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Kl] = l, t[ct] = a, e) {
      case "dialog":
        il("cancel", t), il("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        il("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fu.length; e++)
          il(Fu[e], t);
        break;
      case "source":
        il("error", t);
        break;
      case "img":
      case "image":
      case "link":
        il("error", t), il("load", t);
        break;
      case "details":
        il("toggle", t);
        break;
      case "input":
        il("invalid", t), ao(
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
        il("invalid", t);
        break;
      case "textarea":
        il("invalid", t), no(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || mm(t.textContent, e) ? (a.popover != null && (il("beforetoggle", t), il("toggle", t)), a.onScroll != null && il("scroll", t), a.onScrollEnd != null && il("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || xe(l, !0);
  }
  function Hn(l) {
    for (Ll = l.return; Ll; )
      switch (Ll.tag) {
        case 5:
        case 31:
        case 13:
          Mt = !1;
          return;
        case 27:
        case 3:
          Mt = !0;
          return;
        default:
          Ll = Ll.return;
      }
  }
  function Ha(l) {
    if (l !== Ll) return !1;
    if (!al) return Hn(l), al = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || as(l.type, l.memoizedProps)), e = !e), e && Ol && xe(l), Hn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      Ol = Cm(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      Ol = Cm(l);
    } else
      t === 27 ? (t = Ol, Qe(l.type) ? (l = ds, ds = null, Ol = l) : Ol = t) : Ol = Ll ? Ct(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    Ol = Ll = null, al = !1;
  }
  function Oc() {
    var l = pe;
    return l !== null && (rt === null ? rt = l : rt.push.apply(
      rt,
      l
    ), pe = null), l;
  }
  function ju(l) {
    pe === null ? pe = [l] : pe.push(l);
  }
  var _c = Qt(null), aa = null, se = null;
  function je(l, t, e) {
    jl(_c, t._currentValue), t._currentValue = e;
  }
  function oe(l) {
    l._currentValue = _c.current, wl(_c);
  }
  function Bn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Ac(l, t, e, a) {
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
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Bn(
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
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Bn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Bn(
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
          St(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === sn.current) {
        if (i = u.alternate, i === null) throw Error(m(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(iu) : l = [iu]);
      }
      u = u.return;
    }
    return l !== null && Ac(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!St(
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
  function Jl(l) {
    return Jo(aa, l);
  }
  function Yn(l, t) {
    return aa === null && na(l), Jo(l, t);
  }
  function Jo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, se === null) {
      if (l === null) throw Error(m(308));
      se = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else se = se.next = t;
    return e;
  }
  var Dv = typeof AbortController < "u" ? AbortController : function() {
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
  }, Cv = r.unstable_scheduleCallback, Uv = r.unstable_NormalPriority, Hl = {
    $$typeof: Xl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Mc() {
    return {
      controller: new Dv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ou(l) {
    l.refCount--, l.refCount === 0 && Cv(Uv, function() {
      l.controller.abort();
    });
  }
  function Fo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var _u = null;
  function Rv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Au = null, Dc = 0, ia = 0, Ba = null;
  function Hv(l, t) {
    if (Au === null) {
      var e = Au = [];
      Dc = 0, ia = Ff(), Ba = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Dc++, t.then(Wo, Wo), t;
  }
  function Wo() {
    if (--Dc === 0 && (_u = null, Au !== null)) {
      Ba !== null && (Ba.status = "fulfilled");
      var l = Au;
      Au = null, ia = 0, Ba = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Bv(l, t) {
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
  var $o = q.S;
  q.S = function(l, t) {
    if (Ld = ht(), typeof t == "object" && t !== null && typeof t.then == "function" && Hv(l, t), _u !== null)
      for (var e = lu; e !== null; )
        Fo(e, _u), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = lu; a !== null; )
        Fo(a, e), a = a.next;
      if (ia !== 0) {
        a = _u, a === null && (a = _u = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    $o !== null && $o(l, t);
  };
  var ca = Qt(null);
  function Cc() {
    var l = ca.current;
    return l !== null ? l : xl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? jl(ca, ca.current) : jl(ca, t.pool);
  }
  function ko() {
    var l = Cc();
    return l === null ? null : { parent: Hl._currentValue, pool: l };
  }
  var qa = Error(m(460)), Uc = Error(m(474)), Xn = Error(m(542)), Qn = { then: function() {
  } };
  function Io(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Po(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Vt, Vt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, tr(l), l === void 0 && !("reason" in t) ? Error(m(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = xl, l !== null && 100 < l.shellSuspendCounter)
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
            throw l = t.reason, tr(l), l;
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
  function lr() {
    if (sa === null) throw Error(m(459));
    var l = sa;
    return sa = null, l;
  }
  function tr(l) {
    if (l === qa || l === Xn)
      throw Error(m(483));
  }
  var Ya = null, Mu = 0;
  function Ln(l) {
    var t = Mu;
    return Mu += 1, Ya === null && (Ya = []), Po(Ya, l, t);
  }
  function Oe(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === ul ? Error(m(525)) : (l = Object.prototype.toString.call(t), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function er(l) {
    function t(y, d) {
      if (l) {
        var S = y.deletions;
        S === null ? (y.deletions = [d], y.flags |= 16) : S.push(d);
      }
    }
    function e(y, d) {
      if (!l) return null;
      for (; d !== null; )
        t(y, d), d = d.sibling;
      return null;
    }
    function a(y) {
      for (var d = /* @__PURE__ */ new Map(); y !== null; )
        y.key === null ? d.set(y.index, y) : d.set(y.key, y), y = y.sibling;
      return d;
    }
    function u(y, d) {
      return y = ce(y, d), y.index = 0, y.sibling = null, y;
    }
    function n(y, d, S) {
      return y.index = S, l ? (S = y.alternate, S !== null ? (S = S.index, S < d ? (y.flags |= 2, d) : S) : (y.flags |= 134217730, d)) : (y.flags |= 1048576, d);
    }
    function i(y) {
      return l && y.alternate === null && (y.flags |= 134217730), y;
    }
    function c(y, d, S, E) {
      return d === null || d.tag !== 6 ? (d = Nc(S, y.mode, E), d.return = y, d) : (d = u(d, S), d.return = y, d);
    }
    function s(y, d, S, E) {
      var U = S.type;
      return U === tt ? (y = T(
        y,
        d,
        S.props.children,
        E,
        S.key
      ), Oe(y, S), y) : d !== null && (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === gl && fa(U) === d.type) ? (d = u(d, S.props), Oe(d, S), d.return = y, d) : (d = Cn(
        S.type,
        S.key,
        S.props,
        null,
        y.mode,
        E
      ), Oe(d, S), d.return = y, d);
    }
    function g(y, d, S, E) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== S.containerInfo || d.stateNode.implementation !== S.implementation ? (d = pc(S, y.mode, E), d.return = y, d) : (d = u(d, S.children || []), d.return = y, d);
    }
    function T(y, d, S, E, U) {
      return d === null || d.tag !== 7 ? (d = ta(
        S,
        y.mode,
        E,
        U
      ), d.return = y, d) : (d = u(d, S), d.return = y, d);
    }
    function z(y, d, S) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Nc(
          "" + d,
          y.mode,
          S
        ), d.return = y, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Pl:
            return S = Cn(
              d.type,
              d.key,
              d.props,
              null,
              y.mode,
              S
            ), Oe(S, d), S.return = y, S;
          case it:
            return d = pc(
              d,
              y.mode,
              S
            ), d.return = y, d;
          case gl:
            return d = fa(d), z(y, d, S);
        }
        if (hl(d) || V(d))
          return d = ta(
            d,
            y.mode,
            S,
            null
          ), d.return = y, d;
        if (typeof d.then == "function")
          return z(y, Ln(d), S);
        if (d.$$typeof === Xl)
          return z(
            y,
            Yn(y, d),
            S
          );
        Vn(y, d);
      }
      return null;
    }
    function v(y, d, S, E) {
      var U = d !== null ? d.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return U !== null ? null : c(y, d, "" + S, E);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Pl:
            return S.key === U ? s(y, d, S, E) : null;
          case it:
            return S.key === U ? g(y, d, S, E) : null;
          case gl:
            return S = fa(S), v(y, d, S, E);
        }
        if (hl(S) || V(S))
          return U !== null ? null : T(y, d, S, E, null);
        if (typeof S.then == "function")
          return v(
            y,
            d,
            Ln(S),
            E
          );
        if (S.$$typeof === Xl)
          return v(
            y,
            d,
            Yn(y, S),
            E
          );
        Vn(y, S);
      }
      return null;
    }
    function b(y, d, S, E, U) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return y = y.get(S) || null, c(d, y, "" + E, U);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Pl:
            return y = y.get(
              E.key === null ? S : E.key
            ) || null, s(d, y, E, U);
          case it:
            return y = y.get(
              E.key === null ? S : E.key
            ) || null, g(d, y, E, U);
          case gl:
            return E = fa(E), b(
              y,
              d,
              S,
              E,
              U
            );
        }
        if (hl(E) || V(E))
          return y = y.get(S) || null, T(d, y, E, U, null);
        if (typeof E.then == "function")
          return b(
            y,
            d,
            S,
            Ln(E),
            U
          );
        if (E.$$typeof === Xl)
          return b(
            y,
            d,
            S,
            Yn(d, E),
            U
          );
        Vn(d, E);
      }
      return null;
    }
    function A(y, d, S, E) {
      for (var U = null, fl = null, X = d, K = d = 0, Yl = null; X !== null && K < S.length; K++) {
        X.index > K ? (Yl = X, X = null) : Yl = X.sibling;
        var ol = v(
          y,
          X,
          S[K],
          E
        );
        if (ol === null) {
          X === null && (X = Yl);
          break;
        }
        l && X && ol.alternate === null && t(y, X), d = n(ol, d, K), fl === null ? U = ol : fl.sibling = ol, fl = ol, X = Yl;
      }
      if (K === S.length)
        return e(y, X), al && fe(y, K), U;
      if (X === null) {
        for (; K < S.length; K++)
          X = z(y, S[K], E), X !== null && (d = n(
            X,
            d,
            K
          ), fl === null ? U = X : fl.sibling = X, fl = X);
        return al && fe(y, K), U;
      }
      for (X = a(X); K < S.length; K++)
        Yl = b(
          X,
          y,
          K,
          S[K],
          E
        ), Yl !== null && (l && (ol = Yl.alternate, ol !== null && X.delete(ol.key === null ? K : ol.key)), d = n(
          Yl,
          d,
          K
        ), fl === null ? U = Yl : fl.sibling = Yl, fl = Yl);
      return l && X.forEach(function(Ke) {
        return t(y, Ke);
      }), al && fe(y, K), U;
    }
    function H(y, d, S, E) {
      if (S == null) throw Error(m(151));
      for (var U = null, fl = null, X = d, K = d = 0, Yl = null, ol = S.next(); X !== null && !ol.done; K++, ol = S.next()) {
        X.index > K ? (Yl = X, X = null) : Yl = X.sibling;
        var Ke = v(y, X, ol.value, E);
        if (Ke === null) {
          X === null && (X = Yl);
          break;
        }
        l && X && Ke.alternate === null && t(y, X), d = n(Ke, d, K), fl === null ? U = Ke : fl.sibling = Ke, fl = Ke, X = Yl;
      }
      if (ol.done)
        return e(y, X), al && fe(y, K), U;
      if (X === null) {
        for (; !ol.done; K++, ol = S.next())
          ol = z(y, ol.value, E), ol !== null && (d = n(ol, d, K), fl === null ? U = ol : fl.sibling = ol, fl = ol);
        return al && fe(y, K), U;
      }
      for (X = a(X); !ol.done; K++, ol = S.next())
        ol = b(X, y, K, ol.value, E), ol !== null && (l && (Yl = ol.alternate, Yl !== null && X.delete(
          Yl.key === null ? K : Yl.key
        )), d = n(ol, d, K), fl === null ? U = ol : fl.sibling = ol, fl = ol);
      return l && X.forEach(function(yy) {
        return t(y, yy);
      }), al && fe(y, K), U;
    }
    function tl(y, d, S, E) {
      if (typeof S == "object" && S !== null && S.type === tt && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Pl:
            l: {
              for (var U = S.key; d !== null; ) {
                if (d.key === U) {
                  if (U = S.type, U === tt) {
                    if (d.tag === 7) {
                      e(
                        y,
                        d.sibling
                      ), E = u(
                        d,
                        S.props.children
                      ), Oe(E, S), E.return = y, y = E;
                      break l;
                    }
                  } else if (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === gl && fa(U) === d.type) {
                    e(
                      y,
                      d.sibling
                    ), E = u(d, S.props), Oe(E, S), E.return = y, y = E;
                    break l;
                  }
                  e(y, d);
                  break;
                } else t(y, d);
                d = d.sibling;
              }
              S.type === tt ? (E = ta(
                S.props.children,
                y.mode,
                E,
                S.key
              ), Oe(E, S), E.return = y, y = E) : (E = Cn(
                S.type,
                S.key,
                S.props,
                null,
                y.mode,
                E
              ), Oe(E, S), E.return = y, y = E);
            }
            return i(y);
          case it:
            l: {
              for (U = S.key; d !== null; ) {
                if (d.key === U)
                  if (d.tag === 4 && d.stateNode.containerInfo === S.containerInfo && d.stateNode.implementation === S.implementation) {
                    e(
                      y,
                      d.sibling
                    ), E = u(d, S.children || []), E.return = y, y = E;
                    break l;
                  } else {
                    e(y, d);
                    break;
                  }
                else t(y, d);
                d = d.sibling;
              }
              E = pc(S, y.mode, E), E.return = y, y = E;
            }
            return i(y);
          case gl:
            return S = fa(S), tl(
              y,
              d,
              S,
              E
            );
        }
        if (hl(S))
          return A(
            y,
            d,
            S,
            E
          );
        if (V(S)) {
          if (U = V(S), typeof U != "function") throw Error(m(150));
          return S = U.call(S), H(
            y,
            d,
            S,
            E
          );
        }
        if (typeof S.then == "function")
          return tl(
            y,
            d,
            Ln(S),
            E
          );
        if (S.$$typeof === Xl)
          return tl(
            y,
            d,
            Yn(y, S),
            E
          );
        Vn(y, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, d !== null && d.tag === 6 ? (e(y, d.sibling), E = u(d, S), E.return = y, y = E) : (e(y, d), E = Nc(S, y.mode, E), E.return = y, y = E), i(y)) : e(y, d);
    }
    return function(y, d, S, E) {
      try {
        Mu = 0;
        var U = tl(
          y,
          d,
          S,
          E
        );
        return Ya = null, U;
      } catch (X) {
        if (X === qa || X === Xn) throw X;
        var fl = ft(29, X, null, y.mode);
        return fl.lanes = E, fl.return = y, fl;
      }
    };
  }
  var oa = er(!0), ar = er(!1), _e = !1;
  function Rc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Hc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ae(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Me(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (vl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Dn(l), Xo(l, null, e), t;
    }
    return Mn(l, a, t, e), Dn(l);
  }
  function Du(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Vs(l, e);
    }
  }
  function Bc(l, t) {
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
  var qc = !1;
  function Cu() {
    if (qc) {
      var l = Ba;
      if (l !== null) throw l;
    }
  }
  function Uu(l, t, e, a) {
    qc = !1;
    var u = l.updateQueue;
    _e = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var s = c, g = s.next;
      s.next = null, i === null ? n = g : i.next = g, i = s;
      var T = l.alternate;
      T !== null && (T = T.updateQueue, c = T.lastBaseUpdate, c !== i && (c === null ? T.firstBaseUpdate = g : c.next = g, T.lastBaseUpdate = s));
    }
    if (n !== null) {
      var z = u.baseState;
      i = 0, T = g = s = null, c = n;
      do {
        var v = c.lane & -536870913, b = v !== c.lane;
        if (b ? (cl & v) === v : (a & v) === v) {
          v !== 0 && v === ia && (qc = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var A = l, H = c;
            v = t;
            var tl = e;
            switch (H.tag) {
              case 1:
                if (A = H.payload, typeof A == "function") {
                  z = A.call(tl, z, v);
                  break l;
                }
                z = A;
                break l;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = H.payload, v = typeof A == "function" ? A.call(tl, z, v) : A, v == null) break l;
                z = C({}, z, v);
                break l;
              case 2:
                _e = !0;
            }
          }
          v = c.callback, v !== null && (l.flags |= 64, b && (l.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [v] : b.push(v));
        } else
          b = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, T === null ? (g = T = b, s = z) : T = T.next = b, i |= v;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          b = c, c = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
        }
      } while (!0);
      T === null && (s = z), u.baseState = s, u.firstBaseUpdate = g, u.lastBaseUpdate = T, n === null && (u.shared.lanes = 0), qe |= i, l.lanes = i, l.memoizedState = z;
    }
  }
  function ur(l, t) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(t);
  }
  function nr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        ur(e[l], t);
  }
  var De = Qt(null), Zn = Qt(0);
  function ir(l, t) {
    l = ve, jl(Zn, l), jl(De, t), ve = l | t.baseLanes;
  }
  function Yc() {
    jl(Zn, ve), jl(De, De.current);
  }
  function Gc() {
    ve = Zn.current, wl(De), wl(Zn);
  }
  var Fl = Qt(null), lt = null;
  function Ce(l) {
    var t = l.alternate;
    jl(Wl, Wl.current & 1), jl(Fl, l), lt === null && (t === null || De.current !== null || t.memoizedState !== null) && (lt = l);
  }
  function Xc(l) {
    jl(Wl, Wl.current), jl(Fl, l), lt === null && (lt = l);
  }
  function cr(l) {
    l.tag === 22 ? (jl(Wl, Wl.current), jl(Fl, l), lt === null && (lt = l)) : Ue();
  }
  function Ue() {
    jl(Wl, Wl.current), jl(Fl, Fl.current);
  }
  function bt(l) {
    wl(Fl), lt === l && (lt = null), wl(Wl);
  }
  var Wl = Qt(0);
  function Ru(l, t) {
    jl(Fl, Fl.current), jl(Wl, t);
  }
  function Qc(l) {
    wl(Wl), wl(Fl), lt === l && (lt = null);
  }
  function wn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || os(e) || rs(e)))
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
  var re = 0, ll = null, zl = null, Bl = null, Kn = !1, Ga = !1, ra = !1, Jn = 0, Hu = 0, Xa = null, qv = 0;
  function Cl() {
    throw Error(m(321));
  }
  function Lc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!St(l[e], t[e])) return !1;
    return !0;
  }
  function Vc(l, t, e, a, u, n) {
    return re = n, ll = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, q.H = l === null || l.memoizedState === null ? Zr : wr, ra = !1, n = e(a, u), ra = !1, Ga && (n = sr(
      t,
      e,
      a,
      u
    )), fr(l), n;
  }
  function fr(l) {
    q.H = li;
    var t = zl !== null && zl.next !== null;
    if (re = 0, Bl = zl = ll = null, Kn = !1, Hu = 0, Xa = null, t) throw Error(m(300));
    l === null || ql || (l = l.dependencies, l !== null && qn(l) && (ql = !0));
  }
  function sr(l, t, e, a) {
    ll = l;
    var u = 0;
    do {
      if (Ga && (Xa = null), Hu = 0, Ga = !1, 25 <= u) throw Error(m(301));
      if (u += 1, Bl = zl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      q.H = wv, n = t(e, a);
    } while (Ga);
    return n;
  }
  function Yv() {
    var l = q.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Bu(t) : t, l = l.useState()[0], (zl !== null ? zl.memoizedState : null) !== l && (ll.flags |= 1024), t;
  }
  function Zc() {
    var l = Jn !== 0;
    return Jn = 0, l;
  }
  function wc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Kc(l) {
    if (Kn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Kn = !1;
    }
    re = 0, Bl = zl = ll = null, Ga = !1, Hu = Jn = 0, Xa = null;
  }
  function at() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Bl === null ? ll.memoizedState = Bl = l : Bl = Bl.next = l, Bl;
  }
  function Rl() {
    if (zl === null) {
      var l = ll.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = zl.next;
    var t = Bl === null ? ll.memoizedState : Bl.next;
    if (t !== null)
      Bl = t, zl = l;
    else {
      if (l === null)
        throw ll.alternate === null ? Error(m(467)) : Error(m(310));
      zl = l, l = {
        memoizedState: zl.memoizedState,
        baseState: zl.baseState,
        baseQueue: zl.baseQueue,
        queue: zl.queue,
        next: null
      }, Bl === null ? ll.memoizedState = Bl = l : Bl = Bl.next = l;
    }
    return Bl;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Bu(l) {
    var t = Hu;
    return Hu += 1, Xa === null && (Xa = []), l = Po(Xa, l, t), t = ll, (Bl === null ? t.memoizedState : Bl.next) === null && (t = t.alternate, q.H = t === null || t.memoizedState === null ? Zr : wr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Bu(l);
      if (l.$$typeof === j) return;
      if (l.$$typeof === Xl) return Jl(l);
    }
    throw Error(m(438, String(l)));
  }
  function Jc(l) {
    var t = null, e = ll.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = ll.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Fn(), ll.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Fe;
    return t.index++, e;
  }
  function de(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function $n(l) {
    var t = Rl();
    return Fc(t, zl, l);
  }
  function Fc(l, t, e) {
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
      var c = i = null, s = null, g = t, T = !1;
      do {
        var z = g.lane & -536870913;
        if (z !== g.lane ? (cl & z) === z : (re & z) === z) {
          var v = g.revertLane;
          if (v === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), z === ia && (T = !0);
          else if ((re & v) === v) {
            g = g.next, v === ia && (T = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, s === null ? (c = s = z, i = n) : s = s.next = z, ll.lanes |= v, qe |= v;
          z = g.action, ra && e(n, z), n = g.hasEagerState ? g.eagerState : e(n, z);
        } else
          v = {
            lane: z,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, s === null ? (c = s = v, i = n) : s = s.next = v, ll.lanes |= z, qe |= z;
        g = g.next;
      } while (g !== null && g !== t);
      if (s === null ? i = n : s.next = c, !St(n, l.memoizedState) && (ql = !0, T && (e = Ba, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Wc(l) {
    var t = Rl(), e = t.queue;
    if (e === null) throw Error(m(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      St(n, t.memoizedState) || (ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function or(l, t, e) {
    var a = ll, u = Rl(), n = al;
    if (n) {
      if (e === void 0) throw Error(m(407));
      e = e();
    } else e = t();
    var i = !St(
      (zl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, ql = !0), u = u.queue, Ic(mr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Bl !== null && (Bl.memoizedState.tag & 1) !== 0, Qa(
      l ? 9 : 8,
      { destroy: void 0 },
      dr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, xl === null) throw Error(m(349));
      n || (re & 127) !== 0 || rr(a, t, e);
    }
    return e;
  }
  function rr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = ll.updateQueue, t === null ? (t = Fn(), ll.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function dr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, hr(t) && vr(l);
  }
  function mr(l, t, e) {
    return e(function() {
      hr(t) && vr(l);
    });
  }
  function hr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !St(l, e);
    } catch {
      return !0;
    }
  }
  function vr(l) {
    var t = la(l, 2);
    t !== null && dt(t, l, 2);
  }
  function $c(l) {
    var t = at();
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
  function yr(l, t, e, a) {
    return l.baseState = e, Fc(
      l,
      zl,
      typeof a == "function" ? a : de
    );
  }
  function Gv(l, t, e, a, u) {
    if (Pn(l)) throw Error(m(485));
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
      q.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, gr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function gr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = q.T, i = {};
      i.types = n !== null ? n.types : null, q.T = i;
      try {
        var c = e(u, a), s = q.S;
        s !== null && s(i, c), Sr(l, t, c);
      } catch (g) {
        kc(l, t, g);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), q.T = n;
      }
    } else
      try {
        n = e(u, a), Sr(l, t, n);
      } catch (g) {
        kc(l, t, g);
      }
  }
  function Sr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        br(l, t, a);
      },
      function(a) {
        return kc(l, t, a);
      }
    ) : br(l, t, e);
  }
  function br(l, t, e) {
    t.status = "fulfilled", t.value = e, Tr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, gr(l, e)));
  }
  function kc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, Tr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function Tr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function Er(l, t) {
    return t;
  }
  function zr(l, t) {
    if (al) {
      var e = xl.formState;
      if (e !== null) {
        l: {
          var a = ll;
          if (al) {
            if (Ol) {
              t: {
                for (var u = Ol, n = Mt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ct(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Ol = Ct(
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
    return e = at(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Er,
      lastRenderedState: t
    }, e.queue = a, e = Qr.bind(
      null,
      ll,
      a
    ), a.dispatch = e, a = $c(!1), n = af.bind(
      null,
      ll,
      !1,
      a.queue
    ), a = at(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Gv.bind(
      null,
      ll,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function Nr(l) {
    var t = Rl();
    return pr(t, zl, l);
  }
  function pr(l, t, e) {
    if (t = Fc(
      l,
      t,
      Er
    )[0], l = $n(de)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Bu(t);
      } catch (i) {
        throw i === qa ? Xn : i;
      }
    else a = t;
    t = Rl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (ll.flags |= 2048, Qa(
      9,
      { destroy: void 0 },
      Xv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Xv(l, t) {
    l.action = t;
  }
  function xr(l) {
    var t = Rl(), e = zl;
    if (e !== null)
      return pr(t, e, l);
    Rl(), t = t.memoizedState, e = Rl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Qa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = ll.updateQueue, t === null && (t = Fn(), ll.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function jr() {
    return Rl().memoizedState;
  }
  function kn(l, t, e, a) {
    var u = at();
    ll.flags |= l, u.memoizedState = Qa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function In(l, t, e, a) {
    var u = Rl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    zl !== null && a !== null && Lc(a, zl.memoizedState.deps) ? u.memoizedState = Qa(t, n, e, a) : (ll.flags |= l, u.memoizedState = Qa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Or(l, t) {
    kn(8390656, 8, l, t);
  }
  function Ic(l, t) {
    In(2048, 8, l, t);
  }
  function Qv(l) {
    ll.flags |= 4;
    var t = ll.updateQueue;
    if (t === null)
      t = Fn(), ll.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function _r(l) {
    var t = Rl().memoizedState;
    return Qv({ ref: t, nextImpl: l }), function() {
      if ((vl & 2) !== 0) throw Error(m(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ar(l, t) {
    return In(4, 2, l, t);
  }
  function Mr(l, t) {
    return In(4, 4, l, t);
  }
  function Dr(l, t) {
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
  function Cr(l, t, e) {
    e = e != null ? e.concat([l]) : null, In(4, 4, Dr.bind(null, t, l), e);
  }
  function Pc() {
  }
  function Ur(l, t) {
    var e = Rl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Lc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Rr(l, t) {
    var e = Rl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Lc(t, a[1]))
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
  function lf(l, t, e) {
    return e === void 0 || (re & 1073741824) !== 0 && (cl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Zd(), ll.lanes |= l, qe |= l, e);
  }
  function Hr(l, t, e, a) {
    return St(e, t) ? e : De.current !== null ? (l = lf(l, e, a), St(l, t) || (ql = !0), l) : (re & 106) === 0 || (re & 1073741824) !== 0 && (cl & 261930) === 0 ? (ql = !0, l.memoizedState = e) : (l = Zd(), ll.lanes |= l, qe |= l, t);
  }
  function Br(l, t, e, a, u) {
    var n = k.p;
    k.p = n !== 0 && 8 > n ? n : 8;
    var i = q.T, c = {};
    c.types = i !== null ? i.types : null, q.T = c, af(l, !1, t, e);
    try {
      var s = u(), g = q.S;
      if (g !== null && g(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var T = Bv(
          s,
          a
        );
        qu(
          l,
          t,
          T,
          Nt(l)
        );
      } else
        qu(
          l,
          t,
          a,
          Nt(l)
        );
    } catch (z) {
      qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: z },
        Nt()
      );
    } finally {
      k.p = n, i !== null && c.types !== null && (i.types = c.types), q.T = i;
    }
  }
  function Lv() {
  }
  function tf(l, t, e, a) {
    if (l.tag !== 5) throw Error(m(476));
    var u = qr(l).queue;
    Br(
      l,
      u,
      t,
      te,
      e === null ? Lv : function() {
        return Yr(l), e(a);
      }
    );
  }
  function qr(l) {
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
  function Yr(l) {
    var t = qr(l);
    t.next === null && (t = l.alternate.memoizedState), qu(
      l,
      t.next.queue,
      {},
      Nt()
    );
  }
  function ef() {
    return Jl(iu);
  }
  function Gr() {
    return Rl().memoizedState;
  }
  function Xr() {
    return Rl().memoizedState;
  }
  function Vv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Nt();
          l = Ae(e);
          var a = Me(t, l, e);
          a !== null && (dt(a, t, e), Du(a, t, e)), t = { cache: Mc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Zv(l, t, e) {
    var a = Nt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Lr(t, e) : (e = Ec(l, t, e, a), e !== null && (dt(e, l, a), Vr(e, t, a)));
  }
  function Qr(l, t, e) {
    var a = Nt();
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
    if (Pn(l)) Lr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, St(c, i))
            return Mn(l, t, u, 0), xl === null && An(), !1;
        } catch {
        }
      if (e = Ec(l, t, u, a), e !== null)
        return dt(e, l, a), Vr(e, t, a), !0;
    }
    return !1;
  }
  function af(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Ff(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(m(479));
    } else
      t = Ec(
        l,
        e,
        a,
        2
      ), t !== null && dt(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === ll || t !== null && t === ll;
  }
  function Lr(l, t) {
    Ga = Kn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Vr(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Vs(l, e);
    }
  }
  var li = {
    readContext: Jl,
    use: Wn,
    useCallback: Cl,
    useContext: Cl,
    useEffect: Cl,
    useImperativeHandle: Cl,
    useLayoutEffect: Cl,
    useInsertionEffect: Cl,
    useMemo: Cl,
    useReducer: Cl,
    useRef: Cl,
    useState: Cl,
    useDebugValue: Cl,
    useDeferredValue: Cl,
    useTransition: Cl,
    useSyncExternalStore: Cl,
    useId: Cl,
    useHostTransitionStatus: Cl,
    useFormState: Cl,
    useActionState: Cl,
    useOptimistic: Cl,
    useMemoCache: Cl,
    useCacheRefresh: Cl,
    useEffectEvent: Cl
  }, Zr = {
    readContext: Jl,
    use: Wn,
    useCallback: function(l, t) {
      return at().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Jl,
    useEffect: Or,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, kn(
        4194308,
        4,
        Dr.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return kn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      kn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = at();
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
      var a = at();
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
      }, a.queue = l, l = l.dispatch = Zv.bind(
        null,
        ll,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = at();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $c(l);
      var t = l.queue, e = Qr.bind(null, ll, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Pc,
    useDeferredValue: function(l, t) {
      var e = at();
      return lf(e, l, t);
    },
    useTransition: function() {
      var l = $c(!1);
      return l = Br.bind(
        null,
        ll,
        l.queue,
        !0,
        !1
      ), at().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = ll, u = at();
      if (al) {
        if (e === void 0)
          throw Error(m(407));
        e = e();
      } else {
        if (e = t(), xl === null)
          throw Error(m(349));
        (cl & 127) !== 0 || rr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Or(mr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Qa(
        9,
        { destroy: void 0 },
        dr.bind(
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
      var l = at(), t = xl.identifierPrefix;
      if (al) {
        var e = wt, a = Zt;
        e = (a & ~(1 << 32 - yt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Jn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = qv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ef,
    useFormState: zr,
    useActionState: zr,
    useOptimistic: function(l) {
      var t = at();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = af.bind(
        null,
        ll,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Jc,
    useCacheRefresh: function() {
      return at().memoizedState = Vv.bind(
        null,
        ll
      );
    },
    useEffectEvent: function(l) {
      var t = at(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((vl & 2) !== 0)
          throw Error(m(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, wr = {
    readContext: Jl,
    use: Wn,
    useCallback: Ur,
    useContext: Jl,
    useEffect: Ic,
    useImperativeHandle: Cr,
    useInsertionEffect: Ar,
    useLayoutEffect: Mr,
    useMemo: Rr,
    useReducer: $n,
    useRef: jr,
    useState: function() {
      return $n(de);
    },
    useDebugValue: Pc,
    useDeferredValue: function(l, t) {
      var e = Rl();
      return Hr(
        e,
        zl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $n(de)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: ef,
    useFormState: Nr,
    useActionState: Nr,
    useOptimistic: function(l, t) {
      var e = Rl();
      return yr(e, zl, l, t);
    },
    useMemoCache: Jc,
    useCacheRefresh: Xr,
    useEffectEvent: _r
  }, wv = {
    readContext: Jl,
    use: Wn,
    useCallback: Ur,
    useContext: Jl,
    useEffect: Ic,
    useImperativeHandle: Cr,
    useInsertionEffect: Ar,
    useLayoutEffect: Mr,
    useMemo: Rr,
    useReducer: Wc,
    useRef: jr,
    useState: function() {
      return Wc(de);
    },
    useDebugValue: Pc,
    useDeferredValue: function(l, t) {
      var e = Rl();
      return zl === null ? lf(e, l, t) : Hr(
        e,
        zl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wc(de)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: ef,
    useFormState: xr,
    useActionState: xr,
    useOptimistic: function(l, t) {
      var e = Rl();
      return zl !== null ? yr(e, zl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Jc,
    useCacheRefresh: Xr,
    useEffectEvent: _r
  };
  function uf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : C({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var nf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Nt(), u = Ae(a);
      u.payload = t, e != null && (u.callback = e), t = Me(l, u, a), t !== null && (dt(t, l, a), Du(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Nt(), u = Ae(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Me(l, u, a), t !== null && (dt(t, l, a), Du(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Nt(), a = Ae(e);
      a.tag = 2, t != null && (a.callback = t), t = Me(l, a, e), t !== null && (dt(t, l, e), Du(t, l, e));
    }
  };
  function Kr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function Jr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && nf.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = C({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Fr(l) {
    _n(l);
  }
  function Wr(l) {
    console.error(l);
  }
  function $r(l) {
    _n(l);
  }
  function ti(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function kr(l, t, e) {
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
  function cf(l, t, e) {
    return e = Ae(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ti(l, t);
    }, e;
  }
  function Ir(l) {
    return l = Ae(l), l.tag = 3, l;
  }
  function Pr(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        kr(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      kr(t, e, a), typeof u != "function" && (Ye === null ? Ye = /* @__PURE__ */ new Set([this]) : Ye.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Kv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ua(
        t,
        e,
        u,
        !0
      ), e = Fl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return lt === null ? zi() : e.alternate === null && Ul === 0 && (Ul = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Qn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), wf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Qn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), wf(l, a, u)), !1;
        }
        throw Error(m(435, e.tag));
      }
      return wf(l, a, u), zi(), !1;
    }
    if (al)
      return t = Fl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== jc && (l = Error(m(422), { cause: a }), ju(Ot(l, e)))) : (a !== jc && (t = Error(m(423), {
        cause: a
      }), ju(
        Ot(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Ot(a, e), u = cf(
        l.stateNode,
        a,
        u
      ), Bc(l, u), Ul !== 4 && (Ul = 2)), !1;
    var n = Error(m(520), { cause: a });
    if (n = Ot(n, e), wu === null ? wu = [n] : wu.push(n), Ul !== 4 && (Ul = 2), t === null) return !0;
    a = Ot(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = cf(e.stateNode, a, l), Bc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ye === null || !Ye.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Ir(u), Pr(
              u,
              l,
              e,
              a
            ), Bc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var ff = Error(m(461)), ql = !1;
  function Gl(l, t, e, a) {
    t.child = l === null ? ar(t, null, e, a) : oa(
      t,
      l.child,
      e,
      a
    );
  }
  function ld(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return na(t), a = Vc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Zc(), l !== null && !ql ? (wc(l, t, u), me(l, t, u)) : (al && c && Rn(t), t.flags |= 1, Gl(l, t, a, u), t.child);
  }
  function td(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !zc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, ed(
        l,
        t,
        n,
        a,
        u
      )) : (l = Cn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !yf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(i, a) && l.ref === t.ref)
        return me(l, t, u);
    }
    return t.flags |= 1, l = ce(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function ed(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Nu(n, a) && l.ref === t.ref)
        if (ql = !1, t.pendingProps = a = n, yf(l, u))
          (l.flags & 131072) !== 0 && (ql = !0);
        else
          return t.lanes = l.lanes, me(l, t, u);
    }
    return sf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function ad(l, t, e, a) {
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
        return ud(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ir(t, n) : Yc(), cr(t);
      else
        return a = t.lanes = 536870912, ud(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), ir(t, n), Ue(), t.memoizedState = null) : (l !== null && Gn(t, null), Yc(), Ue());
    return Gl(l, t, u, e), t.child;
  }
  function Yu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ud(l, t, e, a, u) {
    var n = Cc();
    return n = n === null ? null : { parent: Hl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Gn(t, null), Yc(), cr(t), l !== null && ua(l, t, a, !0), t.childLanes = u, null;
  }
  function ei(l, t) {
    return t = ai(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function nd(l, t, e) {
    return oa(t, l.child, null, e), l = ei(t, t.pendingProps), l.flags |= 2, bt(t), t.memoizedState = null, l;
  }
  function Jv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (al) {
        if (a.mode === "hidden")
          return l = ei(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Yu(null, l);
        if (Xc(t), (l = Ol) ? (l = Dm(
          l,
          Mt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Zt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Lo(l), e.return = t, t.child = e, Ll = t, Ol = null)) : l = null, l === null) throw xe(t);
        return t.lanes = 536870912, null;
      }
      return ei(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Xc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = nd(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(m(558));
      else if (ql || ua(l, t, e, !1), u = (e & l.childLanes) !== 0, ql || u) {
        if (De.current === null) {
          if (a = xl, a !== null && (i = Zs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, la(l, i), dt(a, l, i), ff;
          zi();
        }
        t = nd(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Ol = Ct(i.nextSibling), Ll = t, al = !0, pe = null, Mt = !1, l !== null && wo(t, l), t = ei(t, a), t.flags |= 134221824;
      return t;
    }
    return l = ce(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function La(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(m(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function sf(l, t, e, a, u) {
    return na(t), e = Vc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Zc(), l !== null && !ql ? (wc(l, t, u), me(l, t, u)) : (al && a && Rn(t), t.flags |= 1, Gl(l, t, e, u), t.child);
  }
  function id(l, t, e, a, u, n) {
    return na(t), t.updateQueue = null, e = sr(
      t,
      a,
      e,
      u
    ), fr(l), a = Zc(), l !== null && !ql ? (wc(l, t, n), me(l, t, n)) : (al && a && Rn(t), t.flags |= 1, Gl(l, t, e, n), t.child);
  }
  function cd(l, t, e, a, u) {
    if (na(t), t.stateNode === null) {
      var n = Ca, i = e.contextType;
      typeof i == "object" && i !== null && (n = Jl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = nf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Rc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Jl(i) : Ca, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (uf(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && nf.enqueueReplaceState(n, n.state, null), Uu(t, a, n, u), Cu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, s = da(e, c);
      n.props = s;
      var g = n.context, T = e.contextType;
      i = Ca, typeof T == "object" && T !== null && (i = Jl(T));
      var z = e.getDerivedStateFromProps;
      T = typeof z == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, T || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || g !== i) && Jr(
        t,
        n,
        a,
        i
      ), _e = !1;
      var v = t.memoizedState;
      n.state = v, Uu(t, a, n, u), Cu(), g = t.memoizedState, c || v !== g || _e ? (typeof z == "function" && (uf(
        t,
        e,
        z,
        a
      ), g = t.memoizedState), (s = _e || Kr(
        t,
        e,
        s,
        a,
        v,
        g,
        i
      )) ? (T || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Hc(l, t), i = t.memoizedProps, T = da(e, i), n.props = T, z = t.pendingProps, v = n.context, g = e.contextType, s = Ca, typeof g == "object" && g !== null && (s = Jl(g)), c = e.getDerivedStateFromProps, (g = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== z || v !== s) && Jr(
        t,
        n,
        a,
        s
      ), _e = !1, v = t.memoizedState, n.state = v, Uu(t, a, n, u), Cu();
      var b = t.memoizedState;
      i !== z || v !== b || _e || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof c == "function" && (uf(
        t,
        e,
        c,
        a
      ), b = t.memoizedState), (T = _e || Kr(
        t,
        e,
        T,
        a,
        v,
        b,
        s
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (g || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        b,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), n.props = a, n.state = b, n.context = s, a = T) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, La(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = oa(
      t,
      l.child,
      null,
      u
    ), t.child = oa(
      t,
      null,
      e,
      u
    )) : Gl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = me(
      l,
      t,
      u
    ), l;
  }
  function fd(l, t, e, a) {
    return ea(), t.flags |= 256, Gl(l, t, e, a), t.child;
  }
  var of = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function rf(l) {
    return { baseLanes: l, cachePool: ko() };
  }
  function df(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= zt), l;
  }
  function sd(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Wl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (al) {
        if (u ? Ce(t) : Ue(), (l = Ol) ? (l = Dm(
          l,
          Mt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Zt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Lo(l), e.return = t, t.child = e, Ll = t, Ol = null)) : l = null, l === null) throw xe(t);
        return rs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ue(), u = t.mode, n = ai(
        { mode: "hidden", children: n },
        u
      ), a = ta(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = rf(e), a.childLanes = df(
        l,
        i,
        e
      ), t.memoizedState = of, Yu(null, a)) : (Ce(t), mf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var s = c.dehydrated;
      if (s !== null)
        return Fv(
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
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Yu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = rf(e) : (n = u.cachePool, n !== null ? (c = Hl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = ko(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = df(
      l,
      i,
      e
    ), t.memoizedState = of, Yu(l.child, a)) : (Ce(t), e = l.child, l = e.sibling, e = ce(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function mf(l, t) {
    return t = ai(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ai(l, t) {
    return l = ft(22, l, null, t), l.lanes = 0, l;
  }
  function ui(l, t, e) {
    return oa(t, l.child, null, e), l = mf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Fv(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Ce(t), t.flags &= -257, ui(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Ue(), t.child = l.child, t.flags |= 128, null) : (Ue(), n = u.fallback, i = t.mode, u = ai(
        { mode: "visible", children: u.children },
        i
      ), n = ta(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, oa(t, l.child, null, c), u = t.child, u.memoizedState = rf(c), u.childLanes = df(
        l,
        a,
        c
      ), t.memoizedState = of, Yu(null, u));
    if (Ce(t), rs(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(m(419)), u.stack = "", u.digest = a, ju({ value: u, source: null, stack: null })), ui(
        l,
        t,
        c
      );
    }
    if (ql || ua(l, t, c, !1), a = (c & l.childLanes) !== 0, ql || a) {
      if (De.current !== null)
        return ui(
          l,
          t,
          c
        );
      if (a = xl, a !== null && (u = Zs(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, la(l, u), dt(a, l, u), ff;
      return os(n) || zi(), ui(
        l,
        t,
        c
      );
    }
    return os(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Ol = Ct(n.nextSibling), Ll = t, al = !0, pe = null, Mt = !1, l !== null && wo(t, l), t = mf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function od(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Bn(l.return, t, e);
  }
  function rd(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && wn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ni(l, t, e, a, u, n) {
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
  function hf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function vf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Wl.current;
    if (t.flags & 128)
      return Ru(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Ru(t, i), u === "backwards" && l !== null ? (hf(l), Gl(l, t, a, e), hf(l)) : Gl(l, t, a, e), a = al ? xu : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && od(l, e, t);
        else if (l.tag === 19)
          od(l, e, t);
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
        e = rd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, hf(t)), ni(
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
          if (l = u.alternate, l !== null && wn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ni(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ni(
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
        e = rd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ni(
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
  function dd(l, t, e) {
    var a = t.pendingProps;
    return je(t, t.type, a.value), Gl(l, t, a.children, e), t.child;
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
  function yf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function Wv(l, t, e) {
    switch (t.tag) {
      case 3:
        on(t, t.stateNode.containerInfo), je(t, Hl, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Li(t);
        break;
      case 4:
        on(t, t.stateNode.containerInfo);
        break;
      case 10:
        je(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Xc(t), null;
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
          return a || (e & u) !== 0 ? sd(l, t, e) : (Ce(t), l = me(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Ce(t);
        break;
      case 19:
        if (t.flags & 128)
          return vf(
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
            return vf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Ru(t, Wl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, ad(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        je(t, Hl, l.memoizedState.cache);
    }
    return me(l, t, e);
  }
  function md(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        ql = !0;
      else {
        if (!yf(l, e) && (t.flags & 128) === 0)
          return ql = !1, Wv(
            l,
            t,
            e
          );
        ql = (l.flags & 131072) !== 0;
      }
    else
      ql = !1, al && (t.flags & 1048576) !== 0 && Zo(t, xu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = fa(t.elementType), t.type = l, typeof l == "function")
            zc(l) ? (a = da(l, a), t.tag = 1, t = cd(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = sf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === D) {
                t.tag = 11, t = ld(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === pl) {
                t.tag = 14, t = td(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Xl) {
                t.tag = 10, t.type = l, t = dd(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = dl(l) || l, Error(m(306, t, ""));
          }
        }
        return t;
      case 0:
        return sf(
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
        ), cd(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (on(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Hc(l, t), Uu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, je(t, Hl, a), a !== n.cache && Ac(
            t,
            [Hl],
            e,
            !0
          ), Cu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = fd(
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
              ), ju(u), t = fd(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Ol = Ct(l.firstChild), Ll = t, al = !0, pe = null, Mt = !0, e = ar(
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
            Gl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return La(l, t), l === null ? (e = Ym(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : al || (t.stateNode = gm(
          t.type,
          t.pendingProps,
          Se.current,
          t
        )) : t.memoizedState = Ym(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Li(t), l === null && al && (a = t.stateNode = Rm(
          t.type,
          t.pendingProps,
          Se.current
        ), Ll = t, Mt = !0, u = Ol, Qe(t.type) ? (ds = u, Ol = Ct(a.firstChild)) : Ol = u), Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), La(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && al && ((u = a = Ol) && (a = V0(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, Ll = t, Ol = Ct(a.firstChild), Mt = !1, u = !0) : u = !1), u || xe(t)), Li(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, as(u, n) ? a = null : i !== null && as(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Vc(
          l,
          t,
          Yv,
          null,
          null,
          e
        ), iu._currentValue = u), La(l, t), Gl(l, t, a, e), t.child;
      case 6:
        return l === null && al && ((l = e = Ol) && (e = Z0(
          e,
          t.pendingProps,
          Mt
        ), e !== null ? (t.stateNode = e, Ll = t, Ol = null, l = !0) : l = !1), l || xe(t)), null;
      case 13:
        return sd(l, t, e);
      case 4:
        return on(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = oa(
          t,
          null,
          a,
          e
        ) : Gl(l, t, a, e), t.child;
      case 11:
        return ld(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, La(l, t), Gl(l, t, a, e), t.child;
      case 8:
        return Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return dd(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, na(t), u = Jl(u), a = a(u), t.flags |= 1, Gl(l, t, a, e), t.child;
      case 14:
        return td(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return ed(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return vf(l, t, e);
      case 31:
        return Jv(l, t, e);
      case 22:
        return ad(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return na(t), a = Jl(Hl), l === null ? (u = Cc(), u === null && (u = xl, n = Mc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Rc(t), je(t, Hl, u)) : ((l.lanes & e) !== 0 && (Hc(l, t), Uu(t, null, null, e), Cu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), je(t, Hl, a)) : (a = n.cache, je(t, Hl, a), a !== u.cache && Ac(
          t,
          [Hl],
          e,
          !0
        ))), Gl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : al && Rn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : La(l, t), Gl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(m(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function gf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Lm(t, a) : Lm(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Fd()) l.flags |= 8192;
        else
          throw sa = Qn, Uc;
    } else l.flags &= -16777217;
  }
  function hd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Vm(t))
      if (Fd()) l.flags |= 8192;
      else
        throw sa = Qn, Uc;
  }
  function ii(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Qs() : 536870912, l.lanes |= t, Ja |= t);
  }
  function Gu(l, t) {
    if (!al)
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
  function $v(l, t, e) {
    var a = t.pendingProps;
    switch (xc(t), t.tag) {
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
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), oe(Hl), ba(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ha(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Oc())), _l(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (_l(t), hd(t, n)) : (_l(t), gf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), _l(t), hd(t, n)) : (_l(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), _l(t), gf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (rn(t), e = Se.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return _l(t), t.subtreeFlags &= -33554433, null;
          }
          l = Lt.current, Ha(t) ? Ko(t) : (l = Rm(u, a, e), t.stateNode = l, he(t));
        }
        return _l(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (rn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return _l(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Lt.current, Ha(t))
            Ko(t);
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
            n[Kl] = t, n[ct] = a;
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
            l: switch (kl(n, u, a), u) {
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
        return _l(t), t.subtreeFlags &= -33554433, gf(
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
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Ll, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Kl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || mm(l.nodeValue, e)), l || xe(t, !0);
          } else
            l = $u(l).createTextNode(
              a
            ), l[Kl] = t, t.stateNode = l;
        }
        return _l(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ha(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(m(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(557));
              l[Kl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            _l(t), l = !1;
          } else
            e = Oc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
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
              u[Kl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            _l(t), u = !1;
          } else
            u = Oc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
        }
        return bt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ii(t, t.updateQueue), _l(t), null);
      case 4:
        return ba(), l === null && If(t.stateNode.containerInfo), t.flags |= 67108864, _l(t), null;
      case 10:
        return oe(t.type), _l(t), null;
      case 19:
        if (Qc(t), a = t.memoizedState, a === null) return _l(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Gu(a, !1);
          else {
            if (Ul !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = wn(l), n !== null) {
                  for (t.flags |= 128, Gu(a, !1), l = n.updateQueue, t.updateQueue = l, ii(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Qo(e, l), e = e.sibling;
                  return Ru(
                    t,
                    Wl.current & 1 | 2
                  ), al && fe(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ht() > Si && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = wn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ii(t, l), Gu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !al)
                return _l(t), null;
            } else
              2 * ht() - a.renderingStartTime > Si && e !== 536870912 && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ht(), l.sibling = null, n = Wl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || al ? Ru(t, n) : (e = n, jl(Fl, t), jl(Wl, e), lt === null && (lt = t)), al && fe(t, a.treeForkCount), l;
        }
        return _l(t), null;
      case 22:
      case 23:
        return bt(t), Gc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (_l(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _l(t), e = t.updateQueue, e !== null && ii(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && wl(ca), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), oe(Hl), _l(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, _l(t), null;
    }
    throw Error(m(156, t.tag));
  }
  function kv(l, t) {
    switch (xc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return oe(Hl), ba(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return rn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (bt(t), t.alternate === null)
            throw Error(m(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (bt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(m(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Qc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ba(), null;
      case 10:
        return oe(t.type), null;
      case 22:
      case 23:
        return bt(t), Gc(), l !== null && wl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return oe(Hl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vd(l, t) {
    switch (xc(t), t.tag) {
      case 3:
        oe(Hl), ba();
        break;
      case 26:
      case 27:
      case 5:
        rn(t);
        break;
      case 4:
        ba();
        break;
      case 31:
        t.memoizedState !== null && bt(t);
        break;
      case 13:
        bt(t);
        break;
      case 19:
        Qc(t);
        break;
      case 10:
        oe(t.type);
        break;
      case 22:
      case 23:
        bt(t), Gc(), l !== null && wl(ca);
        break;
      case 24:
        oe(Hl);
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
      Tl(t, t.return, c);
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
              var s = e, g = c;
              try {
                g();
              } catch (T) {
                Tl(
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
      Tl(t, t.return, T);
    }
  }
  function yd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        nr(t, e);
      } catch (a) {
        Tl(l, l.return, a);
      }
    }
  }
  function gd(l, t, e) {
    e.props = da(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      Tl(l, t, a);
    }
  }
  function Kt(l, t) {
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
            (u.ref === null || u.ref.name !== n) && (u.ref = pm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new pt(l);
              o(
                l.child,
                !1,
                Q0,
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
      Tl(l, t, c);
    }
  }
  function $l(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Tl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          Tl(l, t, u);
        }
      else e.current = null;
  }
  function ci(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Mm(
          l.stateNode,
          t[e]
        );
  }
  function Sd(l) {
    for (var t = l.return; t !== null && (bf(t) && Mm(l.stateNode, t.stateNode), !Sf(t)); )
      t = t.return;
  }
  function Qu(l) {
    for (var t = l.return; t !== null && (bf(t) && L0(l.stateNode, t.stateNode), !Sf(t)); )
      t = t.return;
  }
  function Sf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function bf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Tf(l) {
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
      Tl(l, l.return, u);
    }
  }
  function Ef(l, t, e) {
    try {
      var a = l.stateNode;
      N0(a, l.type, e, t), a[ct] = t;
    } catch (u) {
      Tl(l, l.return, u);
    }
  }
  function bd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Qe(l.type) || l.tag === 4;
  }
  function zf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || bd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Qe(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Nf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Vt)), ci(l, a), ml = !0;
    else if (u !== 4 && (u === 27 && (ci(l, a), a = null, Qe(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Nf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Nf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function fi(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ci(l, a), ml = !0;
    else if (u !== 4 && (u === 27 && (ci(l, a), a = null, Qe(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (fi(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        fi(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function Td(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      kl(t, a, e), t[Kl] = l, t[ct] = e;
    } catch (n) {
      Tl(l, l.return, n);
    }
  }
  var si = !1, Tt = null;
  function Ed(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var Jt = null;
  function zd() {
    var l = Jt;
    return Jt = null, l;
  }
  var st = 0;
  function Va(l, t, e, a, u) {
    return st = 0, Nd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function Nd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = is(i);
          a.push(c), c.view && (n = !0);
        } else
          n || is(i).view && (n = !0);
        si = !0, zm(
          i,
          st === 0 ? t : t + "_" + st,
          e
        ), st++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Nd(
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
      l.tag === 5 ? Nm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Ft(
        l.child,
        t
      )), l = l.sibling;
  }
  function oi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (oi(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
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
  function pf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ne(a, e), n = ie(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, u, n, null, !1) ? (oi(l), e.paired || t || ka(l, a.onEnter)) : Ft(l.child, !1) : oi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        pf(l, t), l = l.sibling;
    else oi(l);
  }
  function xf(l) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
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
            xf(l);
          }
          l = l.sibling;
        }
    }
  }
  function jf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ne(t, l.stateNode), a = Tt !== null ? Tt.get(e) : void 0, u = ie(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Va(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, Tt.delete(e), ka(l, t.onShare)) : ka(l, t.onExit) : Ft(l.child, !1)), Tt !== null && xf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        jf(l), l = l.sibling;
    else
      Tt !== null && xf(l);
  }
  function pd(l) {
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
        (l.subtreeFlags & 33554432) !== 0 && pd(l);
      l = l.sibling;
    }
  }
  function Of(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Ft(l.child, !1));
          }
          Of(l);
        }
        l = l.sibling;
      }
  }
  function ri(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Ft(l.child, !1), Of(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        ri(l), l = l.sibling;
    else Of(l);
  }
  function xd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Ft(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && xd(l), l = l.sibling;
  }
  function _f(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null && st < n.length) {
          var g = n[st], T = is(s);
          (g.view || T.view) && (c = !0);
          var z;
          if (z = (l.flags & 4) === 0)
            if (T.clip) z = !0;
            else {
              z = g.rect;
              var v = T.rect;
              z = z.y !== v.y || z.x !== v.x || z.height !== v.height || z.width !== v.width;
            }
          z && (l.flags |= 4), T.abs ? T = !g.abs : (g = g.rect, T = T.rect, T = g.height !== T.height || g.width !== T.width), T && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && zm(
          s,
          st === 0 ? e : e + "_" + st,
          u
        ), c && (l.flags & 4) !== 0 || (Jt === null && (Jt = []), Jt.push(
          s,
          st === 0 ? a : a + "_" + st,
          t.memoizedProps
        )), st++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : _f(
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
  function jd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ne(e, a), n = ie(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        st = 0, u = _f(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && ka(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && jd(l);
      l = l.sibling;
    }
  }
  var Vl = !1, Sl = !1, Wt = !1, Af = !1, Od = typeof WeakSet == "function" ? WeakSet : Set, Zl = null, $t = !1, Lu = !1, di = !1, Mf = !1;
  function Iv(l, t, e) {
    if (l = l.containerInfo, ts = cu, l = Do(l), vc(l)) {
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
            var c = 0, s = -1, g = -1, T = 0, z = 0, v = l, b = null;
            t: for (; ; ) {
              for (var A; v !== a || n !== 0 && v.nodeType !== 3 || (s = c + n), v !== i || u !== 0 && v.nodeType !== 3 || (g = c + u), v.nodeType === 3 && (c += v.nodeValue.length), (A = v.firstChild) !== null; )
                b = v, v = A;
              for (; ; ) {
                if (v === l) break t;
                if (b === a && ++T === n && (s = c), b === i && ++z === u && (g = c), (A = v.nextSibling) !== null) break;
                v = b, b = v.parentNode;
              }
              v = A;
            }
            a = s === -1 || g === -1 ? null : { start: s, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (es = { focusedElem: l, selectionRange: a }, cu = !1, e = (e & 335544064) === e, Zl = t, t = e ? 9270 : 1024; Zl !== null; ) {
      if (l = Zl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && jf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && Ed(l), mi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && jf(a), mi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Ed(l), mi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Zl = a) : (e && pd(l), mi(e));
      }
    }
    Tt = null;
  }
  function mi(l) {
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
              Tl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              ss(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ss(a);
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
              Tl(e, e.return, i);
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
              Tl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && yd(e), a & 512 && Kt(e, e.return);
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
            nr(l, t);
          } catch (i) {
            Tl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Td(e);
      case 26:
      case 5:
        kt(l, e), t === null && a & 4 && Tf(e), a & 512 && Kt(e, e.return);
        break;
      case 12:
        kt(l, e);
        break;
      case 31:
        kt(l, e), a & 4 && Cd(l, e);
        break;
      case 13:
        kt(l, e), a & 4 && Ud(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = o0.bind(
          null,
          e
        ), w0(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Vl, !a) {
          var n = t !== null && t.memoizedState !== null || Sl;
          t = Vl, u = Sl, Vl = a, (Sl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Yt(
            l,
            e,
            a
          )) : kt(l, e), Vl = t, Sl = u;
        }
        break;
      case 30:
        kt(l, e), a & 512 && Kt(e, e.return);
        break;
      case 7:
        a & 512 && Kt(e, e.return);
      default:
        kt(l, e);
    }
  }
  function Df(l, t) {
    for (l = l.child; l !== null; )
      Ad(l, t), l = l.sibling;
  }
  function Ad(l, t) {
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
          Tl(l, l.return, s);
        }
        Cf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ml = !0;
        } catch (s) {
          Tl(l, l.return, s);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? Em(c, !0) : Em(l.stateNode, !1);
        } catch (s) {
          Tl(l, l.return, s);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Df(l, t);
        break;
      default:
        Df(l, t);
    }
  }
  function Cf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Ad(e, a);
              break l;
            case 22:
              e.memoizedState === null && Cf(e, a);
              break l;
            default:
              Cf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Md(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Md(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Ml = null, ot = !1;
  function Bt(l, t, e) {
    for (e = e.child; e !== null; )
      Dd(l, t, e), e = e.sibling;
  }
  function Dd(l, t, e) {
    if (vt && typeof vt.onCommitFiberUnmount == "function")
      try {
        vt.onCommitFiberUnmount(ru, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Sl || $l(e, t), Bt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Sl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Sl || $l(e, t), Qu(e);
        var a = Ml, u = ot;
        Qe(e.type) && (Ml = e.stateNode, ot = !1), Bt(
          l,
          t,
          e
        ), Hm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ml = a, ot = u;
        break;
      case 5:
        Sl || $l(e, t), Qu(e);
      case 6:
        if (e.tag === 6 && Qu(e), a = Ml, u = ot, Ml = null, Bt(
          l,
          t,
          e
        ), Ml = a, ot = u, Ml !== null)
          if (ot)
            try {
              (Ml.nodeType === 9 ? Ml.body : Ml.nodeName === "HTML" ? Ml.ownerDocument.body : Ml).removeChild(e.stateNode), ml = !0;
            } catch (n) {
              Tl(
                e,
                t,
                n
              );
            }
          else
            try {
              Ml.removeChild(e.stateNode), ml = !0;
            } catch (n) {
              Tl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Ml !== null && (ot ? (l = Ml, Tm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), fu(l)) : Tm(Ml, e.stateNode));
        break;
      case 4:
        a = Ml, u = ot, Ml = e.stateNode.containerInfo, ot = !0, Bt(
          l,
          t,
          e
        ), Ml = a, ot = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Re(2, e, t), Sl || Re(4, e, t), Bt(
          l,
          t,
          e
        );
        break;
      case 1:
        Sl || ($l(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && gd(
          e,
          t,
          a
        )), Bt(
          l,
          t,
          e
        );
        break;
      case 21:
        Bt(
          l,
          t,
          e
        );
        break;
      case 22:
        Sl = (a = Sl) || e.memoizedState !== null, Bt(
          l,
          t,
          e
        ), Sl = a;
        break;
      case 30:
        $l(e, t), Bt(
          l,
          t,
          e
        );
        break;
      case 7:
        Sl || $l(e, t), Bt(
          l,
          t,
          e
        );
        break;
      default:
        Bt(
          l,
          t,
          e
        );
    }
  }
  function Cd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        fu(l);
      } catch (e) {
        Tl(t, t.return, e);
      }
    }
  }
  function Ud(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        fu(l);
      } catch (e) {
        Tl(t, t.return, e);
      }
  }
  function Pv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Od()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Od()), t;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function hi(l, t) {
    var e = Pv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = r0.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function ut(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, s = c;
        l: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Qe(s.type)) {
                Ml = s.stateNode, ot = !1;
                break l;
              }
              break;
            case 5:
              Ml = s.stateNode, ot = !1;
              break l;
            case 3:
            case 4:
              Ml = s.stateNode.containerInfo, ot = !0;
              break l;
          }
          s = s.return;
        }
        if (Ml === null) throw Error(m(160));
        Dd(i, c, n), Ml = null, ot = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Rd(t, l, e), t = t.sibling;
  }
  var qt = null;
  function Rd(l, t, e) {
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
        ut(t, l, e), nt(l), u & 4 && (Re(3, l, l.return), Xu(3, l), Re(5, l, l.return));
        break;
      case 1:
        ut(t, l, e), nt(l), u & 512 && (Sl || a === null || $l(a, a.return)), u & 64 && Vl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = qt, ut(t, l, e), nt(l), u & 512 && (Sl || a === null || $l(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Vl)
                  l.stateNode = gm(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[hu] || a[Kl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), kl(a, t, e), a[Kl] = l, Ql(a), t = a;
                        break l;
                      case "link":
                        if (n = Qm(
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
                        a = u.createElement(t), kl(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Qm(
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
                        a = u.createElement(t), kl(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(m(468, t));
                    }
                    a[Kl] = l, Ql(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Vl || ys(n, l.type, l.stateNode);
            else
              l.stateNode = Xm(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || Sl || t.parentNode.removeChild(t)) : u.count--, e === null ? Vl || ys(n, l.type, l.stateNode) : Xm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ef(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ut(t, l, e), nt(l), u & 512 && (Sl || a === null || $l(a, a.return)), a !== null && u & 4 && Ef(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, ut(t, l, e), Wt = n, nt(l), u & 512 && (Sl || a === null || $l(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            xa(t, ""), ml = !0;
          } catch (T) {
            Tl(l, l.return, T);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ef(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Af = !0);
        break;
      case 6:
        if (ut(t, l, e), nt(l), u & 4) {
          if (l.stateNode === null)
            throw Error(m(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, ml = !0;
          } catch (T) {
            Tl(l, l.return, T);
          }
        }
        break;
      case 3:
        if (ml = !1, Ai = null, n = qt, qt = ku(t.containerInfo), ut(t, l, e), qt = n, nt(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fu(t.containerInfo);
          } catch (T) {
            Tl(l, l.return, T);
          }
        Af && (Af = !1, Hd(l)), ml = !1;
        break;
      case 4:
        u = Wt, Wt = Vl, a = lo(), n = qt, qt = ku(
          l.stateNode.containerInfo
        ), ut(t, l, e), nt(l), qt = n, ml && Lu && (di = !0), ml = a, Wt = u;
        break;
      case 12:
        ut(t, l, e), nt(l);
        break;
      case 31:
        ut(t, l, e), nt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, hi(l, t)));
        break;
      case 13:
        ut(t, l, e), nt(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gi = ht()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, hi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Vl, s = Sl, g = Wt;
        Vl = c || n, Wt = g || n, Sl = s || i, ut(t, l, e), Sl = s, Wt = g, Vl = c, nt(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Vl || Sl || (t = i || Sl, e = Vl, a = Sl, Vl = n || Vl, Sl = t, He(l, 2), Vl = e, Sl = a), !n && Wt || Df(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, hi(l, e))));
        break;
      case 19:
        ut(t, l, e), nt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, hi(l, t)));
        break;
      case 30:
        u & 512 && (Sl || a === null || $l(a, a.return)), u = lo(), n = Lu, i = (e & 335544064) === e, c = l.memoizedProps, Lu = i && ie(
          c.default,
          c.update
        ) !== "none", ut(t, l, e), nt(l), i && a !== null && ml && (l.flags |= 4), Lu = n, ml = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Sl || a === null || $l(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ut(t, l, e), nt(l);
    }
  }
  function nt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (bd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (bf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Sf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(m(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, s = zf(l);
            fi(
              l,
              s,
              c,
              i
            );
            break;
          case 5:
            var g = e.stateNode;
            e.flags & 32 && (xa(g, ""), e.flags &= -33);
            var T = zf(l);
            fi(
              l,
              T,
              g,
              i
            );
            break;
          case 3:
          case 4:
            var z = e.stateNode.containerInfo, v = zf(l);
            Nf(
              l,
              v,
              z,
              i
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch (b) {
        Tl(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Hd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Hd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, cu = !0, t.reset(), cu = !1), l = l.sibling;
      }
  }
  function Za(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Bd(t, l), t = t.sibling;
    else jd(t);
  }
  function Bd(l, t) {
    var e = l.alternate;
    if (e === null) pf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Mf = $t = !1, zd(), Za(t, l), !$t && !di) {
            if (l = Jt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                Nm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Mf = !0;
          }
          Jt = null;
          break;
        case 5:
          Za(t, l);
          break;
        case 4:
          a = $t, $t = !1, Za(t, l), $t && (di = !0), $t = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? pf(l, !1) : Za(t, l));
          break;
        case 30:
          a = $t, u = zd(), $t = !1, Za(t, l), $t && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = ne(n, i), i = ne(e.memoizedProps, i);
          var c = ie(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, st = 0, t = _f(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), st !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ka(
            l,
            l.memoizedProps.onUpdate
          ), Jt = u) : u !== null && (u.push.apply(u, Jt), Jt = u), $t = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Za(t, l);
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
          $l(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && gd(
            e,
            e.return,
            u
          ), He(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Hm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          $l(e, e.return), e.tag !== 5 && e.tag !== 27 || Qu(e), He(
            e,
            a
          );
          break;
        case 6:
          Qu(e);
          break;
        case 26:
          $l(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || Sl || u.parentNode.removeChild(u), He(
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
          $l(e, e.return), He(
            e,
            a
          );
          break;
        case 7:
          $l(e, e.return);
        default:
          He(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Yt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Yt(
            u,
            n,
            e
          ), Xu(4, n);
          break;
        case 1:
          if (Yt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (T) {
              Tl(a, a.return, T);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var g = u.shared.hiddenCallbacks;
              if (g !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < g.length; u++)
                  ur(g[u], s);
            } catch (T) {
              Tl(a, a.return, T);
            }
          }
          c && i & 64 && yd(n), Kt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Td(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Sd(n), Yt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Tf(n), Kt(n, n.return);
          break;
        case 6:
          Sd(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || Vl || ys(
            ku(s.ownerDocument),
            n.type,
            s
          ), Yt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Tf(n), Kt(n, n.return);
          break;
        case 12:
          Yt(
            u,
            n,
            e
          );
          break;
        case 31:
          Yt(
            u,
            n,
            e
          ), c && i & 4 && Cd(u, n);
          break;
        case 13:
          Yt(
            u,
            n,
            e
          ), c && i & 4 && Ud(u, n);
          break;
        case 22:
          n.memoizedState === null && Yt(
            u,
            n,
            e
          ), Kt(n, n.return);
          break;
        case 30:
          Yt(
            u,
            n,
            e
          ), Kt(n, n.return);
          break;
        case 7:
          Kt(n, n.return);
        default:
          Yt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Uf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Ou(e));
  }
  function Rf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ou(l));
  }
  function Dt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        qd(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && xd(t);
  }
  function qd(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && ri(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          l,
          t,
          e,
          a
        ), n & 2048 && Xu(9, t);
        break;
      case 1:
        Dt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Dt(
          l,
          t,
          e,
          a
        ), u && Mf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ou(n)));
        break;
      case 12:
        if (n & 2048) {
          Dt(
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
          } catch (g) {
            Tl(t, t.return, g);
          }
        } else
          Dt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Dt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Dt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && ri(c), i._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && ri(t), i._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Uf(c, t);
        break;
      case 24:
        Dt(
          l,
          t,
          e,
          a
        ), n & 2048 && Rf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (Ft(n.child, !0), Ft(t.child, !0))), Dt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Dt(
          l,
          t,
          e,
          a
        );
    }
  }
  function wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, s = a, g = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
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
          i.memoizedState !== null ? T._visibility & 2 ? wa(
            n,
            i,
            c,
            s,
            u
          ) : Vu(
            n,
            i
          ) : (T._visibility |= 2, wa(
            n,
            i,
            c,
            s,
            u
          )), u && g & 2048 && Uf(
            i.alternate,
            i
          );
          break;
        case 24:
          wa(
            n,
            i,
            c,
            s,
            u
          ), u && g & 2048 && Rf(i.alternate, i);
          break;
        default:
          wa(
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
            Vu(e, a), u & 2048 && Uf(
              a.alternate,
              a
            );
            break;
          case 24:
            Vu(e, a), u & 2048 && Rf(a.alternate, a);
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
        Yd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Yd(l, t, e) {
    switch (l.tag) {
      case 26:
        ha(
          l,
          t,
          e
        ), l.flags & ma && (l.memoizedState !== null ? ny(
          e,
          qt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && wm(e, l)));
        break;
      case 5:
        ha(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && wm(e, l));
        break;
      case 3:
      case 4:
        var a = qt;
        qt = ku(l.stateNode.containerInfo), ha(
          l,
          t,
          e
        ), qt = a;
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
          u.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(a, u);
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
  function Gd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Zu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Zl = a, Qd(
            a,
            l
          );
        }
      Gd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Xd(l), l = l.sibling;
  }
  function Xd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Zu(l), l.flags & 2048 && Re(9, l, l.return);
        break;
      case 3:
        Zu(l);
        break;
      case 12:
        Zu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, vi(l)) : Zu(l);
        break;
      default:
        Zu(l);
    }
  }
  function vi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Zl = a, Qd(
            a,
            l
          );
        }
      Gd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Re(8, t, t.return), vi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, vi(t));
          break;
        default:
          vi(t);
      }
      l = l.sibling;
    }
  }
  function Qd(l, t) {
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
          Ou(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Zl = a;
      else
        l: for (e = l; Zl !== null; ) {
          a = Zl;
          var u = a.sibling, n = a.return;
          if (Md(a), a === e) {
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
  var l0 = {
    getCacheForType: function(l) {
      var t = Jl(Hl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Jl(Hl).controller.signal;
    }
  }, t0 = typeof WeakMap == "function" ? WeakMap : Map, vl = 0, xl = null, nl = null, cl = 0, bl = 0, Et = null, Be = !1, Ka = !1, Hf = !1, ve = 0, Ul = 0, qe = 0, va = 0, yi = 0, zt = 0, Ja = 0, wu = null, rt = null, Bf = !1, gi = 0, Ld = 0, Si = 1 / 0, bi = null, Ye = null, Dl = 0, Gt = null, ya = null, It = 0, qf = 0, Yf = null, Vd = null, Fa = null, Wa = null, $a = null, Ku = 0, Ti = null;
  function Nt() {
    return (vl & 2) !== 0 && cl !== 0 ? cl & -cl : q.T !== null ? Ff() : ws();
  }
  function Zd() {
    if (zt === 0)
      if ((cl & 536870912) === 0 || al) {
        var l = hn;
        hn <<= 1, (hn & 3932160) === 0 && (hn = 262144), zt = l;
      } else zt = 536870912;
    return l = Fl.current, l !== null && (l.flags |= 32), zt;
  }
  function ka(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = pm(
        ne(l.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function dt(l, t, e) {
    (l === xl && (bl === 2 || bl === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Ge(
      l,
      cl,
      zt,
      !1
    )), mu(l, e), ((vl & 2) === 0 || l !== xl) && (l === xl && ((vl & 2) === 0 && (va |= e), Ul === 4 && Ge(
      l,
      cl,
      zt,
      !1
    )), Pt(l));
  }
  function wd(l, t, e) {
    if ((vl & 6) !== 0) throw Error(m(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || du(l, t), u = a ? u0(l, t) : Xf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ka && !a && Ge(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !e0(e)) {
          u = Xf(l, t, !1), n = !1;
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
              u = wu;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ia(c, i).flags |= 256), i = Xf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Hf && !s) {
                  c.errorRecoveryDisabledLanes |= n, va |= n, u = 4;
                  break l;
                }
                n = rt, rt = u, n !== null && (rt === null ? rt = n : rt.push.apply(
                  rt,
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
                zt,
                !Be
              );
              break l;
            case 2:
              rt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((t & 62914560) === t && (u = gi + 300 - ht(), 10 < u)) {
            if (Ge(
              a,
              t,
              zt,
              !Be
            ), yn(a, 0, !0) !== 0) break l;
            It = t, a.timeoutHandle = ns(
              Kd.bind(
                null,
                a,
                e,
                rt,
                bi,
                Bf,
                t,
                zt,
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
          Kd(
            a,
            e,
            rt,
            bi,
            Bf,
            t,
            zt,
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
  function Kd(l, t, e, a, u, n, i, c, s, g, T, z, v, b) {
    l.timeoutHandle = -1;
    var A = t.subtreeFlags, H = (n & 335544064) === n;
    if (z = null, (H || A & 8192 || (A & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, Tt = null, Yd(
      t,
      n,
      z
    ), H && (A = z, H = l.containerInfo, H = (H.nodeType === 9 ? H : H.ownerDocument).__reactViewTransition, H != null && (A.count++, A.waitingForViewTransition = !0, A = ln.bind(A), H.finished.then(A, A))), A = (n & 62914560) === n ? gi - ht() : (n & 4194048) === n ? Ld - ht() : 0, A = iy(
      z,
      A
    ), A !== null)) {
      It = n, l.cancelPendingCommit = A(
        lm.bind(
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
          g,
          T,
          z,
          null,
          v,
          b
        )
      ), Ge(l, n, i, !g);
      return;
    }
    lm(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      s,
      g,
      T,
      z
    );
  }
  function e0(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!St(n(), u)) return !1;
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
    t = Xs(l, t), t &= ~yi, t &= ~va, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - yt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Ls(l, e, t);
  }
  function Ei() {
    return (vl & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function Gf() {
    if (nl !== null) {
      if (bl === 0)
        var l = nl.return;
      else
        l = nl, se = aa = null, Kc(l), Ya = null, Mu = 0, l = nl;
      for (; l !== null; )
        vd(l.alternate, l), l = l.return;
      nl = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, j0(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), It = 0, Gf(), xl = l, nl = e = ce(l.current, null), cl = t, bl = 0, Et = null, Be = !1, Ka = du(l, t), Hf = !1, Ja = zt = yi = va = qe = Ul = 0, rt = wu = null, Bf = !1, ve = Xs(l, t), An(), e;
  }
  function Jd(l, t) {
    ll = null, q.H = li, t === qa || t === Xn ? (t = lr(), bl = 3) : t === Uc ? (t = lr(), bl = 4) : bl = t === ff ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Et = t, nl === null && (Ul = 1, ti(
      l,
      Ot(t, l.current)
    ));
  }
  function Fd() {
    var l = Fl.current;
    return l === null ? !0 : (cl & 4194048) === cl ? lt === null : (cl & 62914560) === cl || (cl & 536870912) !== 0 ? l === lt : !1;
  }
  function Wd() {
    var l = q.H;
    return q.H = li, l === null ? li : l;
  }
  function $d() {
    var l = q.A;
    return q.A = l0, l;
  }
  function zi() {
    Ul = 4, Be || (cl & 4194048) !== cl && Fl.current !== null || (Ka = !0), (qe & 134217727) === 0 && (va & 134217727) === 0 || xl === null || Ge(
      xl,
      cl,
      zt,
      !1
    );
  }
  function Xf(l, t, e) {
    var a = vl;
    vl |= 2;
    var u = Wd(), n = $d();
    (xl !== l || cl !== t) && (bi = null, Ia(l, t)), t = !1;
    var i = Ul;
    l: do
      try {
        if (bl !== 0 && nl !== null) {
          var c = nl, s = Et;
          switch (bl) {
            case 8:
              Gf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Fl.current === null && (t = !0);
              var g = bl;
              if (bl = 0, Et = null, Pa(l, c, s, g), e && Ka) {
                i = 0;
                break l;
              }
              break;
            default:
              g = bl, bl = 0, Et = null, Pa(l, c, s, g);
          }
        }
        a0(), i = Ul;
        break;
      } catch (T) {
        Jd(l, T);
      }
    while (!0);
    return t && l.shellSuspendCounter++, se = aa = null, vl = a, q.H = u, q.A = n, nl === null && (xl = null, cl = 0, An()), i;
  }
  function a0() {
    for (; nl !== null; ) kd(nl);
  }
  function u0(l, t) {
    var e = vl;
    vl |= 2;
    var a = Wd(), u = $d();
    xl !== l || cl !== t ? (bi = null, Si = ht() + 500, Ia(l, t)) : Ka = du(
      l,
      t
    );
    l: do
      try {
        if (bl !== 0 && nl !== null) {
          t = nl;
          var n = Et;
          t: switch (bl) {
            case 1:
              bl = 0, Et = null, Pa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Io(n)) {
                bl = 0, Et = null, Id(t);
                break;
              }
              t = function() {
                bl !== 2 && bl !== 9 || xl !== l || (bl = 7), Pt(l);
              }, n.then(t, t);
              break l;
            case 3:
              bl = 7;
              break l;
            case 4:
              bl = 5;
              break l;
            case 7:
              Io(n) ? (bl = 0, Et = null, Id(t)) : (bl = 0, Et = null, Pa(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (nl.tag) {
                case 26:
                  i = nl.memoizedState;
                case 5:
                case 27:
                  var c = nl;
                  if (i ? Vm(i) : c.stateNode.complete) {
                    bl = 0, Et = null;
                    var s = c.sibling;
                    if (s !== null) nl = s;
                    else {
                      var g = c.return;
                      g !== null ? (nl = g, Ni(g)) : nl = null;
                    }
                    break t;
                  }
              }
              bl = 0, Et = null, Pa(l, t, n, 5);
              break;
            case 6:
              bl = 0, Et = null, Pa(l, t, n, 6);
              break;
            case 8:
              Gf(), Ul = 6;
              break l;
            default:
              throw Error(m(462));
          }
        }
        n0();
        break;
      } catch (T) {
        Jd(l, T);
      }
    while (!0);
    return se = aa = null, q.H = a, q.A = u, vl = e, nl !== null ? 0 : (xl = null, cl = 0, An(), Ul);
  }
  function n0() {
    for (; nl !== null && !zh(); )
      kd(nl);
  }
  function kd(l) {
    var t = md(l.alternate, l, ve);
    l.memoizedProps = l.pendingProps, t === null ? Ni(l) : nl = t;
  }
  function Id(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = id(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          cl
        );
        break;
      case 11:
        t = id(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          cl
        );
        break;
      case 5:
        Kc(t);
        var a = t;
        a === Ll && (al ? (Hn(a), a.tag === 5 && a.stateNode != null && (Ol = a.stateNode)) : (Hn(a), al = !0));
      default:
        vd(e, t), t = nl = Qo(t, ve), t = md(e, t, ve);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ni(l) : nl = t;
  }
  function Pa(l, t, e, a) {
    se = aa = null, Kc(t), Ya = null, Mu = 0;
    var u = t.return;
    try {
      if (Kv(
        l,
        u,
        t,
        e,
        cl
      )) {
        Ul = 1, ti(
          l,
          Ot(e, l.current)
        ), nl = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw nl = u, n;
      Ul = 1, ti(
        l,
        Ot(e, l.current)
      ), nl = null;
      return;
    }
    t.flags & 32768 ? (al || a === 1 ? l = !0 : Ka || (cl & 536870912) !== 0 ? l = !1 : (Be = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Fl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Pd(t, l)) : Ni(t);
  }
  function Ni(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Pd(
          t,
          Be
        );
        return;
      }
      l = t.return;
      var e = $v(
        t.alternate,
        t,
        ve
      );
      if (e !== null) {
        nl = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        nl = t;
        return;
      }
      nl = t = l;
    } while (t !== null);
    Ul === 0 && (Ul = 5);
  }
  function Pd(l, t) {
    do {
      var e = kv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, nl = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        nl = l;
        return;
      }
      nl = l = e;
    } while (l !== null);
    Ul = 6, nl = null;
  }
  function lm(l, t, e, a, u, n, i, c, s, g, T, z) {
    l.cancelPendingCommit = null;
    do
      pi();
    while (Dl !== 0);
    if ((vl & 6) !== 0) throw Error(m(327));
    if (t !== null) {
      if (t === l.current) throw Error(m(177));
      l === xl && (nl = xl = null, cl = 0), ya = t, Gt = l, It = e, Yf = u, Vd = a, i0(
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
  function i0(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (qf = c, c |= Tc, Ch(
      l,
      e,
      c,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? ($a = Rv(l), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, d0(dn, function() {
      return Zf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = q.T, q.T = null, u = k.p, k.p = 2, n = vl, vl |= 4;
      try {
        Iv(l, t, e);
      } finally {
        vl = n, k.p = u, q.T = a;
      }
    }
    Dl = 1, si ? Fa = C0(
      i,
      l.containerInfo,
      $a,
      Qf,
      Lf,
      f0,
      Vf,
      Zf,
      c0
    ) : (Qf(), Lf(), Vf());
  }
  function c0(l) {
    if (Dl !== 0) {
      var t = Gt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function f0() {
    Dl === 3 && (Dl = 0, Bd(ya, Gt), Dl = 4);
  }
  function Qf() {
    if (Dl === 1) {
      Dl = 0;
      var l = Gt, t = ya, e = It, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = q.T, q.T = null;
        var u = k.p;
        k.p = 2;
        var n = vl;
        vl |= 4;
        try {
          Lu = di = !1, Rd(t, l, e), e = es;
          var i = Do(l.containerInfo), c = e.focusedElem, s = e.selectionRange;
          if (i !== c && c && c.ownerDocument && Mo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && vc(c)) {
              var g = s.start, T = s.end;
              if (T === void 0 && (T = g), "selectionStart" in c)
                c.selectionStart = g, c.selectionEnd = Math.min(
                  T,
                  c.value.length
                );
              else {
                var z = c.ownerDocument || document, v = z && z.defaultView || window;
                if (v.getSelection) {
                  var b = v.getSelection(), A = c.textContent.length, H = Math.min(s.start, A), tl = s.end === void 0 ? H : Math.min(s.end, A);
                  !b.extend && H > tl && (i = tl, tl = H, H = i);
                  var y = Ao(
                    c,
                    H
                  ), d = Ao(
                    c,
                    tl
                  );
                  if (y && d && (b.rangeCount !== 1 || b.anchorNode !== y.node || b.anchorOffset !== y.offset || b.focusNode !== d.node || b.focusOffset !== d.offset)) {
                    var S = z.createRange();
                    S.setStart(y.node, y.offset), b.removeAllRanges(), H > tl ? (b.addRange(S), b.extend(d.node, d.offset)) : (S.setEnd(d.node, d.offset), b.addRange(S));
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
          cu = !!ts, es = ts = null;
        } finally {
          vl = n, k.p = u, q.T = a;
        }
      }
      l.current = t, Dl = 2;
    }
  }
  function Lf() {
    if (Dl === 2) {
      Dl = 0;
      var l = Gt, t = ya, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = q.T, q.T = null;
        var a = k.p;
        k.p = 2;
        var u = vl;
        vl |= 4;
        try {
          _d(l, t.alternate, t);
        } finally {
          vl = u, k.p = a, q.T = e;
        }
      }
      Dl = 3;
    }
  }
  function Vf() {
    if (Dl === 4 || Dl === 3) {
      Dl = 0;
      var l = Fa;
      Fa = null, Nh();
      var t = Gt, e = ya, a = It, u = Vd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Dl = 5 : (Dl = 0, ya = Gt = null, tm(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ye = null), ki(a), e = e.stateNode, vt && typeof vt.onCommitFiberRoot == "function")
        try {
          vt.onCommitFiberRoot(
            ru,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = q.T, n = k.p, k.p = 2, q.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var s = u[c];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          q.T = e, k.p = n;
        }
      }
      if (u = Wa, i = $a, $a = null, u !== null && (Wa = null, i === null && (i = []), l !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (It & 3) !== 0 && pi(), Pt(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ti ? Ku++ : (Ku = 0, Ti = t) : (Ku = 0, Ti = null), Ju(0);
    }
  }
  function tm(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ou(t)));
  }
  function pi() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), Qf(), Lf(), Vf(), Zf();
  }
  function Zf() {
    if (Dl !== 5) return !1;
    var l = Gt, t = qf;
    qf = 0;
    var e = ki(It), a = q.T, u = k.p;
    try {
      k.p = 32 > e ? 32 : e, q.T = null, e = Yf, Yf = null;
      var n = Gt, i = It;
      if (Dl = 0, ya = Gt = null, It = 0, (vl & 6) !== 0) throw Error(m(331));
      var c = vl;
      if (vl |= 4, Xd(n.current), qd(
        n,
        n.current,
        i,
        e
      ), vl = c, Ju(0, !1), vt && typeof vt.onPostCommitFiberRoot == "function")
        try {
          vt.onPostCommitFiberRoot(ru, n);
        } catch {
        }
      return !0;
    } finally {
      k.p = u, q.T = a, tm(l, t);
    }
  }
  function em(l, t, e) {
    t = Ot(e, t), t = cf(l.stateNode, t, 2), l = Me(l, t, 2), l !== null && (mu(l, 2), Pt(l));
  }
  function Tl(l, t, e) {
    if (l.tag === 3)
      em(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          em(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ye === null || !Ye.has(a))) {
            l = Ot(e, l), e = Ir(2), a = Me(t, e, 2), a !== null && (Pr(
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
  function wf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new t0();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Hf = !0, u.add(e), l = s0.bind(null, l, t, e), t.then(l, l));
  }
  function s0(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, xl === l && (cl & e) === e && ((Ul === 4 || Ul === 3 && (cl & 62914560) === cl && 300 > ht() - gi) && (vl & 2) === 0 ? Ia(l, 0) : yi |= e, Ja === cl && (Ja = 0)), Pt(l);
  }
  function am(l, t) {
    t === 0 && (t = Qs()), l = la(l, t), l !== null && (mu(l, t), Pt(l));
  }
  function o0(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), am(l, e);
  }
  function r0(l, t) {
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
    a !== null && a.delete(t), am(l, e);
  }
  function d0(l, t) {
    return Ji(l, t);
  }
  var lu = null, tu = null, Kf = !1, xi = !1, Jf = !1, Xe = 0;
  function Pt(l) {
    l !== tu && l.next === null && (tu === null ? lu = tu = l : tu = tu.next = l), xi = !0, Kf || (Kf = !0, h0());
  }
  function Ju(l, t) {
    if (!Jf && xi) {
      Jf = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - yt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, cm(a, n));
          } else
            n = cl, n = yn(
              a,
              a === xl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || du(a, n) || (e = !0, cm(a, n));
          a = a.next;
        }
      while (e);
      Jf = !1;
    }
  }
  function m0() {
    um();
  }
  function um() {
    xi = Kf = !1;
    var l = 0;
    Xe !== 0 && x0() && (l = Xe);
    for (var t = ht(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = nm(a, t);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (tu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (xi = !0)), a = u;
    }
    Dl !== 0 && Dl !== 5 || Ju(l), Xe !== 0 && (Xe = 0);
  }
  function nm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - yt(n), c = 1 << i, s = u[i];
      s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = Dh(c, t)) : s <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = xl, e = cl, e = yn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (bl === 2 || bl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Fi(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || du(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Fi(a), ki(e)) {
        case 2:
        case 8:
          e = Ys;
          break;
        case 32:
          e = dn;
          break;
        case 268435456:
          e = Gs;
          break;
        default:
          e = dn;
      }
      return a = im.bind(null, l), e = Ji(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Fi(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function im(l, t) {
    if (Dl !== 0 && Dl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (pi() && l.callbackNode !== e)
      return null;
    var a = cl;
    return a = yn(
      l,
      l === xl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (wd(l, a, t), nm(l, ht()), l.callbackNode != null && l.callbackNode === e ? im.bind(null, l) : null);
  }
  function cm(l, t) {
    if (pi()) return null;
    wd(l, t, !0);
  }
  function h0() {
    O0(function() {
      (vl & 6) !== 0 ? Ji(
        qs,
        m0
      ) : um();
    });
  }
  function Ff() {
    if (Xe === 0) {
      var l = ia;
      l === 0 && (l = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), Xe = l;
    }
    return Xe;
  }
  function fm(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : En(l);
  }
  function v0(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = fm(
        (u[ct] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ct] || null) ? fm(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new xn(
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
                  tf(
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
                typeof n == "function" && (c.preventDefault(), s = new FormData(u, i), tf(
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
  for (var Wf = 0; Wf < bc.length; Wf++) {
    var $f = bc[Wf], y0 = $f.toLowerCase(), g0 = $f[0].toUpperCase() + $f.slice(1);
    Ht(
      y0,
      "on" + g0
    );
  }
  Ht(Ro, "onAnimationEnd"), Ht(Ho, "onAnimationIteration"), Ht(Bo, "onAnimationStart"), Ht("dblclick", "onDoubleClick"), Ht("focusin", "onFocus"), Ht("focusout", "onBlur"), Ht(jv, "onTransitionRun"), Ht(Ov, "onTransitionStart"), Ht(_v, "onTransitionCancel"), Ht(qo, "onTransitionEnd"), Na("onMouseEnter", ["mouseout", "mouseover"]), Na("onMouseLeave", ["mouseout", "mouseover"]), Na("onPointerEnter", ["pointerout", "pointerover"]), Na("onPointerLeave", ["pointerout", "pointerover"]), ke(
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
  ), S0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fu)
  );
  function sm(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, g = c.currentTarget;
            if (c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = g;
            try {
              n(u);
            } catch (T) {
              _n(T);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, g = c.currentTarget, c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = g;
            try {
              n(u);
            } catch (T) {
              _n(T);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function il(l, t) {
    var e = t[Js];
    e === void 0 && (e = t[Js] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (om(t, l, 2, !1), e.add(a));
  }
  function kf(l, t, e) {
    var a = 0;
    t && (a |= 4), om(
      e,
      l,
      a,
      t
    );
  }
  var ji = "_reactListening" + Math.random().toString(36).slice(2);
  function If(l) {
    if (!l[ji]) {
      l[ji] = !0, $s.forEach(function(e) {
        e !== "selectionchange" && (S0.has(e) || kf(e, !1, l), kf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[ji] || (t[ji] = !0, kf("selectionchange", !1, t));
    }
  }
  function om(l, t, e, a) {
    switch (Pm(t)) {
      case 2:
        var u = oy;
        break;
      case 8:
        u = ry;
        break;
      default:
        u = Ss;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !nc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Pf(l, t, e, a, u) {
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
    so(function() {
      var g = n, T = ac(e), z = [];
      l: {
        var v = Yo.get(l);
        if (v !== void 0) {
          var b = xn, A = l;
          switch (l) {
            case "keypress":
              if (Nn(e) === 0) break l;
            case "keydown":
            case "keyup":
              b = ev;
              break;
            case "focusin":
              A = "focus", b = sc;
              break;
            case "focusout":
              A = "blur", b = sc;
              break;
            case "beforeblur":
            case "afterblur":
              b = sc;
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
              b = mo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = Zh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = cv;
              break;
            case Ro:
            case Ho:
            case Bo:
              b = Jh;
              break;
            case qo:
              b = sv;
              break;
            case "scroll":
            case "scrollend":
              b = Lh;
              break;
            case "wheel":
              b = rv;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Wh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = vo;
              break;
            case "submit":
              b = nv;
              break;
            case "toggle":
            case "beforetoggle":
              b = mv;
          }
          var H = (t & 4) !== 0, tl = !H && (l === "scroll" || l === "scrollend"), y = H ? v !== null ? v + "Capture" : null : v;
          H = [];
          for (var d = g, S; d !== null; ) {
            var E = d;
            if (S = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || S === null || y === null || (E = yu(d, y), E != null && H.push(
              Wu(d, E, S)
            )), tl) break;
            d = d.return;
          }
          0 < H.length && (v = new b(
            v,
            A,
            null,
            e,
            T
          ), z.push({ event: v, listeners: H }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", b && e !== ec && (A = e.relatedTarget || e.fromElement) && ($e(A) || A[Ta]))
            break l;
          (v || b) && (A = T.window === T ? T : (b = T.ownerDocument) ? b.defaultView || b.parentWindow : window, v ? (b = e.relatedTarget || e.toElement, v = g, b = b ? $e(b) : null, b !== null && (tl = Y(b), H = b.tag, b !== tl || H !== 5 && H !== 27 && H !== 6) && (b = null)) : (v = null, b = g), v !== b && (H = mo, E = "onMouseLeave", y = "onMouseEnter", d = "mouse", (l === "pointerout" || l === "pointerover") && (H = vo, E = "onPointerLeave", y = "onPointerEnter", d = "pointer"), tl = v == null ? A : vu(v), S = b == null ? A : vu(b), A = new H(
            E,
            d + "leave",
            v,
            e,
            T
          ), A.target = tl, A.relatedTarget = S, E = null, $e(T) === g && (H = new H(
            y,
            d + "enter",
            b,
            e,
            T
          ), H.target = S, H.relatedTarget = tl, E = H), tl = E, H = v && b ? yl(
            v,
            b,
            b0
          ) : null, v !== null && rm(
            z,
            A,
            v,
            H,
            !1
          ), b !== null && tl !== null && rm(
            z,
            tl,
            b,
            H,
            !0
          )));
        }
        l: {
          if (v = g ? vu(g) : window, b = v.nodeName && v.nodeName.toLowerCase(), b === "select" || b === "input" && v.type === "file")
            var U = No;
          else if (Eo(v))
            if (po)
              U = Nv;
            else {
              U = Ev;
              var fl = Tv;
            }
          else
            b = v.nodeName, !b || b.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? g && tc(g.elementType) && (U = No) : U = zv;
          if (U && (U = U(l, g))) {
            zo(
              z,
              U,
              e,
              T
            );
            break l;
          }
          fl && fl(l, v, g);
        }
        switch (fl = g ? vu(g) : window, l) {
          case "focusin":
            (Eo(fl) || fl.contentEditable === "true") && (Aa = fl, yc = g, pu = null);
            break;
          case "focusout":
            pu = yc = Aa = null;
            break;
          case "mousedown":
            gc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gc = !1, Co(z, e, T);
            break;
          case "selectionchange":
            if (xv) break;
          case "keydown":
          case "keyup":
            Co(z, e, T);
        }
        var X;
        if (rc)
          l: {
            switch (l) {
              case "compositionstart":
                var K = "onCompositionStart";
                break l;
              case "compositionend":
                K = "onCompositionEnd";
                break l;
              case "compositionupdate":
                K = "onCompositionUpdate";
                break l;
            }
            K = void 0;
          }
        else
          _a ? bo(l, e) && (K = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (K = "onCompositionStart");
        K && (yo && e.locale !== "ko" && (_a || K !== "onCompositionStart" ? K === "onCompositionEnd" && _a && (X = oo()) : (Ee = T, ic = "value" in Ee ? Ee.value : Ee.textContent, _a = !0)), fl = Oi(g, K), 0 < fl.length && (K = new ho(
          K,
          l,
          null,
          e,
          T
        ), z.push({ event: K, listeners: fl }), X ? K.data = X : (X = To(e), X !== null && (K.data = X)))), (X = vv ? yv(l, e) : gv(l, e)) && (K = Oi(g, "onBeforeInput"), 0 < K.length && (fl = new ho(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          T
        ), z.push({
          event: fl,
          listeners: K
        }), fl.data = X)), v0(
          z,
          l,
          g,
          e,
          T
        );
      }
      sm(z, t);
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
  function b0(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function rm(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, s = c.alternate, g = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || g === null || (s = g, u ? (g = yu(e, n), g != null && i.unshift(
        Wu(e, g, s)
      )) : u || (g = yu(e, n), g != null && i.push(
        Wu(e, g, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var T0 = /\r\n?/g, E0 = /\u0000|\uFFFD/g;
  function dm(l) {
    return (typeof l == "string" ? l : "" + l).replace(T0, `
`).replace(E0, "");
  }
  function mm(l, t) {
    return t = dm(t), dm(l) === t;
  }
  function El(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || xa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && xa(l, "" + a);
        else return;
        break;
      case "className":
        Tn(l, "class", a);
        break;
      case "tabIndex":
        Tn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tn(l, e, a);
        break;
      case "style":
        co(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Tn(l, "data", a);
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
        a = En(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && El(l, t, "name", u.name, u, null), El(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), El(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), El(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (El(l, t, "encType", u.encType, u, null), El(l, t, "method", u.method, u, null), El(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = En(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Vt);
        return;
      case "onScroll":
        a != null && il("scroll", l);
        return;
      case "onScrollEnd":
        a != null && il("scrollend", l);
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
        e = En(a), l.setAttributeNS(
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
        il("beforetoggle", l), il("toggle", l), bn(l, "popover", a);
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
        bn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Xh.get(e) || e, bn(l, e, a);
        else return;
    }
    ml = !0;
  }
  function ls(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        co(l, a, n);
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
        a != null && il("scroll", l);
        return;
      case "onScrollEnd":
        a != null && il("scrollend", l);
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
        if (!ks.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[ct] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            ml = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : bn(l, e, a);
          }
        return;
    }
    ml = !0;
  }
  function kl(l, t, e) {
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
        il("error", l), il("load", l);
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
                  El(l, t, n, i, e, null);
              }
          }
        u && El(l, t, "srcSet", e.srcSet, e, null), a && El(l, t, "src", e.src, e, null);
        return;
      case "input":
        il("invalid", l);
        var c = n = i = u = null, s = null, g = null;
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
                  g = T;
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
                  El(l, t, a, T, e, null);
              }
          }
        ao(
          l,
          n,
          c,
          s,
          g,
          i,
          u,
          !1
        );
        return;
      case "select":
        il("invalid", l), a = i = n = null;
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
                El(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? pa(l, !!a, t, !1) : e != null && pa(l, !!a, e, !0);
        return;
      case "textarea":
        il("invalid", l), n = u = a = null;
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
                El(l, t, i, c, e, null);
            }
        no(l, a, u, n);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : El(l, t, s, a, e, null));
        return;
      case "dialog":
        il("beforetoggle", l), il("toggle", l), il("cancel", l), il("close", l);
        break;
      case "iframe":
      case "object":
        il("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fu.length; a++)
          il(Fu[a], l);
        break;
      case "image":
        il("error", l), il("load", l);
        break;
      case "details":
        il("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        il("error", l), il("load", l);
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
        for (g in e)
          if (e.hasOwnProperty(g) && (a = e[g], a != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, t));
              default:
                El(l, t, g, a, e, null);
            }
        return;
      default:
        if (tc(t)) {
          for (T in e)
            e.hasOwnProperty(T) && (a = e[T], a !== void 0 && ls(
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
      e.hasOwnProperty(c) && (a = e[c], a != null && El(l, t, c, a, e, null));
  }
  var z0 = {};
  function N0(l, t, e, a) {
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
        var u = null, n = null, i = null, c = null, s = null, g = null, T = null;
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
                a.hasOwnProperty(b) || El(l, t, b, null, a, z);
            }
        }
        for (var v in a) {
          var b = a[v];
          if (z = e[v], a.hasOwnProperty(v) && (b != null || z != null))
            switch (v) {
              case "type":
                b !== z && (ml = !0), n = b;
                break;
              case "name":
                b !== z && (ml = !0), u = b;
                break;
              case "checked":
                b !== z && (ml = !0), g = b;
                break;
              case "defaultChecked":
                b !== z && (ml = !0), T = b;
                break;
              case "value":
                b !== z && (ml = !0), i = b;
                break;
              case "defaultValue":
                b !== z && (ml = !0), c = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(m(137, t));
                break;
              default:
                b !== z && El(
                  l,
                  t,
                  v,
                  b,
                  a,
                  z
                );
            }
        }
        Pi(
          l,
          i,
          c,
          s,
          g,
          T,
          n,
          u
        );
        return;
      case "select":
        b = i = c = v = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                b = s;
              default:
                a.hasOwnProperty(n) || El(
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
                n !== s && (ml = !0), v = n;
                break;
              case "defaultValue":
                n !== s && (ml = !0), c = n;
                break;
              case "multiple":
                n !== s && (ml = !0), i = n;
              default:
                n !== s && El(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = c, e = i, a = b, v != null ? pa(l, !!e, v, !1) : !!a != !!e && (t != null ? pa(l, !!e, t, !0) : pa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = v = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                El(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (ml = !0), v = u;
                break;
              case "defaultValue":
                u !== n && (ml = !0), b = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(m(91));
                break;
              default:
                u !== n && El(l, t, i, u, a, n);
            }
        uo(l, v, b);
        return;
      case "option":
        for (var A in e)
          v = e[A], e.hasOwnProperty(A) && v != null && !a.hasOwnProperty(A) && (A === "selected" ? l.selected = !1 : El(
            l,
            t,
            A,
            null,
            a,
            v
          ));
        for (s in a)
          v = a[s], b = e[s], a.hasOwnProperty(s) && v !== b && (v != null || b != null) && (s === "selected" ? (v !== b && (ml = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : El(
            l,
            t,
            s,
            v,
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
        for (var H in e)
          v = e[H], e.hasOwnProperty(H) && v != null && !a.hasOwnProperty(H) && El(l, t, H, null, a, v);
        for (g in a)
          if (v = a[g], b = e[g], a.hasOwnProperty(g) && v !== b && (v != null || b != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(m(137, t));
                break;
              default:
                El(
                  l,
                  t,
                  g,
                  v,
                  a,
                  b
                );
            }
        return;
      default:
        if (tc(t)) {
          for (var tl in e)
            v = e[tl], e.hasOwnProperty(tl) && v !== void 0 && !a.hasOwnProperty(tl) && ls(
              l,
              t,
              tl,
              void 0,
              a,
              v
            );
          for (T in a)
            v = a[T], b = e[T], !a.hasOwnProperty(T) || v === b || v === void 0 && b === void 0 || ls(
              l,
              t,
              T,
              v,
              a,
              b
            );
          return;
        }
    }
    for (var y in e)
      v = e[y], e.hasOwnProperty(y) && v != null && !a.hasOwnProperty(y) && El(l, t, y, null, a, v);
    for (z in a)
      v = a[z], b = e[z], !a.hasOwnProperty(z) || v === b || v == null && b == null || El(l, t, z, v, a, b);
  }
  function hm(l) {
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
  function p0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && hm(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], g = s.startTime;
            if (g > c) break;
            var T = s.transferSize, z = s.initiatorType;
            T && hm(z) && (s = s.responseEnd, i += T * (s < c ? 1 : (c - g) / (s - g)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ts = null, es = null;
  function $u(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function vm(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ym(l, t) {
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
  function gm(l, t, e, a) {
    return e = $u(
      e
    ).createElement(l), e[Kl] = a, e[ct] = t, kl(e, l, t), Ql(e), e;
  }
  function as(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var us = null;
  function x0() {
    var l = window.event;
    return l && l.type === "popstate" ? l === us ? !1 : (us = l, !0) : (us = null, !1);
  }
  var ns = typeof setTimeout == "function" ? setTimeout : void 0, j0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Sm = typeof Promise == "function" ? Promise : void 0, bm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ns, O0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sm < "u" ? function(l) {
    return Sm.resolve(null).then(l).catch(_0);
  } : ns;
  function _0(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Qe(l) {
    return l === "head";
  }
  function Tm(l, t) {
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
          ms(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, ms(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[hu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && ms(l.ownerDocument.body);
      e = u;
    } while (e);
    fu(t);
  }
  function Em(l, t) {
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
  function zm(l, t, e) {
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
  function Nm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function A0(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function is(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return A0(t, e, l);
  }
  function M0(l) {
    return l.documentElement.clientHeight;
  }
  function D0(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function C0(l, t, e, a, u, n, i, c, s) {
    var g = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = g.startViewTransition({
        update: function() {
          var v = g.defaultView, b = v.navigation && v.navigation.transition, A = g.fonts.status;
          a();
          var H = [];
          if (A === "loaded" && (M0(g), g.fonts.status === "loading" && H.push(g.fonts.ready)), A = H.length, l !== null)
            for (var tl = l.suspenseyImages, y = 0, d = 0; d < tl.length; d++) {
              var S = tl[d];
              if (!S.complete) {
                var E = S.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < v.innerHeight && E.left < v.innerWidth) {
                  if (y += Zm(S), y > Mi) {
                    H.length = A;
                    break;
                  }
                  S = new Promise(
                    D0.bind(S)
                  ), H.push(S);
                }
              }
            }
          if (0 < H.length)
            return v = Promise.race([
              Promise.all(H),
              new Promise(function(U) {
                return setTimeout(U, 500);
              })
            ]).then(u, u), (b ? Promise.allSettled([b.finished, v]) : v).then(n, n);
          if (u(), b)
            return b.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      g.__reactViewTransition = T;
      var z = [];
      return T.ready.then(
        function() {
          for (var v = g.documentElement.getAnimations({
            subtree: !0
          }), b = 0; b < v.length; b++) {
            var A = v[b], H = A.effect, tl = H.pseudoElement;
            if (tl != null && tl.startsWith("::view-transition")) {
              z.push(A), A = H.getKeyframes();
              for (var y = tl = void 0, d = !0, S = 0; S < A.length; S++) {
                var E = A[S], U = E.width;
                if (tl === void 0) tl = U;
                else if (tl !== U) {
                  d = !1;
                  break;
                }
                if (U = E.height, y === void 0) y = U;
                else if (y !== U) {
                  d = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              d && tl !== void 0 && y !== void 0 && (H.setKeyframes(A), d = getComputedStyle(
                H.target,
                H.pseudoElement
              ), d.width !== tl || d.height !== y) && (d = A[0], d.width = tl, d.height = y, d = A[A.length - 1], d.width = tl, d.height = y, H.setKeyframes(A));
            }
          }
          i();
        },
        function(v) {
          g.__reactViewTransition === T && (g.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && s(v);
          } finally {
            a(), u(), i();
          }
        }
      ), T.finished.finally(function() {
        for (var v = 0; v < z.length; v++)
          z[v].cancel();
        g.__reactViewTransition === T && (g.__reactViewTransition = null), c();
      }), T;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : C({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ga.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function pm(l) {
    return {
      name: l,
      group: new ga("group", l),
      imagePair: new ga("image-pair", l),
      old: new ga("old", l),
      new: new ga("new", l)
    };
  }
  function pt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  pt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (jm(n, l, t, e) === -1) {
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
        }), o(
          this._fragmentFiber.child,
          !1,
          U0,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function U0(l, t, e, a) {
    return $(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  pt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = jm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = eu(u.optionsOrUseCapture), o(
        this._fragmentFiber.child,
        !1,
        R0,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function R0(l, t, e, a) {
    return $(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function xm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function jm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = xm(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && xm(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  pt.prototype.dispatchEvent = function(l) {
    var t = p(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = $(t);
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
  }, pt.prototype.focus = function(l) {
    o(
      this._fragmentFiber.child,
      !0,
      Om,
      l,
      void 0,
      void 0
    );
  };
  function Om(l, t) {
    return l.tag === 6 ? !1 : (l = $(l), K0(l, t));
  }
  pt.prototype.focusLast = function(l) {
    var t = [];
    o(
      this._fragmentFiber.child,
      !0,
      cs,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Om(t[e], l); e--) ;
  };
  function cs(l, t) {
    return t.push(l), !1;
  }
  pt.prototype.blur = function() {
    var l = p(
      this._fragmentFiber
    );
    l !== null && (l = $(l), l = $u(l).activeElement, l !== null && o(
      this._fragmentFiber.child,
      !1,
      H0,
      l,
      void 0,
      void 0
    ));
  };
  function H0(l, t) {
    return l.tag === 6 ? !1 : (l = $(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  pt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), o(
      this._fragmentFiber.child,
      !1,
      B0,
      l,
      void 0,
      void 0
    );
  };
  function B0(l, t) {
    return l.tag === 6 || (l = $(l), t.observe(l)), !1;
  }
  pt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), o(
        this._fragmentFiber.child,
        !1,
        q0,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Xt.length; e++) {
        var a = Xt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Xt[t++] = a;
      }
      Xt.length = t;
    }
  };
  function q0(l, t) {
    return l.tag === 6 || (l = $(l), t.unobserve(l)), !1;
  }
  var Xt = [], fs = !1;
  function Y0(l, t, e) {
    Xt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), fs || (fs = !0, J0(function() {
      fs = !1;
      var a = Xt;
      Xt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  pt.prototype.getClientRects = function() {
    var l = [];
    return o(
      this._fragmentFiber.child,
      !1,
      G0,
      l,
      void 0,
      void 0
    ), l;
  };
  function G0(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = $(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  pt.prototype.getRootNode = function(l) {
    var t = p(
      this._fragmentFiber
    );
    return t === null ? this : $(t).getRootNode(l);
  }, pt.prototype.compareDocumentPosition = function(l) {
    var t = p(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    o(
      this._fragmentFiber.child,
      !1,
      cs,
      e,
      void 0,
      void 0
    );
    var a = $(t);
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = F(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = $(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = $(e[0]), u = $(e[e.length - 1]);
    var n = w(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || s || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || X0(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function X0(l, t, e, a, u) {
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
        for (n = t, t = p(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = yl(
      e,
      n,
      el
    ), t === null ? t = !1 : (o(
      t,
      !0,
      Nl,
      n,
      e
    ), n = x, x = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = yl(
      a,
      n,
      el
    ), t === null ? t = !1 : (o(
      t,
      !0,
      Al,
      n,
      a
    ), n = x, Q = x = null, t = n !== null)), t) : !1;
  }
  function _m(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  pt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(m(566));
    var t = [];
    o(
      this._fragmentFiber.child,
      !1,
      cs,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = F(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || p(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = $(a), _m(l, e);
        return;
      }
      if (a = $(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = $(u), _m(u, e)) : $(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Q0(l, t) {
    return l = $(l), Am(l, t), !1;
  }
  function Am(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Mm(l, t) {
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
      for (var i = 0, c = 0; c < Xt.length; c++) {
        var s = Xt[c];
        (s.fragmentInstance !== t || s.observer !== n || s.instance !== l) && (Xt[i++] = s);
      }
      Xt.length = i, n.observe(l);
    }), Am(l, t));
  }
  function L0(l, t) {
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
      typeof n.rootMargin == "string" ? Y0(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function ss(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ss(e), Sn(e);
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
  function V0(l, t, e, a) {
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
      if (l = Ct(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Z0(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function Dm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function os(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function rs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function w0(l, t) {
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
  function Ct(l) {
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
  var ds = null;
  function Cm(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ct(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Um(l) {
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
  function K0(l, t) {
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
  function J0(l) {
    bm(function() {
      bm(function(t) {
        return l(t);
      });
    });
  }
  function Rm(l, t, e) {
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
  function Hm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && El(l, t, a, null, z0, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), Sn(l);
  }
  function ms(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Ut = /* @__PURE__ */ new Map(), Bm = /* @__PURE__ */ new Set();
  function ku(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ye = k.d;
  k.d = {
    f: F0,
    r: W0,
    D: $0,
    C: k0,
    L: I0,
    m: P0,
    X: ty,
    S: ly,
    M: ey
  };
  function F0() {
    var l = ye.f(), t = Ei();
    return l || t;
  }
  function W0(l) {
    var t = Ea(l);
    t !== null && t.tag === 5 && t.type === "form" ? Yr(t) : ye.r(l);
  }
  var au = typeof document > "u" ? null : document;
  function qm(l, t, e) {
    var a = au;
    if (a && typeof t == "string" && t) {
      var u = xt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Bm.has(u) || (Bm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), kl(t, "link", l), Ql(t), a.head.appendChild(t)));
    }
  }
  function $0(l) {
    ye.D(l), qm("dns-prefetch", l, null);
  }
  function k0(l, t) {
    ye.C(l, t), qm("preconnect", l, t);
  }
  function I0(l, t, e) {
    ye.L(l, t, e);
    var a = au;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + xt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + xt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + xt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + xt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = uu(l);
          break;
        case "script":
          n = nu(l);
      }
      if (!(Ut.has(n) || (l = C(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Ut.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Iu(n)) || t === "script" && a.querySelector(Pu(n))))) {
        var i = a.createElement("link");
        kl(i, "link", l), t === "style" && (i[gn] = !0, i.onload = i.onerror = function() {
          Ws(i);
        }), Ql(i), a.head.appendChild(i);
      }
    }
  }
  function P0(l, t) {
    ye.m(l, t);
    var e = au;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + xt(a) + '"][href="' + xt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = nu(l);
      }
      if (!Ut.has(n) && (l = C({ rel: "modulepreload", href: l }, t), Ut.set(n, l), e.querySelector(u) === null)) {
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
        a = e.createElement("link"), kl(a, "link", l), Ql(a), e.head.appendChild(a);
      }
    }
  }
  function ly(l, t, e) {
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
          l = C(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Ut.get(n)) && hs(l, e);
          var s = i = a.createElement("link");
          Ql(s), kl(s, "link", l), s._p = new Promise(function(g, T) {
            s.onload = g, s.onerror = T;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, _i(i, t, a);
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
  function ty(l, t) {
    ye.X(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = C({ src: l, async: !0 }, t), (t = Ut.get(u)) && vs(l, t), n = e.createElement("script"), Ql(n), kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function ey(l, t) {
    ye.M(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = C({ src: l, async: !0, type: "module" }, t), (t = Ut.get(u)) && vs(l, t), n = e.createElement("script"), Ql(n), kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Ym(l, t, e, a) {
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
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Ut.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ut.set(l, n)), ay(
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
    return 'href="' + xt(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Gm(l) {
    return C({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function ay(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Ws.bind(null, t), kl(t, "link", e), Ql(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function nu(l) {
    return '[src="' + xt(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function Xm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + xt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Ql(a), a;
          var u = C({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Ql(a), kl(a, "style", u), _i(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = uu(e.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Ql(n), n;
          a = Gm(e), (u = Ut.get(u)) && hs(a, u), n = (l.ownerDocument || l).createElement("link"), Ql(n);
          var i = n;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), kl(n, "link", a), t.state.loading |= 4, _i(n, e.precedence, l), t.instance = n;
        case "script":
          return n = nu(e.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Ql(u), u) : (a = e, (u = Ut.get(n)) && (a = C({}, e), vs(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Ql(u), kl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(m(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, _i(a, e.precedence, l));
    return t.instance;
  }
  function _i(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function hs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function vs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ai = null;
  function Qm(l, t, e) {
    if (Ai === null) {
      var a = /* @__PURE__ */ new Map(), u = Ai = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ai, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[hu] || n[Kl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function ys(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function uy(l, t, e) {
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
  function Lm(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Vm(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Zm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function wm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Zm(t), l.suspenseyImages.push(t)), l = cy.bind(l), t.decode().then(l, l));
  }
  function ny(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = uu(a.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Ql(n);
          return;
        }
        n = t.ownerDocument || t, a = Gm(a), (u = Ut.get(u)) && hs(a, u), n = n.createElement("link"), Ql(n);
        var i = n;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), kl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Mi = 0;
  function iy(l, t) {
    return l.stylesheets && l.count === 0 && Ci(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Mi === 0 && (Mi = 62500 * p0());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Mi ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Km(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ci(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Km(this);
  }
  function cy() {
    this.imgCount--, Km(this);
  }
  var Di = null;
  function Ci(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Di = /* @__PURE__ */ new Map(), t.forEach(fy, l), Di = null, ln.call(l));
  }
  function fy(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Di.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Di.set(l, e);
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
    $$typeof: Xl,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0
  };
  function sy(l, t, e, a, u, n, i, c, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wi(0), this.hiddenUpdates = Wi(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Jm(l, t, e, a, u, n, i, c, s, g, T, z) {
    return l = new sy(
      l,
      t,
      e,
      i,
      s,
      g,
      T,
      z,
      c
    ), t = 1, n === !0 && (t |= 24), n = ft(3, null, null, t), l.current = n, n.stateNode = l, t = Mc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Rc(n), l;
  }
  function Fm(l) {
    return l ? (l = Ca, l) : Ca;
  }
  function Wm(l, t, e, a, u, n) {
    u = Fm(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ae(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Me(l, a, t), e !== null && (dt(e, l, t), Du(e, l, t));
  }
  function $m(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function gs(l, t) {
    $m(l, t), (l = l.alternate) && $m(l, t);
  }
  function km(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && dt(t, l, 67108864), gs(l, 67108864);
    }
  }
  function Im(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Nt();
      t = $i(t);
      var e = la(l, t);
      e !== null && dt(e, l, t), gs(l, t);
    }
  }
  var cu = !0;
  function oy(l, t, e, a) {
    var u = q.T;
    q.T = null;
    var n = k.p;
    try {
      k.p = 2, Ss(l, t, e, a);
    } finally {
      k.p = n, q.T = u;
    }
  }
  function ry(l, t, e, a) {
    var u = q.T;
    q.T = null;
    var n = k.p;
    try {
      k.p = 8, Ss(l, t, e, a);
    } finally {
      k.p = n, q.T = u;
    }
  }
  function Ss(l, t, e, a) {
    if (cu) {
      var u = bs(a);
      if (u === null)
        Pf(
          l,
          t,
          a,
          Ui,
          e
        ), lh(l, a);
      else if (my(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (lh(l, a), t & 4 && -1 < dy.indexOf(l)) {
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
                      var s = 1 << 31 - yt(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Pt(n), (vl & 6) === 0 && (Si = ht() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = la(n, 2), c !== null && dt(c, n, 2), Ei(), gs(n, 2);
            }
          if (n = bs(a), n === null && Pf(
            l,
            t,
            a,
            Ui,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Pf(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function bs(l) {
    return l = ac(l), Ts(l);
  }
  var Ui = null;
  function Ts(l) {
    if (Ui = null, l = $e(l), l !== null) {
      var t = Y(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = Z(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = G(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Ui = l, null;
  }
  function Pm(l) {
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
        switch (ph()) {
          case qs:
            return 2;
          case Ys:
            return 8;
          case dn:
          case xh:
            return 32;
          case Gs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Es = !1, Le = null, Ve = null, Ze = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), we = [], dy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function lh(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Le = null;
        break;
      case "dragenter":
      case "dragleave":
        Ve = null;
        break;
      case "mouseover":
      case "mouseout":
        Ze = null;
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
    }, t !== null && (t = Ea(t), t !== null && km(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function my(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Le = an(
          Le,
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
        return Ze = an(
          Ze,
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
  function th(l) {
    var t = $e(l.target);
    if (t !== null) {
      var e = Y(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = Z(e), t !== null) {
            l.blockedOn = t, Ks(l.priority, function() {
              Im(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = G(e), t !== null) {
            l.blockedOn = t, Ks(l.priority, function() {
              Im(e);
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
  function Ri(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = bs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ec = a, e.target.dispatchEvent(a), ec = null;
      } else
        return t = Ea(e), t !== null && km(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function eh(l, t, e) {
    Ri(l) && e.delete(t);
  }
  function hy() {
    Es = !1, Le !== null && Ri(Le) && (Le = null), Ve !== null && Ri(Ve) && (Ve = null), Ze !== null && Ri(Ze) && (Ze = null), tn.forEach(eh), en.forEach(eh);
  }
  function Hi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Es || (Es = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      hy
    )));
  }
  var Bi = null;
  function ah(l) {
    Bi !== l && (Bi = l, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Bi === l && (Bi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Ts(a || e) === null)
              continue;
            break;
          }
          var n = Ea(e);
          n !== null && (l.splice(t, 3), t -= 3, tf(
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
      return Hi(s, l);
    }
    Le !== null && Hi(Le, l), Ve !== null && Hi(Ve, l), Ze !== null && Hi(Ze, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var a = we[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      th(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[ct] || null;
        if (typeof n == "function")
          i || ah(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[ct] || null)
              c = i.formAction;
            else if (Ts(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), ah(e);
        }
      }
  }
  function uh() {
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
  function zs(l) {
    this._internalRoot = l;
  }
  qi.prototype.render = zs.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(m(409));
    var e = t.current, a = Nt();
    Wm(e, a, l, t, null, null);
  }, qi.prototype.unmount = zs.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Wm(l.current, 2, null, l, null, null), Ei(), t[Ta] = null;
    }
  };
  function qi(l) {
    this._internalRoot = l;
  }
  qi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = ws();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && th(l);
    }
  };
  var nh = O.version;
  if (nh !== "19.3.1")
    throw Error(
      m(
        527,
        nh,
        "19.3.1"
      )
    );
  k.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = R(t), l = l !== null ? _(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var vy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yi.isDisabled && Yi.supportsFiber)
      try {
        ru = Yi.inject(
          vy
        ), vt = Yi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!B(l)) throw Error(m(299));
    var e = !1, a = "", u = Fr, n = Wr, i = $r;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Jm(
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
      uh
    ), l[Ta] = t.current, If(l), new zs(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!B(l)) throw Error(m(299));
    var a = !1, u = "", n = Fr, i = Wr, c = $r, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Jm(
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
      uh
    ), t.context = Fm(null), e = t.current, a = Nt(), a = $i(a), u = Ae(a), u.callback = null, Me(e, u, a), e = a, t.current.lanes = e, mu(t, e), Pt(t), l[Ta] = t.current, If(l), new qi(t);
  }, nn.version = "19.3.1", nn;
}
var vh;
function Oy() {
  if (vh) return xs.exports;
  vh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (O) {
        console.error(O);
      }
  }
  return r(), xs.exports = jy(), xs.exports;
}
var _y = Oy(), Th = bh();
function cn({ label: r, title: O }) {
  return /* @__PURE__ */ f.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ f.jsx("div", { className: "kicker", children: r }),
    /* @__PURE__ */ f.jsx("h1", { children: O })
  ] });
}
function yh(r) {
  try {
    return localStorage.getItem("codekar:" + r);
  } catch {
    return null;
  }
}
function Ay() {
  const [r, O] = P.useState(
    () => yh("theme") === "light" ? "light" : "dark"
  ), [N, m] = P.useState(() => yh("dissolve") !== "false"), B = P.useRef(!1);
  P.useLayoutEffect(() => {
    document.documentElement.dataset.theme = r;
    try {
      localStorage.setItem("codekar:theme", r), localStorage.setItem("codekar:dissolve", String(N));
    } catch {
    }
  }, [r, N]);
  async function Y(Z) {
    if (B.current) return;
    const G = () => O((_) => _ === "light" ? "dark" : "light");
    if (!N || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      G();
      return;
    }
    B.current = !0;
    const M = My(Z.getBoundingClientRect()), R = document.startViewTransition(() => Th.flushSync(G));
    try {
      await R.ready, document.documentElement.animate(M, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await R.finished;
      } finally {
        B.current = !1;
      }
    }
  }
  return [r, Y, N, m];
}
function My(r) {
  const O = innerWidth, N = innerHeight, m = Math.max(18, Math.ceil(Math.max(O, N) / 52)), B = r.left + r.width / 2, Y = r.top + r.height / 2, Z = Math.hypot(Math.max(B, O - B), Math.max(Y, N - Y)), G = 26, M = Array.from(
    { length: Math.ceil(N / m) },
    (R, _) => Array.from({ length: Math.ceil(O / m) }, (o, p) => {
      const w = Math.hypot(
        (p + 0.5) * m - B,
        (_ + 0.5) * m - Y
      );
      return Math.min(1, 0.74 * w / Z + 0.26 * Math.random());
    })
  );
  return Array.from({ length: G + 1 }, (R, _) => {
    let o = "M0 0Z";
    return M.forEach((p, w) => {
      let F = -1;
      for (let sl = 0; sl <= p.length; sl++)
        sl < p.length && p[sl] <= _ / G ? F < 0 && (F = sl) : F >= 0 && (o += "M" + F * m + " " + w * m + "H" + sl * m + "v" + m + "H" + F * m + "Z", F = -1);
    }), { clipPath: 'path("' + o + '")', easing: "steps(1, end)" };
  });
}
const Dy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Cy({
  page: r,
  session: O
}) {
  const [N, m] = P.useState(
    null
  ), [B, Y, Z, G] = Ay(), M = P.useRef(null), R = P.useRef(null), _ = P.useRef(null), { username: o, guest: p, onLogout: w } = O, F = N === "profile" || N === "settings", sl = r === "studio" ? "problems" : r, $ = () => m(null);
  return P.useEffect($, [r, o]), P.useEffect(() => {
    if (!N) return;
    function x(Al) {
      M.current?.contains(Al.target) || $();
    }
    function Q(Al) {
      Al.key === "Escape" && ($(), (N === "mobile" ? R : _).current?.focus());
    }
    const Nl = matchMedia("(max-width: 1020px)");
    return Nl.addEventListener("change", $), document.addEventListener("pointerdown", x), document.addEventListener("focusin", x), document.addEventListener("keydown", Q), () => {
      Nl.removeEventListener("change", $), document.removeEventListener("pointerdown", x), document.removeEventListener("focusin", x), document.removeEventListener("keydown", Q);
    };
  }, [N]), /* @__PURE__ */ f.jsx("header", { className: "shell", children: /* @__PURE__ */ f.jsxs(
    "nav",
    {
      ref: M,
      "aria-label": "Main",
      onClick: (x) => {
        x.target instanceof Element && x.target.closest("a") && $();
      },
      children: [
        /* @__PURE__ */ f.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ f.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ f.jsx(
          "button",
          {
            ref: R,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": N === "mobile",
            onClick: () => m(N === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ f.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ f.jsx(
              "path",
              {
                d: N === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ f.jsx("div", { id: "destinations", className: "links", "data-open": N === "mobile", children: Dy.map(([x, Q]) => /* @__PURE__ */ f.jsx(
          "a",
          {
            href: "#" + x,
            "aria-current": sl === x ? "page" : void 0,
            children: Q
          },
          x
        )) }),
        /* @__PURE__ */ f.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (B === "dark" ? "light" : "dark") + " mode",
              onClick: (x) => {
                $(), Y(x.currentTarget);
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
              ref: _,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (o || "signed out"),
              "aria-expanded": F,
              "aria-controls": "profile-panel",
              onClick: () => m(F ? null : "profile"),
              children: [
                /* @__PURE__ */ f.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ f.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ f.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ f.jsx("span", { children: p ? "Guest" : o || "Account" }),
                /* @__PURE__ */ f.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ f.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ f.jsxs("div", { id: "profile-panel", hidden: !F, children: [
            /* @__PURE__ */ f.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": r === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !o && /* @__PURE__ */ f.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ f.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": N === "settings",
                onClick: () => m(N === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: N === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ f.jsxs("div", { id: "preferences", hidden: N !== "settings", children: [
              /* @__PURE__ */ f.jsxs("label", { children: [
                /* @__PURE__ */ f.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: Z,
                    onChange: (x) => G(x.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ f.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!o || p) && /* @__PURE__ */ f.jsx("a", { href: "#login", children: "Log in" }),
            !o && /* @__PURE__ */ f.jsx("a", { href: "#signup", children: "Create account" }),
            o && /* @__PURE__ */ f.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  $(), w();
                },
                children: p ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Uy = (r, O, N) => "codekar:draft:" + JSON.stringify([r, O, N]), Ms = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Xi = /* @__PURE__ */ new Map();
function Ry(r, O) {
  if (Xi.has(r)) return Xi.get(r);
  try {
    return localStorage.getItem(r) ?? O;
  } catch {
    return O;
  }
}
function Hy(r, O) {
  Xi.set(r, O);
  try {
    return localStorage.setItem(r, O), Xi.delete(r), !0;
  } catch {
    return !1;
  }
}
function By({ api: r, slug: O }) {
  const [N, m] = P.useState(), [B, Y] = P.useState(""), [Z, G] = P.useState(0);
  return P.useEffect(() => {
    let M = !0;
    async function R() {
      const _ = await r.history();
      for (const o of _) {
        if (!M) return;
        if (!o.problemSlug || o.code === void 0) {
          const p = await r.submission(o.id);
          o.problemSlug = p.problemSlug, o.code = p.code;
        }
      }
      M && m(
        _.filter((o) => !O || o.problemSlug === O).sort((o, p) => p.id - o.id)
      );
    }
    return R().catch((_) => {
      M && Y(_.message);
    }), () => {
      M = !1;
    };
  }, [r, O, Z]), B ? /* @__PURE__ */ f.jsxs("p", { role: "alert", children: [
    B,
    " ",
    /* @__PURE__ */ f.jsx(
      "button",
      {
        className: "action",
        onClick: () => {
          Y(""), G(Z + 1);
        },
        children: "Retry"
      }
    )
  ] }) : N ? /* @__PURE__ */ f.jsxs("div", { id: "records", children: [
    N.length === 0 && /* @__PURE__ */ f.jsxs("p", { children: [
      "No submissions yet. ",
      /* @__PURE__ */ f.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] }),
    N.map((M) => /* @__PURE__ */ f.jsxs("details", { children: [
      /* @__PURE__ */ f.jsxs("summary", { children: [
        "#",
        M.id,
        " · ",
        M.problemSlug,
        " ·",
        " ",
        Ms[M.language]?.[0] || M.language,
        " · ",
        M.verdict,
        " ",
        "· ",
        M.createdAt && new Date(M.createdAt).toLocaleString()
      ] }),
      /* @__PURE__ */ f.jsx("a", { href: "#problem/" + M.problemSlug, children: "Open problem" }),
      /* @__PURE__ */ f.jsx("pre", { children: M.code })
    ] }, M.id))
  ] }) : /* @__PURE__ */ f.jsx("p", { role: "status", children: "Loading submissions…" });
}
const fn = {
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
}, qy = {
  "two-sum": ["pair", "array", "int"],
  "mirror-check": ["bool", "string"],
  "coin-change": ["int", "array", "int"],
  "minimum-window": ["string", "string", "string"],
  "path-exists": ["bool", "int", "edges", "int", "int"],
  "tree-depth": ["int", "tree"]
}, Yy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", edges: "vector<vector<int>>", tree: "Node*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", edges: "int (*edges)[2]", tree: "Node*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", edges: "int[][]", tree: "Node" }
};
function Gy(r, O) {
  const { args: N } = fn[r];
  if (O === "JS") return "function solve(" + N + `) {
    
}`;
  if (O === "PYTHON") return "def solve(" + N + `):
    pass`;
  const [m, ...B] = qy[r], Y = O === "JAVA", Z = O === "C", G = Yy[O], M = N.split(", ").map((p, w) => {
    const F = B[w];
    return Z && F === "array" ? "int *" + p + ", int length" : Z && F === "edges" ? "int edges[][2], int edgeCount" : (G[F] || F) + " " + p;
  }).join(", "), R = Y ? `import java.util.*;
class Solution {
` : Z ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, _ = r === "tree-depth" ? `// Provided Node fields: int val, left and right child nodes.
` : Z && m === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", o = Y ? "    " : "";
  return R + _ + o + (Y ? "public static " : "") + (G[m] || m) + " solve(" + M + `) {
` + o + `    
` + o + "}" + (Y ? `
}` : "");
}
let gh;
function Xy() {
  return gh ??= new Promise((r, O) => {
    const N = document.createElement("link");
    N.rel = "stylesheet", N.href = "assets/monaco.css", N.onload = () => r(), N.onerror = () => {
      gh = void 0, N.remove(), O(Error("Styles unavailable"));
    }, document.head.append(N);
  });
}
function Qy({ item: r, user: O, guest: N, api: m, children: B, submit: Y }) {
  const { slug: Z } = r, [G, M] = P.useState(!1), [R, _] = P.useState(40), [o, p] = P.useState(!1), [w, F] = P.useState("JS"), sl = P.useRef(null), $ = P.useRef(0);
  P.useEffect(() => {
    sl.current?.focus({ preventScroll: !0 });
    let el = Date.now();
    const yl = () => {
      el = Date.now();
    }, C = ["keydown", "pointerdown", "wheel", "input"];
    C.forEach((Pl) => document.addEventListener(Pl, yl));
    const ul = setInterval(() => {
      !document.hidden && Date.now() - el < 6e4 && $.current++;
    }, 1e3);
    return () => {
      clearInterval(ul), C.forEach((Pl) => document.removeEventListener(Pl, yl));
    };
  }, []), P.useEffect(() => {
    if (!o) return;
    const el = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#studio > a"
    );
    el.forEach((C) => C.inert = !0);
    const yl = (C) => {
      C.key === "Escape" && !C.defaultPrevented && p(!1);
    };
    return document.addEventListener("keydown", yl), () => {
      document.removeEventListener("keydown", yl), el.forEach((C) => C.inert = !1);
    };
  }, [o]);
  const x = (el) => _(Math.max(28, Math.min(60, Math.round(el)))), Q = fn[Z]?.example, [Nl, Al] = P.useState(!1);
  return /* @__PURE__ */ f.jsxs("div", { id: "split", style: { "--left": R + "%" }, children: [
    /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ f.jsx("div", { className: "tools", children: ["Description", "Submissions"].map((el, yl) => /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": G === !!yl,
          onClick: () => M(!!yl),
          children: el
        },
        el
      )) }),
      /* @__PURE__ */ f.jsx("h1", { ref: sl, tabIndex: -1, id: "title", children: r.title }),
      G ? /* @__PURE__ */ f.jsx(By, { api: m, slug: Z }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        /* @__PURE__ */ f.jsx("span", { className: r.difficulty, children: r.difficulty }),
        /* @__PURE__ */ f.jsxs("p", { children: [
          r.timeLimitMs,
          " ms · ",
          r.memoryLimitMb,
          " MB"
        ] }),
        /* @__PURE__ */ f.jsx("div", { id: "statement", children: r.statement }),
        Q && /* @__PURE__ */ f.jsxs("p", { id: "example", children: [
          "Example · ",
          Q
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { id: "match", children: B })
    ] }),
    /* @__PURE__ */ f.jsx(
      "div",
      {
        role: "separator",
        tabIndex: 0,
        "aria-orientation": "vertical",
        "aria-valuemin": 28,
        "aria-valuemax": 60,
        "aria-valuenow": R,
        id: "divider",
        "aria-label": "Resize problem panel",
        onPointerDown: (el) => el.currentTarget.setPointerCapture(el.pointerId),
        onPointerMove: (el) => {
          if (!el.currentTarget.hasPointerCapture(el.pointerId)) return;
          const yl = el.currentTarget.parentElement.getBoundingClientRect();
          x(100 * (el.clientX - yl.left) / yl.width);
        },
        onKeyDown: (el) => {
          ["ArrowLeft", "ArrowRight"].includes(el.key) && (el.preventDefault(), x(R + (el.key === "ArrowLeft" ? -2 : 2)));
        }
      }
    ),
    /* @__PURE__ */ f.jsxs("section", { id: "editor", className: "panel" + (o ? " full" : ""), children: [
      /* @__PURE__ */ f.jsx("div", { className: "kicker", children: "Code editor" }),
      /* @__PURE__ */ f.jsx(
        Ly,
        {
          lang: w,
          language: F,
          slug: Z,
          user: O,
          guest: N,
          full: o,
          expand: p,
          busy: Nl,
          submit: async (el) => {
            Al(!0);
            try {
              const yl = await Y(el, w, $.current);
              return $.current = 0, M(!1), yl;
            } finally {
              Al(!1);
            }
          }
        },
        w
      )
    ] })
  ] });
}
function Ly({
  lang: r,
  language: O,
  slug: N,
  user: m,
  guest: B,
  full: Y,
  expand: Z,
  busy: G,
  submit: M
}) {
  const R = Uy(B ? "guest" : "account:" + m, N, r), _ = () => Object.hasOwn(fn, N) ? Gy(N, r) : "", [o, p] = P.useState(() => Ry(R, _())), [w, F] = P.useState(
    B ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), [sl, $] = P.useState(!1), x = P.useRef(null), Q = P.useRef(null), Nl = P.useRef(o), Al = P.useRef(null);
  function el(C) {
    Nl.current = C, p(C), F(
      Hy(R, C) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  P.useEffect(() => {
    let C = !0, ul;
    const Pl = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        Pl
      ),
      Xy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([it]) => {
      if (!C) return;
      const tt = it.mount(
        x.current,
        Nl.current,
        r,
        el,
        () => Q.current?.click()
      );
      Al.current = tt.set, ul = tt.dispose, $(!0);
    }).catch(() => {
      C && F("Basic editor active. Download and submit still work.");
    }), () => {
      C = !1, ul?.();
    };
  }, []);
  const yl = Ms[r][1];
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ f.jsx(
        "select",
        {
          id: "lang",
          disabled: G,
          "aria-label": "Programming language",
          value: r,
          onChange: (C) => O(C.target.value),
          children: Object.entries(Ms).map(([C, ul]) => /* @__PURE__ */ f.jsx("option", { value: C, children: ul[0] }, C))
        }
      ),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "action",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(o), F("Code copied.");
            } catch {
              F("Clipboard unavailable. Copy manually.");
            }
          },
          children: "Copy"
        }
      ),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            confirm("Replace this draft with starter code?") && (el(_()), Al.current?.(_()));
          },
          children: "Reset"
        }
      ),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "action",
          ref: Q,
          onClick: () => {
            const C = document.createElement("a");
            C.download = N + "." + yl, C.href = URL.createObjectURL(
              new Blob([o], { type: "text/plain" })
            ), C.click(), setTimeout(() => URL.revokeObjectURL(C.href), 1e4);
          },
          children: "Download"
        }
      ),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": Y,
          onClick: () => Z(!Y),
          children: Y ? "Exit fullscreen" : "Fullscreen"
        }
      )
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "file-bar", children: [
      /* @__PURE__ */ f.jsxs("span", { children: [
        "solution.",
        yl
      ] }),
      /* @__PURE__ */ f.jsxs("span", { children: [
        o.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("div", { ref: x, id: "monaco", hidden: !sl }),
    /* @__PURE__ */ f.jsx(
      "textarea",
      {
        id: "source",
        hidden: sl,
        "aria-label": "Solution",
        spellCheck: !1,
        value: o,
        maxLength: 5e4,
        onChange: (C) => el(C.target.value)
      }
    ),
    /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ f.jsx(
        "button",
        {
          className: "primary action",
          id: "submit",
          disabled: G,
          onClick: async () => {
            if (!o.trim() || o.length > 5e4)
              return F("Enter 1–50,000 characters.");
            F("Submitting…");
            try {
              const C = await M(o);
              F(
                C + (Nl.current !== o ? " Submitted the previous draft." : "")
              );
            } catch (C) {
              F(String(C));
            }
          },
          children: B ? "Save attempt" : "Submit solution"
        }
      ),
      /* @__PURE__ */ f.jsx("a", { href: "#history", children: "My submissions →" })
    ] }),
    /* @__PURE__ */ f.jsx("p", { id: "result", role: "status", children: w })
  ] });
}
function Vy({
  rows: r,
  guest: O,
  ready: N
}) {
  const [m, B] = P.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [Y, Z] = P.useState("Number"), G = P.useRef(null), M = r.map((o, p) => ({ ...o, n: p + 1 })).filter(
    (o) => o.title.toLowerCase().includes(m.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (p) => !m[p] || o[p] === m[p]
    )
  ), R = ["EASY", "MEDIUM", "HARD"];
  Y === "Title" && M.sort((o, p) => o.title.localeCompare(p.title)), Y === "Difficulty" && M.sort(
    (o, p) => R.indexOf(o.difficulty) - R.indexOf(p.difficulty)
  );
  const _ = /* @__PURE__ */ f.jsx(f.Fragment, { children: ["topic", "difficulty", "status"].map((o) => /* @__PURE__ */ f.jsxs("fieldset", { disabled: o === "status" && !N, children: [
    /* @__PURE__ */ f.jsx("legend", { className: "capitalize font-bold", children: o }),
    ["", ...new Set(r.map((p) => p[o]))].map((p) => /* @__PURE__ */ f.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          type: "radio",
          checked: m[o] === p,
          onChange: () => B({ ...m, [o]: p })
        }
      ),
      p || "All"
    ] }, p))
  ] }, o)) });
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("p", { children: O ? "Guest mode · Sample progress and ungraded attempts" : N ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    N && /* @__PURE__ */ f.jsxs("p", { className: "my-4", children: [
      r.filter((o) => o.status === "Solved").length,
      " / ",
      r.length,
      " ",
      "solved · ",
      r.filter((o) => o.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ f.jsx("aside", { className: "panel hidden lg:block self-start", children: _ }),
      /* @__PURE__ */ f.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ f.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search problems",
              "aria-label": "Search problems",
              value: m.query,
              onChange: (o) => B({ ...m, query: o.target.value })
            }
          ),
          /* @__PURE__ */ f.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: Y,
              onChange: (o) => Z(o.target.value),
              children: ["Number", "Title", "Difficulty"].map((o) => /* @__PURE__ */ f.jsx("option", { children: o }, o))
            }
          ),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "action lg:hidden",
              onClick: () => G.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: G, children: [
          /* @__PURE__ */ f.jsxs("button", { className: "action", onClick: () => G.current?.close(), children: [
            "Show ",
            M.length,
            " results"
          ] }),
          _
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          M.length,
          " of ",
          r.length,
          " problems",
          Object.entries(m).map(
            ([o, p]) => p && /* @__PURE__ */ f.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => B({ ...m, [o]: "" }),
                children: [
                  p,
                  " ×"
                ]
              },
              o
            )
          ),
          Object.values(m).some(Boolean) && /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "action",
              onClick: () => B({ query: "", topic: "", difficulty: "", status: "" }),
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("table", { className: "w-full text-left", children: [
          /* @__PURE__ */ f.jsx("thead", { children: /* @__PURE__ */ f.jsxs("tr", { children: [
            /* @__PURE__ */ f.jsx("th", { "aria-label": "Status", children: "✓" }),
            /* @__PURE__ */ f.jsx("th", { children: "#" }),
            /* @__PURE__ */ f.jsx("th", { children: "Title" }),
            /* @__PURE__ */ f.jsx("th", { className: "hidden md:table-cell", children: "Topic" }),
            /* @__PURE__ */ f.jsx("th", { children: "Difficulty" })
          ] }) }),
          /* @__PURE__ */ f.jsx("tbody", { children: M.map((o) => /* @__PURE__ */ f.jsxs("tr", { children: [
            /* @__PURE__ */ f.jsx("td", { "aria-label": o.status, title: o.status, children: o.status === "Solved" ? "✓" : o.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ f.jsx("td", { children: o.n }),
            /* @__PURE__ */ f.jsxs("td", { children: [
              /* @__PURE__ */ f.jsx("a", { href: "#problem/" + o.slug, children: o.title }),
              /* @__PURE__ */ f.jsx("small", { className: "block md:hidden", children: o.topic })
            ] }),
            /* @__PURE__ */ f.jsx("td", { className: "hidden md:table-cell", children: o.topic }),
            /* @__PURE__ */ f.jsx("td", { children: /* @__PURE__ */ f.jsx("span", { className: o.difficulty, children: o.difficulty }) })
          ] }, o.slug)) })
        ] }),
        !M.length && /* @__PURE__ */ f.jsx("p", { children: r.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const As = (r) => Math.floor(r / 60) + "m " + Math.floor(r % 60) + "s", su = (r) => new Date(r).toLocaleDateString("sv-SE"), Zy = (r, O) => O ? Math.round(100 * r / O) + "%" : "—", Gi = (r) => r.verdict === "ACCEPTED";
function wy({ stats: r, catalog: O }) {
  const N = r.custom || {}, [m, B] = P.useState(r.sample && N.name || r.name), [Y, Z] = P.useState(r.sample && N.icon || "byte"), G = new Set(r.attempts.filter(Gi).map((R) => R.slug)), M = [
    ["terminal", "First commit", "Submit a solution", r.attempts.length],
    ["mountain", "Summit", "Solve three problems", G.size >= 3],
    ["byte", "Duelist", "Win a match", r.wins],
    ["disk", "Cup holder", "Win a tournament", r.cups],
    ["mountain", "Full clear", "Solve every problem", O.length && G.size === O.length]
  ];
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("div", { className: "kicker", children: r.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ f.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ f.jsx("img", { src: "assets/" + Y + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("h1", { children: m || "Guest" }),
        /* @__PURE__ */ f.jsxs("span", { children: [
          G.size,
          " solved · ",
          r.wins,
          " wins · ",
          r.cups,
          " ",
          r.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    r.sample && /* @__PURE__ */ f.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ f.jsxs("label", { children: [
        "Display name ",
        /* @__PURE__ */ f.jsx("input", { maxLength: 22, value: m, onChange: (R) => {
          B(R.target.value), N.name = R.target.value;
        } })
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((R) => /* @__PURE__ */ f.jsx("button", { className: "action", "aria-label": "Choose " + R, "aria-pressed": R === Y, onClick: () => {
        Z(R), N.icon = R;
      }, children: /* @__PURE__ */ f.jsx("img", { alt: "", width: "26", src: "assets/" + R + ".svg" }) }, R))
    ] }),
    /* @__PURE__ */ f.jsxs("h2", { children: [
      "Badge collection · ",
      M.filter((R) => R[3]).length,
      "/",
      M.length
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "awards", children: M.map(([R, _, o, p]) => /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ f.jsx("img", { src: "assets/" + R + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ f.jsx("h3", { children: _ }),
      /* @__PURE__ */ f.jsx("p", { children: o }),
      /* @__PURE__ */ f.jsx("strong", { children: p ? "Unlocked" : "Locked" })
    ] }, _)) }),
    /* @__PURE__ */ f.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Ky({ stats: r, catalog: O }) {
  const N = r.attempts.filter((x) => x.verdict !== "SAVED"), m = new Set(N.filter(Gi).map((x) => x.slug)), B = new Set(N.map((x) => x.slug)), Y = (x) => x.reduce((Q, Nl) => Q + Nl.seconds, 0), Z = /* @__PURE__ */ new Date(), G = /* @__PURE__ */ new Map();
  for (const x of N) G.set(su(x.at), (G.get(su(x.at)) || 0) + 1);
  let M = 0;
  for (G.has(su(Z)) || Z.setDate(Z.getDate() - 1); G.has(su(Z)); )
    M++, Z.setDate(Z.getDate() - 1);
  const R = Object.groupBy(O, (x) => fn[x.slug]?.topic || "Other"), _ = Object.entries(R).map(([x, Q]) => {
    const Nl = N.filter((Al) => Q.some((el) => el.slug === Al.slug));
    return { name: x, items: Q, attempts: Nl, rate: Nl.filter(Gi).length / (Nl.length || 1) };
  }), o = _.filter((x) => x.attempts.length && x.rate < 1).sort((x, Q) => x.rate - Q.rate)[0], p = /* @__PURE__ */ new Date(), w = Array.from({ length: 14 }, (x, Q) => su(new Date(p.getFullYear(), p.getMonth(), p.getDate() - 13 + Q))), F = (x) => Zy(x.filter(Gi).length, x.length), sl = (x) => F(N.filter((Q) => w.slice(x, x + 7).includes(su(Q.at)))), $ = [["Solved", m.size + " / " + O.length], ["Success rate", F(N)], ["Avg. per problem", B.size ? As(Y(N) / B.size) : "—"], ["Active streak", M + (M === 1 ? " day" : " days")]];
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(cn, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ f.jsxs("p", { children: [
      N.length ? N.length + (N.length === 1 ? " graded submission · " : " graded submissions · ") + As(Y(N)) + " in the editor" : "Submit a solution to start tracking progress.",
      " · ",
      r.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: $.map(([x, Q]) => /* @__PURE__ */ f.jsxs("div", { children: [
      x,
      /* @__PURE__ */ f.jsx("strong", { children: Q })
    ] }, x)) }),
    /* @__PURE__ */ f.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ f.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ f.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ f.jsx("div", { className: "bars", children: w.map((x) => /* @__PURE__ */ f.jsxs("div", { title: x + " · " + (G.get(x) || 0), children: [
          /* @__PURE__ */ f.jsx("small", { children: G.get(x) || "" }),
          /* @__PURE__ */ f.jsx("i", { style: { height: Math.max(3, 84 * (G.get(x) || 0) / Math.max(1, ...G.values())) } }),
          /* @__PURE__ */ f.jsx("small", { children: x.slice(-2) })
        ] }, x)) }),
        /* @__PURE__ */ f.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          sl(0),
          " → latest 7 days ",
          sl(7)
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ f.jsx("h2", { children: "Topic accuracy" }),
        _.map((x) => /* @__PURE__ */ f.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ f.jsx("span", { children: x.name }),
          /* @__PURE__ */ f.jsx("progress", { max: "1", value: x.rate }),
          F(x.attempts)
        ] }, x.name)),
        o && /* @__PURE__ */ f.jsxs("a", { href: "#problem/" + (o.items.find((x) => !m.has(x.slug)) || o.items[0]).slug, children: [
          "Review ",
          o.name,
          " →"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ f.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ f.jsx("p", { children: [m.size && "First solve", M >= 3 && "Three-day streak", r.wins && "Match winner", r.cups && "Cup champion"].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ f.jsx("h2", { children: "Time by problem" }),
    O.map((x) => /* @__PURE__ */ f.jsxs("a", { className: "timeRow", href: "#problem/" + x.slug, children: [
      x.title,
      /* @__PURE__ */ f.jsx("span", { children: m.has(x.slug) ? "Solved" : B.has(x.slug) ? "Attempted" : "Unsolved" }),
      As(Y(N.filter((Q) => Q.slug === x.slug)))
    ] }, x.slug)),
    /* @__PURE__ */ f.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
function Jy({ tournament: r, request: O, catalog: N, stats: m, join: B }) {
  const [Y, Z] = P.useState(""), [G, M] = P.useState(!1);
  async function R(o) {
    M(!0), Z("");
    try {
      B(await O({ action: "event", series: o }));
    } catch (p) {
      Z(p.message);
    } finally {
      M(!1);
    }
  }
  async function _(o) {
    o.preventDefault();
    const p = Object.fromEntries(new FormData(o.currentTarget));
    M(!0), Z("");
    try {
      B(await O(p.room ? { action: "join", room: p.room.trim().toUpperCase() } : { ...p, action: "create", size: Number(p.size), minutes: Number(p.minutes) }));
    } catch (w) {
      Z(w.message);
    } finally {
      M(!1);
    }
  }
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(cn, { label: (r ? "Knockout series" : "Head to head") + " · " + m.name, title: r ? "Tournaments" : "1v1 battles" }),
    m.sample && /* @__PURE__ */ f.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ f.jsx("p", { children: r ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !r && /* @__PURE__ */ f.jsx("button", { className: "action primary", disabled: G, onClick: () => R("quick"), children: m.sample ? "Play a sample match →" : "Find a local opponent →" }),
    r && /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ f.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ f.jsxs("p", { children: [
        m.sample ? "Play a simulated bracket." : "Join the next local heat.",
        " The opening problem rotates each week or month. Rounds last 15 minutes."
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ f.jsx("button", { className: "action", disabled: G, onClick: () => R("weekly"), children: "Weekly Sprint · 4 players" }),
        /* @__PURE__ */ f.jsx("button", { className: "action", disabled: G, onClick: () => R("monthly"), children: "Monthly Masters · 8 players" })
      ] })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ f.jsxs("form", { className: "panel", onSubmit: _, children: [
        /* @__PURE__ */ f.jsx("h2", { children: r ? "Host a private cup" : "Challenge a friend" }),
        r ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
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
          /* @__PURE__ */ f.jsx("select", { name: "slug", children: N.filter((o) => fn[o.slug]).map((o) => /* @__PURE__ */ f.jsxs("option", { value: o.slug, children: [
            o.title,
            " · ",
            o.difficulty
          ] }, o.slug)) })
        ] }),
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ f.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((o) => /* @__PURE__ */ f.jsxs("option", { value: o, children: [
            o,
            " minutes"
          ] }, o)) })
        ] }),
        /* @__PURE__ */ f.jsx("button", { className: "action primary", disabled: G, children: "Create room →" })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("form", { className: "panel", onSubmit: _, children: [
          /* @__PURE__ */ f.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ f.jsx("input", { name: "room", required: !0, maxLength: "8", pattern: "[a-fA-F0-9]{8}", placeholder: "8 characters" })
          ] }),
          /* @__PURE__ */ f.jsx("button", { className: "action", disabled: G, children: "Join room →" }),
          /* @__PURE__ */ f.jsx("p", { children: m.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ f.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ f.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ f.jsxs("p", { children: [
            m.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " At timeout the most tests passed wins. Ties ",
            r ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    Y && /* @__PURE__ */ f.jsx("p", { role: "alert", children: Y }),
    /* @__PURE__ */ f.jsx("h2", { children: m.sample ? "Sample standings" : "Local standings" }),
    m.ranking.length ? m.ranking.map((o, p) => /* @__PURE__ */ f.jsxs("div", { className: "timeRow", children: [
      "#",
      p + 1,
      " ",
      o.name,
      /* @__PURE__ */ f.jsxs("span", { children: [
        o.wins,
        " wins"
      ] }),
      p === 0 ? "Champion" : ""
    ] }, p)) : /* @__PURE__ */ f.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
function Sh({ room: r, request: O, update: N, compact: m }) {
  const [B, Y] = P.useState(""), [Z, G] = P.useState(""), M = r.rounds.length - 1, R = r.rounds.findLastIndex((x) => x.some((Q) => Q.seat >= 0)), [_, o] = P.useState(null);
  P.useEffect(() => o(null), [M]);
  const p = _ ?? R, w = r.rounds[p]?.find((x) => x.seat >= 0), F = Math.max(0, Math.ceil(((w?.end || 0) - r.now) / 1e3)), sl = w && !w.finished && M === p;
  async function $(x) {
    try {
      N(await O({ action: "chat", room: r.code, round: p, help: x, text: x ? "Could I get a hint?" : B })), x || Y(""), G("");
    } catch (Q) {
      G(Q.message);
    }
  }
  return /* @__PURE__ */ f.jsxs("div", { className: "match", children: [
    !m && /* @__PURE__ */ f.jsx(cn, { label: (r.size > 2 ? "Tournament" : "1v1 battle") + " · " + (r.sample ? "Simulation · No live players" : "Local room"), title: r.title || "Battle room" }),
    /* @__PURE__ */ f.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ f.jsxs("strong", { children: [
        r.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ f.jsx("code", { children: r.code })
      ] }),
      sl && /* @__PURE__ */ f.jsxs("b", { children: [
        w.overtime ? "Overtime · " : "",
        String(Math.floor(F / 60)).padStart(2, "0"),
        ":",
        String(F % 60).padStart(2, "0")
      ] }),
      !m && /* @__PURE__ */ f.jsx("button", { className: "action", onClick: () => N(null), children: "Leave view" })
    ] }),
    w ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      r.finished && /* @__PURE__ */ f.jsx("h2", { children: r.champion ? r.champion + " wins!" : "Draw" }),
      r.size > 2 && !m && r.rounds.map((x, Q) => /* @__PURE__ */ f.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ f.jsxs("h3", { children: [
          "Round ",
          Q + 1
        ] }),
        x.map((Nl, Al) => /* @__PURE__ */ f.jsxs("p", { children: [
          Nl.players.join(" vs "),
          " · ",
          Nl.winner ? Nl.winner + " advances" : "Playing",
          " ",
          Nl.seat >= 0 && /* @__PURE__ */ f.jsx("button", { className: "action", onClick: () => o(Q === R ? null : Q), children: "View round" })
        ] }, Al))
      ] }, Q)),
      /* @__PURE__ */ f.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: w.players.map((x, Q) => /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("strong", { children: [
          x,
          w.seat === Q ? " (you)" : ""
        ] }),
        /* @__PURE__ */ f.jsx("br", {}),
        w.scores[Q],
        " ",
        r.sample ? "sample points" : "tests passed",
        " · ",
        w.tries[Q],
        " ",
        w.tries[Q] === 1 ? "try" : "tries"
      ] }, Q)) }),
      sl && !m && /* @__PURE__ */ f.jsxs("a", { className: "action primary", href: "#problem/" + w.slug, children: [
        "Open ",
        w.slug.replaceAll("-", " "),
        " →"
      ] }),
      m && /* @__PURE__ */ f.jsx("a", { href: r.size > 2 ? "#tournaments" : "#battles", children: r.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ f.jsx("h3", { children: "Talk it through" }),
      /* @__PURE__ */ f.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: w.messages.map((x, Q) => /* @__PURE__ */ f.jsxs("p", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: x.from }),
        " ",
        x.help ? " · Hint request · " : " · ",
        x.text
      ] }, Q)) }),
      /* @__PURE__ */ f.jsxs("form", { onSubmit: (x) => {
        x.preventDefault(), $(!1);
      }, children: [
        /* @__PURE__ */ f.jsx("input", { "aria-label": "Message opponent", placeholder: "Share an approach…", maxLength: 320, value: B, onChange: (x) => Y(x.target.value) }),
        /* @__PURE__ */ f.jsxs("div", { className: "tools", children: [
          /* @__PURE__ */ f.jsx("button", { className: "action", disabled: !B.trim(), children: "Send" }),
          /* @__PURE__ */ f.jsx("button", { type: "button", className: "action", onClick: () => $(!0), children: "Ask for help" })
        ] })
      ] }),
      Z && /* @__PURE__ */ f.jsx("p", { role: "alert", children: Z })
    ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs("h2", { children: [
        "Waiting for players · ",
        r.players.length,
        "/",
        r.size
      ] }),
      /* @__PURE__ */ f.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ f.jsx("p", { children: r.players.join("  /  ") })
    ] })
  ] });
}
const Ds = /* @__PURE__ */ new Map();
function Rs({ name: r }) {
  const [O, N] = P.useState(null);
  return zy.useLayoutEffect(() => (Ds.set(r, N), () => Ds.delete(r)), [r]), O;
}
function ug(r, O, N) {
  const m = O === "studio" ? /* @__PURE__ */ f.jsx(Qy, { ...N, children: N.match && /* @__PURE__ */ f.jsx(Sh, { ...N.match, compact: !0 }) }, N.item.slug) : O === "practice" ? /* @__PURE__ */ f.jsx(Vy, { ...N }) : O === "profile" ? /* @__PURE__ */ f.jsx(wy, { ...N }) : O === "loading" ? /* @__PURE__ */ f.jsx("p", { role: "status", children: "Loading…" }) : O === "error" ? /* @__PURE__ */ f.jsxs("p", { role: "alert", children: [
    N.message,
    " ",
    /* @__PURE__ */ f.jsx("button", { className: "action", onClick: N.retry, children: "Retry" })
  ] }) : O === "dashboard" ? /* @__PURE__ */ f.jsx(Ky, { ...N }) : O === "room" ? /* @__PURE__ */ f.jsx(Sh, { ...N }) : O ? /* @__PURE__ */ f.jsx(Jy, { ...N, tournament: O === "tournaments" }, O) : null;
  Ds.get(r)(m);
}
const Cs = document.documentElement.dataset.preview === "true";
function Fy({ page: r }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "hero", hidden: r !== "home", children: [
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
      /* @__PURE__ */ f.jsx("p", { className: "hero-description", children: Cs ? "Practice in five languages. Try a simulated battle or chase a new badge." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ f.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ f.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        Cs ? /* @__PURE__ */ f.jsx("a", { href: "#history", className: "btn-secondary", children: "View submissions" }) : /* @__PURE__ */ f.jsx("a", { href: "#battles", className: "btn-secondary", children: "1v1 battles" })
      ] })
    ] })
  ] });
}
function Wy({ page: r }) {
  return /* @__PURE__ */ f.jsx("section", { className: "guide", hidden: r !== "home", children: /* @__PURE__ */ f.jsxs("div", { className: "page", children: [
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
function $y({ page: r }) {
  return /* @__PURE__ */ f.jsx("section", { id: "auth", hidden: r !== "auth", children: /* @__PURE__ */ f.jsxs("div", { className: "auth-card", children: [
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
      /* @__PURE__ */ f.jsxs("fieldset", { disabled: Cs, children: [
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
function ky({ page: r }) {
  return /* @__PURE__ */ f.jsxs("section", { id: "library", className: "page", hidden: r !== "problems", children: [
    /* @__PURE__ */ f.jsx(cn, { label: "Problem library", title: "Practice" }),
    /* @__PURE__ */ f.jsx(Rs, { name: "practice" })
  ] });
}
function Iy({ page: r }) {
  return /* @__PURE__ */ f.jsxs("section", { id: "studio", className: "page", hidden: r !== "studio", children: [
    /* @__PURE__ */ f.jsx("a", { href: "#problems", children: "← All problems" }),
    /* @__PURE__ */ f.jsx(Rs, { name: "studio" })
  ] });
}
function Py({ page: r }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "page", id: "history", hidden: r !== "history", children: [
    /* @__PURE__ */ f.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/disk.svg" }),
    /* @__PURE__ */ f.jsx(cn, { label: "Code archive", title: "My submissions" }),
    /* @__PURE__ */ f.jsx("p", { children: "Open a submission to see your code. Pending solutions are saved but haven’t been graded." }),
    /* @__PURE__ */ f.jsx("div", { id: "records", className: "panel", "aria-label": "Submission history", role: "region" })
  ] });
}
function lg({ page: r, session: O }) {
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("a", { className: "skip", href: "#main", id: "skip", onClick: (N) => {
      N.preventDefault(), document.getElementById("main").focus();
    }, children: "Skip to content" }),
    /* @__PURE__ */ f.jsx(Cy, { page: r, session: O }),
    /* @__PURE__ */ f.jsxs("main", { id: "main", tabIndex: "-1", children: [
      /* @__PURE__ */ f.jsx("p", { id: "expiry", role: "status", hidden: !0, children: "Session ending soon. Download drafts before sign-out clears them." }),
      /* @__PURE__ */ f.jsx(Fy, { page: r }),
      /* @__PURE__ */ f.jsx(Wy, { page: r }),
      /* @__PURE__ */ f.jsx($y, { page: r }),
      /* @__PURE__ */ f.jsx("div", { id: "connection", role: "status" }),
      /* @__PURE__ */ f.jsx("section", { id: "extra", className: "page", hidden: !["dashboard", "battles", "tournaments", "profile"].includes(r), children: /* @__PURE__ */ f.jsx(Rs, { name: "extra" }) }),
      /* @__PURE__ */ f.jsx(ky, { page: r }),
      /* @__PURE__ */ f.jsx(Iy, { page: r }),
      /* @__PURE__ */ f.jsx(Py, { page: r })
    ] })
  ] });
}
const tg = _y.createRoot(document.getElementById("app"));
function eg(r, O = {}) {
  Th.flushSync(() => tg.render(/* @__PURE__ */ f.jsx(lg, { page: r, session: O })));
}
eg("loading");
export {
  eg as display,
  ag as parseHash,
  ug as show
};
