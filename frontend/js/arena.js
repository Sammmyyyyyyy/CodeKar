function py(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var js = { exports: {} }, un = {};
var im;
function Ey() {
  if (im) return un;
  im = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), z = /* @__PURE__ */ Symbol.for("react.fragment");
  function E(s, C, q) {
    var V = null;
    if (q !== void 0 && (V = "" + q), C.key !== void 0 && (V = "" + C.key), "key" in C) {
      q = {};
      for (var w in C)
        w !== "key" && (q[w] = C[w]);
    } else q = C;
    return C = q.ref, {
      $$typeof: r,
      type: s,
      key: V,
      ref: C !== void 0 ? C : null,
      props: q
    };
  }
  return un.Fragment = z, un.jsx = E, un.jsxs = E, un;
}
var cm;
function xy() {
  return cm || (cm = 1, js.exports = Ey()), js.exports;
}
var c = xy();
function og(r, { code: z, title: E, size: s, champion: C, finished: q }) {
  return [
    { code: z, title: E, size: s, champion: C, finished: q },
    ...r.filter((V) => V.code !== z)
  ].slice(0, 12);
}
const jy = [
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
function rg(r) {
  const z = r.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(z) ? z : jy.find((E) => E === z) ?? "home";
}
var Ns = { exports: {} }, ul = {};
var fm;
function Ny() {
  if (fm) return ul;
  fm = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), z = /* @__PURE__ */ Symbol.for("react.portal"), E = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), C = /* @__PURE__ */ Symbol.for("react.profiler"), q = /* @__PURE__ */ Symbol.for("react.consumer"), V = /* @__PURE__ */ Symbol.for("react.context"), w = /* @__PURE__ */ Symbol.for("react.forward_ref"), G = /* @__PURE__ */ Symbol.for("react.suspense"), Y = /* @__PURE__ */ Symbol.for("react.memo"), O = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.activity"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), X = Symbol.iterator;
  function P(m) {
    return m === null || typeof m != "object" ? null : (m = X && m[X] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var nl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ll = Object.assign, T = {};
  function K(m, _, k) {
    this.props = m, this.context = _, this.refs = T, this.updater = k || nl;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(m, _) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, _, "setState");
  }, K.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function dl() {
  }
  dl.prototype = K.prototype;
  function Q(m, _, k) {
    this.props = m, this.context = _, this.refs = T, this.updater = k || nl;
  }
  var Z = Q.prototype = new dl();
  Z.constructor = Q, ll(Z, K.prototype), Z.isPureReactComponent = !0;
  var U = Array.isArray;
  function A() {
  }
  var B = { H: null, A: null, T: null, S: null }, ol = Object.prototype.hasOwnProperty;
  function gl(m, _, k) {
    var I = k.ref;
    return {
      $$typeof: r,
      type: m,
      key: _,
      ref: I !== void 0 ? I : null,
      props: k
    };
  }
  function pl(m, _) {
    return gl(m.type, _, m.props);
  }
  function il(m) {
    return typeof m == "object" && m !== null && m.$$typeof === r;
  }
  function El(m) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(k) {
      return _[k];
    });
  }
  var Al = /\/+/g;
  function Sl(m, _) {
    return typeof m == "object" && m !== null && m.key != null ? El("" + m.key) : _.toString(36);
  }
  function D(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(A, A) : (m.status = "pending", m.then(
          function(_) {
            m.status === "pending" && (m.status = "fulfilled", m.value = _);
          },
          function(_) {
            m.status === "pending" && (m.status = "rejected", m.reason = _);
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
  function M(m, _, k, I, Tl) {
    var xl = typeof m;
    (xl === "undefined" || xl === "boolean") && (m = null);
    var Nl = !1;
    if (m === null) Nl = !0;
    else
      switch (xl) {
        case "bigint":
        case "string":
        case "number":
          Nl = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case r:
            case z:
              Nl = !0;
              break;
            case O:
              return Nl = m._init, M(
                Nl(m._payload),
                _,
                k,
                I,
                Tl
              );
          }
      }
    if (Nl)
      return Tl = Tl(m), Nl = I === "" ? "." + Sl(m, 0) : I, U(Tl) ? (k = "", Nl != null && (k = Nl.replace(Al, "$&/") + "/"), M(Tl, _, k, "", function(ue) {
        return ue;
      })) : Tl != null && (il(Tl) && (Tl = pl(
        Tl,
        k + (Tl.key == null || m && m.key === Tl.key ? "" : ("" + Tl.key).replace(
          Al,
          "$&/"
        ) + "/") + Nl
      )), _.push(Tl)), 1;
    Nl = 0;
    var F = I === "" ? "." : I + ":";
    if (U(m))
      for (var al = 0; al < m.length; al++)
        I = m[al], xl = F + Sl(I, al), Nl += M(
          I,
          _,
          k,
          xl,
          Tl
        );
    else if (al = P(m), typeof al == "function")
      for (m = al.call(m), al = 0; !(I = m.next()).done; )
        I = I.value, xl = F + Sl(I, al++), Nl += M(
          I,
          _,
          k,
          xl,
          Tl
        );
    else if (xl === "object") {
      if (typeof m.then == "function")
        return M(
          D(m),
          _,
          k,
          I,
          Tl
        );
      throw _ = String(m), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Nl;
  }
  function H(m, _, k) {
    if (m == null) return m;
    var I = [], Tl = 0;
    return M(m, I, "", "", function(xl) {
      return _.call(k, xl, Tl++);
    }), I;
  }
  function el(m) {
    if (m._status === -1) {
      var _ = m._result, k = _();
      k.then(
        function(I) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = I, k.status === void 0 && (k.status = "fulfilled", k.value = I));
        },
        function(I) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = I, k.status === void 0 && (k.status = "rejected", k.reason = I));
        }
      ), m._status === -1 && (m._status = 0, m._result = k);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var sl = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function yt(m) {
    var _ = B.T, k = {};
    k.types = _ !== null ? _.types : null, B.T = k;
    try {
      var I = m(), Tl = B.S;
      Tl !== null && Tl(k, I), typeof I == "object" && I !== null && typeof I.then == "function" && I.then(A, sl);
    } catch (xl) {
      sl(xl);
    } finally {
      _ !== null && k.types !== null && (_.types = k.types), B.T = _;
    }
  }
  function gt(m) {
    var _ = B.T;
    if (_ !== null) {
      var k = _.types;
      k === null ? _.types = [m] : k.indexOf(m) === -1 && k.push(m);
    } else yt(gt.bind(null, m));
  }
  var _t = {
    map: H,
    forEach: function(m, _, k) {
      H(
        m,
        function() {
          _.apply(this, arguments);
        },
        k
      );
    },
    count: function(m) {
      var _ = 0;
      return H(m, function() {
        _++;
      }), _;
    },
    toArray: function(m) {
      return H(m, function(_) {
        return _;
      }) || [];
    },
    only: function(m) {
      if (!il(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return ul.Activity = d, ul.Children = _t, ul.Component = K, ul.Fragment = E, ul.Profiler = C, ul.PureComponent = Q, ul.StrictMode = s, ul.Suspense = G, ul.ViewTransition = x, ul.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = B, ul.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return B.H.useMemoCache(m);
    }
  }, ul.addTransitionType = gt, ul.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, ul.cacheSignal = function() {
    return null;
  }, ul.cloneElement = function(m, _, k) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var I = ll({}, m.props), Tl = m.key;
    if (_ != null)
      for (xl in _.key !== void 0 && (Tl = "" + _.key), _)
        !ol.call(_, xl) || xl === "key" || xl === "__self" || xl === "__source" || xl === "ref" && _.ref === void 0 || (I[xl] = _[xl]);
    var xl = arguments.length - 2;
    if (xl === 1) I.children = k;
    else if (1 < xl) {
      for (var Nl = Array(xl), F = 0; F < xl; F++)
        Nl[F] = arguments[F + 2];
      I.children = Nl;
    }
    return gl(m.type, Tl, I);
  }, ul.createContext = function(m) {
    return m = {
      $$typeof: V,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: q,
      _context: m
    }, m;
  }, ul.createElement = function(m, _, k) {
    var I, Tl = {}, xl = null;
    if (_ != null)
      for (I in _.key !== void 0 && (xl = "" + _.key), _)
        ol.call(_, I) && I !== "key" && I !== "__self" && I !== "__source" && (Tl[I] = _[I]);
    var Nl = arguments.length - 2;
    if (Nl === 1) Tl.children = k;
    else if (1 < Nl) {
      for (var F = Array(Nl), al = 0; al < Nl; al++)
        F[al] = arguments[al + 2];
      Tl.children = F;
    }
    if (m && m.defaultProps)
      for (I in Nl = m.defaultProps, Nl)
        Tl[I] === void 0 && (Tl[I] = Nl[I]);
    return gl(m, xl, Tl);
  }, ul.createRef = function() {
    return { current: null };
  }, ul.forwardRef = function(m) {
    return { $$typeof: w, render: m };
  }, ul.isValidElement = il, ul.lazy = function(m) {
    return {
      $$typeof: O,
      _payload: { _status: -1, _result: m },
      _init: el
    };
  }, ul.memo = function(m, _) {
    return {
      $$typeof: Y,
      type: m,
      compare: _ === void 0 ? null : _
    };
  }, ul.startTransition = yt, ul.unstable_useCacheRefresh = function() {
    return B.H.useCacheRefresh();
  }, ul.use = function(m) {
    return B.H.use(m);
  }, ul.useActionState = function(m, _, k) {
    return B.H.useActionState(m, _, k);
  }, ul.useCallback = function(m, _) {
    return B.H.useCallback(m, _);
  }, ul.useContext = function(m) {
    return B.H.useContext(m);
  }, ul.useDebugValue = function() {
  }, ul.useDeferredValue = function(m, _) {
    return B.H.useDeferredValue(m, _);
  }, ul.useEffect = function(m, _) {
    return B.H.useEffect(m, _);
  }, ul.useEffectEvent = function(m) {
    return B.H.useEffectEvent(m);
  }, ul.useId = function() {
    return B.H.useId();
  }, ul.useImperativeHandle = function(m, _, k) {
    return B.H.useImperativeHandle(m, _, k);
  }, ul.useInsertionEffect = function(m, _) {
    return B.H.useInsertionEffect(m, _);
  }, ul.useLayoutEffect = function(m, _) {
    return B.H.useLayoutEffect(m, _);
  }, ul.useMemo = function(m, _) {
    return B.H.useMemo(m, _);
  }, ul.useOptimistic = function(m, _) {
    return B.H.useOptimistic(m, _);
  }, ul.useReducer = function(m, _, k) {
    return B.H.useReducer(m, _, k);
  }, ul.useRef = function(m) {
    return B.H.useRef(m);
  }, ul.useState = function(m) {
    return B.H.useState(m);
  }, ul.useSyncExternalStore = function(m, _, k) {
    return B.H.useSyncExternalStore(
      m,
      _,
      k
    );
  }, ul.useTransition = function() {
    return B.H.useTransition();
  }, ul.version = "19.3.1", ul;
}
var sm;
function Us() {
  return sm || (sm = 1, Ns.exports = Ny()), Ns.exports;
}
var $ = Us();
const Tm = /* @__PURE__ */ py($);
var zs = { exports: {} }, nn = {}, Os = { exports: {} }, As = {};
var om;
function zy() {
  return om || (om = 1, (function(r) {
    function z(D, M) {
      var H = D.length;
      D.push(M);
      l: for (; 0 < H; ) {
        var el = H - 1 >>> 1, sl = D[el];
        if (0 < C(sl, M))
          D[el] = M, D[H] = sl, H = el;
        else break l;
      }
    }
    function E(D) {
      return D.length === 0 ? null : D[0];
    }
    function s(D) {
      if (D.length === 0) return null;
      var M = D[0], H = D.pop();
      if (H !== M) {
        D[0] = H;
        l: for (var el = 0, sl = D.length, yt = sl >>> 1; el < yt; ) {
          var gt = 2 * (el + 1) - 1, _t = D[gt], m = gt + 1, _ = D[m];
          if (0 > C(_t, H))
            m < sl && 0 > C(_, _t) ? (D[el] = _, D[m] = H, el = m) : (D[el] = _t, D[gt] = H, el = gt);
          else if (m < sl && 0 > C(_, H))
            D[el] = _, D[m] = H, el = m;
          else break l;
        }
      }
      return M;
    }
    function C(D, M) {
      var H = D.sortIndex - M.sortIndex;
      return H !== 0 ? H : D.id - M.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var q = performance;
      r.unstable_now = function() {
        return q.now();
      };
    } else {
      var V = Date, w = V.now();
      r.unstable_now = function() {
        return V.now() - w;
      };
    }
    var G = [], Y = [], O = 1, d = null, x = 3, X = !1, P = !1, nl = !1, ll = !1, T = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, dl = typeof setImmediate < "u" ? setImmediate : null;
    function Q(D) {
      for (var M = E(Y); M !== null; ) {
        if (M.callback === null) s(Y);
        else if (M.startTime <= D)
          s(Y), M.sortIndex = M.expirationTime, z(G, M);
        else break;
        M = E(Y);
      }
    }
    function Z(D) {
      if (nl = !1, Q(D), !P)
        if (E(G) !== null)
          P = !0, U || (U = !0, il());
        else {
          var M = E(Y);
          M !== null && Sl(Z, M.startTime - D);
        }
    }
    var U = !1, A = -1, B = 5, ol = -1;
    function gl() {
      return ll ? !0 : !(r.unstable_now() - ol < B);
    }
    function pl() {
      if (ll = !1, U) {
        var D = r.unstable_now();
        ol = D;
        var M = !0;
        try {
          l: {
            P = !1, nl && (nl = !1, K(A), A = -1), X = !0;
            var H = x;
            try {
              t: {
                for (Q(D), d = E(G); d !== null && !(d.expirationTime > D && gl()); ) {
                  var el = d.callback;
                  if (typeof el == "function") {
                    d.callback = null, x = d.priorityLevel;
                    var sl = el(
                      d.expirationTime <= D
                    );
                    if (D = r.unstable_now(), typeof sl == "function") {
                      d.callback = sl, Q(D), M = !0;
                      break t;
                    }
                    d === E(G) && s(G), Q(D);
                  } else s(G);
                  d = E(G);
                }
                if (d !== null) M = !0;
                else {
                  var yt = E(Y);
                  yt !== null && Sl(
                    Z,
                    yt.startTime - D
                  ), M = !1;
                }
              }
              break l;
            } finally {
              d = null, x = H, X = !1;
            }
            M = void 0;
          }
        } finally {
          M ? il() : U = !1;
        }
      }
    }
    var il;
    if (typeof dl == "function")
      il = function() {
        dl(pl);
      };
    else if (typeof MessageChannel < "u") {
      var El = new MessageChannel(), Al = El.port2;
      El.port1.onmessage = pl, il = function() {
        Al.postMessage(null);
      };
    } else
      il = function() {
        T(pl, 0);
      };
    function Sl(D, M) {
      A = T(function() {
        D(r.unstable_now());
      }, M);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, r.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : B = 0 < D ? Math.floor(1e3 / D) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_next = function(D) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var M = 3;
          break;
        default:
          M = x;
      }
      var H = x;
      x = M;
      try {
        return D();
      } finally {
        x = H;
      }
    }, r.unstable_requestPaint = function() {
      ll = !0;
    }, r.unstable_runWithPriority = function(D, M) {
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
      var H = x;
      x = D;
      try {
        return M();
      } finally {
        x = H;
      }
    }, r.unstable_scheduleCallback = function(D, M, H) {
      var el = r.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? el + H : el) : H = el, D) {
        case 1:
          var sl = -1;
          break;
        case 2:
          sl = 250;
          break;
        case 5:
          sl = 1073741823;
          break;
        case 4:
          sl = 1e4;
          break;
        default:
          sl = 5e3;
      }
      return sl = H + sl, D = {
        id: O++,
        callback: M,
        priorityLevel: D,
        startTime: H,
        expirationTime: sl,
        sortIndex: -1
      }, H > el ? (D.sortIndex = H, z(Y, D), E(G) === null && D === E(Y) && (nl ? (K(A), A = -1) : nl = !0, Sl(Z, H - el))) : (D.sortIndex = sl, z(G, D), P || X || (P = !0, U || (U = !0, il()))), D;
    }, r.unstable_shouldYield = gl, r.unstable_wrapCallback = function(D) {
      var M = x;
      return function() {
        var H = x;
        x = M;
        try {
          return D.apply(this, arguments);
        } finally {
          x = H;
        }
      };
    };
  })(As)), As;
}
var rm;
function Oy() {
  return rm || (rm = 1, Os.exports = zy()), Os.exports;
}
var _s = { exports: {} }, ut = {};
var dm;
function Ay() {
  if (dm) return ut;
  dm = 1;
  var r = Us();
  function z(O) {
    var d = "https://react.dev/errors/" + O;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        d += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + O + "; visit " + d + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var s = {
    d: {
      f: E,
      r: function() {
        throw Error(z(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, C = /* @__PURE__ */ Symbol.for("react.portal"), q = /* @__PURE__ */ Symbol.for("react.recoverable"), V = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function w(O, d, x) {
    var X = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: C,
      key: X == null ? null : X === V ? V : "" + X,
      children: O,
      containerInfo: d,
      implementation: x
    };
  }
  var G = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Y(O, d) {
    if (O === "font") return "";
    if (typeof d == "string")
      return d === "use-credentials" ? d : "";
  }
  return ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, ut.browser = function(O) {
    return { $$typeof: q, _reason: O };
  }, ut.createPortal = function(O, d) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!d || d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11)
      throw Error(z(299));
    return w(O, d, null, x);
  }, ut.flushSync = function(O) {
    var d = G.T, x = s.p;
    try {
      if (G.T = null, s.p = 2, O) return O();
    } finally {
      G.T = d, s.p = x, s.d.f();
    }
  }, ut.preconnect = function(O, d) {
    typeof O == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, s.d.C(O, d));
  }, ut.prefetchDNS = function(O) {
    typeof O == "string" && s.d.D(O);
  }, ut.preinit = function(O, d) {
    if (typeof O == "string" && d && typeof d.as == "string") {
      var x = d.as, X = Y(x, d.crossOrigin), P = typeof d.integrity == "string" ? d.integrity : void 0, nl = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      x === "style" ? s.d.S(
        O,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: X,
          integrity: P,
          fetchPriority: nl
        }
      ) : x === "script" && s.d.X(O, {
        crossOrigin: X,
        integrity: P,
        fetchPriority: nl,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0
      });
    }
  }, ut.preinitModule = function(O, d) {
    if (typeof O == "string")
      if (typeof d == "object" && d !== null) {
        if (d.as == null || d.as === "script") {
          var x = Y(
            d.as,
            d.crossOrigin
          );
          s.d.M(O, {
            crossOrigin: x,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
            nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
          });
        }
      } else d == null && s.d.M(O);
  }, ut.preload = function(O, d) {
    if (typeof O == "string" && typeof d == "object" && d !== null && typeof d.as == "string") {
      var x = d.as, X = Y(x, d.crossOrigin);
      s.d.L(O, x, {
        crossOrigin: X,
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
  }, ut.preloadModule = function(O, d) {
    if (typeof O == "string")
      if (d) {
        var x = Y(d.as, d.crossOrigin);
        s.d.m(O, {
          as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
          crossOrigin: x,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          nonce: typeof d.nonce == "string" ? d.nonce : void 0,
          fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
        });
      } else s.d.m(O);
  }, ut.requestFormReset = function(O) {
    s.d.r(O);
  }, ut.unstable_batchedUpdates = function(O, d) {
    return O(d);
  }, ut.useFormState = function(O, d, x) {
    return G.H.useFormState(O, d, x);
  }, ut.useFormStatus = function() {
    return G.H.useHostTransitionStatus();
  }, ut.version = "19.3.1", ut;
}
var hm;
function pm() {
  if (hm) return _s.exports;
  hm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (z) {
        console.error(z);
      }
  }
  return r(), _s.exports = Ay(), _s.exports;
}
var mm;
function _y() {
  if (mm) return nn;
  mm = 1;
  var r = Oy(), z = Us(), E = pm();
  function s(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function C(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function q(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function V(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function w(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function G(l) {
    if (q(l) !== l)
      throw Error(s(188));
  }
  function Y(l) {
    var t = l.alternate;
    if (!t) {
      if (t = q(l), t === null) throw Error(s(188));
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
          if (n === e) return G(u), l;
          if (n === a) return G(u), t;
          n = n.sibling;
        }
        throw Error(s(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, f = u.child; f; ) {
          if (f === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            i = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              i = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (e.alternate !== a) throw Error(s(190));
    }
    if (e.tag !== 3) throw Error(s(188));
    return e.stateNode.current === e ? l : t;
  }
  function O(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = O(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function d(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && d(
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
  function x(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function X(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function P(l) {
    var t = [null, null], e = x(l);
    return e === null || nl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function nl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && nl(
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
  function ll(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var T = null, K = null;
  function dl(l, t, e) {
    return l === e ? !0 : l === t ? (T = l, !0) : !1;
  }
  function Q(l, t, e) {
    return l === e ? (K = l, !1) : l === t ? (K !== null && (T = l), !0) : !1;
  }
  function Z(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function U(l, t, e) {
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
  var A = Object.assign, B = /* @__PURE__ */ Symbol.for("react.element"), ol = /* @__PURE__ */ Symbol.for("react.transitional.element"), gl = /* @__PURE__ */ Symbol.for("react.portal"), pl = /* @__PURE__ */ Symbol.for("react.fragment"), il = /* @__PURE__ */ Symbol.for("react.strict_mode"), El = /* @__PURE__ */ Symbol.for("react.profiler"), Al = /* @__PURE__ */ Symbol.for("react.consumer"), Sl = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), M = /* @__PURE__ */ Symbol.for("react.suspense"), H = /* @__PURE__ */ Symbol.for("react.suspense_list"), el = /* @__PURE__ */ Symbol.for("react.memo"), sl = /* @__PURE__ */ Symbol.for("react.lazy"), yt = /* @__PURE__ */ Symbol.for("react.activity"), gt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), _t = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), k = Symbol.iterator;
  function I(l) {
    return l === null || typeof l != "object" ? null : (l = k && l[k] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var Tl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function xl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === Tl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case pl:
        return "Fragment";
      case El:
        return "Profiler";
      case il:
        return "StrictMode";
      case M:
        return "Suspense";
      case H:
        return "SuspenseList";
      case yt:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case gl:
          return "Portal";
        case Sl:
          return l.displayName || "Context";
        case Al:
          return (l._context.displayName || "Context") + ".Consumer";
        case D:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case el:
          return t = l.displayName || null, t !== null ? t : xl(l.type) || "Memo";
        case sl:
          t = l._payload, l = l._init;
          try {
            return xl(l(t));
          } catch {
          }
      }
    return null;
  }
  var Nl = Array.isArray, F = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, al = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Li = [], Sa = -1;
  function wt(l) {
    return { current: l };
  }
  function kl(l) {
    0 > Sa || (l.current = Li[Sa], Li[Sa] = null, Sa--);
  }
  function Ul(l, t) {
    Sa++, Li[Sa] = l.current, l.current = t;
  }
  var Kt = wt(null), ou = wt(null), Te = wt(null), sn = wt(null);
  function on(l, t) {
    switch (Ul(Te, t), Ul(ou, l), Ul(Kt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? vh(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = vh(t), l = yh(t, l);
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
    kl(Kt), Ul(Kt, l);
  }
  function ba() {
    kl(Kt), kl(ou), kl(Te);
  }
  function Vi(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, Ul(sn, l)), t = Kt.current;
    var e = yh(t, l.type);
    t !== e && (Ul(ou, l), Ul(Kt, e));
  }
  function rn(l) {
    ou.current === l && (kl(Kt), kl(ou)), sn.current === l && (kl(sn), iu._currentValue = ue);
  }
  var Zi, Hs;
  function pe(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", Hs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + Hs;
  }
  var wi = !1;
  function Ki(l, t) {
    if (!l || wi) return "";
    wi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var N = function() {
                throw Error();
              };
              if (Object.defineProperty(N.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(N, []);
                } catch (R) {
                  var v = R;
                }
                Reflect.construct(l, [], N);
              } else {
                try {
                  N.call();
                } catch (R) {
                  v = R;
                }
                N = !1;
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
                  }), N = !0, new l();
                } finally {
                  N && (b !== void 0 ? Object.defineProperty(l.prototype, "props", b) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (R) {
                v = R;
              }
              (N = l()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (R) {
            if (R && v && typeof R.stack == "string")
              return [R.stack, v.stack];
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
      var n = a.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var o = i.split(`
`), g = f.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < g.length && !g[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === g.length)
          for (a = o.length - 1, u = g.length - 1; 1 <= a && 0 <= u && o[a] !== g[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== g[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== g[u]) {
                  var p = `
` + o[a].replace(" at new ", " at ");
                  return l.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", l.displayName)), p;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      wi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? pe(e) : "";
  }
  function Nm(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return pe(l.type);
      case 16:
        return pe("Lazy");
      case 13:
        return l.child !== t && t !== null ? pe("Suspense Fallback") : pe("Suspense");
      case 19:
        return pe("SuspenseList");
      case 0:
      case 15:
        return Ki(l.type, !1);
      case 11:
        return Ki(l.type.render, !1);
      case 1:
        return Ki(l.type, !0);
      case 31:
        return pe("Activity");
      case 30:
        return pe("ViewTransition");
      default:
        return "";
    }
  }
  function Bs(l) {
    try {
      var t = "", e = null;
      do
        t += Nm(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Ji = Object.prototype.hasOwnProperty, Fi = r.unstable_scheduleCallback, Wi = r.unstable_cancelCallback, zm = r.unstable_shouldYield, Om = r.unstable_requestPaint, St = r.unstable_now, Am = r.unstable_getCurrentPriorityLevel, qs = r.unstable_ImmediatePriority, Ys = r.unstable_UserBlockingPriority, dn = r.unstable_NormalPriority, _m = r.unstable_LowPriority, Gs = r.unstable_IdlePriority, Mm = r.log, Cm = r.unstable_setDisableYieldValue, ru = null, bt = null;
  function Ee(l) {
    if (typeof Mm == "function" && Cm(l), bt && typeof bt.setStrictMode == "function")
      try {
        bt.setStrictMode(ru, l);
      } catch {
      }
  }
  var Tt = Math.clz32 ? Math.clz32 : Um, Dm = Math.log, Rm = Math.LN2;
  function Um(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Dm(l) / Rm | 0) | 0;
  }
  var hn = 256, mn = 262144, vn = 4194304;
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
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = We(a) : (i &= f, i !== 0 ? u = We(i) : e || (e = f & ~l, e !== 0 && (u = We(e))))) : (f = a & ~n, f !== 0 ? u = We(f) : i !== 0 ? u = We(i) : e || (e = a & ~l, e !== 0 && (u = We(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function du(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Qs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - Tt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function Hm(l, t) {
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
  function Xs() {
    var l = vn;
    return vn <<= 1, (vn & 62914560) === 0 && (vn = 4194304), l;
  }
  function $i(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function hu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Bm(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, o = l.expirationTimes, g = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var p = 31 - Tt(e), N = 1 << p;
      f[p] = 0, o[p] = -1;
      var v = g[p];
      if (v !== null)
        for (g[p] = null, p = 0; p < v.length; p++) {
          var b = v[p];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~N;
    }
    a !== 0 && Ls(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ls(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - Tt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Vs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - Tt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Zs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : ki(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function ki(l) {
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
  function Ii(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ws() {
    var l = al.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ph(l.type));
  }
  function Ks(l, t) {
    var e = al.p;
    try {
      return al.p = l, t();
    } finally {
      al.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), Il = "__reactFiber$" + ne, ot = "__reactProps$" + ne, Ta = "__reactContainer$" + ne, Js = "__reactEvents$" + ne, qm = "__reactListeners$" + ne, Ym = "__reactHandles$" + ne, Fs = "__reactResources$" + ne, mu = "__reactMarker$" + ne, gn = "__reactLoad$" + ne;
  function Sn(l) {
    delete l[Il], delete l[ot], delete l[qm], delete l[Ym];
  }
  function $e(l) {
    var t;
    if (t = l[Il]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Il]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Rh(l); l !== null; ) {
            if (e = l[Il]) return e;
            l = Rh(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function pa(l) {
    if (l = l[Il] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function vu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(s(33));
  }
  function Ea(l) {
    var t = l[Fs];
    return t || (t = l[Fs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Jl(l) {
    l[mu] = !0;
  }
  function Ws(l) {
    l[gn] = void 0;
  }
  var $s = /* @__PURE__ */ new Set(), ks = {};
  function ke(l, t) {
    xa(l, t), xa(l + "Capture", t);
  }
  function xa(l, t) {
    for (ks[l] = t, l = 0; l < t.length; l++)
      $s.add(t[l]);
  }
  var Gm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Is = {}, Ps = {};
  function Qm(l) {
    return Ji.call(Ps, l) ? !0 : Ji.call(Is, l) ? !1 : Gm.test(l) ? Ps[l] = !0 : (Is[l] = !0, !1);
  }
  var jl = !1;
  function lo() {
    var l = jl;
    return jl = !1, l;
  }
  function bn(l, t, e) {
    if (Qm(t))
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
  function ie(l, t, e, a) {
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
  function pt(l) {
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
  function Xm(l, t, e) {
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
  function Pi(l) {
    if (!l._valueTracker) {
      var t = to(l) ? "checked" : "value";
      l._valueTracker = Xm(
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
  var Lm = /[\n"\\]/g;
  function Mt(l) {
    return l.replace(
      Lm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function lc(l, t, e, a, u, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + pt(t)) : l.value !== "" + pt(t) && (l.value = "" + pt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? tc(l, pt(l.value)) : tc(l, pt(t)) : e != null ? tc(l, pt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + pt(f) : l.removeAttribute("name");
  }
  function ao(l, t, e, a, u, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Pi(l);
        return;
      }
      e = e != null ? "" + pt(e) : "", t = t != null ? "" + pt(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Pi(l);
  }
  function tc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function ja(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + pt(e), t = null, u = 0; u < l.length; u++) {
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
    if (t != null && (t = "" + pt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + pt(e) : "";
  }
  function no(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(s(92));
        if (Nl(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = pt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Pi(l);
  }
  function Na(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Vm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function io(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Vm.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function co(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", jl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (io(l, u, a), jl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && io(l, n, t[n]);
  }
  function ec(l) {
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
  var Zm = /* @__PURE__ */ new Map([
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
  ]), wm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function pn(l) {
    return wm.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Jt() {
  }
  var ac = null;
  function uc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var za = null, Oa = null;
  function fo(l) {
    var t = pa(l);
    if (t && (l = t.stateNode)) {
      var e = l[ot] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (lc(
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
              'input[name="' + Mt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[ot] || null;
                if (!u) throw Error(s(90));
                lc(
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
          t = e.value, t != null && ja(l, !!e.multiple, t, !1);
      }
    }
  }
  var nc = !1;
  function so(l, t, e) {
    if (nc) return l(t, e);
    nc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (nc = !1, (za !== null || Oa !== null) && (pi(), za && (t = za, l = Oa, Oa = za = null, fo(t), l)))
        for (t = 0; t < l.length; t++) fo(l[t]);
    }
  }
  function yu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[ot] || null;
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
        s(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ic = !1;
  if (ce)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          ic = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      ic = !1;
    }
  var xe = null, cc = null, En = null;
  function oo() {
    if (En) return En;
    var l, t = cc, e = t.length, a, u = "value" in xe ? xe.value : xe.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return En = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function xn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function jn() {
    return !0;
  }
  function ro() {
    return !1;
  }
  function it(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? jn : ro, this.isPropagationStopped = ro, this;
    }
    return A(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = jn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = jn);
      },
      persist: function() {
      },
      isPersistent: jn
    }), t;
  }
  var je = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = it(je), Su = A({}, je, { view: 0, detail: 0 }), Km = it(Su), fc, sc, bu, zn = A({}, Su, {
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
    getModifierState: rc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (fc = l.screenX - bu.screenX, sc = l.screenY - bu.screenY) : sc = fc = 0, bu = l), fc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : sc;
    }
  }), ho = it(zn), Jm = A({}, zn, { dataTransfer: 0 }), Fm = it(Jm), Wm = A({}, Su, { relatedTarget: 0 }), oc = it(Wm), $m = A({}, je, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), km = it($m), Im = A({}, je, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Pm = it(Im), l0 = A({}, je, { data: 0 }), mo = it(l0), t0 = {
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
  }, e0 = {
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
  }, a0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function u0(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = a0[l]) ? !!t[l] : !1;
  }
  function rc() {
    return u0;
  }
  var n0 = A({}, Su, {
    key: function(l) {
      if (l.key) {
        var t = t0[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = xn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? e0[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rc,
    charCode: function(l) {
      return l.type === "keypress" ? xn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? xn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), i0 = it(n0), c0 = A({}, zn, {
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
  }), vo = it(c0), f0 = A({}, je, { submitter: 0 }), s0 = it(f0), o0 = A({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rc
  }), r0 = it(o0), d0 = A({}, je, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), h0 = it(d0), m0 = A({}, zn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), v0 = it(m0), y0 = A({}, je, {
    newState: 0,
    oldState: 0,
    source: 0
  }), g0 = it(y0), S0 = [9, 13, 27, 32], dc = ce && "CompositionEvent" in window, Tu = null;
  ce && "documentMode" in document && (Tu = document.documentMode);
  var b0 = ce && "TextEvent" in window && !Tu, yo = ce && (!dc || Tu && 8 < Tu && 11 >= Tu), go = " ", So = !1;
  function bo(l, t) {
    switch (l) {
      case "keyup":
        return S0.indexOf(t.keyCode) !== -1;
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
  var Aa = !1;
  function T0(l, t) {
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
  function p0(l, t) {
    if (Aa)
      return l === "compositionend" || !dc && bo(l, t) ? (l = oo(), En = cc = xe = null, Aa = !1, l) : null;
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
  var E0 = {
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
  function po(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!E0[l.type] : t === "textarea";
  }
  function Eo(l, t, e, a) {
    za ? Oa ? Oa.push(a) : Oa = [a] : za = a, t = Oi(t, "onChange"), 0 < t.length && (e = new Nn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var pu = null, Eu = null;
  function x0(l) {
    sh(l, 0);
  }
  function On(l) {
    var t = vu(l);
    if (eo(t)) return l;
  }
  function xo(l, t) {
    if (l === "change") return t;
  }
  var jo = !1;
  if (ce) {
    var hc;
    if (ce) {
      var mc = "oninput" in document;
      if (!mc) {
        var No = document.createElement("div");
        No.setAttribute("oninput", "return;"), mc = typeof No.oninput == "function";
      }
      hc = mc;
    } else hc = !1;
    jo = hc && (!document.documentMode || 9 < document.documentMode);
  }
  function zo() {
    pu && (pu.detachEvent("onpropertychange", Oo), Eu = pu = null);
  }
  function Oo(l) {
    if (l.propertyName === "value" && On(Eu)) {
      var t = [];
      Eo(
        t,
        Eu,
        l,
        uc(l)
      ), so(x0, t);
    }
  }
  function j0(l, t, e) {
    l === "focusin" ? (zo(), pu = t, Eu = e, pu.attachEvent("onpropertychange", Oo)) : l === "focusout" && zo();
  }
  function N0(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(Eu);
  }
  function z0(l, t) {
    if (l === "click") return On(t);
  }
  function O0(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function A0(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Et = typeof Object.is == "function" ? Object.is : A0;
  function xu(l, t) {
    if (Et(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Ji.call(t, u) || !Et(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function vc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Ao(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function _o(l, t) {
    var e = Ao(l);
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
      e = Ao(e);
    }
  }
  function Mo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Co(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = vc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = vc(l.document);
    }
    return t;
  }
  function yc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var _0 = ce && "documentMode" in document && 11 >= document.documentMode, _a = null, gc = null, ju = null, Sc = !1;
  function Do(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Sc || _a == null || _a !== vc(a) || (a = _a, "selectionStart" in a && yc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ju && xu(ju, a) || (ju = a, a = Oi(gc, "onSelect"), 0 < a.length && (t = new Nn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = _a)));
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
  }, bc = {}, Ro = {};
  ce && (Ro = document.createElement("div").style, "AnimationEvent" in window || (delete Ma.animationend.animation, delete Ma.animationiteration.animation, delete Ma.animationstart.animation), "TransitionEvent" in window || delete Ma.transitionend.transition);
  function Pe(l) {
    if (bc[l]) return bc[l];
    if (!Ma[l]) return l;
    var t = Ma[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Ro)
        return bc[l] = t[e];
    return l;
  }
  var Uo = Pe("animationend"), Ho = Pe("animationiteration"), Bo = Pe("animationstart"), M0 = Pe("transitionrun"), C0 = Pe("transitionstart"), D0 = Pe("transitioncancel"), qo = Pe("transitionend"), Yo = /* @__PURE__ */ new Map(), Tc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Tc.push("scrollEnd");
  function Gt(l, t) {
    Yo.set(l, t), ke(t, [l]);
  }
  var R0 = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Vt.identifierPrefix;
    var e = R0++;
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
  function se(l, t) {
    return l = Go(l), t = Go(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var An = typeof reportError == "function" ? reportError : function(l) {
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
  }, Ct = [], Ca = 0, pc = 0;
  function _n() {
    for (var l = Ca, t = pc = Ca = 0; t < l; ) {
      var e = Ct[t];
      Ct[t++] = null;
      var a = Ct[t];
      Ct[t++] = null;
      var u = Ct[t];
      Ct[t++] = null;
      var n = Ct[t];
      if (Ct[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Qo(e, u, n);
    }
  }
  function Mn(l, t, e, a) {
    Ct[Ca++] = l, Ct[Ca++] = t, Ct[Ca++] = e, Ct[Ca++] = a, pc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ec(l, t, e, a) {
    return Mn(l, t, e, a), Cn(l);
  }
  function la(l, t) {
    return Mn(l, null, null, t), Cn(l);
  }
  function Qo(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - Tt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Ku)
      throw Ku = 0, Ti = null, Error(s(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Da = {};
  function U0(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rt(l, t, e, a) {
    return new U0(l, t, e, a);
  }
  function xc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = rt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Xo(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Dn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") xc(a) && (i = 1);
    else if (typeof a == "string")
      i = fy(
        l,
        e,
        Kt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case yt:
          return l = rt(31, e, t, u), l.elementType = yt, l.lanes = n, l;
        case pl:
          return ta(e.children, u, n, t);
        case il:
          i = 8, u |= 24;
          break;
        case El:
          return l = rt(12, e, t, u | 2), l.elementType = El, l.lanes = n, l;
        case M:
          return l = rt(13, e, t, u), l.elementType = M, l.lanes = n, l;
        case H:
          return l = rt(19, e, t, u), l.elementType = H, l.lanes = n, l;
        case gt:
        case m:
          return l = u | 32, l = rt(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Sl:
                i = 10;
                break l;
              case Al:
                i = 9;
                break l;
              case D:
                i = 11;
                break l;
              case el:
                i = 14;
                break l;
              case sl:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            s(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = rt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ta(l, t, e, a) {
    return l = rt(7, l, a, t), l.lanes = e, l;
  }
  function jc(l, t, e) {
    return l = rt(6, l, null, t), l.lanes = e, l;
  }
  function Lo(l) {
    var t = rt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Nc(l, t, e) {
    return t = rt(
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
  function Dt(l, t) {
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
  var Ra = [], Ua = 0, Rn = null, Nu = 0, Rt = [], Ut = 0, Ne = null, Ft = 1, Wt = "";
  function re(l, t) {
    Ra[Ua++] = Nu, Ra[Ua++] = Rn, Rn = l, Nu = t;
  }
  function Zo(l, t, e) {
    Rt[Ut++] = Ft, Rt[Ut++] = Wt, Rt[Ut++] = Ne, Ne = l;
    var a = Ft;
    l = Wt;
    var u = 32 - Tt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - Tt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Ft = 1 << 32 - Tt(t) + u | e << u | a, Wt = n + l;
    } else
      Ft = 1 << n | e << u | a, Wt = l;
  }
  function Un(l) {
    l.return !== null && (re(l, 1), Zo(l, 1, 0));
  }
  function zc(l) {
    for (; l === Rn; )
      Rn = Ra[--Ua], Ra[Ua] = null, Nu = Ra[--Ua], Ra[Ua] = null;
    for (; l === Ne; )
      Ne = Rt[--Ut], Rt[Ut] = null, Wt = Rt[--Ut], Rt[Ut] = null, Ft = Rt[--Ut], Rt[Ut] = null;
  }
  function wo(l, t) {
    Rt[Ut++] = Ft, Rt[Ut++] = Wt, Rt[Ut++] = Ne, Ft = t.id, Wt = t.overflow, Ne = l;
  }
  var Fl = null, Hl = null, rl = !1, ze = null, Ht = !1, Oc = Error(s(519));
  function Oe(l) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw zu(Dt(t, l)), Oc;
  }
  function Ko(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Il] = l, t[ot] = a, e) {
      case "dialog":
        ml("cancel", t), ml("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ml("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fu.length; e++)
          ml(Fu[e], t);
        break;
      case "source":
        ml("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ml("error", t), ml("load", t);
        break;
      case "details":
        ml("toggle", t);
        break;
      case "input":
        ml("invalid", t), ao(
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
        ml("invalid", t);
        break;
      case "textarea":
        ml("invalid", t), no(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || hh(t.textContent, e) ? (a.popover != null && (ml("beforetoggle", t), ml("toggle", t)), a.onScroll != null && ml("scroll", t), a.onScrollEnd != null && ml("scrollend", t), a.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Oe(l, !0);
  }
  function Hn(l) {
    for (Fl = l.return; Fl; )
      switch (Fl.tag) {
        case 5:
        case 31:
        case 13:
          Ht = !1;
          return;
        case 27:
        case 3:
          Ht = !0;
          return;
        default:
          Fl = Fl.return;
      }
  }
  function Ha(l) {
    if (l !== Fl) return !1;
    if (!rl) return Hn(l), rl = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || us(l.type, l.memoizedProps)), e = !e), e && Hl && Oe(l), Hn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(317));
      Hl = Dh(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(317));
      Hl = Dh(l);
    } else
      t === 27 ? (t = Hl, Ve(l.type) ? (l = hs, hs = null, Hl = l) : Hl = t) : Hl = Fl ? qt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    Hl = Fl = null, rl = !1;
  }
  function Ac() {
    var l = ze;
    return l !== null && (mt === null ? mt = l : mt.push.apply(
      mt,
      l
    ), ze = null), l;
  }
  function zu(l) {
    ze === null ? ze = [l] : ze.push(l);
  }
  var _c = wt(null), aa = null, de = null;
  function Ae(l, t, e) {
    Ul(_c, t._currentValue), t._currentValue = e;
  }
  function he(l) {
    l._currentValue = _c.current, kl(_c);
  }
  function Bn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Mc(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var o = 0; o < t.length; o++)
            if (f.context === t[o]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Bn(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(s(341));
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
        if (i === null) throw Error(s(387));
        if (i = i.memoizedProps, i !== null) {
          var f = u.type;
          Et(u.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === sn.current) {
        if (i = u.alternate, i === null) throw Error(s(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(iu) : l = [iu]);
      }
      u = u.return;
    }
    return l !== null && Mc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!Et(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function na(l) {
    aa = l, de = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Pl(l) {
    return Jo(aa, l);
  }
  function Yn(l, t) {
    return aa === null && na(l), Jo(l, t);
  }
  function Jo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(s(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
    return e;
  }
  var H0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, B0 = r.unstable_scheduleCallback, q0 = r.unstable_NormalPriority, Ll = {
    $$typeof: Sl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Cc() {
    return {
      controller: new H0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ou(l) {
    l.refCount--, l.refCount === 0 && B0(q0, function() {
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
  var Au = null;
  function Y0(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var _u = null, Dc = 0, ia = 0, Ba = null;
  function G0(l, t) {
    if (_u === null) {
      var e = _u = [];
      Dc = 0, ia = Wf(), Ba = {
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
    if (--Dc === 0 && (Au = null, _u !== null)) {
      Ba !== null && (Ba.status = "fulfilled");
      var l = _u;
      _u = null, ia = 0, Ba = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Q0(l, t) {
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
  var $o = F.S;
  F.S = function(l, t) {
    if (Ld = St(), typeof t == "object" && t !== null && typeof t.then == "function" && G0(l, t), Au !== null)
      for (var e = lu; e !== null; )
        Fo(e, Au), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = lu; a !== null; )
        Fo(a, e), a = a.next;
      if (ia !== 0) {
        a = Au, a === null && (a = Au = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    $o !== null && $o(l, t);
  };
  var ca = wt(null);
  function Rc() {
    var l = ca.current;
    return l !== null ? l : Rl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? Ul(ca, ca.current) : Ul(ca, t.pool);
  }
  function ko() {
    var l = Rc();
    return l === null ? null : { parent: Ll._currentValue, pool: l };
  }
  var qa = Error(s(460)), Uc = Error(s(474)), Qn = Error(s(542)), Xn = { then: function() {
  } };
  function Io(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Po(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Jt, Jt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, tr(l), l === void 0 && !("reason" in t) ? Error(s(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (l = Rl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(s(482));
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
    if (sa === null) throw Error(s(459));
    var l = sa;
    return sa = null, l;
  }
  function tr(l) {
    if (l === qa || l === Qn)
      throw Error(s(483));
  }
  var Ya = null, Mu = 0;
  function Ln(l) {
    var t = Mu;
    return Mu += 1, Ya === null && (Ya = []), Po(Ya, l, t);
  }
  function _e(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === B ? Error(s(525)) : (l = Object.prototype.toString.call(t), Error(
      s(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function er(l) {
    function t(y, h) {
      if (l) {
        var S = y.deletions;
        S === null ? (y.deletions = [h], y.flags |= 16) : S.push(h);
      }
    }
    function e(y, h) {
      if (!l) return null;
      for (; h !== null; )
        t(y, h), h = h.sibling;
      return null;
    }
    function a(y) {
      for (var h = /* @__PURE__ */ new Map(); y !== null; )
        y.key === null ? h.set(y.index, y) : h.set(y.key, y), y = y.sibling;
      return h;
    }
    function u(y, h) {
      return y = oe(y, h), y.index = 0, y.sibling = null, y;
    }
    function n(y, h, S) {
      return y.index = S, l ? (S = y.alternate, S !== null ? (S = S.index, S < h ? (y.flags |= 2, h) : S) : (y.flags |= 134217730, h)) : (y.flags |= 1048576, h);
    }
    function i(y) {
      return l && y.alternate === null && (y.flags |= 134217730), y;
    }
    function f(y, h, S, j) {
      return h === null || h.tag !== 6 ? (h = jc(S, y.mode, j), h.return = y, h) : (h = u(h, S), h.return = y, h);
    }
    function o(y, h, S, j) {
      var L = S.type;
      return L === pl ? (y = p(
        y,
        h,
        S.props.children,
        j,
        S.key
      ), _e(y, S), y) : h !== null && (h.elementType === L || typeof L == "object" && L !== null && L.$$typeof === sl && fa(L) === h.type) ? (h = u(h, S.props), _e(h, S), h.return = y, h) : (h = Dn(
        S.type,
        S.key,
        S.props,
        null,
        y.mode,
        j
      ), _e(h, S), h.return = y, h);
    }
    function g(y, h, S, j) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== S.containerInfo || h.stateNode.implementation !== S.implementation ? (h = Nc(S, y.mode, j), h.return = y, h) : (h = u(h, S.children || []), h.return = y, h);
    }
    function p(y, h, S, j, L) {
      return h === null || h.tag !== 7 ? (h = ta(
        S,
        y.mode,
        j,
        L
      ), h.return = y, h) : (h = u(h, S), h.return = y, h);
    }
    function N(y, h, S) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = jc(
          "" + h,
          y.mode,
          S
        ), h.return = y, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case ol:
            return S = Dn(
              h.type,
              h.key,
              h.props,
              null,
              y.mode,
              S
            ), _e(S, h), S.return = y, S;
          case gl:
            return h = Nc(
              h,
              y.mode,
              S
            ), h.return = y, h;
          case sl:
            return h = fa(h), N(y, h, S);
        }
        if (Nl(h) || I(h))
          return h = ta(
            h,
            y.mode,
            S,
            null
          ), h.return = y, h;
        if (typeof h.then == "function")
          return N(y, Ln(h), S);
        if (h.$$typeof === Sl)
          return N(
            y,
            Yn(y, h),
            S
          );
        Vn(y, h);
      }
      return null;
    }
    function v(y, h, S, j) {
      var L = h !== null ? h.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return L !== null ? null : f(y, h, "" + S, j);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ol:
            return S.key === L ? o(y, h, S, j) : null;
          case gl:
            return S.key === L ? g(y, h, S, j) : null;
          case sl:
            return S = fa(S), v(y, h, S, j);
        }
        if (Nl(S) || I(S))
          return L !== null ? null : p(y, h, S, j, null);
        if (typeof S.then == "function")
          return v(
            y,
            h,
            Ln(S),
            j
          );
        if (S.$$typeof === Sl)
          return v(
            y,
            h,
            Yn(y, S),
            j
          );
        Vn(y, S);
      }
      return null;
    }
    function b(y, h, S, j, L) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return y = y.get(S) || null, f(h, y, "" + j, L);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case ol:
            return y = y.get(
              j.key === null ? S : j.key
            ) || null, o(h, y, j, L);
          case gl:
            return y = y.get(
              j.key === null ? S : j.key
            ) || null, g(h, y, j, L);
          case sl:
            return j = fa(j), b(
              y,
              h,
              S,
              j,
              L
            );
        }
        if (Nl(j) || I(j))
          return y = y.get(S) || null, p(h, y, j, L, null);
        if (typeof j.then == "function")
          return b(
            y,
            h,
            S,
            Ln(j),
            L
          );
        if (j.$$typeof === Sl)
          return b(
            y,
            h,
            S,
            Yn(h, j),
            L
          );
        Vn(h, j);
      }
      return null;
    }
    function R(y, h, S, j) {
      for (var L = null, yl = null, W = h, tl = h = 0, wl = null; W !== null && tl < S.length; tl++) {
        W.index > tl ? (wl = W, W = null) : wl = W.sibling;
        var bl = v(
          y,
          W,
          S[tl],
          j
        );
        if (bl === null) {
          W === null && (W = wl);
          break;
        }
        l && W && bl.alternate === null && t(y, W), h = n(bl, h, tl), yl === null ? L = bl : yl.sibling = bl, yl = bl, W = wl;
      }
      if (tl === S.length)
        return e(y, W), rl && re(y, tl), L;
      if (W === null) {
        for (; tl < S.length; tl++)
          W = N(y, S[tl], j), W !== null && (h = n(
            W,
            h,
            tl
          ), yl === null ? L = W : yl.sibling = W, yl = W);
        return rl && re(y, tl), L;
      }
      for (W = a(W); tl < S.length; tl++)
        wl = b(
          W,
          y,
          tl,
          S[tl],
          j
        ), wl !== null && (l && (bl = wl.alternate, bl !== null && W.delete(bl.key === null ? tl : bl.key)), h = n(
          wl,
          h,
          tl
        ), yl === null ? L = wl : yl.sibling = wl, yl = wl);
      return l && W.forEach(function(Fe) {
        return t(y, Fe);
      }), rl && re(y, tl), L;
    }
    function J(y, h, S, j) {
      if (S == null) throw Error(s(151));
      for (var L = null, yl = null, W = h, tl = h = 0, wl = null, bl = S.next(); W !== null && !bl.done; tl++, bl = S.next()) {
        W.index > tl ? (wl = W, W = null) : wl = W.sibling;
        var Fe = v(y, W, bl.value, j);
        if (Fe === null) {
          W === null && (W = wl);
          break;
        }
        l && W && Fe.alternate === null && t(y, W), h = n(Fe, h, tl), yl === null ? L = Fe : yl.sibling = Fe, yl = Fe, W = wl;
      }
      if (bl.done)
        return e(y, W), rl && re(y, tl), L;
      if (W === null) {
        for (; !bl.done; tl++, bl = S.next())
          bl = N(y, bl.value, j), bl !== null && (h = n(bl, h, tl), yl === null ? L = bl : yl.sibling = bl, yl = bl);
        return rl && re(y, tl), L;
      }
      for (W = a(W); !bl.done; tl++, bl = S.next())
        bl = b(W, y, tl, bl.value, j), bl !== null && (l && (wl = bl.alternate, wl !== null && W.delete(
          wl.key === null ? tl : wl.key
        )), h = n(bl, h, tl), yl === null ? L = bl : yl.sibling = bl, yl = bl);
      return l && W.forEach(function(Ty) {
        return t(y, Ty);
      }), rl && re(y, tl), L;
    }
    function fl(y, h, S, j) {
      if (typeof S == "object" && S !== null && S.type === pl && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ol:
            l: {
              for (var L = S.key; h !== null; ) {
                if (h.key === L) {
                  if (L = S.type, L === pl) {
                    if (h.tag === 7) {
                      e(
                        y,
                        h.sibling
                      ), j = u(
                        h,
                        S.props.children
                      ), _e(j, S), j.return = y, y = j;
                      break l;
                    }
                  } else if (h.elementType === L || typeof L == "object" && L !== null && L.$$typeof === sl && fa(L) === h.type) {
                    e(
                      y,
                      h.sibling
                    ), j = u(h, S.props), _e(j, S), j.return = y, y = j;
                    break l;
                  }
                  e(y, h);
                  break;
                } else t(y, h);
                h = h.sibling;
              }
              S.type === pl ? (j = ta(
                S.props.children,
                y.mode,
                j,
                S.key
              ), _e(j, S), j.return = y, y = j) : (j = Dn(
                S.type,
                S.key,
                S.props,
                null,
                y.mode,
                j
              ), _e(j, S), j.return = y, y = j);
            }
            return i(y);
          case gl:
            l: {
              for (L = S.key; h !== null; ) {
                if (h.key === L)
                  if (h.tag === 4 && h.stateNode.containerInfo === S.containerInfo && h.stateNode.implementation === S.implementation) {
                    e(
                      y,
                      h.sibling
                    ), j = u(h, S.children || []), j.return = y, y = j;
                    break l;
                  } else {
                    e(y, h);
                    break;
                  }
                else t(y, h);
                h = h.sibling;
              }
              j = Nc(S, y.mode, j), j.return = y, y = j;
            }
            return i(y);
          case sl:
            return S = fa(S), fl(
              y,
              h,
              S,
              j
            );
        }
        if (Nl(S))
          return R(
            y,
            h,
            S,
            j
          );
        if (I(S)) {
          if (L = I(S), typeof L != "function") throw Error(s(150));
          return S = L.call(S), J(
            y,
            h,
            S,
            j
          );
        }
        if (typeof S.then == "function")
          return fl(
            y,
            h,
            Ln(S),
            j
          );
        if (S.$$typeof === Sl)
          return fl(
            y,
            h,
            Yn(y, S),
            j
          );
        Vn(y, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, h !== null && h.tag === 6 ? (e(y, h.sibling), j = u(h, S), j.return = y, y = j) : (e(y, h), j = jc(S, y.mode, j), j.return = y, y = j), i(y)) : e(y, h);
    }
    return function(y, h, S, j) {
      try {
        Mu = 0;
        var L = fl(
          y,
          h,
          S,
          j
        );
        return Ya = null, L;
      } catch (W) {
        if (W === qa || W === Qn) throw W;
        var yl = rt(29, W, null, y.mode);
        return yl.lanes = j, yl.return = y, yl;
      }
    };
  }
  var oa = er(!0), ar = er(!1), Me = !1;
  function Hc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ce(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function De(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (zl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Cn(l), Qo(l, null, e), t;
    }
    return Mn(l, a, t, e), Cn(l);
  }
  function Cu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Vs(l, e);
    }
  }
  function qc(l, t) {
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
  var Yc = !1;
  function Du() {
    if (Yc) {
      var l = Ba;
      if (l !== null) throw l;
    }
  }
  function Ru(l, t, e, a) {
    Yc = !1;
    var u = l.updateQueue;
    Me = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var o = f, g = o.next;
      o.next = null, i === null ? n = g : i.next = g, i = o;
      var p = l.alternate;
      p !== null && (p = p.updateQueue, f = p.lastBaseUpdate, f !== i && (f === null ? p.firstBaseUpdate = g : f.next = g, p.lastBaseUpdate = o));
    }
    if (n !== null) {
      var N = u.baseState;
      i = 0, p = g = o = null, f = n;
      do {
        var v = f.lane & -536870913, b = v !== f.lane;
        if (b ? (vl & v) === v : (a & v) === v) {
          v !== 0 && v === ia && (Yc = !0), p !== null && (p = p.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var R = l, J = f;
            v = t;
            var fl = e;
            switch (J.tag) {
              case 1:
                if (R = J.payload, typeof R == "function") {
                  N = R.call(fl, N, v);
                  break l;
                }
                N = R;
                break l;
              case 3:
                R.flags = R.flags & -65537 | 128;
              case 0:
                if (R = J.payload, v = typeof R == "function" ? R.call(fl, N, v) : R, v == null) break l;
                N = A({}, N, v);
                break l;
              case 2:
                Me = !0;
            }
          }
          v = f.callback, v !== null && (l.flags |= 64, b && (l.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [v] : b.push(v));
        } else
          b = {
            lane: v,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, p === null ? (g = p = b, o = N) : p = p.next = b, i |= v;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          b = f, f = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
        }
      } while (!0);
      p === null && (o = N), u.baseState = o, u.firstBaseUpdate = g, u.lastBaseUpdate = p, n === null && (u.shared.lanes = 0), Ge |= i, l.lanes = i, l.memoizedState = N;
    }
  }
  function ur(l, t) {
    if (typeof l != "function")
      throw Error(s(191, l));
    l.call(t);
  }
  function nr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        ur(e[l], t);
  }
  var Re = wt(null), Zn = wt(0);
  function ir(l, t) {
    l = Se, Ul(Zn, l), Ul(Re, t), Se = l | t.baseLanes;
  }
  function Gc() {
    Ul(Zn, Se), Ul(Re, Re.current);
  }
  function Qc() {
    Se = Zn.current, kl(Re), kl(Zn);
  }
  var lt = wt(null), nt = null;
  function Ue(l) {
    var t = l.alternate;
    Ul(tt, tt.current & 1), Ul(lt, l), nt === null && (t === null || Re.current !== null || t.memoizedState !== null) && (nt = l);
  }
  function Xc(l) {
    Ul(tt, tt.current), Ul(lt, l), nt === null && (nt = l);
  }
  function cr(l) {
    l.tag === 22 ? (Ul(tt, tt.current), Ul(lt, l), nt === null && (nt = l)) : He();
  }
  function He() {
    Ul(tt, tt.current), Ul(lt, lt.current);
  }
  function xt(l) {
    kl(lt), nt === l && (nt = null), kl(tt);
  }
  var tt = wt(0);
  function Uu(l, t) {
    Ul(lt, lt.current), Ul(tt, t);
  }
  function Lc(l) {
    kl(tt), kl(lt), nt === l && (nt = null);
  }
  function wn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || rs(e) || ds(e)))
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
  var me = 0, cl = null, Dl = null, Vl = null, Kn = !1, Ga = !1, ra = !1, Jn = 0, Hu = 0, Qa = null, X0 = 0;
  function Gl() {
    throw Error(s(321));
  }
  function Vc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Et(l[e], t[e])) return !1;
    return !0;
  }
  function Zc(l, t, e, a, u, n) {
    return me = n, cl = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, F.H = l === null || l.memoizedState === null ? Zr : wr, ra = !1, n = e(a, u), ra = !1, Ga && (n = sr(
      t,
      e,
      a,
      u
    )), fr(l), n;
  }
  function fr(l) {
    F.H = li;
    var t = Dl !== null && Dl.next !== null;
    if (me = 0, Vl = Dl = cl = null, Kn = !1, Hu = 0, Qa = null, t) throw Error(s(300));
    l === null || Zl || (l = l.dependencies, l !== null && qn(l) && (Zl = !0));
  }
  function sr(l, t, e, a) {
    cl = l;
    var u = 0;
    do {
      if (Ga && (Qa = null), Hu = 0, Ga = !1, 25 <= u) throw Error(s(301));
      if (u += 1, Vl = Dl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      F.H = W0, n = t(e, a);
    } while (Ga);
    return n;
  }
  function L0() {
    var l = F.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Bu(t) : t, l = l.useState()[0], (Dl !== null ? Dl.memoizedState : null) !== l && (cl.flags |= 1024), t;
  }
  function wc() {
    var l = Jn !== 0;
    return Jn = 0, l;
  }
  function Kc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Jc(l) {
    if (Kn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Kn = !1;
    }
    me = 0, Vl = Dl = cl = null, Ga = !1, Hu = Jn = 0, Qa = null;
  }
  function ct() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Vl === null ? cl.memoizedState = Vl = l : Vl = Vl.next = l, Vl;
  }
  function Xl() {
    if (Dl === null) {
      var l = cl.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Dl.next;
    var t = Vl === null ? cl.memoizedState : Vl.next;
    if (t !== null)
      Vl = t, Dl = l;
    else {
      if (l === null)
        throw cl.alternate === null ? Error(s(467)) : Error(s(310));
      Dl = l, l = {
        memoizedState: Dl.memoizedState,
        baseState: Dl.baseState,
        baseQueue: Dl.baseQueue,
        queue: Dl.queue,
        next: null
      }, Vl === null ? cl.memoizedState = Vl = l : Vl = Vl.next = l;
    }
    return Vl;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Bu(l) {
    var t = Hu;
    return Hu += 1, Qa === null && (Qa = []), l = Po(Qa, l, t), t = cl, (Vl === null ? t.memoizedState : Vl.next) === null && (t = t.alternate, F.H = t === null || t.memoizedState === null ? Zr : wr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Bu(l);
      if (l.$$typeof === _) return;
      if (l.$$typeof === Sl) return Pl(l);
    }
    throw Error(s(438, String(l)));
  }
  function Fc(l) {
    var t = null, e = cl.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = cl.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Fn(), cl.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = _t;
    return t.index++, e;
  }
  function ve(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function $n(l) {
    var t = Xl();
    return Wc(t, Dl, l);
  }
  function Wc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(s(311));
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
      var f = i = null, o = null, g = t, p = !1;
      do {
        var N = g.lane & -536870913;
        if (N !== g.lane ? (vl & N) === N : (me & N) === N) {
          var v = g.revertLane;
          if (v === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), N === ia && (p = !0);
          else if ((me & v) === v) {
            g = g.next, v === ia && (p = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, o === null ? (f = o = N, i = n) : o = o.next = N, cl.lanes |= v, Ge |= v;
          N = g.action, ra && e(n, N), n = g.hasEagerState ? g.eagerState : e(n, N);
        } else
          v = {
            lane: N,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, o === null ? (f = o = v, i = n) : o = o.next = v, cl.lanes |= N, Ge |= N;
        g = g.next;
      } while (g !== null && g !== t);
      if (o === null ? i = n : o.next = f, !Et(n, l.memoizedState) && (Zl = !0, p && (e = Ba, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $c(l) {
    var t = Xl(), e = t.queue;
    if (e === null) throw Error(s(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      Et(n, t.memoizedState) || (Zl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function or(l, t, e) {
    var a = cl, u = Xl(), n = rl;
    if (n) {
      if (e === void 0) throw Error(s(407));
      e = e();
    } else e = t();
    var i = !Et(
      (Dl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Zl = !0), u = u.queue, Pc(hr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Vl !== null && (Vl.memoizedState.tag & 1) !== 0, Xa(
      l ? 9 : 8,
      { destroy: void 0 },
      dr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, Rl === null) throw Error(s(349));
      n || (me & 127) !== 0 || rr(a, t, e);
    }
    return e;
  }
  function rr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = cl.updateQueue, t === null ? (t = Fn(), cl.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function dr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, mr(t) && vr(l);
  }
  function hr(l, t, e) {
    return e(function() {
      mr(t) && vr(l);
    });
  }
  function mr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Et(l, e);
    } catch {
      return !0;
    }
  }
  function vr(l) {
    var t = la(l, 2);
    t !== null && vt(t, l, 2);
  }
  function kc(l) {
    var t = ct();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ra) {
        Ee(!0);
        try {
          e();
        } finally {
          Ee(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ve,
      lastRenderedState: l
    }, t;
  }
  function yr(l, t, e, a) {
    return l.baseState = e, Wc(
      l,
      Dl,
      typeof a == "function" ? a : ve
    );
  }
  function V0(l, t, e, a, u) {
    if (Pn(l)) throw Error(s(485));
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
      F.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, gr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function gr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = F.T, i = {};
      i.types = n !== null ? n.types : null, F.T = i;
      try {
        var f = e(u, a), o = F.S;
        o !== null && o(i, f), Sr(l, t, f);
      } catch (g) {
        Ic(l, t, g);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), F.T = n;
      }
    } else
      try {
        n = e(u, a), Sr(l, t, n);
      } catch (g) {
        Ic(l, t, g);
      }
  }
  function Sr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        br(l, t, a);
      },
      function(a) {
        return Ic(l, t, a);
      }
    ) : br(l, t, e);
  }
  function br(l, t, e) {
    t.status = "fulfilled", t.value = e, Tr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, gr(l, e)));
  }
  function Ic(l, t, e) {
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
  function pr(l, t) {
    return t;
  }
  function Er(l, t) {
    if (rl) {
      var e = Rl.formState;
      if (e !== null) {
        l: {
          var a = cl;
          if (rl) {
            if (Hl) {
              t: {
                for (var u = Hl, n = Ht; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = qt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Hl = qt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Oe(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = ct(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pr,
      lastRenderedState: t
    }, e.queue = a, e = Xr.bind(
      null,
      cl,
      a
    ), a.dispatch = e, a = kc(!1), n = uf.bind(
      null,
      cl,
      !1,
      a.queue
    ), a = ct(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = V0.bind(
      null,
      cl,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function xr(l) {
    var t = Xl();
    return jr(t, Dl, l);
  }
  function jr(l, t, e) {
    if (t = Wc(
      l,
      t,
      pr
    )[0], l = $n(ve)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Bu(t);
      } catch (i) {
        throw i === qa ? Qn : i;
      }
    else a = t;
    t = Xl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (cl.flags |= 2048, Xa(
      9,
      { destroy: void 0 },
      Z0.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Z0(l, t) {
    l.action = t;
  }
  function Nr(l) {
    var t = Xl(), e = Dl;
    if (e !== null)
      return jr(t, e, l);
    Xl(), t = t.memoizedState, e = Xl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Xa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = cl.updateQueue, t === null && (t = Fn(), cl.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function zr() {
    return Xl().memoizedState;
  }
  function kn(l, t, e, a) {
    var u = ct();
    cl.flags |= l, u.memoizedState = Xa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function In(l, t, e, a) {
    var u = Xl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    Dl !== null && a !== null && Vc(a, Dl.memoizedState.deps) ? u.memoizedState = Xa(t, n, e, a) : (cl.flags |= l, u.memoizedState = Xa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Or(l, t) {
    kn(8390656, 8, l, t);
  }
  function Pc(l, t) {
    In(2048, 8, l, t);
  }
  function w0(l) {
    cl.flags |= 4;
    var t = cl.updateQueue;
    if (t === null)
      t = Fn(), cl.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Ar(l) {
    var t = Xl().memoizedState;
    return w0({ ref: t, nextImpl: l }), function() {
      if ((zl & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function _r(l, t) {
    return In(4, 2, l, t);
  }
  function Mr(l, t) {
    return In(4, 4, l, t);
  }
  function Cr(l, t) {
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
  function Dr(l, t, e) {
    e = e != null ? e.concat([l]) : null, In(4, 4, Cr.bind(null, t, l), e);
  }
  function lf() {
  }
  function Rr(l, t) {
    var e = Xl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Vc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Ur(l, t) {
    var e = Xl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Vc(t, a[1]))
      return a[0];
    if (a = l(), ra) {
      Ee(!0);
      try {
        l();
      } finally {
        Ee(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function tf(l, t, e) {
    return e === void 0 || (me & 1073741824) !== 0 && (vl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Zd(), cl.lanes |= l, Ge |= l, e);
  }
  function Hr(l, t, e, a) {
    return Et(e, t) ? e : Re.current !== null ? (l = tf(l, e, a), Et(l, t) || (Zl = !0), l) : (me & 106) === 0 || (me & 1073741824) !== 0 && (vl & 261930) === 0 ? (Zl = !0, l.memoizedState = e) : (l = Zd(), cl.lanes |= l, Ge |= l, t);
  }
  function Br(l, t, e, a, u) {
    var n = al.p;
    al.p = n !== 0 && 8 > n ? n : 8;
    var i = F.T, f = {};
    f.types = i !== null ? i.types : null, F.T = f, uf(l, !1, t, e);
    try {
      var o = u(), g = F.S;
      if (g !== null && g(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var p = Q0(
          o,
          a
        );
        qu(
          l,
          t,
          p,
          Ot(l)
        );
      } else
        qu(
          l,
          t,
          a,
          Ot(l)
        );
    } catch (N) {
      qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        Ot()
      );
    } finally {
      al.p = n, i !== null && f.types !== null && (i.types = f.types), F.T = i;
    }
  }
  function K0() {
  }
  function ef(l, t, e, a) {
    if (l.tag !== 5) throw Error(s(476));
    var u = qr(l).queue;
    Br(
      l,
      u,
      t,
      ue,
      e === null ? K0 : function() {
        return Yr(l), e(a);
      }
    );
  }
  function qr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ue,
      baseState: ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: ue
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
        lastRenderedReducer: ve,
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
      Ot()
    );
  }
  function af() {
    return Pl(iu);
  }
  function Gr() {
    return Xl().memoizedState;
  }
  function Qr() {
    return Xl().memoizedState;
  }
  function J0(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Ot();
          l = Ce(e);
          var a = De(t, l, e);
          a !== null && (vt(a, t, e), Cu(a, t, e)), t = { cache: Cc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function F0(l, t, e) {
    var a = Ot();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Lr(t, e) : (e = Ec(l, t, e, a), e !== null && (vt(e, l, a), Vr(e, t, a)));
  }
  function Xr(l, t, e) {
    var a = Ot();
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
          var i = t.lastRenderedState, f = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = f, Et(f, i))
            return Mn(l, t, u, 0), Rl === null && _n(), !1;
        } catch {
        }
      if (e = Ec(l, t, u, a), e !== null)
        return vt(e, l, a), Vr(e, t, a), !0;
    }
    return !1;
  }
  function uf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Wf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(s(479));
    } else
      t = Ec(
        l,
        e,
        a,
        2
      ), t !== null && vt(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === cl || t !== null && t === cl;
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
    readContext: Pl,
    use: Wn,
    useCallback: Gl,
    useContext: Gl,
    useEffect: Gl,
    useImperativeHandle: Gl,
    useLayoutEffect: Gl,
    useInsertionEffect: Gl,
    useMemo: Gl,
    useReducer: Gl,
    useRef: Gl,
    useState: Gl,
    useDebugValue: Gl,
    useDeferredValue: Gl,
    useTransition: Gl,
    useSyncExternalStore: Gl,
    useId: Gl,
    useHostTransitionStatus: Gl,
    useFormState: Gl,
    useActionState: Gl,
    useOptimistic: Gl,
    useMemoCache: Gl,
    useCacheRefresh: Gl,
    useEffectEvent: Gl
  }, Zr = {
    readContext: Pl,
    use: Wn,
    useCallback: function(l, t) {
      return ct().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Pl,
    useEffect: Or,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, kn(
        4194308,
        4,
        Cr.bind(null, t, l),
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
      var e = ct();
      t = t === void 0 ? null : t;
      var a = l();
      if (ra) {
        Ee(!0);
        try {
          l();
        } finally {
          Ee(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = ct();
      if (e !== void 0) {
        var u = e(t);
        if (ra) {
          Ee(!0);
          try {
            e(t);
          } finally {
            Ee(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = F0.bind(
        null,
        cl,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = ct();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = kc(l);
      var t = l.queue, e = Xr.bind(null, cl, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: lf,
    useDeferredValue: function(l, t) {
      var e = ct();
      return tf(e, l, t);
    },
    useTransition: function() {
      var l = kc(!1);
      return l = Br.bind(
        null,
        cl,
        l.queue,
        !0,
        !1
      ), ct().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = cl, u = ct();
      if (rl) {
        if (e === void 0)
          throw Error(s(407));
        e = e();
      } else {
        if (e = t(), Rl === null)
          throw Error(s(349));
        (vl & 127) !== 0 || rr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Or(hr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Xa(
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
      var l = ct(), t = Rl.identifierPrefix;
      if (rl) {
        var e = Wt, a = Ft;
        e = (a & ~(1 << 32 - Tt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Jn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = X0++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: af,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l) {
      var t = ct();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = uf.bind(
        null,
        cl,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Fc,
    useCacheRefresh: function() {
      return ct().memoizedState = J0.bind(
        null,
        cl
      );
    },
    useEffectEvent: function(l) {
      var t = ct(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((zl & 2) !== 0)
          throw Error(s(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, wr = {
    readContext: Pl,
    use: Wn,
    useCallback: Rr,
    useContext: Pl,
    useEffect: Pc,
    useImperativeHandle: Dr,
    useInsertionEffect: _r,
    useLayoutEffect: Mr,
    useMemo: Ur,
    useReducer: $n,
    useRef: zr,
    useState: function() {
      return $n(ve);
    },
    useDebugValue: lf,
    useDeferredValue: function(l, t) {
      var e = Xl();
      return Hr(
        e,
        Dl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $n(ve)[0], t = Xl().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: af,
    useFormState: xr,
    useActionState: xr,
    useOptimistic: function(l, t) {
      var e = Xl();
      return yr(e, Dl, l, t);
    },
    useMemoCache: Fc,
    useCacheRefresh: Qr,
    useEffectEvent: Ar
  }, W0 = {
    readContext: Pl,
    use: Wn,
    useCallback: Rr,
    useContext: Pl,
    useEffect: Pc,
    useImperativeHandle: Dr,
    useInsertionEffect: _r,
    useLayoutEffect: Mr,
    useMemo: Ur,
    useReducer: $c,
    useRef: zr,
    useState: function() {
      return $c(ve);
    },
    useDebugValue: lf,
    useDeferredValue: function(l, t) {
      var e = Xl();
      return Dl === null ? tf(e, l, t) : Hr(
        e,
        Dl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $c(ve)[0], t = Xl().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: af,
    useFormState: Nr,
    useActionState: Nr,
    useOptimistic: function(l, t) {
      var e = Xl();
      return Dl !== null ? yr(e, Dl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Fc,
    useCacheRefresh: Qr,
    useEffectEvent: Ar
  };
  function nf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : A({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var cf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Ot(), u = Ce(a);
      u.payload = t, e != null && (u.callback = e), t = De(l, u, a), t !== null && (vt(t, l, a), Cu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Ot(), u = Ce(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = De(l, u, a), t !== null && (vt(t, l, a), Cu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Ot(), a = Ce(e);
      a.tag = 2, t != null && (a.callback = t), t = De(l, a, e), t !== null && (vt(t, l, e), Cu(t, l, e));
    }
  };
  function Kr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !xu(e, a) || !xu(u, n) : !0;
  }
  function Jr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && cf.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = A({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Fr(l) {
    An(l);
  }
  function Wr(l) {
    console.error(l);
  }
  function $r(l) {
    An(l);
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
  function ff(l, t, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ti(l, t);
    }, e;
  }
  function Ir(l) {
    return l = Ce(l), l.tag = 3, l;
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
      kr(t, e, a), typeof u != "function" && (Qe === null ? Qe = /* @__PURE__ */ new Set([this]) : Qe.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function $0(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ua(
        t,
        e,
        u,
        !0
      ), e = lt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return nt === null ? Ei() : e.alternate === null && Ql === 0 && (Ql = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Kf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Kf(l, a, u)), !1;
        }
        throw Error(s(435, e.tag));
      }
      return Kf(l, a, u), Ei(), !1;
    }
    if (rl)
      return t = lt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Oc && (l = Error(s(422), { cause: a }), zu(Dt(l, e)))) : (a !== Oc && (t = Error(s(423), {
        cause: a
      }), zu(
        Dt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Dt(a, e), u = ff(
        l.stateNode,
        a,
        u
      ), qc(l, u), Ql !== 4 && (Ql = 2)), !1;
    var n = Error(s(520), { cause: a });
    if (n = Dt(n, e), wu === null ? wu = [n] : wu.push(n), Ql !== 4 && (Ql = 2), t === null) return !0;
    a = Dt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = ff(e.stateNode, a, l), qc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qe === null || !Qe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Ir(u), Pr(
              u,
              l,
              e,
              a
            ), qc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var sf = Error(s(461)), Zl = !1;
  function Kl(l, t, e, a) {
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
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return na(t), a = Zc(
      l,
      t,
      e,
      i,
      n,
      u
    ), f = wc(), l !== null && !Zl ? (Kc(l, t, u), ye(l, t, u)) : (rl && f && Un(t), t.flags |= 1, Kl(l, t, a, u), t.child);
  }
  function td(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !xc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, ed(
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
    if (n = l.child, !gf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : xu, e(i, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function ed(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (xu(n, a) && l.ref === t.ref)
        if (Zl = !1, t.pendingProps = a = n, gf(l, u))
          (l.flags & 131072) !== 0 && (Zl = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return of(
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
        ), n !== null ? ir(t, n) : Gc(), cr(t);
      else
        return a = t.lanes = 536870912, ud(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), ir(t, n), He(), t.memoizedState = null) : (l !== null && Gn(t, null), Gc(), He());
    return Kl(l, t, u, e), t.child;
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
    var n = Rc();
    return n = n === null ? null : { parent: Ll._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Gn(t, null), Gc(), cr(t), l !== null && ua(l, t, a, !0), t.childLanes = u, null;
  }
  function ei(l, t) {
    return t = ai(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function nd(l, t, e) {
    return oa(t, l.child, null, e), l = ei(t, t.pendingProps), l.flags |= 2, xt(t), t.memoizedState = null, l;
  }
  function k0(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (rl) {
        if (a.mode === "hidden")
          return l = ei(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Yu(null, l);
        if (Xc(t), (l = Hl) ? (l = Ch(
          l,
          Ht
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Lo(l), e.return = t, t.child = e, Fl = t, Hl = null)) : l = null, l === null) throw Oe(t);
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
        else throw Error(s(558));
      else if (Zl || ua(l, t, e, !1), u = (e & l.childLanes) !== 0, Zl || u) {
        if (Re.current === null) {
          if (a = Rl, a !== null && (i = Zs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, la(l, i), vt(a, l, i), sf;
          Ei();
        }
        t = nd(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Hl = qt(i.nextSibling), Fl = t, rl = !0, ze = null, Ht = !1, l !== null && wo(t, l), t = ei(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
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
        throw Error(s(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function of(l, t, e, a, u) {
    return na(t), e = Zc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = wc(), l !== null && !Zl ? (Kc(l, t, u), ye(l, t, u)) : (rl && a && Un(t), t.flags |= 1, Kl(l, t, e, u), t.child);
  }
  function id(l, t, e, a, u, n) {
    return na(t), t.updateQueue = null, e = sr(
      t,
      a,
      e,
      u
    ), fr(l), a = wc(), l !== null && !Zl ? (Kc(l, t, n), ye(l, t, n)) : (rl && a && Un(t), t.flags |= 1, Kl(l, t, e, n), t.child);
  }
  function cd(l, t, e, a, u) {
    if (na(t), t.stateNode === null) {
      var n = Da, i = e.contextType;
      typeof i == "object" && i !== null && (n = Pl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = cf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Hc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Pl(i) : Da, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (nf(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && cf.enqueueReplaceState(n, n.state, null), Ru(t, a, n, u), Du(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, o = da(e, f);
      n.props = o;
      var g = n.context, p = e.contextType;
      i = Da, typeof p == "object" && p !== null && (i = Pl(p));
      var N = e.getDerivedStateFromProps;
      p = typeof N == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, p || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || g !== i) && Jr(
        t,
        n,
        a,
        i
      ), Me = !1;
      var v = t.memoizedState;
      n.state = v, Ru(t, a, n, u), Du(), g = t.memoizedState, f || v !== g || Me ? (typeof N == "function" && (nf(
        t,
        e,
        N,
        a
      ), g = t.memoizedState), (o = Me || Kr(
        t,
        e,
        o,
        a,
        v,
        g,
        i
      )) ? (p || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = i, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Bc(l, t), i = t.memoizedProps, p = da(e, i), n.props = p, N = t.pendingProps, v = n.context, g = e.contextType, o = Da, typeof g == "object" && g !== null && (o = Pl(g)), f = e.getDerivedStateFromProps, (g = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== N || v !== o) && Jr(
        t,
        n,
        a,
        o
      ), Me = !1, v = t.memoizedState, n.state = v, Ru(t, a, n, u), Du();
      var b = t.memoizedState;
      i !== N || v !== b || Me || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof f == "function" && (nf(
        t,
        e,
        f,
        a
      ), b = t.memoizedState), (p = Me || Kr(
        t,
        e,
        p,
        a,
        v,
        b,
        o
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (g || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        b,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), n.props = a, n.state = b, n.context = o, a = p) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), a = !1);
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
    )) : Kl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function fd(l, t, e, a) {
    return ea(), t.flags |= 256, Kl(l, t, e, a), t.child;
  }
  var rf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function df(l) {
    return { baseLanes: l, cachePool: ko() };
  }
  function hf(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= zt), l;
  }
  function sd(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (tt.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (rl) {
        if (u ? Ue(t) : He(), (l = Hl) ? (l = Ch(
          l,
          Ht
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Lo(l), e.return = t, t.child = e, Fl = t, Hl = null)) : l = null, l === null) throw Oe(t);
        return ds(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (He(), u = t.mode, n = ai(
        { mode: "hidden", children: n },
        u
      ), a = ta(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = df(e), a.childLanes = hf(
        l,
        i,
        e
      ), t.memoizedState = rf, Yu(null, a)) : (Ue(t), mf(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var o = f.dehydrated;
      if (o !== null)
        return I0(
          l,
          t,
          n,
          i,
          a,
          o,
          f,
          e
        );
    }
    return u ? (He(), u = a.fallback, n = t.mode, f = l.child, o = f.sibling, a = oe(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? u = oe(o, u) : (u = ta(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Yu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = df(e) : (n = u.cachePool, n !== null ? (f = Ll._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = ko(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = hf(
      l,
      i,
      e
    ), t.memoizedState = rf, Yu(l.child, a)) : (Ue(t), e = l.child, l = e.sibling, e = oe(e, {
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
    return l = rt(22, l, null, t), l.lanes = 0, l;
  }
  function ui(l, t, e) {
    return oa(t, l.child, null, e), l = mf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function I0(l, t, e, a, u, n, i, f) {
    if (e)
      return t.flags & 256 ? (Ue(t), t.flags &= -257, ui(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (He(), t.child = l.child, t.flags |= 128, null) : (He(), n = u.fallback, i = t.mode, u = ai(
        { mode: "visible", children: u.children },
        i
      ), n = ta(
        n,
        i,
        f,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, oa(t, l.child, null, f), u = t.child, u.memoizedState = df(f), u.childLanes = hf(
        l,
        a,
        f
      ), t.memoizedState = rf, Yu(null, u));
    if (Ue(t), ds(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(s(419)), u.stack = "", u.digest = a, zu({ value: u, source: null, stack: null })), ui(
        l,
        t,
        f
      );
    }
    if (Zl || ua(l, t, f, !1), a = (f & l.childLanes) !== 0, Zl || a) {
      if (Re.current !== null)
        return ui(
          l,
          t,
          f
        );
      if (a = Rl, a !== null && (u = Zs(
        a,
        f
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, la(l, u), vt(a, l, u), sf;
      return rs(n) || Ei(), ui(
        l,
        t,
        f
      );
    }
    return rs(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Hl = qt(n.nextSibling), Fl = t, rl = !0, ze = null, Ht = !1, l !== null && wo(t, l), t = mf(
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
  function vf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function yf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = tt.current;
    if (t.flags & 128)
      return Uu(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Uu(t, i), u === "backwards" && l !== null ? (vf(l), Kl(l, t, a, e), vf(l)) : Kl(l, t, a, e), a = rl ? Nu : 0, !f && l !== null && (l.flags & 128) !== 0)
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
        e = rd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, vf(t)), ni(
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
    return Ae(t, t.type, a.value), Kl(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ge |= t.lanes, (e & t.childLanes) === 0)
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
      throw Error(s(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function gf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function P0(l, t, e) {
    switch (t.tag) {
      case 3:
        on(t, t.stateNode.containerInfo), Ae(t, Ll, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Vi(t);
        break;
      case 4:
        on(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ae(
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
            return Ue(t), t.flags |= 128, null;
          a = ua(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? sd(l, t, e) : (Ue(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Ue(t);
        break;
      case 19:
        if (t.flags & 128)
          return yf(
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
            return yf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Uu(t, tt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, ad(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ae(t, Ll, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function hd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Zl = !0;
      else {
        if (!gf(l, e) && (t.flags & 128) === 0)
          return Zl = !1, P0(
            l,
            t,
            e
          );
        Zl = (l.flags & 131072) !== 0;
      }
    else
      Zl = !1, rl && (t.flags & 1048576) !== 0 && Zo(t, Nu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = fa(t.elementType), t.type = l, typeof l == "function")
            xc(l) ? (a = da(l, a), t.tag = 1, t = cd(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = of(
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
              } else if (u === el) {
                t.tag = 14, t = td(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Sl) {
                t.tag = 10, t.type = l, t = dd(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = xl(l) || l, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return of(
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
          ), l === null) throw Error(s(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Bc(l, t), Ru(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Ae(t, Ll, a), a !== n.cache && Mc(
            t,
            [Ll],
            e,
            !0
          ), Du(), a = i.element, n.isDehydrated)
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
              u = Dt(
                Error(s(424)),
                t
              ), zu(u), t = fd(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Hl = qt(l.firstChild), Fl = t, rl = !0, ze = null, Ht = !0, e = ar(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ea(), a === u) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            Kl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return La(l, t), l === null ? (e = Yh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : rl || (t.stateNode = gh(
          t.type,
          t.pendingProps,
          Te.current,
          t
        )) : t.memoizedState = Yh(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Vi(t), l === null && rl && (a = t.stateNode = Uh(
          t.type,
          t.pendingProps,
          Te.current
        ), Fl = t, Ht = !0, u = Hl, Ve(t.type) ? (hs = u, Hl = qt(a.firstChild)) : Hl = u), Kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), La(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && rl && ((u = a = Hl) && (a = Jv(
          a,
          t.type,
          t.pendingProps,
          Ht
        ), a !== null ? (t.stateNode = a, Fl = t, Hl = qt(a.firstChild), Ht = !1, u = !0) : u = !1), u || Oe(t)), Vi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, us(u, n) ? a = null : i !== null && us(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Zc(
          l,
          t,
          L0,
          null,
          null,
          e
        ), iu._currentValue = u), La(l, t), Kl(l, t, a, e), t.child;
      case 6:
        return l === null && rl && ((l = e = Hl) && (e = Fv(
          e,
          t.pendingProps,
          Ht
        ), e !== null ? (t.stateNode = e, Fl = t, Hl = null, l = !0) : l = !1), l || Oe(t)), null;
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
        ) : Kl(l, t, a, e), t.child;
      case 11:
        return ld(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, La(l, t), Kl(l, t, a, e), t.child;
      case 8:
        return Kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return dd(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, na(t), u = Pl(u), a = a(u), t.flags |= 1, Kl(l, t, a, e), t.child;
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
        return yf(l, t, e);
      case 31:
        return k0(l, t, e);
      case 22:
        return ad(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return na(t), a = Pl(Ll), l === null ? (u = Rc(), u === null && (u = Rl, n = Cc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Hc(t), Ae(t, Ll, u)) : ((l.lanes & e) !== 0 && (Bc(l, t), Ru(t, null, null, e), Du()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ae(t, Ll, a)) : (a = n.cache, Ae(t, Ll, a), a !== u.cache && Mc(
          t,
          [Ll],
          e,
          !0
        ))), Kl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : rl && Un(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : La(l, t), Kl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function Sf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Lh(t, a) : Lh(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Fd()) l.flags |= 8192;
        else
          throw sa = Xn, Uc;
    } else l.flags &= -16777217;
  }
  function md(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Vh(t))
      if (Fd()) l.flags |= 8192;
      else
        throw sa = Xn, Uc;
  }
  function ii(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Xs() : 536870912, l.lanes |= t, Ja |= t);
  }
  function Gu(l, t) {
    if (!rl)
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
  function Bl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function lv(l, t, e) {
    var a = t.pendingProps;
    switch (zc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Bl(t), null;
      case 1:
        return Bl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), he(Ll), ba(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ha(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ac())), Bl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ge(t), n !== null ? (Bl(t), md(t, n)) : (Bl(t), Sf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ge(t), Bl(t), md(t, n)) : (Bl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ge(t), Bl(t), Sf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (rn(t), e = Te.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Bl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Kt.current, Ha(t) ? Ko(t) : (l = Uh(u, a, e), t.stateNode = l, ge(t));
        }
        return Bl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (rn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Bl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Kt.current, Ha(t))
            Ko(t);
          else {
            var i = $u(
              Te.current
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
            n[Il] = t, n[ot] = a;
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
            l: switch (at(n, u, a), u) {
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
            a && ge(t);
          }
        }
        return Bl(t), t.subtreeFlags &= -33554433, Sf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(s(166));
          if (l = Te.current, Ha(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Fl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Il] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || hh(l.nodeValue, e)), l || Oe(t, !0);
          } else
            l = $u(l).createTextNode(
              a
            ), l[Il] = t, t.stateNode = l;
        }
        return Bl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ha(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(s(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(557));
              l[Il] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Bl(t), l = !1;
          } else
            e = Ac(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (xt(t), t) : (xt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Bl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ha(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(s(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(s(317));
              u[Il] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Bl(t), u = !1;
          } else
            u = Ac(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (xt(t), t) : (xt(t), null);
        }
        return xt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ii(t, t.updateQueue), Bl(t), null);
      case 4:
        return ba(), l === null && Pf(t.stateNode.containerInfo), t.flags |= 67108864, Bl(t), null;
      case 10:
        return he(t.type), Bl(t), null;
      case 19:
        if (Lc(t), a = t.memoizedState, a === null) return Bl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Gu(a, !1);
          else {
            if (Ql !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = wn(l), n !== null) {
                  for (t.flags |= 128, Gu(a, !1), l = n.updateQueue, t.updateQueue = l, ii(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Xo(e, l), e = e.sibling;
                  return Uu(
                    t,
                    tt.current & 1 | 2
                  ), rl && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && St() > Si && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = wn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ii(t, l), Gu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !rl)
                return Bl(t), null;
            } else
              2 * St() - a.renderingStartTime > Si && e !== 536870912 && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = St(), l.sibling = null, n = tt.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || rl ? Uu(t, n) : (e = n, Ul(lt, t), Ul(tt, e), nt === null && (nt = t)), rl && re(t, a.treeForkCount), l;
        }
        return Bl(t), null;
      case 22:
      case 23:
        return xt(t), Qc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Bl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Bl(t), e = t.updateQueue, e !== null && ii(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && kl(ca), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), he(Ll), Bl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Bl(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function tv(l, t) {
    switch (zc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return he(Ll), ba(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return rn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (xt(t), t.alternate === null)
            throw Error(s(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (xt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Lc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ba(), null;
      case 10:
        return he(t.type), null;
      case 22:
      case 23:
        return xt(t), Qc(), l !== null && kl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return he(Ll), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vd(l, t) {
    switch (zc(t), t.tag) {
      case 3:
        he(Ll), ba();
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
        t.memoizedState !== null && xt(t);
        break;
      case 13:
        xt(t);
        break;
      case 19:
        Lc(t);
        break;
      case 10:
        he(t.type);
        break;
      case 22:
      case 23:
        xt(t), Qc(), l !== null && kl(ca);
        break;
      case 24:
        he(Ll);
    }
  }
  function Qu(l, t) {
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
    } catch (f) {
      Ml(t, t.return, f);
    }
  }
  function Be(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, u = t;
              var o = e, g = f;
              try {
                g();
              } catch (p) {
                Ml(
                  u,
                  o,
                  p
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (p) {
      Ml(t, t.return, p);
    }
  }
  function yd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        nr(t, e);
      } catch (a) {
        Ml(l, l.return, a);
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
      Ml(l, t, a);
    }
  }
  function $t(l, t) {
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
            var u = l.stateNode, n = fe(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = jh(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new At(l);
              d(
                l.child,
                !1,
                wv,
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
    } catch (f) {
      Ml(l, t, f);
    }
  }
  function et(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Ml(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          Ml(l, t, u);
        }
      else e.current = null;
  }
  function ci(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Mh(
          l.stateNode,
          t[e]
        );
  }
  function Sd(l) {
    for (var t = l.return; t !== null && (Tf(t) && Mh(l.stateNode, t.stateNode), !bf(t)); )
      t = t.return;
  }
  function Xu(l) {
    for (var t = l.return; t !== null && (Tf(t) && Kv(l.stateNode, t.stateNode), !bf(t)); )
      t = t.return;
  }
  function bf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Tf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function pf(l) {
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
      Ml(l, l.return, u);
    }
  }
  function Ef(l, t, e) {
    try {
      var a = l.stateNode;
      Ov(a, l.type, e, t), a[ot] = t;
    } catch (u) {
      Ml(l, l.return, u);
    }
  }
  function bd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function xf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || bd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ve(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function jf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Jt)), ci(l, a), jl = !0;
    else if (u !== 4 && (u === 27 && (ci(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (jf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        jf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function fi(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ci(l, a), jl = !0;
    else if (u !== 4 && (u === 27 && (ci(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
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
      at(t, a, e), t[Il] = l, t[ot] = e;
    } catch (n) {
      Ml(l, l.return, n);
    }
  }
  var si = !1, jt = null;
  function pd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var kt = null;
  function Ed() {
    var l = kt;
    return kt = null, l;
  }
  var dt = 0;
  function Va(l, t, e, a, u) {
    return dt = 0, xd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function xd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var f = cs(i);
          a.push(f), f.view && (n = !0);
        } else
          n || cs(i).view && (n = !0);
        si = !0, Eh(
          i,
          dt === 0 ? t : t + "_" + dt,
          e
        ), dt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || xd(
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
  function It(l, t) {
    for (; l !== null; )
      l.tag === 5 ? xh(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || It(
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
            throw Error(s(544));
          var e = t.name;
          t = se(t.default, t.share), t !== "none" && (Va(
            l,
            e,
            t,
            null,
            !1
          ) || It(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Nf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = fe(a, e), n = se(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, u, n, null, !1) ? (oi(l), e.paired || t || ka(l, a.onEnter)) : It(l.child, !1) : oi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Nf(l, t), l = l.sibling;
    else oi(l);
  }
  function zf(l) {
    if (jt !== null && jt.size !== 0) {
      var t = jt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = se(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Va(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, ka(l, e.onShare)) : It(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            zf(l);
          }
          l = l.sibling;
        }
    }
  }
  function Of(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = jt !== null ? jt.get(e) : void 0, u = se(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Va(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, jt.delete(e), ka(l, t.onShare)) : ka(l, t.onExit) : It(l.child, !1)), jt !== null && zf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Of(l), l = l.sibling;
    else
      jt !== null && zf(l);
  }
  function jd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = se(t.default, t.update), l.flags &= -5, t !== "none" && Va(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && jd(l);
      l = l.sibling;
    }
  }
  function Af(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, It(l.child, !1));
          }
          Af(l);
        }
        l = l.sibling;
      }
  }
  function ri(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, It(l.child, !1), Af(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        ri(l), l = l.sibling;
    else Af(l);
  }
  function Nd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? It(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Nd(l), l = l.sibling;
  }
  function _f(l, t, e, a, u, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && dt < n.length) {
          var g = n[dt], p = cs(o);
          (g.view || p.view) && (f = !0);
          var N;
          if (N = (l.flags & 4) === 0)
            if (p.clip) N = !0;
            else {
              N = g.rect;
              var v = p.rect;
              N = N.y !== v.y || N.x !== v.x || N.height !== v.height || N.width !== v.width;
            }
          N && (l.flags |= 4), p.abs ? p = !g.abs : (g = g.rect, p = p.rect, p = g.height !== p.height || g.width !== p.width), p && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Eh(
          o,
          dt === 0 ? e : e + "_" + dt,
          u
        ), f && (l.flags & 4) !== 0 || (kt === null && (kt = []), kt.push(
          o,
          dt === 0 ? a : a + "_" + dt,
          t.memoizedProps
        )), dt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : _f(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function zd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = fe(e, a), n = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        dt = 0, u = _f(
          a,
          f,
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
  var Wl = !1, Ol = !1, Pt = !1, Mf = !1, Od = typeof WeakSet == "function" ? WeakSet : Set, $l = null, le = !1, Lu = !1, di = !1, Cf = !1;
  function ev(l, t, e) {
    if (l = l.containerInfo, es = cu, l = Co(l), yc(l)) {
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
            var f = 0, o = -1, g = -1, p = 0, N = 0, v = l, b = null;
            t: for (; ; ) {
              for (var R; v !== a || n !== 0 && v.nodeType !== 3 || (o = f + n), v !== i || u !== 0 && v.nodeType !== 3 || (g = f + u), v.nodeType === 3 && (f += v.nodeValue.length), (R = v.firstChild) !== null; )
                b = v, v = R;
              for (; ; ) {
                if (v === l) break t;
                if (b === a && ++p === n && (o = f), b === i && ++N === u && (g = f), (R = v.nextSibling) !== null) break;
                v = b, b = v.parentNode;
              }
              v = R;
            }
            a = o === -1 || g === -1 ? null : { start: o, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (as = { focusedElem: l, selectionRange: a }, cu = !1, e = (e & 335544064) === e, $l = t, t = e ? 9270 : 1024; $l !== null; ) {
      if (l = $l, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Of(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && pd(l), hi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Of(a), hi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && pd(l), hi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, $l = a) : (e && jd(l), hi(e));
      }
    }
    jt = null;
  }
  function hi(l) {
    for (; $l !== null; ) {
      var t = $l, e = l, a = t.alternate, u = t.flags;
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
            } catch (f) {
              Ml(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              os(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  os(a);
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
          e && a !== null && (e = fe(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = se(u.default, u.update), u !== "none" && Va(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(s(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, $l = a;
        break;
      }
      $l = t.return;
    }
  }
  function Ad(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(l, e), a & 4 && Qu(5, e);
        break;
      case 1:
        if (te(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              Ml(e, e.return, i);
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
              Ml(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && yd(e), a & 512 && $t(e, e.return);
        break;
      case 3:
        if (te(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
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
            Ml(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Td(e);
      case 26:
      case 5:
        te(l, e), t === null && a & 4 && pf(e), a & 512 && $t(e, e.return);
        break;
      case 12:
        te(l, e);
        break;
      case 31:
        te(l, e), a & 4 && Dd(l, e);
        break;
      case 13:
        te(l, e), a & 4 && Rd(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = mv.bind(
          null,
          e
        ), Wv(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Wl, !a) {
          var n = t !== null && t.memoizedState !== null || Ol;
          t = Wl, u = Ol, Wl = a, (Ol = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Lt(
            l,
            e,
            a
          )) : te(l, e), Wl = t, Ol = u;
        }
        break;
      case 30:
        te(l, e), a & 512 && $t(e, e.return);
        break;
      case 7:
        a & 512 && $t(e, e.return);
      default:
        te(l, e);
    }
  }
  function Df(l, t) {
    for (l = l.child; l !== null; )
      _d(l, t), l = l.sibling;
  }
  function _d(l, t) {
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
        } catch (o) {
          Ml(l, l.return, o);
        }
        Rf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, jl = !0;
        } catch (o) {
          Ml(l, l.return, o);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? ph(f, !0) : ph(l.stateNode, !1);
        } catch (o) {
          Ml(l, l.return, o);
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
  function Rf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              _d(e, a);
              break l;
            case 22:
              e.memoizedState === null && Rf(e, a);
              break l;
            default:
              Rf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Md(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Md(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var ql = null, ht = !1;
  function Qt(l, t, e) {
    for (e = e.child; e !== null; )
      Cd(l, t, e), e = e.sibling;
  }
  function Cd(l, t, e) {
    if (bt && typeof bt.onCommitFiberUnmount == "function")
      try {
        bt.onCommitFiberUnmount(ru, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Ol || et(e, t), Qt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Ol && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Ol || et(e, t), Xu(e);
        var a = ql, u = ht;
        Ve(e.type) && (ql = e.stateNode, ht = !1), Qt(
          l,
          t,
          e
        ), Hh(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), ql = a, ht = u;
        break;
      case 5:
        Ol || et(e, t), Xu(e);
      case 6:
        if (e.tag === 6 && Xu(e), a = ql, u = ht, ql = null, Qt(
          l,
          t,
          e
        ), ql = a, ht = u, ql !== null)
          if (ht)
            try {
              (ql.nodeType === 9 ? ql.body : ql.nodeName === "HTML" ? ql.ownerDocument.body : ql).removeChild(e.stateNode), jl = !0;
            } catch (n) {
              Ml(
                e,
                t,
                n
              );
            }
          else
            try {
              ql.removeChild(e.stateNode), jl = !0;
            } catch (n) {
              Ml(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        ql !== null && (ht ? (l = ql, Th(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), fu(l)) : Th(ql, e.stateNode));
        break;
      case 4:
        a = ql, u = ht, ql = e.stateNode.containerInfo, ht = !0, Qt(
          l,
          t,
          e
        ), ql = a, ht = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), Ol || Be(4, e, t), Qt(
          l,
          t,
          e
        );
        break;
      case 1:
        Ol || (et(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && gd(
          e,
          t,
          a
        )), Qt(
          l,
          t,
          e
        );
        break;
      case 21:
        Qt(
          l,
          t,
          e
        );
        break;
      case 22:
        Ol = (a = Ol) || e.memoizedState !== null, Qt(
          l,
          t,
          e
        ), Ol = a;
        break;
      case 30:
        et(e, t), Qt(
          l,
          t,
          e
        );
        break;
      case 7:
        Ol || et(e, t), Qt(
          l,
          t,
          e
        );
        break;
      default:
        Qt(
          l,
          t,
          e
        );
    }
  }
  function Dd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        fu(l);
      } catch (e) {
        Ml(t, t.return, e);
      }
    }
  }
  function Rd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        fu(l);
      } catch (e) {
        Ml(t, t.return, e);
      }
  }
  function av(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Od()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Od()), t;
      default:
        throw Error(s(435, l.tag));
    }
  }
  function mi(l, t) {
    var e = av(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = vv.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function ft(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, f = t, o = f;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Ve(o.type)) {
                ql = o.stateNode, ht = !1;
                break l;
              }
              break;
            case 5:
              ql = o.stateNode, ht = !1;
              break l;
            case 3:
            case 4:
              ql = o.stateNode.containerInfo, ht = !0;
              break l;
          }
          o = o.return;
        }
        if (ql === null) throw Error(s(160));
        Cd(i, f, n), ql = null, ht = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ud(t, l, e), t = t.sibling;
  }
  var Xt = null;
  function Ud(l, t, e) {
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
        ft(t, l, e), st(l), u & 4 && (Be(3, l, l.return), Qu(3, l), Be(5, l, l.return));
        break;
      case 1:
        ft(t, l, e), st(l), u & 512 && (Ol || a === null || et(a, a.return)), u & 64 && Wl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Xt, ft(t, l, e), st(l), u & 512 && (Ol || a === null || et(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Wl)
                  l.stateNode = gh(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[mu] || a[Il] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), at(a, t, e), a[Il] = l, Jl(a), t = a;
                        break l;
                      case "link":
                        if (n = Xh(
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
                        a = u.createElement(t), at(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Xh(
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
                        a = u.createElement(t), at(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    a[Il] = l, Jl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Wl || gs(n, l.type, l.stateNode);
            else
              l.stateNode = Qh(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || Ol || t.parentNode.removeChild(t)) : u.count--, e === null ? Wl || gs(n, l.type, l.stateNode) : Qh(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ef(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ft(t, l, e), st(l), u & 512 && (Ol || a === null || et(a, a.return)), a !== null && u & 4 && Ef(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Pt, Pt = !1, ft(t, l, e), Pt = n, st(l), u & 512 && (Ol || a === null || et(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Na(t, ""), jl = !0;
          } catch (p) {
            Ml(l, l.return, p);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ef(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Mf = !0);
        break;
      case 6:
        if (ft(t, l, e), st(l), u & 4) {
          if (l.stateNode === null)
            throw Error(s(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, jl = !0;
          } catch (p) {
            Ml(l, l.return, p);
          }
        }
        break;
      case 3:
        if (jl = !1, _i = null, n = Xt, Xt = ku(t.containerInfo), ft(t, l, e), Xt = n, st(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fu(t.containerInfo);
          } catch (p) {
            Ml(l, l.return, p);
          }
        Mf && (Mf = !1, Hd(l)), jl = !1;
        break;
      case 4:
        u = Pt, Pt = Wl, a = lo(), n = Xt, Xt = ku(
          l.stateNode.containerInfo
        ), ft(t, l, e), st(l), Xt = n, jl && Lu && (di = !0), jl = a, Pt = u;
        break;
      case 12:
        ft(t, l, e), st(l);
        break;
      case 31:
        ft(t, l, e), st(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 13:
        ft(t, l, e), st(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gi = St()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = Wl, o = Ol, g = Pt;
        Wl = f || n, Pt = g || n, Ol = o || i, ft(t, l, e), Ol = o, Pt = g, Wl = f, st(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Wl || Ol || (t = i || Ol, e = Wl, a = Ol, Wl = n || Wl, Ol = t, qe(l, 2), Wl = e, Ol = a), !n && Pt || Df(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, mi(l, e))));
        break;
      case 19:
        ft(t, l, e), st(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 30:
        u & 512 && (Ol || a === null || et(a, a.return)), u = lo(), n = Lu, i = (e & 335544064) === e, f = l.memoizedProps, Lu = i && se(
          f.default,
          f.update
        ) !== "none", ft(t, l, e), st(l), i && a !== null && jl && (l.flags |= 4), Lu = n, jl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Ol || a === null || et(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ft(t, l, e), st(l);
    }
  }
  function st(l) {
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
          if (Tf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (bf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(s(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, o = xf(l);
            fi(
              l,
              o,
              f,
              i
            );
            break;
          case 5:
            var g = e.stateNode;
            e.flags & 32 && (Na(g, ""), e.flags &= -33);
            var p = xf(l);
            fi(
              l,
              p,
              g,
              i
            );
            break;
          case 3:
          case 4:
            var N = e.stateNode.containerInfo, v = xf(l);
            jf(
              l,
              v,
              N,
              i
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (b) {
        Ml(l, l.return, b);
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
    else zd(t);
  }
  function Bd(l, t) {
    var e = l.alternate;
    if (e === null) Nf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Cf = le = !1, Ed(), Za(t, l), !le && !di) {
            if (l = kt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                xh(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Cf = !0;
          }
          kt = null;
          break;
        case 5:
          Za(t, l);
          break;
        case 4:
          a = le, le = !1, Za(t, l), le && (di = !0), le = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Nf(l, !1) : Za(t, l));
          break;
        case 30:
          a = le, u = Ed(), le = !1, Za(t, l), le && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = fe(n, i), i = fe(e.memoizedProps, i);
          var f = se(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, dt = 0, t = _f(
            l,
            e,
            t,
            i,
            f,
            n,
            !0
          ), dt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ka(
            l,
            l.memoizedProps.onUpdate
          ), kt = u) : u !== null && (u.push.apply(u, kt), kt = u), le = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Za(t, l);
      }
  }
  function te(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ad(l, t.alternate, t), t = t.sibling;
  }
  function qe(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Be(4, e, e.return), qe(
            e,
            a
          );
          break;
        case 1:
          et(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && gd(
            e,
            e.return,
            u
          ), qe(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Hh(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          et(e, e.return), e.tag !== 5 && e.tag !== 27 || Xu(e), qe(
            e,
            a
          );
          break;
        case 6:
          Xu(e);
          break;
        case 26:
          et(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || Ol || u.parentNode.removeChild(u), qe(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && qe(
            e,
            a
          );
          break;
        case 30:
          et(e, e.return), qe(
            e,
            a
          );
          break;
        case 7:
          et(e, e.return);
        default:
          qe(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Lt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Lt(
            u,
            n,
            e
          ), Qu(4, n);
          break;
        case 1:
          if (Lt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (p) {
              Ml(a, a.return, p);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var g = u.shared.hiddenCallbacks;
              if (g !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < g.length; u++)
                  ur(g[u], o);
            } catch (p) {
              Ml(a, a.return, p);
            }
          }
          f && i & 64 && yd(n), $t(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Td(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Sd(n), Lt(
            u,
            n,
            e
          ), f && a === null && i & 4 && pf(n), $t(n, n.return);
          break;
        case 6:
          Sd(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Wl || gs(
            ku(o.ownerDocument),
            n.type,
            o
          ), Lt(
            u,
            n,
            e
          ), f && a === null && i & 4 && pf(n), $t(n, n.return);
          break;
        case 12:
          Lt(
            u,
            n,
            e
          );
          break;
        case 31:
          Lt(
            u,
            n,
            e
          ), f && i & 4 && Dd(u, n);
          break;
        case 13:
          Lt(
            u,
            n,
            e
          ), f && i & 4 && Rd(u, n);
          break;
        case 22:
          n.memoizedState === null && Lt(
            u,
            n,
            e
          ), $t(n, n.return);
          break;
        case 30:
          Lt(
            u,
            n,
            e
          ), $t(n, n.return);
          break;
        case 7:
          $t(n, n.return);
        default:
          Lt(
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
  function Hf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ou(l));
  }
  function Bt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        qd(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Nd(t);
  }
  function qd(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && ri(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Bt(
          l,
          t,
          e,
          a
        ), n & 2048 && Qu(9, t);
        break;
      case 1:
        Bt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Bt(
          l,
          t,
          e,
          a
        ), u && Cf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ou(n)));
        break;
      case 12:
        if (n & 2048) {
          Bt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, f = i.id, o = i.onPostCommit;
            typeof o == "function" && o(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (g) {
            Ml(t, t.return, g);
          }
        } else
          Bt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Bt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Bt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && ri(f), i._visibility & 2 ? Bt(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && ri(t), i._visibility & 2 ? Bt(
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
        ))), n & 2048 && Uf(f, t);
        break;
      case 24:
        Bt(
          l,
          t,
          e,
          a
        ), n & 2048 && Hf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (It(n.child, !0), It(t.child, !0))), Bt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Bt(
          l,
          t,
          e,
          a
        );
    }
  }
  function wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = e, o = a, g = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            n,
            i,
            f,
            o,
            u
          ), Qu(8, i);
          break;
        case 23:
          break;
        case 22:
          var p = i.stateNode;
          i.memoizedState !== null ? p._visibility & 2 ? wa(
            n,
            i,
            f,
            o,
            u
          ) : Vu(
            n,
            i
          ) : (p._visibility |= 2, wa(
            n,
            i,
            f,
            o,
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
            f,
            o,
            u
          ), u && g & 2048 && Hf(i.alternate, i);
          break;
        default:
          wa(
            n,
            i,
            f,
            o,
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
            Vu(e, a), u & 2048 && Hf(a.alternate, a);
            break;
          default:
            Vu(e, a);
        }
        t = t.sibling;
      }
  }
  var ha = 8192;
  function ma(l, t, e) {
    if (l.subtreeFlags & ha)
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
        ma(
          l,
          t,
          e
        ), l.flags & ha && (l.memoizedState !== null ? sy(
          e,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && wh(e, l)));
        break;
      case 5:
        ma(
          l,
          t,
          e
        ), l.flags & ha && (l = l.stateNode, (t & 335544128) === t && wh(e, l));
        break;
      case 3:
      case 4:
        var a = Xt;
        Xt = ku(l.stateNode.containerInfo), ma(
          l,
          t,
          e
        ), Xt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ha, ha = 16777216, ma(
          l,
          t,
          e
        ), ha = a) : ma(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ha) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, jt === null && (jt = /* @__PURE__ */ new Map()), jt.set(a, u);
        }
        ma(
          l,
          t,
          e
        );
        break;
      default:
        ma(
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
          $l = a, Xd(
            a,
            l
          );
        }
      Gd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Qd(l), l = l.sibling;
  }
  function Qd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Zu(l), l.flags & 2048 && Be(9, l, l.return);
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
          $l = a, Xd(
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
          Be(8, t, t.return), vi(t);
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
  function Xd(l, t) {
    for (; $l !== null; ) {
      var e = $l;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, e, t);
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
      if (a = e.child, a !== null) a.return = e, $l = a;
      else
        l: for (e = l; $l !== null; ) {
          a = $l;
          var u = a.sibling, n = a.return;
          if (Md(a), a === e) {
            $l = null;
            break l;
          }
          if (u !== null) {
            u.return = n, $l = u;
            break l;
          }
          $l = n;
        }
    }
  }
  var uv = {
    getCacheForType: function(l) {
      var t = Pl(Ll), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Pl(Ll).controller.signal;
    }
  }, nv = typeof WeakMap == "function" ? WeakMap : Map, zl = 0, Rl = null, hl = null, vl = 0, _l = 0, Nt = null, Ye = !1, Ka = !1, Bf = !1, Se = 0, Ql = 0, Ge = 0, va = 0, yi = 0, zt = 0, Ja = 0, wu = null, mt = null, qf = !1, gi = 0, Ld = 0, Si = 1 / 0, bi = null, Qe = null, Yl = 0, Vt = null, ya = null, ee = 0, Yf = 0, Gf = null, Vd = null, Fa = null, Wa = null, $a = null, Ku = 0, Ti = null;
  function Ot() {
    return (zl & 2) !== 0 && vl !== 0 ? vl & -vl : F.T !== null ? Wf() : ws();
  }
  function Zd() {
    if (zt === 0)
      if ((vl & 536870912) === 0 || rl) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), zt = l;
      } else zt = 536870912;
    return l = lt.current, l !== null && (l.flags |= 32), zt;
  }
  function ka(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = jh(
        fe(l.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function vt(l, t, e) {
    (l === Rl && (_l === 2 || _l === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Xe(
      l,
      vl,
      zt,
      !1
    )), hu(l, e), ((zl & 2) === 0 || l !== Rl) && (l === Rl && ((zl & 2) === 0 && (va |= e), Ql === 4 && Xe(
      l,
      vl,
      zt,
      !1
    )), ae(l));
  }
  function wd(l, t, e) {
    if ((zl & 6) !== 0) throw Error(s(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || du(l, t), u = a ? fv(l, t) : Xf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ka && !a && Xe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !iv(e)) {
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
              var f = l;
              u = wu;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (Ia(f, i).flags |= 256), i = Xf(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Bf && !o) {
                  f.errorRecoveryDisabledLanes |= n, va |= n, u = 4;
                  break l;
                }
                n = mt, mt = u, n !== null && (mt === null ? mt = n : mt.push.apply(
                  mt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ia(l, 0), Xe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xe(
                a,
                t,
                zt,
                !Ye
              );
              break l;
            case 2:
              mt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (u = gi + 300 - St(), 10 < u)) {
            if (Xe(
              a,
              t,
              zt,
              !Ye
            ), yn(a, 0, !0) !== 0) break l;
            ee = t, a.timeoutHandle = is(
              Kd.bind(
                null,
                a,
                e,
                mt,
                bi,
                qf,
                t,
                zt,
                va,
                Ja,
                Ye,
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
            mt,
            bi,
            qf,
            t,
            zt,
            va,
            Ja,
            Ye,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ae(l);
  }
  function Kd(l, t, e, a, u, n, i, f, o, g, p, N, v, b) {
    l.timeoutHandle = -1;
    var R = t.subtreeFlags, J = (n & 335544064) === n;
    if (N = null, (J || R & 8192 || (R & 16785408) === 16785408) && (N = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, jt = null, Yd(
      t,
      n,
      N
    ), J && (R = N, J = l.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (R.count++, R.waitingForViewTransition = !0, R = ln.bind(R), J.finished.then(R, R))), R = (n & 62914560) === n ? gi - St() : (n & 4194048) === n ? Ld - St() : 0, R = oy(
      N,
      R
    ), R !== null)) {
      ee = n, l.cancelPendingCommit = R(
        lh.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          f,
          o,
          g,
          p,
          N,
          null,
          v,
          b
        )
      ), Xe(l, n, i, !g);
      return;
    }
    lh(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      f,
      o,
      g,
      p,
      N
    );
  }
  function iv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Et(n(), u)) return !1;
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
  function Xe(l, t, e, a) {
    t = Qs(l, t), t &= ~yi, t &= ~va, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - Tt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Ls(l, e, t);
  }
  function pi() {
    return (zl & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function Qf() {
    if (hl !== null) {
      if (_l === 0)
        var l = hl.return;
      else
        l = hl, de = aa = null, Jc(l), Ya = null, Mu = 0, l = hl;
      for (; l !== null; )
        vd(l.alternate, l), l = l.return;
      hl = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Mv(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), ee = 0, Qf(), Rl = l, hl = e = oe(l.current, null), vl = t, _l = 0, Nt = null, Ye = !1, Ka = du(l, t), Bf = !1, Ja = zt = yi = va = Ge = Ql = 0, mt = wu = null, qf = !1, Se = Qs(l, t), _n(), e;
  }
  function Jd(l, t) {
    cl = null, F.H = li, t === qa || t === Qn ? (t = lr(), _l = 3) : t === Uc ? (t = lr(), _l = 4) : _l = t === sf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Nt = t, hl === null && (Ql = 1, ti(
      l,
      Dt(t, l.current)
    ));
  }
  function Fd() {
    var l = lt.current;
    return l === null ? !0 : (vl & 4194048) === vl ? nt === null : (vl & 62914560) === vl || (vl & 536870912) !== 0 ? l === nt : !1;
  }
  function Wd() {
    var l = F.H;
    return F.H = li, l === null ? li : l;
  }
  function $d() {
    var l = F.A;
    return F.A = uv, l;
  }
  function Ei() {
    Ql = 4, Ye || (vl & 4194048) !== vl && lt.current !== null || (Ka = !0), (Ge & 134217727) === 0 && (va & 134217727) === 0 || Rl === null || Xe(
      Rl,
      vl,
      zt,
      !1
    );
  }
  function Xf(l, t, e) {
    var a = zl;
    zl |= 2;
    var u = Wd(), n = $d();
    (Rl !== l || vl !== t) && (bi = null, Ia(l, t)), t = !1;
    var i = Ql;
    l: do
      try {
        if (_l !== 0 && hl !== null) {
          var f = hl, o = Nt;
          switch (_l) {
            case 8:
              Qf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              lt.current === null && (t = !0);
              var g = _l;
              if (_l = 0, Nt = null, Pa(l, f, o, g), e && Ka) {
                i = 0;
                break l;
              }
              break;
            default:
              g = _l, _l = 0, Nt = null, Pa(l, f, o, g);
          }
        }
        cv(), i = Ql;
        break;
      } catch (p) {
        Jd(l, p);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = aa = null, zl = a, F.H = u, F.A = n, hl === null && (Rl = null, vl = 0, _n()), i;
  }
  function cv() {
    for (; hl !== null; ) kd(hl);
  }
  function fv(l, t) {
    var e = zl;
    zl |= 2;
    var a = Wd(), u = $d();
    Rl !== l || vl !== t ? (bi = null, Si = St() + 500, Ia(l, t)) : Ka = du(
      l,
      t
    );
    l: do
      try {
        if (_l !== 0 && hl !== null) {
          t = hl;
          var n = Nt;
          t: switch (_l) {
            case 1:
              _l = 0, Nt = null, Pa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Io(n)) {
                _l = 0, Nt = null, Id(t);
                break;
              }
              t = function() {
                _l !== 2 && _l !== 9 || Rl !== l || (_l = 7), ae(l);
              }, n.then(t, t);
              break l;
            case 3:
              _l = 7;
              break l;
            case 4:
              _l = 5;
              break l;
            case 7:
              Io(n) ? (_l = 0, Nt = null, Id(t)) : (_l = 0, Nt = null, Pa(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (hl.tag) {
                case 26:
                  i = hl.memoizedState;
                case 5:
                case 27:
                  var f = hl;
                  if (i ? Vh(i) : f.stateNode.complete) {
                    _l = 0, Nt = null;
                    var o = f.sibling;
                    if (o !== null) hl = o;
                    else {
                      var g = f.return;
                      g !== null ? (hl = g, xi(g)) : hl = null;
                    }
                    break t;
                  }
              }
              _l = 0, Nt = null, Pa(l, t, n, 5);
              break;
            case 6:
              _l = 0, Nt = null, Pa(l, t, n, 6);
              break;
            case 8:
              Qf(), Ql = 6;
              break l;
            default:
              throw Error(s(462));
          }
        }
        sv();
        break;
      } catch (p) {
        Jd(l, p);
      }
    while (!0);
    return de = aa = null, F.H = a, F.A = u, zl = e, hl !== null ? 0 : (Rl = null, vl = 0, _n(), Ql);
  }
  function sv() {
    for (; hl !== null && !zm(); )
      kd(hl);
  }
  function kd(l) {
    var t = hd(l.alternate, l, Se);
    l.memoizedProps = l.pendingProps, t === null ? xi(l) : hl = t;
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
          vl
        );
        break;
      case 11:
        t = id(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          vl
        );
        break;
      case 5:
        Jc(t);
        var a = t;
        a === Fl && (rl ? (Hn(a), a.tag === 5 && a.stateNode != null && (Hl = a.stateNode)) : (Hn(a), rl = !0));
      default:
        vd(e, t), t = hl = Xo(t, Se), t = hd(e, t, Se);
    }
    l.memoizedProps = l.pendingProps, t === null ? xi(l) : hl = t;
  }
  function Pa(l, t, e, a) {
    de = aa = null, Jc(t), Ya = null, Mu = 0;
    var u = t.return;
    try {
      if ($0(
        l,
        u,
        t,
        e,
        vl
      )) {
        Ql = 1, ti(
          l,
          Dt(e, l.current)
        ), hl = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw hl = u, n;
      Ql = 1, ti(
        l,
        Dt(e, l.current)
      ), hl = null;
      return;
    }
    t.flags & 32768 ? (rl || a === 1 ? l = !0 : Ka || (vl & 536870912) !== 0 ? l = !1 : (Ye = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = lt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Pd(t, l)) : xi(t);
  }
  function xi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Pd(
          t,
          Ye
        );
        return;
      }
      l = t.return;
      var e = lv(
        t.alternate,
        t,
        Se
      );
      if (e !== null) {
        hl = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        hl = t;
        return;
      }
      hl = t = l;
    } while (t !== null);
    Ql === 0 && (Ql = 5);
  }
  function Pd(l, t) {
    do {
      var e = tv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, hl = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        hl = l;
        return;
      }
      hl = l = e;
    } while (l !== null);
    Ql = 6, hl = null;
  }
  function lh(l, t, e, a, u, n, i, f, o, g, p, N) {
    l.cancelPendingCommit = null;
    do
      ji();
    while (Yl !== 0);
    if ((zl & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === l.current) throw Error(s(177));
      l === Rl && (hl = Rl = null, vl = 0), ya = t, Vt = l, ee = e, Gf = u, Vd = a, ov(
        l,
        t,
        e,
        i,
        f,
        o,
        N
      );
    }
  }
  function ov(l, t, e, a, u, n, i) {
    var f = t.lanes | t.childLanes;
    if (Yf = f, f |= pc, Bm(
      l,
      e,
      f,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? ($a = Y0(l), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, yv(dn, function() {
      return wf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = F.T, F.T = null, u = al.p, al.p = 2, n = zl, zl |= 4;
      try {
        ev(l, t, e);
      } finally {
        zl = n, al.p = u, F.T = a;
      }
    }
    Yl = 1, si ? Fa = Bv(
      i,
      l.containerInfo,
      $a,
      Lf,
      Vf,
      dv,
      Zf,
      wf,
      rv
    ) : (Lf(), Vf(), Zf());
  }
  function rv(l) {
    if (Yl !== 0) {
      var t = Vt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function dv() {
    Yl === 3 && (Yl = 0, Bd(ya, Vt), Yl = 4);
  }
  function Lf() {
    if (Yl === 1) {
      Yl = 0;
      var l = Vt, t = ya, e = ee, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = F.T, F.T = null;
        var u = al.p;
        al.p = 2;
        var n = zl;
        zl |= 4;
        try {
          Lu = di = !1, Ud(t, l, e), e = as;
          var i = Co(l.containerInfo), f = e.focusedElem, o = e.selectionRange;
          if (i !== f && f && f.ownerDocument && Mo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && yc(f)) {
              var g = o.start, p = o.end;
              if (p === void 0 && (p = g), "selectionStart" in f)
                f.selectionStart = g, f.selectionEnd = Math.min(
                  p,
                  f.value.length
                );
              else {
                var N = f.ownerDocument || document, v = N && N.defaultView || window;
                if (v.getSelection) {
                  var b = v.getSelection(), R = f.textContent.length, J = Math.min(o.start, R), fl = o.end === void 0 ? J : Math.min(o.end, R);
                  !b.extend && J > fl && (i = fl, fl = J, J = i);
                  var y = _o(
                    f,
                    J
                  ), h = _o(
                    f,
                    fl
                  );
                  if (y && h && (b.rangeCount !== 1 || b.anchorNode !== y.node || b.anchorOffset !== y.offset || b.focusNode !== h.node || b.focusOffset !== h.offset)) {
                    var S = N.createRange();
                    S.setStart(y.node, y.offset), b.removeAllRanges(), J > fl ? (b.addRange(S), b.extend(h.node, h.offset)) : (S.setEnd(h.node, h.offset), b.addRange(S));
                  }
                }
              }
            }
            for (N = [], b = f; b = b.parentNode; )
              b.nodeType === 1 && N.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < N.length; f++) {
              var j = N[f];
              j.element.scrollLeft = j.left, j.element.scrollTop = j.top;
            }
          }
          cu = !!es, as = es = null;
        } finally {
          zl = n, al.p = u, F.T = a;
        }
      }
      l.current = t, Yl = 2;
    }
  }
  function Vf() {
    if (Yl === 2) {
      Yl = 0;
      var l = Vt, t = ya, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = F.T, F.T = null;
        var a = al.p;
        al.p = 2;
        var u = zl;
        zl |= 4;
        try {
          Ad(l, t.alternate, t);
        } finally {
          zl = u, al.p = a, F.T = e;
        }
      }
      Yl = 3;
    }
  }
  function Zf() {
    if (Yl === 4 || Yl === 3) {
      Yl = 0;
      var l = Fa;
      Fa = null, Om();
      var t = Vt, e = ya, a = ee, u = Vd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Yl = 5 : (Yl = 0, ya = Vt = null, th(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qe = null), Ii(a), e = e.stateNode, bt && typeof bt.onCommitFiberRoot == "function")
        try {
          bt.onCommitFiberRoot(
            ru,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = F.T, n = al.p, al.p = 2, F.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < u.length; f++) {
            var o = u[f];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          F.T = e, al.p = n;
        }
      }
      if (u = Wa, i = $a, $a = null, u !== null && (Wa = null, i === null && (i = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (ee & 3) !== 0 && ji(), ae(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ti ? Ku++ : (Ku = 0, Ti = t) : (Ku = 0, Ti = null), Ju(0);
    }
  }
  function th(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ou(t)));
  }
  function ji() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), Lf(), Vf(), Zf(), wf();
  }
  function wf() {
    if (Yl !== 5) return !1;
    var l = Vt, t = Yf;
    Yf = 0;
    var e = Ii(ee), a = F.T, u = al.p;
    try {
      al.p = 32 > e ? 32 : e, F.T = null, e = Gf, Gf = null;
      var n = Vt, i = ee;
      if (Yl = 0, ya = Vt = null, ee = 0, (zl & 6) !== 0) throw Error(s(331));
      var f = zl;
      if (zl |= 4, Qd(n.current), qd(
        n,
        n.current,
        i,
        e
      ), zl = f, Ju(0, !1), bt && typeof bt.onPostCommitFiberRoot == "function")
        try {
          bt.onPostCommitFiberRoot(ru, n);
        } catch {
        }
      return !0;
    } finally {
      al.p = u, F.T = a, th(l, t);
    }
  }
  function eh(l, t, e) {
    t = Dt(e, t), t = ff(l.stateNode, t, 2), l = De(l, t, 2), l !== null && (hu(l, 2), ae(l));
  }
  function Ml(l, t, e) {
    if (l.tag === 3)
      eh(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          eh(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Qe === null || !Qe.has(a))) {
            l = Dt(e, l), e = Ir(2), a = De(t, e, 2), a !== null && (Pr(
              e,
              a,
              t,
              l
            ), hu(a, 2), ae(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new nv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Bf = !0, u.add(e), l = hv.bind(null, l, t, e), t.then(l, l));
  }
  function hv(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, Rl === l && (vl & e) === e && ((Ql === 4 || Ql === 3 && (vl & 62914560) === vl && 300 > St() - gi) && (zl & 2) === 0 ? Ia(l, 0) : yi |= e, Ja === vl && (Ja = 0)), ae(l);
  }
  function ah(l, t) {
    t === 0 && (t = Xs()), l = la(l, t), l !== null && (hu(l, t), ae(l));
  }
  function mv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), ah(l, e);
  }
  function vv(l, t) {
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
        throw Error(s(314));
    }
    a !== null && a.delete(t), ah(l, e);
  }
  function yv(l, t) {
    return Fi(l, t);
  }
  var lu = null, tu = null, Jf = !1, Ni = !1, Ff = !1, Le = 0;
  function ae(l) {
    l !== tu && l.next === null && (tu === null ? lu = tu = l : tu = tu.next = l), Ni = !0, Jf || (Jf = !0, Sv());
  }
  function Ju(l, t) {
    if (!Ff && Ni) {
      Ff = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - Tt(42 | l) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, ch(a, n));
          } else
            n = vl, n = yn(
              a,
              a === Rl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || du(a, n) || (e = !0, ch(a, n));
          a = a.next;
        }
      while (e);
      Ff = !1;
    }
  }
  function gv() {
    uh();
  }
  function uh() {
    Ni = Jf = !1;
    var l = 0;
    Le !== 0 && _v() && (l = Le);
    for (var t = St(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = nh(a, t);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (tu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ni = !0)), a = u;
    }
    Yl !== 0 && Yl !== 5 || Ju(l), Le !== 0 && (Le = 0);
  }
  function nh(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - Tt(n), f = 1 << i, o = u[i];
      o === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[i] = Hm(f, t)) : o <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = Rl, e = vl, e = yn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (_l === 2 || _l === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Wi(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || du(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Wi(a), Ii(e)) {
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
      return a = ih.bind(null, l), e = Fi(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Wi(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function ih(l, t) {
    if (Yl !== 0 && Yl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (ji() && l.callbackNode !== e)
      return null;
    var a = vl;
    return a = yn(
      l,
      l === Rl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (wd(l, a, t), nh(l, St()), l.callbackNode != null && l.callbackNode === e ? ih.bind(null, l) : null);
  }
  function ch(l, t) {
    if (ji()) return null;
    wd(l, t, !0);
  }
  function Sv() {
    Cv(function() {
      (zl & 6) !== 0 ? Fi(
        qs,
        gv
      ) : uh();
    });
  }
  function Wf() {
    if (Le === 0) {
      var l = ia;
      l === 0 && (l = hn, hn <<= 1, (hn & 261888) === 0 && (hn = 256)), Le = l;
    }
    return Le;
  }
  function fh(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : pn(l);
  }
  function bv(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = fh(
        (u[ot] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ot] || null) ? fh(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new Nn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Le !== 0) {
                  var o = new FormData(u, i);
                  ef(
                    e,
                    {
                      pending: !0,
                      data: o,
                      method: u.method,
                      action: n
                    },
                    null,
                    o
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), o = new FormData(u, i), ef(
                  e,
                  {
                    pending: !0,
                    data: o,
                    method: u.method,
                    action: n
                  },
                  n,
                  o
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var $f = 0; $f < Tc.length; $f++) {
    var kf = Tc[$f], Tv = kf.toLowerCase(), pv = kf[0].toUpperCase() + kf.slice(1);
    Gt(
      Tv,
      "on" + pv
    );
  }
  Gt(Uo, "onAnimationEnd"), Gt(Ho, "onAnimationIteration"), Gt(Bo, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(M0, "onTransitionRun"), Gt(C0, "onTransitionStart"), Gt(D0, "onTransitionCancel"), Gt(qo, "onTransitionEnd"), xa("onMouseEnter", ["mouseout", "mouseover"]), xa("onMouseLeave", ["mouseout", "mouseover"]), xa("onPointerEnter", ["pointerout", "pointerover"]), xa("onPointerLeave", ["pointerout", "pointerover"]), ke(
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
  ), Ev = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fu)
  );
  function sh(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], o = f.instance, g = f.currentTarget;
            if (f = f.listener, o !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = g;
            try {
              n(u);
            } catch (p) {
              An(p);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], o = f.instance, g = f.currentTarget, f = f.listener, o !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = g;
            try {
              n(u);
            } catch (p) {
              An(p);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function ml(l, t) {
    var e = t[Js];
    e === void 0 && (e = t[Js] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (oh(t, l, 2, !1), e.add(a));
  }
  function If(l, t, e) {
    var a = 0;
    t && (a |= 4), oh(
      e,
      l,
      a,
      t
    );
  }
  var zi = "_reactListening" + Math.random().toString(36).slice(2);
  function Pf(l) {
    if (!l[zi]) {
      l[zi] = !0, $s.forEach(function(e) {
        e !== "selectionchange" && (Ev.has(e) || If(e, !1, l), If(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[zi] || (t[zi] = !0, If("selectionchange", !1, t));
    }
  }
  function oh(l, t, e, a) {
    switch (Ph(t)) {
      case 2:
        var u = my;
        break;
      case 8:
        u = vy;
        break;
      default:
        u = bs;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ic || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function ls(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = $e(f), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    so(function() {
      var g = n, p = uc(e), N = [];
      l: {
        var v = Yo.get(l);
        if (v !== void 0) {
          var b = Nn, R = l;
          switch (l) {
            case "keypress":
              if (xn(e) === 0) break l;
            case "keydown":
            case "keyup":
              b = i0;
              break;
            case "focusin":
              R = "focus", b = oc;
              break;
            case "focusout":
              R = "blur", b = oc;
              break;
            case "beforeblur":
            case "afterblur":
              b = oc;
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
              b = ho;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = Fm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = r0;
              break;
            case Uo:
            case Ho:
            case Bo:
              b = km;
              break;
            case qo:
              b = h0;
              break;
            case "scroll":
            case "scrollend":
              b = Km;
              break;
            case "wheel":
              b = v0;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Pm;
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
              b = s0;
              break;
            case "toggle":
            case "beforetoggle":
              b = g0;
          }
          var J = (t & 4) !== 0, fl = !J && (l === "scroll" || l === "scrollend"), y = J ? v !== null ? v + "Capture" : null : v;
          J = [];
          for (var h = g, S; h !== null; ) {
            var j = h;
            if (S = j.stateNode, j = j.tag, j !== 5 && j !== 26 && j !== 27 || S === null || y === null || (j = yu(h, y), j != null && J.push(
              Wu(h, j, S)
            )), fl) break;
            h = h.return;
          }
          0 < J.length && (v = new b(
            v,
            R,
            null,
            e,
            p
          ), N.push({ event: v, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", b && e !== ac && (R = e.relatedTarget || e.fromElement) && ($e(R) || R[Ta]))
            break l;
          (v || b) && (R = p.window === p ? p : (b = p.ownerDocument) ? b.defaultView || b.parentWindow : window, v ? (b = e.relatedTarget || e.toElement, v = g, b = b ? $e(b) : null, b !== null && (fl = q(b), J = b.tag, b !== fl || J !== 5 && J !== 27 && J !== 6) && (b = null)) : (v = null, b = g), v !== b && (J = ho, j = "onMouseLeave", y = "onMouseEnter", h = "mouse", (l === "pointerout" || l === "pointerover") && (J = vo, j = "onPointerLeave", y = "onPointerEnter", h = "pointer"), fl = v == null ? R : vu(v), S = b == null ? R : vu(b), R = new J(
            j,
            h + "leave",
            v,
            e,
            p
          ), R.target = fl, R.relatedTarget = S, j = null, $e(p) === g && (J = new J(
            y,
            h + "enter",
            b,
            e,
            p
          ), J.target = S, J.relatedTarget = fl, j = J), fl = j, J = v && b ? U(
            v,
            b,
            xv
          ) : null, v !== null && rh(
            N,
            R,
            v,
            J,
            !1
          ), b !== null && fl !== null && rh(
            N,
            fl,
            b,
            J,
            !0
          )));
        }
        l: {
          if (v = g ? vu(g) : window, b = v.nodeName && v.nodeName.toLowerCase(), b === "select" || b === "input" && v.type === "file")
            var L = xo;
          else if (po(v))
            if (jo)
              L = O0;
            else {
              L = N0;
              var yl = j0;
            }
          else
            b = v.nodeName, !b || b.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? g && ec(g.elementType) && (L = xo) : L = z0;
          if (L && (L = L(l, g))) {
            Eo(
              N,
              L,
              e,
              p
            );
            break l;
          }
          yl && yl(l, v, g);
        }
        switch (yl = g ? vu(g) : window, l) {
          case "focusin":
            (po(yl) || yl.contentEditable === "true") && (_a = yl, gc = g, ju = null);
            break;
          case "focusout":
            ju = gc = _a = null;
            break;
          case "mousedown":
            Sc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Sc = !1, Do(N, e, p);
            break;
          case "selectionchange":
            if (_0) break;
          case "keydown":
          case "keyup":
            Do(N, e, p);
        }
        var W;
        if (dc)
          l: {
            switch (l) {
              case "compositionstart":
                var tl = "onCompositionStart";
                break l;
              case "compositionend":
                tl = "onCompositionEnd";
                break l;
              case "compositionupdate":
                tl = "onCompositionUpdate";
                break l;
            }
            tl = void 0;
          }
        else
          Aa ? bo(l, e) && (tl = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (tl = "onCompositionStart");
        tl && (yo && e.locale !== "ko" && (Aa || tl !== "onCompositionStart" ? tl === "onCompositionEnd" && Aa && (W = oo()) : (xe = p, cc = "value" in xe ? xe.value : xe.textContent, Aa = !0)), yl = Oi(g, tl), 0 < yl.length && (tl = new mo(
          tl,
          l,
          null,
          e,
          p
        ), N.push({ event: tl, listeners: yl }), W ? tl.data = W : (W = To(e), W !== null && (tl.data = W)))), (W = b0 ? T0(l, e) : p0(l, e)) && (tl = Oi(g, "onBeforeInput"), 0 < tl.length && (yl = new mo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          p
        ), N.push({
          event: yl,
          listeners: tl
        }), yl.data = W)), bv(
          N,
          l,
          g,
          e,
          p
        );
      }
      sh(N, t);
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
  function xv(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function rh(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var f = e, o = f.alternate, g = f.stateNode;
      if (f = f.tag, o !== null && o === a) break;
      f !== 5 && f !== 26 && f !== 27 || g === null || (o = g, u ? (g = yu(e, n), g != null && i.unshift(
        Wu(e, g, o)
      )) : u || (g = yu(e, n), g != null && i.push(
        Wu(e, g, o)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var jv = /\r\n?/g, Nv = /\u0000|\uFFFD/g;
  function dh(l) {
    return (typeof l == "string" ? l : "" + l).replace(jv, `
`).replace(Nv, "");
  }
  function hh(l, t) {
    return t = dh(t), dh(l) === t;
  }
  function Cl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Na(l, "" + a);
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
        a = pn(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && Cl(l, t, "name", u.name, u, null), Cl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Cl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Cl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Cl(l, t, "encType", u.encType, u, null), Cl(l, t, "method", u.method, u, null), Cl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = pn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Jt);
        return;
      case "onScroll":
        a != null && ml("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ml("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(s(60));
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
        e = pn(a), l.setAttributeNS(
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
        ml("beforetoggle", l), ml("toggle", l), bn(l, "popover", a);
        break;
      case "xlinkActuate":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ie(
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
          e = Zm.get(e) || e, bn(l, e, a);
        else return;
    }
    jl = !0;
  }
  function ts(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        co(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(s(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Na(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ml("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ml("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Jt);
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
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[ot] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            jl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : bn(l, e, a);
          }
        return;
    }
    jl = !0;
  }
  function at(l, t, e) {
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
        ml("error", l), ml("load", l);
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
                  throw Error(s(137, t));
                default:
                  Cl(l, t, n, i, e, null);
              }
          }
        u && Cl(l, t, "srcSet", e.srcSet, e, null), a && Cl(l, t, "src", e.src, e, null);
        return;
      case "input":
        ml("invalid", l);
        var f = n = i = u = null, o = null, g = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var p = e[a];
            if (p != null)
              switch (a) {
                case "name":
                  u = p;
                  break;
                case "type":
                  i = p;
                  break;
                case "checked":
                  o = p;
                  break;
                case "defaultChecked":
                  g = p;
                  break;
                case "value":
                  n = p;
                  break;
                case "defaultValue":
                  f = p;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (p != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Cl(l, t, a, p, e, null);
              }
          }
        ao(
          l,
          n,
          f,
          o,
          g,
          i,
          u,
          !1
        );
        return;
      case "select":
        ml("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                Cl(l, t, u, f, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? ja(l, !!a, t, !1) : e != null && ja(l, !!a, e, !0);
        return;
      case "textarea":
        ml("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (f = e[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(s(91));
                break;
              default:
                Cl(l, t, i, f, e, null);
            }
        no(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : Cl(l, t, o, a, e, null));
        return;
      case "dialog":
        ml("beforetoggle", l), ml("toggle", l), ml("cancel", l), ml("close", l);
        break;
      case "iframe":
      case "object":
        ml("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fu.length; a++)
          ml(Fu[a], l);
        break;
      case "image":
        ml("error", l), ml("load", l);
        break;
      case "details":
        ml("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        ml("error", l), ml("load", l);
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
                throw Error(s(137, t));
              default:
                Cl(l, t, g, a, e, null);
            }
        return;
      default:
        if (ec(t)) {
          for (p in e)
            e.hasOwnProperty(p) && (a = e[p], a !== void 0 && ts(
              l,
              t,
              p,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && Cl(l, t, f, a, e, null));
  }
  var zv = {};
  function Ov(l, t, e, a) {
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
        var u = null, n = null, i = null, f = null, o = null, g = null, p = null;
        for (b in e) {
          var N = e[b];
          if (e.hasOwnProperty(b) && N != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = N;
              default:
                a.hasOwnProperty(b) || Cl(l, t, b, null, a, N);
            }
        }
        for (var v in a) {
          var b = a[v];
          if (N = e[v], a.hasOwnProperty(v) && (b != null || N != null))
            switch (v) {
              case "type":
                b !== N && (jl = !0), n = b;
                break;
              case "name":
                b !== N && (jl = !0), u = b;
                break;
              case "checked":
                b !== N && (jl = !0), g = b;
                break;
              case "defaultChecked":
                b !== N && (jl = !0), p = b;
                break;
              case "value":
                b !== N && (jl = !0), i = b;
                break;
              case "defaultValue":
                b !== N && (jl = !0), f = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(s(137, t));
                break;
              default:
                b !== N && Cl(
                  l,
                  t,
                  v,
                  b,
                  a,
                  N
                );
            }
        }
        lc(
          l,
          i,
          f,
          o,
          g,
          p,
          n,
          u
        );
        return;
      case "select":
        b = i = f = v = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                b = o;
              default:
                a.hasOwnProperty(n) || Cl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  o
                );
            }
        for (u in a)
          if (n = a[u], o = e[u], a.hasOwnProperty(u) && (n != null || o != null))
            switch (u) {
              case "value":
                n !== o && (jl = !0), v = n;
                break;
              case "defaultValue":
                n !== o && (jl = !0), f = n;
                break;
              case "multiple":
                n !== o && (jl = !0), i = n;
              default:
                n !== o && Cl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = f, e = i, a = b, v != null ? ja(l, !!e, v, !1) : !!a != !!e && (t != null ? ja(l, !!e, t, !0) : ja(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = v = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Cl(l, t, f, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (jl = !0), v = u;
                break;
              case "defaultValue":
                u !== n && (jl = !0), b = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(s(91));
                break;
              default:
                u !== n && Cl(l, t, i, u, a, n);
            }
        uo(l, v, b);
        return;
      case "option":
        for (var R in e)
          v = e[R], e.hasOwnProperty(R) && v != null && !a.hasOwnProperty(R) && (R === "selected" ? l.selected = !1 : Cl(
            l,
            t,
            R,
            null,
            a,
            v
          ));
        for (o in a)
          v = a[o], b = e[o], a.hasOwnProperty(o) && v !== b && (v != null || b != null) && (o === "selected" ? (v !== b && (jl = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : Cl(
            l,
            t,
            o,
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
        for (var J in e)
          v = e[J], e.hasOwnProperty(J) && v != null && !a.hasOwnProperty(J) && Cl(l, t, J, null, a, v);
        for (g in a)
          if (v = a[g], b = e[g], a.hasOwnProperty(g) && v !== b && (v != null || b != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(s(137, t));
                break;
              default:
                Cl(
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
        if (ec(t)) {
          for (var fl in e)
            v = e[fl], e.hasOwnProperty(fl) && v !== void 0 && !a.hasOwnProperty(fl) && ts(
              l,
              t,
              fl,
              void 0,
              a,
              v
            );
          for (p in a)
            v = a[p], b = e[p], !a.hasOwnProperty(p) || v === b || v === void 0 && b === void 0 || ts(
              l,
              t,
              p,
              v,
              a,
              b
            );
          return;
        }
    }
    for (var y in e)
      v = e[y], e.hasOwnProperty(y) && v != null && !a.hasOwnProperty(y) && Cl(l, t, y, null, a, v);
    for (N in a)
      v = a[N], b = e[N], !a.hasOwnProperty(N) || v === b || v == null && b == null || Cl(l, t, N, v, a, b);
  }
  function mh(l) {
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
  function Av() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, f = u.duration;
        if (n && f && mh(i)) {
          for (i = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], g = o.startTime;
            if (g > f) break;
            var p = o.transferSize, N = o.initiatorType;
            p && mh(N) && (o = o.responseEnd, i += p * (o < f ? 1 : (f - g) / (o - g)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var es = null, as = null;
  function $u(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function vh(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function yh(l, t) {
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
  function gh(l, t, e, a) {
    return e = $u(
      e
    ).createElement(l), e[Il] = a, e[ot] = t, at(e, l, t), Jl(e), e;
  }
  function us(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ns = null;
  function _v() {
    var l = window.event;
    return l && l.type === "popstate" ? l === ns ? !1 : (ns = l, !0) : (ns = null, !1);
  }
  var is = typeof setTimeout == "function" ? setTimeout : void 0, Mv = typeof clearTimeout == "function" ? clearTimeout : void 0, Sh = typeof Promise == "function" ? Promise : void 0, bh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : is, Cv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sh < "u" ? function(l) {
    return Sh.resolve(null).then(l).catch(Dv);
  } : is;
  function Dv(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function Th(l, t) {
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
            var i = n.nextSibling, f = n.nodeName;
            n[mu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && ms(l.ownerDocument.body);
      e = u;
    } while (e);
    fu(t);
  }
  function ph(l, t) {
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
  function Eh(l, t, e) {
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
  function xh(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Rv(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function cs(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Rv(t, e, l);
  }
  function Uv(l) {
    return l.documentElement.clientHeight;
  }
  function Hv(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Bv(l, t, e, a, u, n, i, f, o) {
    var g = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var p = g.startViewTransition({
        update: function() {
          var v = g.defaultView, b = v.navigation && v.navigation.transition, R = g.fonts.status;
          a();
          var J = [];
          if (R === "loaded" && (Uv(g), g.fonts.status === "loading" && J.push(g.fonts.ready)), R = J.length, l !== null)
            for (var fl = l.suspenseyImages, y = 0, h = 0; h < fl.length; h++) {
              var S = fl[h];
              if (!S.complete) {
                var j = S.getBoundingClientRect();
                if (0 < j.bottom && 0 < j.right && j.top < v.innerHeight && j.left < v.innerWidth) {
                  if (y += Zh(S), y > Mi) {
                    J.length = R;
                    break;
                  }
                  S = new Promise(
                    Hv.bind(S)
                  ), J.push(S);
                }
              }
            }
          if (0 < J.length)
            return v = Promise.race([
              Promise.all(J),
              new Promise(function(L) {
                return setTimeout(L, 500);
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
      g.__reactViewTransition = p;
      var N = [];
      return p.ready.then(
        function() {
          for (var v = g.documentElement.getAnimations({
            subtree: !0
          }), b = 0; b < v.length; b++) {
            var R = v[b], J = R.effect, fl = J.pseudoElement;
            if (fl != null && fl.startsWith("::view-transition")) {
              N.push(R), R = J.getKeyframes();
              for (var y = fl = void 0, h = !0, S = 0; S < R.length; S++) {
                var j = R[S], L = j.width;
                if (fl === void 0) fl = L;
                else if (fl !== L) {
                  h = !1;
                  break;
                }
                if (L = j.height, y === void 0) y = L;
                else if (y !== L) {
                  h = !1;
                  break;
                }
                delete j.width, delete j.height, j.transform === "none" && delete j.transform;
              }
              h && fl !== void 0 && y !== void 0 && (J.setKeyframes(R), h = getComputedStyle(
                J.target,
                J.pseudoElement
              ), h.width !== fl || h.height !== y) && (h = R[0], h.width = fl, h.height = y, h = R[R.length - 1], h.width = fl, h.height = y, J.setKeyframes(R));
            }
          }
          i();
        },
        function(v) {
          g.__reactViewTransition === p && (g.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && o(v);
          } finally {
            a(), u(), i();
          }
        }
      ), p.finished.finally(function() {
        for (var v = 0; v < N.length; v++)
          N[v].cancel();
        g.__reactViewTransition === p && (g.__reactViewTransition = null), f();
      }), p;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : A({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ga.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function jh(l) {
    return {
      name: l,
      group: new ga("group", l),
      imagePair: new ga("image-pair", l),
      old: new ga("old", l),
      new: new ga("new", l)
    };
  }
  function At(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  At.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (zh(n, l, t, e) === -1) {
        var i = this, f = t;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(o) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, o) : t.handleEvent(o);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = eu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), d(
          this._fragmentFiber.child,
          !1,
          qv,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function qv(l, t, e, a) {
    return ll(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  At.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = zh(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = eu(u.optionsOrUseCapture), d(
        this._fragmentFiber.child,
        !1,
        Yv,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Yv(l, t, e, a) {
    return ll(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Nh(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function zh(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Nh(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Nh(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  At.prototype.dispatchEvent = function(l) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ll(t);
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
  }, At.prototype.focus = function(l) {
    d(
      this._fragmentFiber.child,
      !0,
      Oh,
      l,
      void 0,
      void 0
    );
  };
  function Oh(l, t) {
    return l.tag === 6 ? !1 : (l = ll(l), $v(l, t));
  }
  At.prototype.focusLast = function(l) {
    var t = [];
    d(
      this._fragmentFiber.child,
      !0,
      fs,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Oh(t[e], l); e--) ;
  };
  function fs(l, t) {
    return t.push(l), !1;
  }
  At.prototype.blur = function() {
    var l = x(
      this._fragmentFiber
    );
    l !== null && (l = ll(l), l = $u(l).activeElement, l !== null && d(
      this._fragmentFiber.child,
      !1,
      Gv,
      l,
      void 0,
      void 0
    ));
  };
  function Gv(l, t) {
    return l.tag === 6 ? !1 : (l = ll(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  At.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), d(
      this._fragmentFiber.child,
      !1,
      Qv,
      l,
      void 0,
      void 0
    );
  };
  function Qv(l, t) {
    return l.tag === 6 || (l = ll(l), t.observe(l)), !1;
  }
  At.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), d(
        this._fragmentFiber.child,
        !1,
        Xv,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Zt.length; e++) {
        var a = Zt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Zt[t++] = a;
      }
      Zt.length = t;
    }
  };
  function Xv(l, t) {
    return l.tag === 6 || (l = ll(l), t.unobserve(l)), !1;
  }
  var Zt = [], ss = !1;
  function Lv(l, t, e) {
    Zt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), ss || (ss = !0, kv(function() {
      ss = !1;
      var a = Zt;
      Zt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  At.prototype.getClientRects = function() {
    var l = [];
    return d(
      this._fragmentFiber.child,
      !1,
      Vv,
      l,
      void 0,
      void 0
    ), l;
  };
  function Vv(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = ll(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  At.prototype.getRootNode = function(l) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : ll(t).getRootNode(l);
  }, At.prototype.compareDocumentPosition = function(l) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    d(
      this._fragmentFiber.child,
      !1,
      fs,
      e,
      void 0,
      void 0
    );
    var a = ll(t);
    if (e.length === 0) {
      if (e = a, X(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = P(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = ll(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ll(e[0]), u = ll(e[e.length - 1]);
    var n = X(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zv(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Zv(l, t, e, a, u) {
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
        for (n = t, t = x(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = U(
      e,
      n,
      Z
    ), t === null ? t = !1 : (d(
      t,
      !0,
      dl,
      n,
      e
    ), n = T, T = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = U(
      a,
      n,
      Z
    ), t === null ? t = !1 : (d(
      t,
      !0,
      Q,
      n,
      a
    ), n = T, K = T = null, t = n !== null)), t) : !1;
  }
  function Ah(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  At.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(s(566));
    var t = [];
    d(
      this._fragmentFiber.child,
      !1,
      fs,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = P(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || x(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = ll(a), Ah(l, e);
        return;
      }
      if (a = ll(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = ll(u), Ah(u, e)) : ll(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function wv(l, t) {
    return l = ll(l), _h(l, t), !1;
  }
  function _h(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Mh(l, t) {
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
      for (var i = 0, f = 0; f < Zt.length; f++) {
        var o = Zt[f];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (Zt[i++] = o);
      }
      Zt.length = i, n.observe(l);
    }), _h(l, t));
  }
  function Kv(l, t) {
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
      typeof n.rootMargin == "string" ? Lv(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function os(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          os(e), Sn(e);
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
  function Jv(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[mu])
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
      if (l = qt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Fv(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Ch(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function rs(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function ds(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Wv(l, t) {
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
  function qt(l) {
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
  var hs = null;
  function Dh(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return qt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Rh(l) {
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
  function $v(l, t) {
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
  function kv(l) {
    bh(function() {
      bh(function(t) {
        return l(t);
      });
    });
  }
  function Uh(l, t, e) {
    switch (t = $u(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(s(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(s(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(s(454));
        return l;
      default:
        throw Error(s(451));
    }
  }
  function Hh(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && Cl(l, t, a, null, zv, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Jt && (l.onclick = null), Sn(l);
  }
  function ms(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Yt = /* @__PURE__ */ new Map(), Bh = /* @__PURE__ */ new Set();
  function ku(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var be = al.d;
  al.d = {
    f: Iv,
    r: Pv,
    D: ly,
    C: ty,
    L: ey,
    m: ay,
    X: ny,
    S: uy,
    M: iy
  };
  function Iv() {
    var l = be.f(), t = pi();
    return l || t;
  }
  function Pv(l) {
    var t = pa(l);
    t !== null && t.tag === 5 && t.type === "form" ? Yr(t) : be.r(l);
  }
  var au = typeof document > "u" ? null : document;
  function qh(l, t, e) {
    var a = au;
    if (a && typeof t == "string" && t) {
      var u = Mt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Bh.has(u) || (Bh.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), at(t, "link", l), Jl(t), a.head.appendChild(t)));
    }
  }
  function ly(l) {
    be.D(l), qh("dns-prefetch", l, null);
  }
  function ty(l, t) {
    be.C(l, t), qh("preconnect", l, t);
  }
  function ey(l, t, e) {
    be.L(l, t, e);
    var a = au;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Mt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Mt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Mt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Mt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = uu(l);
          break;
        case "script":
          n = nu(l);
      }
      if (!(Yt.has(n) || (l = A(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Yt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Iu(n)) || t === "script" && a.querySelector(Pu(n))))) {
        var i = a.createElement("link");
        at(i, "link", l), t === "style" && (i[gn] = !0, i.onload = i.onerror = function() {
          Ws(i);
        }), Jl(i), a.head.appendChild(i);
      }
    }
  }
  function ay(l, t) {
    be.m(l, t);
    var e = au;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Mt(a) + '"][href="' + Mt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = nu(l);
      }
      if (!Yt.has(n) && (l = A({ rel: "modulepreload", href: l }, t), Yt.set(n, l), e.querySelector(u) === null)) {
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
        a = e.createElement("link"), at(a, "link", l), Jl(a), e.head.appendChild(a);
      }
    }
  }
  function uy(l, t, e) {
    be.S(l, t, e);
    var a = au;
    if (a && l) {
      var u = Ea(a).hoistableStyles, n = uu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          Iu(n)
        ))
          f.loading = 5;
        else {
          l = A(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Yt.get(n)) && vs(l, e);
          var o = i = a.createElement("link");
          Jl(o), at(o, "link", l), o._p = new Promise(function(g, p) {
            o.onload = g, o.onerror = p;
          }), o.addEventListener("load", function() {
            f.loading |= 1;
          }), o.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Ai(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, u.set(n, i);
      }
    }
  }
  function ny(l, t) {
    be.X(l, t);
    var e = au;
    if (e && l) {
      var a = Ea(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = A({ src: l, async: !0 }, t), (t = Yt.get(u)) && ys(l, t), n = e.createElement("script"), Jl(n), at(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function iy(l, t) {
    be.M(l, t);
    var e = au;
    if (e && l) {
      var a = Ea(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = A({ src: l, async: !0, type: "module" }, t), (t = Yt.get(u)) && ys(l, t), n = e.createElement("script"), Jl(n), at(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Yh(l, t, e, a) {
    var u = (u = Te.current) ? ku(u) : null;
    if (!u) throw Error(s(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = uu(e.href), t = Ea(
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
          var n = Ea(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            Iu(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Yt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Yt.set(l, n)), cy(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(s(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = nu(e), t = Ea(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, l));
    }
  }
  function uu(l) {
    return 'href="' + Mt(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Gh(l) {
    return A({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function cy(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Ws.bind(null, t), at(t, "link", e), Jl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function nu(l) {
    return '[src="' + Mt(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function Qh(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Mt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Jl(a), a;
          var u = A({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Jl(a), at(a, "style", u), Ai(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = uu(e.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Jl(n), n;
          a = Gh(e), (u = Yt.get(u)) && vs(a, u), n = (l.ownerDocument || l).createElement("link"), Jl(n);
          var i = n;
          return i._p = new Promise(function(f, o) {
            i.onload = f, i.onerror = o;
          }), at(n, "link", a), t.state.loading |= 4, Ai(n, e.precedence, l), t.instance = n;
        case "script":
          return n = nu(e.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Jl(u), u) : (a = e, (u = Yt.get(n)) && (a = A({}, e), ys(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Jl(u), at(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ai(a, e.precedence, l));
    return t.instance;
  }
  function Ai(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function vs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ys(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var _i = null;
  function Xh(l, t, e) {
    if (_i === null) {
      var a = /* @__PURE__ */ new Map(), u = _i = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = _i, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[mu] || n[Il] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = a.get(i);
        f ? f.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function gs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function fy(l, t, e) {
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
  function Lh(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Vh(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Zh(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function wh(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Zh(t), l.suspenseyImages.push(t)), l = ry.bind(l), t.decode().then(l, l));
  }
  function sy(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = uu(a.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Jl(n);
          return;
        }
        n = t.ownerDocument || t, a = Gh(a), (u = Yt.get(u)) && vs(a, u), n = n.createElement("link"), Jl(n);
        var i = n;
        i._p = new Promise(function(f, o) {
          i.onload = f, i.onerror = o;
        }), at(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Mi = 0;
  function oy(l, t) {
    return l.stylesheets && l.count === 0 && Di(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Di(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Mi === 0 && (Mi = 62500 * Av());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Di(l, l.stylesheets), l.unsuspend)) {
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
  function Kh(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Di(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Kh(this);
  }
  function ry() {
    this.imgCount--, Kh(this);
  }
  var Ci = null;
  function Di(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ci = /* @__PURE__ */ new Map(), t.forEach(dy, l), Ci = null, ln.call(l));
  }
  function dy(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Ci.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ci.set(l, e);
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
    $$typeof: Sl,
    Provider: null,
    Consumer: null,
    _currentValue: ue,
    _currentValue2: ue,
    _threadCount: 0
  };
  function hy(l, t, e, a, u, n, i, f, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $i(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $i(0), this.hiddenUpdates = $i(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Jh(l, t, e, a, u, n, i, f, o, g, p, N) {
    return l = new hy(
      l,
      t,
      e,
      i,
      o,
      g,
      p,
      N,
      f
    ), t = 1, n === !0 && (t |= 24), n = rt(3, null, null, t), l.current = n, n.stateNode = l, t = Cc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Hc(n), l;
  }
  function Fh(l) {
    return l ? (l = Da, l) : Da;
  }
  function Wh(l, t, e, a, u, n) {
    u = Fh(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = De(l, a, t), e !== null && (vt(e, l, t), Cu(e, l, t));
  }
  function $h(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function Ss(l, t) {
    $h(l, t), (l = l.alternate) && $h(l, t);
  }
  function kh(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && vt(t, l, 67108864), Ss(l, 67108864);
    }
  }
  function Ih(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ot();
      t = ki(t);
      var e = la(l, t);
      e !== null && vt(e, l, t), Ss(l, t);
    }
  }
  var cu = !0;
  function my(l, t, e, a) {
    var u = F.T;
    F.T = null;
    var n = al.p;
    try {
      al.p = 2, bs(l, t, e, a);
    } finally {
      al.p = n, F.T = u;
    }
  }
  function vy(l, t, e, a) {
    var u = F.T;
    F.T = null;
    var n = al.p;
    try {
      al.p = 8, bs(l, t, e, a);
    } finally {
      al.p = n, F.T = u;
    }
  }
  function bs(l, t, e, a) {
    if (cu) {
      var u = Ts(a);
      if (u === null)
        ls(
          l,
          t,
          a,
          Ri,
          e
        ), lm(l, a);
      else if (gy(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (lm(l, a), t & 4 && -1 < yy.indexOf(l)) {
        for (; u !== null; ) {
          var n = pa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = We(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - Tt(i);
                      f.entanglements[1] |= o, i &= ~o;
                    }
                    ae(n), (zl & 6) === 0 && (Si = St() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = la(n, 2), f !== null && vt(f, n, 2), pi(), Ss(n, 2);
            }
          if (n = Ts(a), n === null && ls(
            l,
            t,
            a,
            Ri,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        ls(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function Ts(l) {
    return l = uc(l), ps(l);
  }
  var Ri = null;
  function ps(l) {
    if (Ri = null, l = $e(l), l !== null) {
      var t = q(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = V(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = w(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Ri = l, null;
  }
  function Ph(l) {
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
        switch (Am()) {
          case qs:
            return 2;
          case Ys:
            return 8;
          case dn:
          case _m:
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
  var Es = !1, Ze = null, we = null, Ke = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), Je = [], yy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function lm(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ze = null;
        break;
      case "dragenter":
      case "dragleave":
        we = null;
        break;
      case "mouseover":
      case "mouseout":
        Ke = null;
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
    }, t !== null && (t = pa(t), t !== null && kh(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function gy(l, t, e, a, u) {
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
        return we = an(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Ke = an(
          Ke,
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
  function tm(l) {
    var t = $e(l.target);
    if (t !== null) {
      var e = q(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = V(e), t !== null) {
            l.blockedOn = t, Ks(l.priority, function() {
              Ih(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = w(e), t !== null) {
            l.blockedOn = t, Ks(l.priority, function() {
              Ih(e);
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
      var e = Ts(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ac = a, e.target.dispatchEvent(a), ac = null;
      } else
        return t = pa(e), t !== null && kh(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function em(l, t, e) {
    Ui(l) && e.delete(t);
  }
  function Sy() {
    Es = !1, Ze !== null && Ui(Ze) && (Ze = null), we !== null && Ui(we) && (we = null), Ke !== null && Ui(Ke) && (Ke = null), tn.forEach(em), en.forEach(em);
  }
  function Hi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Es || (Es = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      Sy
    )));
  }
  var Bi = null;
  function am(l) {
    Bi !== l && (Bi = l, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Bi === l && (Bi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (ps(a || e) === null)
              continue;
            break;
          }
          var n = pa(e);
          n !== null && (l.splice(t, 3), t -= 3, ef(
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
    function t(o) {
      return Hi(o, l);
    }
    Ze !== null && Hi(Ze, l), we !== null && Hi(we, l), Ke !== null && Hi(Ke, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < Je.length; e++) {
      var a = Je[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Je.length && (e = Je[0], e.blockedOn === null); )
      tm(e), e.blockedOn === null && Je.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[ot] || null;
        if (typeof n == "function")
          i || am(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[ot] || null)
              f = i.formAction;
            else if (ps(u) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), am(e);
        }
      }
  }
  function um() {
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
  function xs(l) {
    this._internalRoot = l;
  }
  qi.prototype.render = xs.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var e = t.current, a = Ot();
    Wh(e, a, l, t, null, null);
  }, qi.prototype.unmount = xs.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Wh(l.current, 2, null, l, null, null), pi(), t[Ta] = null;
    }
  };
  function qi(l) {
    this._internalRoot = l;
  }
  qi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = ws();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Je.length && t !== 0 && t < Je[e].priority; e++) ;
      Je.splice(e, 0, l), e === 0 && tm(l);
    }
  };
  var nm = z.version;
  if (nm !== "19.3.1")
    throw Error(
      s(
        527,
        nm,
        "19.3.1"
      )
    );
  al.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(s(188)) : (l = Object.keys(l).join(","), Error(s(268, l)));
    return l = Y(t), l = l !== null ? O(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var by = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: F,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yi.isDisabled && Yi.supportsFiber)
      try {
        ru = Yi.inject(
          by
        ), bt = Yi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!C(l)) throw Error(s(299));
    var e = !1, a = "", u = Fr, n = Wr, i = $r;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Jh(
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
      um
    ), l[Ta] = t.current, Pf(l), new xs(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!C(l)) throw Error(s(299));
    var a = !1, u = "", n = Fr, i = Wr, f = $r, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = Jh(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      o,
      n,
      i,
      f,
      um
    ), t.context = Fh(null), e = t.current, a = Ot(), a = ki(a), u = Ce(a), u.callback = null, De(e, u, a), e = a, t.current.lanes = e, hu(t, e), ae(t), l[Ta] = t.current, Pf(l), new qi(t);
  }, nn.version = "19.3.1", nn;
}
var vm;
function My() {
  if (vm) return zs.exports;
  vm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (z) {
        console.error(z);
      }
  }
  return r(), zs.exports = _y(), zs.exports;
}
var Cy = My(), Em = pm();
const Dy = [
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
function Ry({ paused: r }) {
  const z = $.useRef(null);
  return $.useEffect(() => {
    const E = new IntersectionObserver(
      (s) => {
        for (const C of s)
          C.isIntersecting && (C.target.classList.add("seen"), E.unobserve(C.target));
      },
      { threshold: 0.1 }
    );
    return z.current?.querySelectorAll("section").forEach((s) => E.observe(s)), () => E.disconnect();
  }, []), /* @__PURE__ */ c.jsx("section", { className: "guide", ref: z, "data-paused": r, children: /* @__PURE__ */ c.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ c.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((E) => /* @__PURE__ */ c.jsx("li", { children: E }, E)) }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "What is CodeKar?" }),
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Practice DSA, race a friend, ",
        /* @__PURE__ */ c.jsx("span", { children: "trade hints." })
      ] })
    ] }),
    Dy.map(([E, s, C], q) => /* @__PURE__ */ c.jsxs(
      "section",
      {
        className: "grid items-center gap-8 md:grid-cols-2",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: q === 1 ? "md:order-last" : "", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "kicker", children: [
              "0",
              q + 1,
              " / Guest preview"
            ] }),
            /* @__PURE__ */ c.jsx("h2", { children: E }),
            /* @__PURE__ */ c.jsx("p", { children: s }),
            /* @__PURE__ */ c.jsxs("a", { href: "#" + C, children: [
              E,
              " →"
            ] })
          ] }),
          ["dark", "light"].map((V) => /* @__PURE__ */ c.jsx(
            "img",
            {
              className: "shot " + V,
              loading: "lazy",
              width: 1100,
              height: 740,
              src: "assets/" + E.toLowerCase() + "-" + V + ".jpg",
              alt: E + " page with sample data"
            },
            V
          ))
        ]
      },
      E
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
      ].map((E) => /* @__PURE__ */ c.jsx("li", { children: E }, E)) })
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
      ].map(([E, s]) => /* @__PURE__ */ c.jsxs("details", { children: [
        /* @__PURE__ */ c.jsx("summary", { children: E }),
        /* @__PURE__ */ c.jsx("p", { children: s })
      ] }, E))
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
function Uy(r, z, E) {
  const s = r.getContext("2d"), C = matchMedia("(prefers-reduced-motion: reduce)");
  let q = !1, V, w, G = 0;
  const Y = Array.from({ length: 420 }, () => [Math.random() * 1900, Math.random() * 980, Math.random()]);
  function O(Q, Z, U, A, B) {
    s.fillStyle = B, s.fillRect(Math.round(Q), Math.round(Z), Math.round(U), Math.round(A));
  }
  function d(Q, Z, U, A) {
    const B = s.createRadialGradient(Q, Z, 0, Q, Z, U);
    B.addColorStop(0, A), B.addColorStop(1, "transparent"), s.fillStyle = B, s.fillRect(Q - U, Z - U, U * 2, U * 2);
  }
  function x(Q, Z, U, A, B) {
    const ol = Math.floor(Q * 12) % 6, gl = Math.max(0, 1 - Math.abs(B - Math.round(B)) * 6), pl = gl * (2 - gl) * 6, il = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][ol], El = "#080e21", Al = "#8296b9", Sl = "#253755";
    s.save(), s.translate(Z, U), s.scale(A / 34, A / 34), O(-6, -1, 12, 1, "#0008"), s.translate(0, -pl - (ol % 3 === 0 ? 1 : 0));
    function D(M, H, el, sl, yt) {
      const gt = Math.max(Math.abs(el - M), Math.abs(sl - H));
      for (let _t = 0; _t <= gt; _t++) O(M + (el - M) * _t / gt, H + (sl - H) * _t / gt, 3, 3, yt);
    }
    for (const M of [0, 2]) {
      const H = il[M], el = Math.round(H / 2) + 1, sl = M ? El : Sl;
      D(-2, -8, el, -6, sl), D(el, -6, H, il[M + 1] - 3, sl), O(H, il[M + 1] - 1, 4, 1, Al);
    }
    D(-2, -9, 1, -13, El), D(1, -12, -6, -10, Sl), O(-3, -9, 6, 2, "#c23322"), O(0, -18, 7, 6, El), O(1, -19, 5, 1, Al), O(1, -16, 6, 2, "#f4a55c"), O(4, -16, 2, 1, "white"), O(-1, -13, 6, 2, "#ff492a");
    for (let M = 0; M < 13; M++) {
      const H = -13 - M * 0.21 + Math.sin(Q * 10 - M * 0.6) * M * 0.11;
      O(-M, H, 1, 2, M < 7 ? "#ff5531" : "#dc2814");
    }
    D(2, -11, 5, -9, Sl), O(6, -11, 2, 3, El), s.restore();
  }
  function X(Q, Z) {
    const U = (Q + 8) % 24, A = 3.04 - U * 0.19;
    if (A < -1.65) return;
    const B = (il) => 590 + 940 / Math.max(0.77, il), ol = (il) => 710 + (il - 590) * 0.051, gl = (il) => (il - 590) * 0.205;
    function pl(il, El, Al, Sl, D) {
      s.fillStyle = D, s.beginPath(), s.moveTo(il, ol(il) - gl(il) * Al), s.lineTo(El, ol(El) - gl(El) * Al), s.lineTo(El, ol(El) - gl(El) * Sl), s.lineTo(il, ol(il) - gl(il) * Sl), s.closePath(), s.fill();
    }
    s.save(), s.beginPath(), s.rect(590, 440, 903, 330), s.clip(), s.globalAlpha = Math.min(1, U / 2);
    for (let il = 8; il >= 0; il--) {
      const El = A + il * 0.31, Al = B(El), Sl = B(El + 0.305);
      if (Sl >= 1493) continue;
      const D = (M) => Sl + (Al - Sl) * M;
      pl(Sl, Al, 1, 0, Z ? "#acb9be" : "#475568"), pl(Sl, Al, 1, 0.97, "#bec7ce"), pl(Sl, Al, 0.94, 0.88, "#253040"), pl(Sl, Al, 0.25, 0.18, "#ec4931"), pl(Sl, Al, 0.1, 0, "#142331");
      for (let M = 0; M < 9; M++) {
        const H = D((M + 0.14) / 9), el = D((M + 0.92) / 9);
        M % 3 === 0 && pl(H, el, 0.86, 0.12, "#273648"), pl(H, el, 0.78, 0.41, "#0c1625"), pl(H + 1, el - 1, 0.75, 0.44, Z ? "#485c74" : M % 2 ? "#ffda98" : "#ffba77"), pl(H, el, 0.56, 0.53, "#533c4477"), pl((H + el) / 2, (H + el) / 2 + 1, 0.77, 0.42, "#242733"), !Z && M % 3 === 1 && pl(H + 2, el - 2, 0.53, 0.44, "#6c4540");
      }
      if (il === 0) {
        const M = gl(Al), H = M * 0.72, el = ol(Al) - M;
        O(Al, el, H, M, "#253340"), O(Al + 2, el + 3, H - 4, M * 0.69, "#080f1c"), O(Al + H * 0.21, el + M * 0.065, H * 0.58, M * 0.067, "#fa603f"), O(Al, el + M * 0.73, H, M * 0.09, "#fa4425");
        for (const sl of [0.07, 0.57])
          O(Al + sl * H, el + M * 0.2, H * 0.36, M * 0.37, "#18283b"), O(Al + sl * H, el + M * 0.7, H * 0.24, M * 0.09, "#fff1cf"), d(Al + (sl + 0.12) * H, el + M * 0.75, H * 0.38, "#ff9556cc");
      }
    }
    if (z) {
      const il = 4.25 - U * 0.31, El = B(A + il * 0.31);
      il > 0 && El < 1470 && x(Q, El, ol(El) - gl(El), gl(El), il);
    }
    s.restore();
  }
  function P(Q, Z) {
    if (Z) {
      for (let B = 0; B < 24; B++) {
        const ol = 26 + B % 5 * 7, gl = Q * 1.6 + B * 3, pl = (B * 173 + Q * ol) % 980, il = (B * 719 + Q * ol * 1.5) % 1760 + Math.sin(gl) * 13 - 44, El = 2 + Math.abs(Math.cos(gl)) * 6;
        O(il, pl, El, 4, "#ea7586bb"), O(il + 2, pl - 2, El * 0.6, 3, "#ffced3");
      }
      return;
    }
    const U = 520 + (Q + 6) % 27 * 34, A = 205 - (U - 520) * 0.157;
    if (!(U >= 1220)) {
      s.save(), s.globalAlpha = Math.max(0, Math.min(1, (U - 520) / 130, (1220 - U) / 80));
      for (let B = 0; B < 12; B++) O(U - 9 - B * 5, A + 2 + B * 0.8, 5, 1, "#d2e5ff" + (85 - B * 6).toString(16).padStart(2, "0"));
      O(U - 10, A, 21, 3, "#111e32"), O(U - 9, A - 4, 3, 5, "#111e32"), O(U - 3, A - 3, 5, 9, "#111e32"), O(U + 9, A, 3, 2, "#ffeed5"), Q % 1.8 < 0.24 && (O(U - 10, A - 5, 3, 3, "#ff5037"), d(U - 9, A - 4, 12, "#ff5037bb")), s.restore();
    }
  }
  function nl(Q) {
    const Z = document.documentElement.dataset.theme === "light";
    s.clearRect(0, 0, 1672, 941), z && P(Q, Z), X(Q, Z);
    for (let U = 0; U < 17; U++) {
      const A = 739 + Math.sin(U * 0.27 - Q * 3) * U * 0.42;
      O(208 - U * 2, A, 2, 12 - U * 0.6, Z ? "#cc2716" : "#b92114"), O(208 - U * 2, A, 2, 2, "#ff4627");
    }
    if (Z)
      for (let U = 0; U < 5; U++) {
        const A = (Q * 38 + 710 + U * 25) % 1800, B = 145 + Math.abs(U - 2) * 12, ol = Math.sin(Q * 6 + U) * 6;
        s.strokeStyle = "#2f4567", s.lineWidth = 2, s.beginPath(), s.moveTo(A - 8, B + ol), s.lineTo(A, B), s.lineTo(A + 8, B + ol), s.stroke(), s.lineWidth = 1;
      }
    else {
      s.globalAlpha = 0.68 + 0.23 * Math.sin(Q * 2.4) + 0.08 * Math.sin(Q * 13), d(1474, 350, 124, "#ff301642");
      for (let U = 0; U < 10; U++) {
        const A = 745 + U * 76, B = 741 + (A - 745) * 0.082;
        s.globalAlpha = 0.25 + 0.2 * Math.sin(Q * 3 + U * 1.7), O(A, B, 7, 5, "#ffc496"), O(A - 2, B + 8, 11, 2, "#ff835c");
      }
      s.globalAlpha = 0.45 + 0.3 * Math.cos(Q * 2.3), d(307, 627, 32, "#ff472f"), d(1233, 29, 18, "#ff4828"), s.globalAlpha = 1;
      for (const [U, A, B] of Y) {
        const ol = (A + Q * (320 + 400 * B)) % 980, gl = U - ol * 0.21;
        s.strokeStyle = B > 0.7 ? "#9acfff36" : "#a2c7ef20", s.beginPath(), s.moveTo(gl, ol), s.lineTo(gl - B * 6, ol + B * 29), s.stroke(), ol > 832 && ol < 853 && gl > 180 && gl < 490 && O(gl, ol, 7, 2, "#ffc7a799");
      }
    }
  }
  function ll(Q) {
    Q - w >= 30 && (G += Math.min(Q - w, 90) / 1e3 * (z ? 1 : 0.5), w = Q, nl(G)), V = requestAnimationFrame(ll);
  }
  function T() {
    cancelAnimationFrame(V);
    const Q = E || C.matches || !q || document.hidden;
    nl(G), w = performance.now(), Q || (V = requestAnimationFrame(ll));
  }
  const K = new IntersectionObserver(([Q]) => {
    q = Q.isIntersecting, T();
  });
  K.observe(r);
  const dl = new MutationObserver(T);
  return dl.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", T), C.addEventListener("change", T), T(), () => {
    cancelAnimationFrame(V), K.disconnect(), dl.disconnect(), document.removeEventListener("visibilitychange", T), C.removeEventListener("change", T);
  };
}
function xm({
  home: r,
  paused: z,
  toggle: E
}) {
  const s = $.useRef(null);
  $.useEffect(() => Uy(s.current, r, z), [r, z]);
  const C = z ? "Play animation" : "Pause animation";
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
      /* @__PURE__ */ c.jsx("canvas", { ref: s, id: "world", width: "1672", height: "941" })
    ] }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": C,
        title: C,
        onClick: E,
        children: z ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const ym = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Hy({ paused: r }) {
  const [z, E] = $.useState(0), [s, C] = $.useState(!1);
  return $.useEffect(() => {
    if (r) return;
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    let V;
    const w = window.setInterval(() => {
      document.hidden || q.matches || (C(!0), V = window.setTimeout(() => {
        q.matches || E((G) => (G + 1) % ym.length), C(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(w), clearTimeout(V), C(!1);
    };
  }, [r]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: s ? 0 : 1 }, children: ym[z] });
}
function cn({ label: r, title: z }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: r }),
    /* @__PURE__ */ c.jsx("h1", { children: z })
  ] });
}
function gm(r) {
  try {
    return localStorage.getItem("codekar:" + r);
  } catch {
    return null;
  }
}
function By() {
  const [r, z] = $.useState(
    () => gm("theme") === "light" ? "light" : "dark"
  ), [E, s] = $.useState(() => gm("dissolve") !== "false"), C = $.useRef(!1);
  $.useLayoutEffect(() => {
    document.documentElement.dataset.theme = r;
    try {
      localStorage.setItem("codekar:theme", r), localStorage.setItem("codekar:dissolve", String(E));
    } catch {
    }
  }, [r, E]);
  async function q(V) {
    if (C.current) return;
    const w = () => z((O) => O === "light" ? "dark" : "light");
    if (!E || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      w();
      return;
    }
    C.current = !0;
    const G = qy(V.getBoundingClientRect()), Y = document.startViewTransition(() => Em.flushSync(w));
    try {
      await Y.ready, document.documentElement.animate(G, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await Y.finished;
      } finally {
        C.current = !1;
      }
    }
  }
  return [r, q, E, s];
}
function qy(r) {
  const z = innerWidth, E = innerHeight, s = Math.max(18, Math.ceil(Math.max(z, E) / 52)), C = r.left + r.width / 2, q = r.top + r.height / 2, V = Math.hypot(Math.max(C, z - C), Math.max(q, E - q)), w = 26, G = Array.from(
    { length: Math.ceil(E / s) },
    (Y, O) => Array.from({ length: Math.ceil(z / s) }, (d, x) => {
      const X = Math.hypot(
        (x + 0.5) * s - C,
        (O + 0.5) * s - q
      );
      return Math.min(1, 0.74 * X / V + 0.26 * Math.random());
    })
  );
  return Array.from({ length: w + 1 }, (Y, O) => {
    let d = "M0 0Z";
    return G.forEach((x, X) => {
      let P = -1;
      for (let nl = 0; nl <= x.length; nl++)
        nl < x.length && x[nl] <= O / w ? P < 0 && (P = nl) : P >= 0 && (d += "M" + P * s + " " + X * s + "H" + nl * s + "v" + s + "H" + P * s + "Z", P = -1);
    }), { clipPath: 'path("' + d + '")', easing: "steps(1, end)" };
  });
}
const Yy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Gy({
  page: r,
  session: z
}) {
  const [E, s] = $.useState(
    null
  ), [C, q, V, w] = By(), G = $.useRef(null), Y = $.useRef(null), O = $.useRef(null), { username: d, guest: x, onLogout: X } = z, P = E === "profile" || E === "settings", nl = r === "studio" ? "problems" : r, ll = () => s(null);
  return $.useEffect(ll, [r, d]), $.useEffect(() => {
    if (!E) return;
    function T(Q) {
      G.current?.contains(Q.target) || ll();
    }
    function K(Q) {
      Q.key === "Escape" && (ll(), (E === "mobile" ? Y : O).current?.focus());
    }
    const dl = matchMedia("(max-width: 1020px)");
    return dl.addEventListener("change", ll), document.addEventListener("pointerdown", T), document.addEventListener("focusin", T), document.addEventListener("keydown", K), () => {
      dl.removeEventListener("change", ll), document.removeEventListener("pointerdown", T), document.removeEventListener("focusin", T), document.removeEventListener("keydown", K);
    };
  }, [E]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: G,
      "aria-label": "Main",
      onClick: (T) => {
        T.target instanceof Element && T.target.closest("a") && ll();
      },
      children: [
        /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ c.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            ref: Y,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": E === "mobile",
            onClick: () => s(E === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(
              "path",
              {
                d: E === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ c.jsx("div", { id: "destinations", className: "links", "data-open": E === "mobile", children: Yy.map(([T, K]) => /* @__PURE__ */ c.jsx(
          "a",
          {
            href: "#" + T,
            "aria-current": nl === T ? "page" : void 0,
            children: K
          },
          T
        )) }),
        /* @__PURE__ */ c.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (C === "dark" ? "light" : "dark") + " mode",
              onClick: (T) => {
                ll(), q(T.currentTarget);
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
              ref: O,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (d || "signed out"),
              "aria-expanded": P,
              "aria-controls": "profile-panel",
              onClick: () => s(P ? null : "profile"),
              children: [
                /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ c.jsx("span", { children: x ? "Guest" : d || "Account" }),
                /* @__PURE__ */ c.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !P, children: [
            /* @__PURE__ */ c.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": r === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !d && /* @__PURE__ */ c.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": E === "settings",
                onClick: () => s(E === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: E === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { id: "preferences", hidden: E !== "settings", children: [
              /* @__PURE__ */ c.jsxs("label", { children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: V,
                    onChange: (T) => w(T.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ c.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!d || x) && /* @__PURE__ */ c.jsx("a", { href: "#login", children: "Log in" }),
            !d && /* @__PURE__ */ c.jsx("a", { href: "#signup", children: "Create account" }),
            d && /* @__PURE__ */ c.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  ll(), X();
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
const Qy = (r) => r.verdict === "ACCEPTED";
function Xy({ stats: r, catalog: z }) {
  const E = r.custom || {}, [s, C] = $.useState(r.sample && E.name || r.name), [q, V] = $.useState(r.sample && E.icon || "byte"), w = new Set(r.attempts.filter(Qy).map((Y) => Y.slug)), G = [
    ["terminal", "First commit", "Submit a solution", r.attempts.length],
    ["mountain", "Summit", "Solve three problems", w.size >= 3],
    ["byte", "Duelist", "Win a match", r.wins],
    ["disk", "Cup holder", "Win a tournament", r.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      z.length && w.size === z.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: r.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + q + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: s.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          w.size,
          " solved · ",
          r.wins,
          " wins · ",
          r.cups,
          " ",
          r.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    r.sample && /* @__PURE__ */ c.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ c.jsx(
          "input",
          {
            maxLength: 22,
            value: s,
            onChange: (Y) => {
              C(Y.target.value), E.name = Y.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((Y) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + Y,
          "aria-pressed": Y === q,
          onClick: () => {
            V(Y), E.icon = Y;
          },
          children: /* @__PURE__ */ c.jsx("img", { alt: "", width: "26", src: "assets/" + Y + ".svg" })
        },
        Y
      ))
    ] }),
    /* @__PURE__ */ c.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ c.jsx("img", { src: "assets/" + q + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ c.jsx("strong", { children: s.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        r.sample ? "Sample badges · " : "",
        G.filter((Y) => Y[3]).map((Y) => Y[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      G.filter((Y) => Y[3]).length,
      "/",
      G.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: G.map(([Y, O, d, x]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + Y + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: O }),
      /* @__PURE__ */ c.jsx("p", { children: d }),
      /* @__PURE__ */ c.jsx("strong", { children: x ? "Unlocked" : "Locked" })
    ] }, O)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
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
}, Ms = (r) => Math.floor(r / 60) + "m " + Math.floor(r % 60) + "s", su = (r) => new Date(r).toLocaleDateString("sv-SE"), Ly = (r, z) => z ? Math.round(100 * r / z) + "%" : "—", Cs = (r) => r.verdict === "ACCEPTED";
function Vy({ stats: r, catalog: z }) {
  const E = r.attempts.filter((T) => T.verdict !== "SAVED"), s = new Set(E.filter(Cs).map((T) => T.slug)), C = new Set(E.map((T) => T.slug)), q = (T) => T.reduce((K, dl) => K + dl.seconds, 0), V = /* @__PURE__ */ new Date(), w = /* @__PURE__ */ new Map();
  for (const T of E) w.set(su(T.at), (w.get(su(T.at)) || 0) + 1);
  let G = 0;
  for (w.has(su(V)) || V.setDate(V.getDate() - 1); w.has(su(V)); )
    G++, V.setDate(V.getDate() - 1);
  const Y = z.reduce((T, K) => {
    const dl = fn[K.slug]?.topic || "Other";
    return (T[dl] ??= []).push(K), T;
  }, {}), O = Object.entries(Y).map(([T, K]) => {
    const dl = E.filter((Q) => K.some((Z) => Z.slug === Q.slug));
    return {
      name: T,
      items: K,
      attempts: dl,
      rate: dl.filter(Cs).length / (dl.length || 1)
    };
  }), d = O.filter((T) => T.attempts.length && T.rate < 1).sort((T, K) => T.rate - K.rate)[0], x = /* @__PURE__ */ new Date(), X = Array.from(
    { length: 14 },
    (T, K) => su(
      new Date(x.getFullYear(), x.getMonth(), x.getDate() - 13 + K)
    )
  ), P = (T) => Ly(T.filter(Cs).length, T.length), nl = (T) => P(
    E.filter((K) => X.slice(T, T + 7).includes(su(K.at)))
  ), ll = [
    ["Solved", s.size + " / " + z.length],
    ["Success rate", P(E)],
    [
      "Avg. per problem",
      C.size ? Ms(q(E) / C.size) : "—"
    ],
    ["Active streak", G + (G === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(cn, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      E.length ? E.length + (E.length === 1 ? " graded submission · " : " graded submissions · ") + Ms(q(E)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      r.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ll.map(([T, K]) => /* @__PURE__ */ c.jsxs("div", { children: [
      T,
      /* @__PURE__ */ c.jsx("strong", { children: K })
    ] }, T)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: X.map((T) => /* @__PURE__ */ c.jsxs("div", { title: T + " · " + (w.get(T) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: w.get(T) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (w.get(T) || 0) / Math.max(1, ...w.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: T.slice(-2) })
        ] }, T)) }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          nl(0),
          " → latest 7 days",
          " ",
          nl(7)
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Topic accuracy" }),
        O.map((T) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: T.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: T.rate }),
          P(T.attempts)
        ] }, T.name)),
        d && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (d.items.find((T) => !s.has(T.slug)) || d.items[0]).slug,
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
      s.size && "First solve",
      G >= 3 && "Three-day streak",
      r.wins && "Match winner",
      r.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ c.jsx("h2", { children: "Time by problem" }),
    z.map((T) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + T.slug, children: [
      T.title,
      /* @__PURE__ */ c.jsx("span", { children: s.has(T.slug) ? "Solved" : C.has(T.slug) ? "Attempted" : "Unsolved" }),
      Ms(q(E.filter((K) => K.slug === T.slug)))
    ] }, T.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Zy = (r, z, E) => "codekar:draft:" + JSON.stringify([r, z, E]), Gi = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Qi = /* @__PURE__ */ new Map();
function wy(r, z) {
  if (Qi.has(r)) return Qi.get(r);
  try {
    return localStorage.getItem(r) ?? z;
  } catch {
    return z;
  }
}
function Ky(r, z) {
  Qi.set(r, z);
  try {
    return localStorage.setItem(r, z), Qi.delete(r), !0;
  } catch {
    return !1;
  }
}
function jm({ api: r, slug: z }) {
  const [E, s] = $.useState(""), [C, q] = $.useState(""), [V, w] = $.useState(""), [G, Y] = $.useState(), [O, d] = $.useState(), [x, X] = $.useState(""), [P, nl] = $.useState(0);
  if ($.useEffect(() => {
    let T = !0;
    async function K() {
      const dl = await r.history();
      for (const Q of dl) {
        if (!T) return;
        if (!Q.problemSlug || Q.code === void 0) {
          const Z = await r.submission(Q.id);
          Q.problemSlug = Z.problemSlug, Q.code = Z.code;
        }
      }
      T && d(
        dl.filter((Q) => !z || Q.problemSlug === z).sort((Q, Z) => Z.id - Q.id)
      );
    }
    return K().catch((dl) => {
      T && X(dl.message);
    }), () => {
      T = !1;
    };
  }, [r, z, P]), x)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      x,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            X(""), nl(P + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!O) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const ll = O.filter(
    (T) => (!E || T.language === E) && (!C || T.verdict === C) && T.problemSlug?.replaceAll("-", " ").toLowerCase().includes(V.trim().toLowerCase())
  );
  return /* @__PURE__ */ c.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !z && /* @__PURE__ */ c.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: V,
          onChange: (T) => w(T.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: E,
          onChange: (T) => s(T.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(O.map((T) => T.language))].map((T) => /* @__PURE__ */ c.jsx("option", { value: T, children: Gi[T]?.[0] || T }, T))
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: C,
          onChange: (T) => q(T.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(O.map((T) => T.verdict))].map((T) => /* @__PURE__ */ c.jsx("option", { children: T }, T))
          ]
        }
      )
    ] }),
    ll.length ? /* @__PURE__ */ c.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ c.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ c.jsx("th", { children: "Language" }),
        /* @__PURE__ */ c.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ c.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: ll.map((T) => /* @__PURE__ */ c.jsxs($.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": T.id === G,
              onClick: () => Y(G === T.id ? void 0 : T.id),
              children: [
                "#",
                T.id,
                " ",
                T.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: Gi[T.language]?.[0] || T.language }),
          /* @__PURE__ */ c.jsx("td", { children: T.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: T.createdAt ? new Date(T.createdAt).toLocaleString() : "—" })
        ] }),
        T.id === G && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + T.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: T.code })
        ] }) })
      ] }, T.id)) })
    ] }) }) : /* @__PURE__ */ c.jsxs("p", { children: [
      O.length ? "No matching submissions." : "No submissions yet.",
      " ",
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
function Jy({
  name: r,
  self: z,
  winner: E,
  sample: s
}) {
  return /* @__PURE__ */ c.jsxs("details", { children: [
    /* @__PURE__ */ c.jsxs("summary", { children: [
      r,
      z ? " (you)" : ""
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ c.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ c.jsx("strong", { children: r }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        s ? "Sample badges" : "Match badges",
        " ·",
        " ",
        E ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Sm({
  room: r,
  request: z,
  update: E,
  compact: s
}) {
  const [C, q] = $.useState(""), [V, w] = $.useState(""), G = r.rounds.length - 1, Y = r.rounds.findLastIndex(
    (T) => T.some((K) => K.seat >= 0)
  ), [O, d] = $.useState(null);
  $.useEffect(() => d(null), [G, r.code]);
  const x = O ?? Y, X = r.rounds[x]?.find((T) => T.seat >= 0), P = Math.max(0, Math.ceil(((X?.end || 0) - r.now) / 1e3)), nl = X && !X.finished && G === x;
  async function ll(T) {
    try {
      E(
        await z({
          action: "chat",
          room: r.code,
          round: x,
          help: T,
          text: T ? "Could I get a hint?" : C
        })
      ), T || q(""), w("");
    } catch (K) {
      w(String(K));
    }
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
    !s && /* @__PURE__ */ c.jsx(
      cn,
      {
        label: (r.size > 2 ? "Tournament" : "1v1 battle") + " · " + (r.sample ? "Simulation · No live players" : "Local room"),
        title: r.title || "Battle room"
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        r.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ c.jsx("code", { children: r.code })
      ] }),
      nl && /* @__PURE__ */ c.jsxs("b", { children: [
        X.overtime ? "Overtime · " : "",
        String(Math.floor(P / 60)).padStart(2, "0"),
        ":",
        String(P % 60).padStart(2, "0")
      ] }),
      !s && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => E(null), children: "Leave view" })
    ] }),
    X ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r.finished && /* @__PURE__ */ c.jsx("h2", { children: r.champion ? r.champion + " wins!" : "Draw" }),
      r.size > 2 && !s && r.rounds.map((T, K) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          K + 1,
          " / ",
          Math.log2(r.size),
          " ·",
          " ",
          T.length === 1 ? "Final" : T.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        T.map((dl, Q) => /* @__PURE__ */ c.jsxs("p", { children: [
          dl.players.join(" vs "),
          " ·",
          " ",
          dl.winner ? dl.winner + (T.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          dl.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => d(K),
              "aria-pressed": x === K,
              children: "View round"
            }
          )
        ] }, Q))
      ] }, K)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: X.players.map((T, K) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          Jy,
          {
            name: T,
            sample: !!r.sample,
            self: X.seat === K,
            winner: X.winner === T
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        X.scores[K],
        " ",
        r.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        X.tries[K],
        " ",
        X.tries[K] === 1 ? "try" : "tries"
      ] }, K)) }),
      nl && !s && /* @__PURE__ */ c.jsxs("a", { className: "action primary", href: "#problem/" + X.slug, children: [
        "Open ",
        X.slug.replaceAll("-", " "),
        " →"
      ] }),
      s && /* @__PURE__ */ c.jsx("a", { href: r.size > 2 ? "#tournaments" : "#battles", children: r.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ c.jsx("h3", { children: nl ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        r.sample ? "Simulated chat · " : "",
        nl ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: X.messages.map((T, K) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: T.from }),
        " ",
        T.help ? " · Hint request · " : " · ",
        T.text
      ] }, K)) }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: (T) => {
            T.preventDefault(), C.trim() && ll(!1);
          },
          children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                "aria-label": "Message opponent",
                placeholder: nl ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: C,
                onChange: (T) => q(T.target.value)
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
              /* @__PURE__ */ c.jsx("button", { className: "action", disabled: !C.trim(), children: "Send" }),
              nl && /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: "action",
                  onClick: () => ll(!0),
                  children: "Ask for help"
                }
              )
            ] })
          ]
        }
      ),
      V && /* @__PURE__ */ c.jsx("p", { role: "alert", children: V })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Waiting for players · ",
        r.players.length,
        "/",
        r.size
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ c.jsx("p", { children: r.players.join("  /  ") })
    ] })
  ] });
}
function Fy({
  tournament: r,
  request: z,
  catalog: E,
  stats: s,
  join: C,
  recent: q
}) {
  const [V, w] = $.useState(""), [G, Y] = $.useState(!1);
  async function O(x) {
    Y(!0), w("");
    try {
      C(await z({ action: "event", series: x }));
    } catch (X) {
      w(String(X));
    } finally {
      Y(!1);
    }
  }
  async function d(x) {
    x.preventDefault();
    const X = Object.fromEntries(new FormData(x.currentTarget));
    Y(!0), w("");
    try {
      C(
        await z(
          X.room ? { action: "join", room: String(X.room).trim().toUpperCase() } : {
            ...X,
            action: "create",
            size: Number(X.size),
            minutes: Number(X.minutes)
          }
        )
      );
    } catch (P) {
      w(String(P));
    } finally {
      Y(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      cn,
      {
        label: (r ? "Knockout series" : "Head to head") + " · " + s.name,
        title: r ? "Tournaments" : "1v1 battles"
      }
    ),
    s.sample && /* @__PURE__ */ c.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ c.jsx("p", { children: r ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !r && /* @__PURE__ */ c.jsx(
      "button",
      {
        className: "action primary",
        disabled: G,
        onClick: () => O("quick"),
        children: s.sample ? "Play a sample match →" : "Find a local opponent →"
      }
    ),
    r && /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        s.sample ? "Play a simulated bracket." : "Join the next local heat.",
        " ",
        s.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: G,
            onClick: () => O("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: G,
            onClick: () => O("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("form", { className: "panel", onSubmit: d, children: [
        /* @__PURE__ */ c.jsx("h2", { children: r ? "Host a private cup" : "Challenge a friend" }),
        r ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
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
          /* @__PURE__ */ c.jsx("select", { name: "slug", children: E.filter((x) => Object.hasOwn(fn, x.slug)).map((x) => /* @__PURE__ */ c.jsxs("option", { value: x.slug, children: [
            x.title,
            " · ",
            x.difficulty
          ] }, x.slug)) })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ c.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((x) => /* @__PURE__ */ c.jsxs("option", { value: x, children: [
            x,
            " minutes"
          ] }, x)) })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "action primary", disabled: G, children: "Create room →" })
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
          /* @__PURE__ */ c.jsx("button", { className: "action", disabled: G, children: "Join room →" }),
          /* @__PURE__ */ c.jsx("p", { children: s.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ c.jsxs("p", { children: [
            s.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            r ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    V && /* @__PURE__ */ c.jsx("p", { role: "alert", children: V }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      s.sample ? "Sample rooms" : "Local rooms",
      " · This session"
    ] }),
    q.some((x) => x.size > 2 === r) ? q.filter((x) => x.size > 2 === r).map((x) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: G,
        onClick: async () => {
          Y(!0);
          try {
            C(await z({ action: "state", room: x.code }));
          } catch (X) {
            w(String(X));
          } finally {
            Y(!1);
          }
        },
        children: [
          x.title || "Room",
          " · ",
          x.code,
          " ·",
          " ",
          x.finished ? x.champion || "Draw" : "Resume"
        ]
      },
      x.code
    )) : /* @__PURE__ */ c.jsx("p", { children: "No recent matches yet." }),
    /* @__PURE__ */ c.jsx("h2", { children: s.sample ? "Sample standings" : "Local standings" }),
    s.ranking.length ? s.ranking.map((x, X) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      X + 1,
      " ",
      x.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        x.wins,
        " wins"
      ] }),
      X === 0 ? "Champion" : ""
    ] }, X)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Wy = {
  "two-sum": ["pair", "array", "int"],
  "mirror-check": ["bool", "string"],
  "coin-change": ["int", "array", "int"],
  "minimum-window": ["string", "string", "string"],
  "path-exists": ["bool", "int", "edges", "int", "int"],
  "tree-depth": ["int", "tree"]
}, $y = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", edges: "vector<vector<int>>", tree: "Node*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", edges: "int (*edges)[2]", tree: "Node*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", edges: "int[][]", tree: "Node" }
};
function ky(r, z) {
  const { args: E } = fn[r];
  if (z === "JS") return "function solve(" + E + `) {
    
}`;
  if (z === "PYTHON") return "def solve(" + E + `):
    pass`;
  const [s, ...C] = Wy[r], q = z === "JAVA", V = z === "C", w = $y[z], G = E.split(", ").map((x, X) => {
    const P = C[X];
    return V && P === "array" ? "int *" + x + ", int length" : V && P === "edges" ? "int edges[][2], int edgeCount" : (w[P] || P) + " " + x;
  }).join(", "), Y = q ? `import java.util.*;
class Solution {
` : V ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, O = r === "tree-depth" ? `// Provided Node fields: int val, left and right child nodes.
` : V && s === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", d = q ? "    " : "";
  return Y + O + d + (q ? "public static " : "") + (w[s] || s) + " solve(" + G + `) {
` + d + `    
` + d + "}" + (q ? `
}` : "");
}
let bm;
function Iy() {
  return bm ??= new Promise((r, z) => {
    const E = document.createElement("link");
    E.rel = "stylesheet", E.href = "assets/monaco.css", E.onload = () => r(), E.onerror = () => {
      bm = void 0, E.remove(), z(Error("Styles unavailable"));
    }, document.head.append(E);
  });
}
function Py({ item: r, user: z, guest: E, api: s, children: C, submit: q }) {
  const { slug: V } = r, [w, G] = $.useState(!1), [Y, O] = $.useState(40), [d, x] = $.useState(!1), [X, P] = $.useState("JS"), nl = $.useRef(null), ll = $.useRef(0);
  $.useEffect(() => {
    nl.current?.focus({ preventScroll: !0 });
    let Z = Date.now();
    const U = () => {
      Z = Date.now();
    }, A = ["keydown", "pointerdown", "wheel", "input"];
    A.forEach((ol) => document.addEventListener(ol, U));
    const B = setInterval(() => {
      !document.hidden && Date.now() - Z < 6e4 && ll.current++;
    }, 1e3);
    return () => {
      clearInterval(B), A.forEach((ol) => document.removeEventListener(ol, U));
    };
  }, []), $.useEffect(() => {
    if (!d) return;
    const Z = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#studio > a"
    );
    Z.forEach((A) => A.inert = !0);
    const U = (A) => {
      A.key === "Escape" && !A.defaultPrevented && x(!1);
    };
    return document.addEventListener("keydown", U), () => {
      document.removeEventListener("keydown", U), Z.forEach((A) => A.inert = !1);
    };
  }, [d]);
  const T = (Z) => O(Math.max(28, Math.min(60, Math.round(Z)))), K = fn[V]?.example, [dl, Q] = $.useState(!1);
  return /* @__PURE__ */ c.jsxs("div", { id: "split", style: { "--left": Y + "%" }, children: [
    /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "tools", children: ["Description", "Submissions"].map((Z, U) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": w === !!U,
          onClick: () => G(!!U),
          children: Z
        },
        Z
      )) }),
      /* @__PURE__ */ c.jsx("h1", { ref: nl, tabIndex: -1, id: "title", children: r.title }),
      w ? /* @__PURE__ */ c.jsx(jm, { api: s, slug: V }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("span", { className: r.difficulty, children: r.difficulty }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          r.timeLimitMs,
          " ms · ",
          r.memoryLimitMb,
          " MB"
        ] }),
        /* @__PURE__ */ c.jsx("div", { id: "statement", children: r.statement }),
        K && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
          "Example · ",
          K
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { id: "match", children: C })
    ] }),
    /* @__PURE__ */ c.jsx(
      "div",
      {
        role: "separator",
        tabIndex: 0,
        "aria-orientation": "vertical",
        "aria-valuemin": 28,
        "aria-valuemax": 60,
        "aria-valuenow": Y,
        id: "divider",
        "aria-label": "Resize problem panel",
        onPointerDown: (Z) => Z.currentTarget.setPointerCapture(Z.pointerId),
        onPointerMove: (Z) => {
          if (!Z.currentTarget.hasPointerCapture(Z.pointerId)) return;
          const U = Z.currentTarget.parentElement.getBoundingClientRect();
          T(100 * (Z.clientX - U.left) / U.width);
        },
        onKeyDown: (Z) => {
          ["ArrowLeft", "ArrowRight"].includes(Z.key) && (Z.preventDefault(), T(Y + (Z.key === "ArrowLeft" ? -2 : 2)));
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("section", { id: "editor", className: "panel" + (d ? " full" : ""), children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Code editor" }),
      /* @__PURE__ */ c.jsx(
        lg,
        {
          lang: X,
          language: P,
          slug: V,
          user: z,
          guest: E,
          full: d,
          expand: x,
          busy: dl,
          submit: async (Z) => {
            Q(!0);
            try {
              const U = await q(Z, X, ll.current);
              return ll.current = 0, G(!1), U;
            } finally {
              Q(!1);
            }
          }
        },
        X
      )
    ] })
  ] });
}
function lg({
  lang: r,
  language: z,
  slug: E,
  user: s,
  guest: C,
  full: q,
  expand: V,
  busy: w,
  submit: G
}) {
  const Y = Zy(C ? "guest" : "account:" + s, E, r), O = () => Object.hasOwn(fn, E) ? ky(E, r) : "", [d, x] = $.useState(() => wy(Y, O())), [X, P] = $.useState(
    C ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), [nl, ll] = $.useState(!1), T = $.useRef(null), K = $.useRef(null), dl = $.useRef(d), Q = $.useRef(null);
  function Z(A) {
    dl.current = A, x(A), P(
      Ky(Y, A) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  $.useEffect(() => {
    let A = !0, B;
    const ol = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        ol
      ),
      Iy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([gl]) => {
      if (!A) return;
      const pl = gl.mount(
        T.current,
        dl.current,
        r,
        Z,
        () => K.current?.click()
      );
      Q.current = pl.set, B = pl.dispose, ll(!0);
    }).catch(() => {
      A && P("Basic editor active. Download and submit still work.");
    }), () => {
      A = !1, B?.();
    };
  }, []);
  const U = Gi[r][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: w,
          "aria-label": "Programming language",
          value: r,
          onChange: (A) => z(A.target.value),
          children: Object.entries(Gi).map(([A, B]) => /* @__PURE__ */ c.jsx("option", { value: A, children: B[0] }, A))
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(d), P("Code copied.");
            } catch {
              P("Clipboard unavailable. Copy manually.");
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
            confirm("Replace this draft with starter code?") && (Z(O()), Q.current?.(O()));
          },
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          ref: K,
          onClick: () => {
            const A = document.createElement("a");
            A.download = E + "." + U, A.href = URL.createObjectURL(
              new Blob([d], { type: "text/plain" })
            ), A.click(), setTimeout(() => URL.revokeObjectURL(A.href), 1e4);
          },
          children: "Download"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": q,
          onClick: () => V(!q),
          children: q ? "Exit fullscreen" : "Fullscreen"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "file-bar", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        "solution.",
        U
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        d.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: T, id: "monaco", hidden: !nl }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: nl,
        "aria-label": "Solution",
        spellCheck: !1,
        value: d,
        maxLength: 5e4,
        onChange: (A) => Z(A.target.value)
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "primary action",
          id: "submit",
          disabled: w,
          onClick: async () => {
            if (!d.trim() || d.length > 5e4)
              return P("Enter 1–50,000 characters.");
            P("Submitting…");
            try {
              const A = await G(d);
              P(
                A + (dl.current !== d ? " Submitted the previous draft." : "")
              );
            } catch (A) {
              P(String(A));
            }
          },
          children: C ? "Save attempt" : "Submit solution"
        }
      ),
      /* @__PURE__ */ c.jsx("a", { href: "#history", children: "My submissions →" })
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: X })
  ] });
}
function tg({
  rows: r,
  guest: z,
  ready: E
}) {
  const [s, C] = $.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [q, V] = $.useState("Number"), w = $.useRef(null), G = r.map((d, x) => ({ ...d, n: x + 1 })).filter(
    (d) => d.title.toLowerCase().includes(s.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (x) => !s[x] || d[x] === s[x]
    )
  ), Y = ["EASY", "MEDIUM", "HARD"];
  q === "Title" && G.sort((d, x) => d.title.localeCompare(x.title)), q === "Difficulty" && G.sort(
    (d, x) => Y.indexOf(d.difficulty) - Y.indexOf(x.difficulty)
  );
  const O = /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((d) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: d === "status" && !E, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: d }),
    ["", ...new Set(r.map((x) => x[d]))].map((x) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          checked: s[d] === x,
          onChange: () => C({ ...s, [d]: x })
        }
      ),
      x || "All"
    ] }, x))
  ] }, d)) });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("p", { children: z ? "Guest mode · Sample progress and ungraded attempts" : E ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    E && /* @__PURE__ */ c.jsxs("p", { className: "my-4", children: [
      r.filter((d) => d.status === "Solved").length,
      " / ",
      r.length,
      " ",
      "solved · ",
      r.filter((d) => d.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ c.jsx("aside", { className: "panel hidden lg:block self-start", children: O }),
      /* @__PURE__ */ c.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search problems",
              "aria-label": "Search problems",
              value: s.query,
              onChange: (d) => C({ ...s, query: d.target.value })
            }
          ),
          /* @__PURE__ */ c.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: q,
              onChange: (d) => V(d.target.value),
              children: ["Number", "Title", "Difficulty"].map((d) => /* @__PURE__ */ c.jsx("option", { children: d }, d))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden",
              onClick: () => w.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: w, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => w.current?.close(), children: [
            "Show ",
            G.length,
            " results"
          ] }),
          O
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          G.length,
          " of ",
          r.length,
          " problems",
          Object.entries(s).map(
            ([d, x]) => x && /* @__PURE__ */ c.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => C({ ...s, [d]: "" }),
                children: [
                  x,
                  " ×"
                ]
              },
              d
            )
          ),
          Object.values(s).some(Boolean) && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => C({ query: "", topic: "", difficulty: "", status: "" }),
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
          /* @__PURE__ */ c.jsx("tbody", { children: G.map((d) => /* @__PURE__ */ c.jsxs("tr", { children: [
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
        !G.length && /* @__PURE__ */ c.jsx("p", { children: r.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Ds = /* @__PURE__ */ new Map();
function Xi({ name: r }) {
  const [z, E] = $.useState(null);
  return Tm.useLayoutEffect(() => (Ds.set(r, E), () => Ds.delete(r)), [r]), z;
}
function dg(r, z, E) {
  const s = z === "history" ? /* @__PURE__ */ c.jsx(jm, { ...E }) : z === "studio" ? /* @__PURE__ */ c.jsx(Py, { ...E, children: E.match && /* @__PURE__ */ c.jsx(Sm, { ...E.match, compact: !0 }) }, E.item.slug) : z === "practice" ? /* @__PURE__ */ c.jsx(tg, { ...E }) : z === "profile" ? /* @__PURE__ */ c.jsx(Xy, { ...E }) : z === "loading" ? /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading…" }) : z === "error" ? /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
    E.message,
    " ",
    /* @__PURE__ */ c.jsx("button", { className: "action", onClick: E.retry, children: "Retry" })
  ] }) : z === "dashboard" ? /* @__PURE__ */ c.jsx(Vy, { ...E }) : z === "room" ? /* @__PURE__ */ c.jsx(Sm, { ...E }) : z ? /* @__PURE__ */ c.jsx(Fy, { ...E, tournament: z === "tournaments" }, z) : null;
  Ds.get(r)(s);
}
const Rs = document.documentElement.dataset.preview === "true";
function eg({ page: r, motion: z }) {
  return /* @__PURE__ */ c.jsxs("section", { className: z.paused ? "hero still" : "hero", hidden: r !== "home", children: [
    r === "home" && /* @__PURE__ */ c.jsx(xm, { home: !0, ...z }),
    /* @__PURE__ */ c.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(Hy, { paused: z.paused || r !== "home" })
      ] }),
      /* @__PURE__ */ c.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ c.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "hero-description", children: Rs ? "Practice in five languages. Try a simulated battle or chase a new badge." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ c.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ c.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        Rs ? /* @__PURE__ */ c.jsx("a", { href: "#history", className: "btn-secondary", children: "View submissions" }) : /* @__PURE__ */ c.jsx("a", { href: "#battles", className: "btn-secondary", children: "1v1 battles" })
      ] })
    ] })
  ] });
}
function ag({ page: r, motion: z }) {
  return /* @__PURE__ */ c.jsxs("section", { id: "auth", hidden: r !== "auth", children: [
    r === "auth" && /* @__PURE__ */ c.jsx(xm, { home: !1, ...z }),
    /* @__PURE__ */ c.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ c.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ c.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ c.jsx("h1", { id: "auth-title" }),
      /* @__PURE__ */ c.jsx("p", { id: "intro" }),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ c.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ c.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { method: "post", id: "credentials", children: [
        /* @__PURE__ */ c.jsxs("fieldset", { disabled: Rs, children: [
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ c.jsx("input", { name: "username", pattern: "[A-Za-z0-9_]+", title: "Use letters, numbers or underscores", required: !0, maxLength: "32", autoComplete: "username", placeholder: "Your username" })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ c.jsx("input", { name: "email", type: "email", required: !0, autoComplete: "email", maxLength: "200", placeholder: "you@example.com" })
          ] }),
          /* @__PURE__ */ c.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ c.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ c.jsx("input", { id: "password", type: "password", required: !0, name: "password", minLength: "8", maxLength: "24", placeholder: "8–24 characters", autoComplete: "current-password" }),
            /* @__PURE__ */ c.jsx("button", { type: "button", id: "show", "aria-controls": "password", "aria-label": "Show password", children: "Show" })
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "action primary", id: "authenticate" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { role: "status", id: "auth-status" })
      ] }),
      /* @__PURE__ */ c.jsx("span", { id: "prompt" }),
      " ",
      /* @__PURE__ */ c.jsx("a", { id: "switch" }),
      /* @__PURE__ */ c.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ c.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
function ug({ page: r }) {
  return /* @__PURE__ */ c.jsxs("section", { id: "library", className: "page", hidden: r !== "problems", children: [
    /* @__PURE__ */ c.jsx(cn, { label: "Problem library", title: "Practice" }),
    /* @__PURE__ */ c.jsx(Xi, { name: "practice" })
  ] });
}
function ng({ page: r }) {
  return /* @__PURE__ */ c.jsxs("section", { id: "studio", className: "page", hidden: r !== "studio", children: [
    /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
    /* @__PURE__ */ c.jsx(Xi, { name: "studio" })
  ] });
}
function ig({ page: r }) {
  return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "history", hidden: r !== "history", children: [
    /* @__PURE__ */ c.jsx("img", { className: "glyph", width: "40", height: "40", alt: "", src: "assets/disk.svg" }),
    /* @__PURE__ */ c.jsx(cn, { label: "Code archive", title: "My submissions" }),
    /* @__PURE__ */ c.jsx("p", { children: "Open a submission to see your code. Pending solutions are saved but haven’t been graded." }),
    /* @__PURE__ */ c.jsx(Xi, { name: "archive" })
  ] });
}
function cg({ page: r, session: z }) {
  const [E, s] = Tm.useState(!1), C = { paused: E, toggle: () => s((q) => !q) };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("a", { className: "skip", href: "#main", id: "skip", onClick: (q) => {
      q.preventDefault(), document.getElementById("main").focus();
    }, children: "Skip to content" }),
    /* @__PURE__ */ c.jsx(Gy, { page: r, session: z }),
    /* @__PURE__ */ c.jsxs("main", { id: "main", tabIndex: "-1", children: [
      /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", hidden: !0, children: "Session ending soon. Download drafts before sign-out clears them." }),
      /* @__PURE__ */ c.jsx(eg, { motion: C, page: r }),
      r === "home" && /* @__PURE__ */ c.jsx(Ry, { paused: E }),
      /* @__PURE__ */ c.jsx(ag, { motion: C, page: r }),
      /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status" }),
      /* @__PURE__ */ c.jsx("section", { id: "extra", className: "page", hidden: !["dashboard", "battles", "tournaments", "profile"].includes(r), children: /* @__PURE__ */ c.jsx(Xi, { name: "extra" }) }),
      /* @__PURE__ */ c.jsx(ug, { page: r }),
      /* @__PURE__ */ c.jsx(ng, { page: r }),
      /* @__PURE__ */ c.jsx(ig, { page: r })
    ] })
  ] });
}
const fg = Cy.createRoot(document.getElementById("app"));
function sg(r, z = {}) {
  Em.flushSync(() => fg.render(/* @__PURE__ */ c.jsx(cg, { page: r, session: z })));
}
sg("loading");
export {
  sg as display,
  rg as parseHash,
  og as remember,
  dg as show
};
