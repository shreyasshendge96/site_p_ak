var fh = e => {
    throw TypeError(e)
};
var Vl = (e, t, n) => t.has(e) || fh("Cannot " + n);
var N = (e, t, n) => (Vl(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
    ee = (e, t, n) => t.has(e) ? fh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
    K = (e, t, n, r) => (Vl(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n),
    Le = (e, t, n) => (Vl(e, t, "access private method"), n);
var wo = (e, t, n, r) => ({
    set _(i) {
        K(e, t, i, n)
    },
    get _() {
        return N(e, t, r)
    }
});

function Aw(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const i in r)
                if (i !== "default" && !(i in e)) {
                    const s = Object.getOwnPropertyDescriptor(r, i);
                    s && Object.defineProperty(e, i, s.get ? s : {
                        enumerable: !0,
                        get: () => r[i]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
    new MutationObserver(i => {
        for (const s of i)
            if (s.type === "childList")
                for (const o of s.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(i) {
        const s = {};
        return i.integrity && (s.integrity = i.integrity), i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy), i.crossOrigin === "use-credentials" ? s.credentials = "include" : i.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin", s
    }

    function r(i) {
        if (i.ep) return;
        i.ep = !0;
        const s = n(i);
        fetch(i.href, s)
    }
})();

function Lg(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Og = {
        exports: {}
    },
    Za = {},
    Ig = {
        exports: {}
    },
    q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var io = Symbol.for("react.element"),
    Mw = Symbol.for("react.portal"),
    Dw = Symbol.for("react.fragment"),
    Lw = Symbol.for("react.strict_mode"),
    Ow = Symbol.for("react.profiler"),
    Iw = Symbol.for("react.provider"),
    Vw = Symbol.for("react.context"),
    Fw = Symbol.for("react.forward_ref"),
    _w = Symbol.for("react.suspense"),
    zw = Symbol.for("react.memo"),
    Bw = Symbol.for("react.lazy"),
    hh = Symbol.iterator;

function $w(e) {
    return e === null || typeof e != "object" ? null : (e = hh && e[hh] || e["@@iterator"], typeof e == "function" ? e : null)
}
var Vg = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    Fg = Object.assign,
    _g = {};

function zi(e, t, n) {
    this.props = e, this.context = t, this.refs = _g, this.updater = n || Vg
}
zi.prototype.isReactComponent = {};
zi.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
zi.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function zg() {}
zg.prototype = zi.prototype;

function cd(e, t, n) {
    this.props = e, this.context = t, this.refs = _g, this.updater = n || Vg
}
var dd = cd.prototype = new zg;
dd.constructor = cd;
Fg(dd, zi.prototype);
dd.isPureReactComponent = !0;
var ph = Array.isArray,
    Bg = Object.prototype.hasOwnProperty,
    fd = {
        current: null
    },
    $g = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Ug(e, t, n) {
    var r, i = {},
        s = null,
        o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (s = "" + t.key), t) Bg.call(t, r) && !$g.hasOwnProperty(r) && (i[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1) i.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++) l[u] = arguments[u + 2];
        i.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps, a) i[r] === void 0 && (i[r] = a[r]);
    return {
        $$typeof: io,
        type: e,
        key: s,
        ref: o,
        props: i,
        _owner: fd.current
    }
}

function Uw(e, t) {
    return {
        $$typeof: io,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function hd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === io
}

function Ww(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var mh = /\/+/g;

function Fl(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Ww("" + e.key) : t.toString(36)
}

function Go(e, t, n, r, i) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var o = !1;
    if (e === null) o = !0;
    else switch (s) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case io:
                case Mw:
                    o = !0
            }
    }
    if (o) return o = e, i = i(o), e = r === "" ? "." + Fl(o, 0) : r, ph(i) ? (n = "", e != null && (n = e.replace(mh, "$&/") + "/"), Go(i, t, n, "", function(u) {
        return u
    })) : i != null && (hd(i) && (i = Uw(i, n + (!i.key || o && o.key === i.key ? "" : ("" + i.key).replace(mh, "$&/") + "/") + e)), t.push(i)), 1;
    if (o = 0, r = r === "" ? "." : r + ":", ph(e))
        for (var a = 0; a < e.length; a++) {
            s = e[a];
            var l = r + Fl(s, a);
            o += Go(s, t, n, l, i)
        } else if (l = $w(e), typeof l == "function")
            for (e = l.call(e), a = 0; !(s = e.next()).done;) s = s.value, l = r + Fl(s, a++), o += Go(s, t, n, l, i);
        else if (s === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}

function bo(e, t, n) {
    if (e == null) return e;
    var r = [],
        i = 0;
    return Go(e, r, "", "", function(s) {
        return t.call(n, s, i++)
    }), r
}

function Hw(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var Ge = {
        current: null
    },
    Qo = {
        transition: null
    },
    Kw = {
        ReactCurrentDispatcher: Ge,
        ReactCurrentBatchConfig: Qo,
        ReactCurrentOwner: fd
    };

function Wg() {
    throw Error("act(...) is not supported in production builds of React.")
}
q.Children = {
    map: bo,
    forEach: function(e, t, n) {
        bo(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return bo(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return bo(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!hd(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
q.Component = zi;
q.Fragment = Dw;
q.Profiler = Ow;
q.PureComponent = cd;
q.StrictMode = Lw;
q.Suspense = _w;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kw;
q.act = Wg;
q.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Fg({}, e.props),
        i = e.key,
        s = e.ref,
        o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (s = t.ref, o = fd.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
        for (l in t) Bg.call(t, l) && !$g.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1) r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++) a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: io,
        type: e.type,
        key: i,
        ref: s,
        props: r,
        _owner: o
    }
};
q.createContext = function(e) {
    return e = {
        $$typeof: Vw,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: Iw,
        _context: e
    }, e.Consumer = e
};
q.createElement = Ug;
q.createFactory = function(e) {
    var t = Ug.bind(null, e);
    return t.type = e, t
};
q.createRef = function() {
    return {
        current: null
    }
};
q.forwardRef = function(e) {
    return {
        $$typeof: Fw,
        render: e
    }
};
q.isValidElement = hd;
q.lazy = function(e) {
    return {
        $$typeof: Bw,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Hw
    }
};
q.memo = function(e, t) {
    return {
        $$typeof: zw,
        type: e,
        compare: t === void 0 ? null : t
    }
};
q.startTransition = function(e) {
    var t = Qo.transition;
    Qo.transition = {};
    try {
        e()
    } finally {
        Qo.transition = t
    }
};
q.unstable_act = Wg;
q.useCallback = function(e, t) {
    return Ge.current.useCallback(e, t)
};
q.useContext = function(e) {
    return Ge.current.useContext(e)
};
q.useDebugValue = function() {};
q.useDeferredValue = function(e) {
    return Ge.current.useDeferredValue(e)
};
q.useEffect = function(e, t) {
    return Ge.current.useEffect(e, t)
};
q.useId = function() {
    return Ge.current.useId()
};
q.useImperativeHandle = function(e, t, n) {
    return Ge.current.useImperativeHandle(e, t, n)
};
q.useInsertionEffect = function(e, t) {
    return Ge.current.useInsertionEffect(e, t)
};
q.useLayoutEffect = function(e, t) {
    return Ge.current.useLayoutEffect(e, t)
};
q.useMemo = function(e, t) {
    return Ge.current.useMemo(e, t)
};
q.useReducer = function(e, t, n) {
    return Ge.current.useReducer(e, t, n)
};
q.useRef = function(e) {
    return Ge.current.useRef(e)
};
q.useState = function(e) {
    return Ge.current.useState(e)
};
q.useSyncExternalStore = function(e, t, n) {
    return Ge.current.useSyncExternalStore(e, t, n)
};
q.useTransition = function() {
    return Ge.current.useTransition()
};
q.version = "18.3.1";
Ig.exports = q;
var x = Ig.exports;
const D = Lg(x),
    Hg = Aw({
        __proto__: null,
        default: D
    }, [x]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gw = x,
    Qw = Symbol.for("react.element"),
    Yw = Symbol.for("react.fragment"),
    Xw = Object.prototype.hasOwnProperty,
    qw = Gw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    Zw = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Kg(e, t, n) {
    var r, i = {},
        s = null,
        o = null;
    n !== void 0 && (s = "" + n), t.key !== void 0 && (s = "" + t.key), t.ref !== void 0 && (o = t.ref);
    for (r in t) Xw.call(t, r) && !Zw.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
    return {
        $$typeof: Qw,
        type: e,
        key: s,
        ref: o,
        props: i,
        _owner: qw.current
    }
}
Za.Fragment = Yw;
Za.jsx = Kg;
Za.jsxs = Kg;
Og.exports = Za;
var f = Og.exports,
    Gg = {
        exports: {}
    },
    ut = {},
    Qg = {
        exports: {}
    },
    Yg = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(P, j) {
        var I = P.length;
        P.push(j);
        e: for (; 0 < I;) {
            var W = I - 1 >>> 1,
                $ = P[W];
            if (0 < i($, j)) P[W] = j, P[I] = $, I = W;
            else break e
        }
    }

    function n(P) {
        return P.length === 0 ? null : P[0]
    }

    function r(P) {
        if (P.length === 0) return null;
        var j = P[0],
            I = P.pop();
        if (I !== j) {
            P[0] = I;
            e: for (var W = 0, $ = P.length, X = $ >>> 1; W < X;) {
                var Z = 2 * (W + 1) - 1,
                    we = P[Z],
                    De = Z + 1,
                    ne = P[De];
                if (0 > i(we, I)) De < $ && 0 > i(ne, we) ? (P[W] = ne, P[De] = I, W = De) : (P[W] = we, P[Z] = I, W = Z);
                else if (De < $ && 0 > i(ne, I)) P[W] = ne, P[De] = I, W = De;
                else break e
            }
        }
        return j
    }

    function i(P, j) {
        var I = P.sortIndex - j.sortIndex;
        return I !== 0 ? I : P.id - j.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var s = performance;
        e.unstable_now = function() {
            return s.now()
        }
    } else {
        var o = Date,
            a = o.now();
        e.unstable_now = function() {
            return o.now() - a
        }
    }
    var l = [],
        u = [],
        c = 1,
        d = null,
        h = 3,
        p = !1,
        w = !1,
        y = !1,
        b = typeof setTimeout == "function" ? setTimeout : null,
        m = typeof clearTimeout == "function" ? clearTimeout : null,
        g = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function v(P) {
        for (var j = n(u); j !== null;) {
            if (j.callback === null) r(u);
            else if (j.startTime <= P) r(u), j.sortIndex = j.expirationTime, t(l, j);
            else break;
            j = n(u)
        }
    }

    function S(P) {
        if (y = !1, v(P), !w)
            if (n(l) !== null) w = !0, U(C);
            else {
                var j = n(u);
                j !== null && z(S, j.startTime - P)
            }
    }

    function C(P, j) {
        w = !1, y && (y = !1, m(T), T = -1), p = !0;
        var I = h;
        try {
            for (v(j), d = n(l); d !== null && (!(d.expirationTime > j) || P && !B());) {
                var W = d.callback;
                if (typeof W == "function") {
                    d.callback = null, h = d.priorityLevel;
                    var $ = W(d.expirationTime <= j);
                    j = e.unstable_now(), typeof $ == "function" ? d.callback = $ : d === n(l) && r(l), v(j)
                } else r(l);
                d = n(l)
            }
            if (d !== null) var X = !0;
            else {
                var Z = n(u);
                Z !== null && z(S, Z.startTime - j), X = !1
            }
            return X
        } finally {
            d = null, h = I, p = !1
        }
    }
    var k = !1,
        E = null,
        T = -1,
        R = 5,
        A = -1;

    function B() {
        return !(e.unstable_now() - A < R)
    }

    function V() {
        if (E !== null) {
            var P = e.unstable_now();
            A = P;
            var j = !0;
            try {
                j = E(!0, P)
            } finally {
                j ? Q() : (k = !1, E = null)
            }
        } else k = !1
    }
    var Q;
    if (typeof g == "function") Q = function() {
        g(V)
    };
    else if (typeof MessageChannel < "u") {
        var O = new MessageChannel,
            Y = O.port2;
        O.port1.onmessage = V, Q = function() {
            Y.postMessage(null)
        }
    } else Q = function() {
        b(V, 0)
    };

    function U(P) {
        E = P, k || (k = !0, Q())
    }

    function z(P, j) {
        T = b(function() {
            P(e.unstable_now())
        }, j)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(P) {
        P.callback = null
    }, e.unstable_continueExecution = function() {
        w || p || (w = !0, U(C))
    }, e.unstable_forceFrameRate = function(P) {
        0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : R = 0 < P ? Math.floor(1e3 / P) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return h
    }, e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }, e.unstable_next = function(P) {
        switch (h) {
            case 1:
            case 2:
            case 3:
                var j = 3;
                break;
            default:
                j = h
        }
        var I = h;
        h = j;
        try {
            return P()
        } finally {
            h = I
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(P, j) {
        switch (P) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                P = 3
        }
        var I = h;
        h = P;
        try {
            return j()
        } finally {
            h = I
        }
    }, e.unstable_scheduleCallback = function(P, j, I) {
        var W = e.unstable_now();
        switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? W + I : W) : I = W, P) {
            case 1:
                var $ = -1;
                break;
            case 2:
                $ = 250;
                break;
            case 5:
                $ = 1073741823;
                break;
            case 4:
                $ = 1e4;
                break;
            default:
                $ = 5e3
        }
        return $ = I + $, P = {
            id: c++,
            callback: j,
            priorityLevel: P,
            startTime: I,
            expirationTime: $,
            sortIndex: -1
        }, I > W ? (P.sortIndex = I, t(u, P), n(l) === null && P === n(u) && (y ? (m(T), T = -1) : y = !0, z(S, I - W))) : (P.sortIndex = $, t(l, P), w || p || (w = !0, U(C))), P
    }, e.unstable_shouldYield = B, e.unstable_wrapCallback = function(P) {
        var j = h;
        return function() {
            var I = h;
            h = j;
            try {
                return P.apply(this, arguments)
            } finally {
                h = I
            }
        }
    }
})(Yg);
Qg.exports = Yg;
var Jw = Qg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var eb = x,
    lt = Jw;

function M(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Xg = new Set,
    js = {};

function _r(e, t) {
    ji(e, t), ji(e + "Capture", t)
}

function ji(e, t) {
    for (js[e] = t, e = 0; e < t.length; e++) Xg.add(t[e])
}
var pn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    Lu = Object.prototype.hasOwnProperty,
    tb = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    gh = {},
    yh = {};

function nb(e) {
    return Lu.call(yh, e) ? !0 : Lu.call(gh, e) ? !1 : tb.test(e) ? yh[e] = !0 : (gh[e] = !0, !1)
}

function rb(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function ib(e, t, n, r) {
    if (t === null || typeof t > "u" || rb(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function Qe(e, t, n, r, i, s, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = o
}
var Me = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Me[e] = new Qe(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    Me[t] = new Qe(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Me[e] = new Qe(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Me[e] = new Qe(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Me[e] = new Qe(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Me[e] = new Qe(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    Me[e] = new Qe(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Me[e] = new Qe(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    Me[e] = new Qe(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var pd = /[\-:]([a-z])/g;

function md(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(pd, md);
    Me[t] = new Qe(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(pd, md);
    Me[t] = new Qe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(pd, md);
    Me[t] = new Qe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Me[e] = new Qe(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
Me.xlinkHref = new Qe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Me[e] = new Qe(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function gd(e, t, n, r) {
    var i = Me.hasOwnProperty(t) ? Me[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ib(t, n, i, r) && (n = null), r || i === null ? nb(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var bn = eb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    So = Symbol.for("react.element"),
    Yr = Symbol.for("react.portal"),
    Xr = Symbol.for("react.fragment"),
    yd = Symbol.for("react.strict_mode"),
    Ou = Symbol.for("react.profiler"),
    qg = Symbol.for("react.provider"),
    Zg = Symbol.for("react.context"),
    vd = Symbol.for("react.forward_ref"),
    Iu = Symbol.for("react.suspense"),
    Vu = Symbol.for("react.suspense_list"),
    xd = Symbol.for("react.memo"),
    Dn = Symbol.for("react.lazy"),
    Jg = Symbol.for("react.offscreen"),
    vh = Symbol.iterator;

function qi(e) {
    return e === null || typeof e != "object" ? null : (e = vh && e[vh] || e["@@iterator"], typeof e == "function" ? e : null)
}
var ge = Object.assign,
    _l;

function ls(e) {
    if (_l === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        _l = t && t[1] || ""
    }
    return `
` + _l + e
}
var zl = !1;

function Bl(e, t) {
    if (!e || zl) return "";
    zl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var i = u.stack.split(`
`), s = r.stack.split(`
`), o = i.length - 1, a = s.length - 1; 1 <= o && 0 <= a && i[o] !== s[a];) a--;
            for (; 1 <= o && 0 <= a; o--, a--)
                if (i[o] !== s[a]) {
                    if (o !== 1 || a !== 1)
                        do
                            if (o--, a--, 0 > a || i[o] !== s[a]) {
                                var l = `
` + i[o].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)), l
                            }
                    while (1 <= o && 0 <= a);
                    break
                }
        }
    } finally {
        zl = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? ls(e) : ""
}

function sb(e) {
    switch (e.tag) {
        case 5:
            return ls(e.type);
        case 16:
            return ls("Lazy");
        case 13:
            return ls("Suspense");
        case 19:
            return ls("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = Bl(e.type, !1), e;
        case 11:
            return e = Bl(e.type.render, !1), e;
        case 1:
            return e = Bl(e.type, !0), e;
        default:
            return ""
    }
}

function Fu(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case Xr:
            return "Fragment";
        case Yr:
            return "Portal";
        case Ou:
            return "Profiler";
        case yd:
            return "StrictMode";
        case Iu:
            return "Suspense";
        case Vu:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case Zg:
            return (e.displayName || "Context") + ".Consumer";
        case qg:
            return (e._context.displayName || "Context") + ".Provider";
        case vd:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case xd:
            return t = e.displayName || null, t !== null ? t : Fu(e.type) || "Memo";
        case Dn:
            t = e._payload, e = e._init;
            try {
                return Fu(e(t))
            } catch {}
    }
    return null
}

function ob(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Fu(t);
        case 8:
            return t === yd ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
    }
    return null
}

function er(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function ey(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function ab(e) {
    var t = ey(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var i = n.get,
            s = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return i.call(this)
            },
            set: function(o) {
                r = "" + o, s.call(this, o)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function Co(e) {
    e._valueTracker || (e._valueTracker = ab(e))
}

function ty(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        r = "";
    return e && (r = ey(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
}

function fa(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function _u(e, t) {
    var n = t.checked;
    return ge({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function xh(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
    n = er(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function ny(e, t) {
    t = t.checked, t != null && gd(e, "checked", t, !1)
}

function zu(e, t) {
    ny(e, t);
    var n = er(t.value),
        r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Bu(e, t.type, n) : t.hasOwnProperty("defaultValue") && Bu(e, t.type, er(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function wh(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function Bu(e, t, n) {
    (t !== "number" || fa(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var us = Array.isArray;

function di(e, t, n, r) {
    if (e = e.options, t) {
        t = {};
        for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + er(n), t = null, i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0, r && (e[i].defaultSelected = !0);
                return
            }
            t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
    }
}

function $u(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(M(91));
    return ge({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function bh(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(M(92));
            if (us(n)) {
                if (1 < n.length) throw Error(M(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: er(n)
    }
}

function ry(e, t) {
    var n = er(t.value),
        r = er(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
}

function Sh(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function iy(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function Uu(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? iy(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var ko, sy = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, i)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (ko = ko || document.createElement("div"), ko.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ko.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function Rs(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var ms = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    },
    lb = ["Webkit", "ms", "Moz", "O"];
Object.keys(ms).forEach(function(e) {
    lb.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), ms[t] = ms[e]
    })
});

function oy(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ms.hasOwnProperty(e) && ms[e] ? ("" + t).trim() : t + "px"
}

function ay(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0,
                i = oy(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i
        }
}
var ub = ge({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});

function Wu(e, t) {
    if (t) {
        if (ub[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(M(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(M(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(M(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(M(62))
    }
}

function Hu(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
            return !0
    }
}
var Ku = null;

function wd(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var Gu = null,
    fi = null,
    hi = null;

function Ch(e) {
    if (e = ao(e)) {
        if (typeof Gu != "function") throw Error(M(280));
        var t = e.stateNode;
        t && (t = rl(t), Gu(e.stateNode, e.type, t))
    }
}

function ly(e) {
    fi ? hi ? hi.push(e) : hi = [e] : fi = e
}

function uy() {
    if (fi) {
        var e = fi,
            t = hi;
        if (hi = fi = null, Ch(e), t)
            for (e = 0; e < t.length; e++) Ch(t[e])
    }
}

function cy(e, t) {
    return e(t)
}

function dy() {}
var $l = !1;

function fy(e, t, n) {
    if ($l) return e(t, n);
    $l = !0;
    try {
        return cy(e, t, n)
    } finally {
        $l = !1, (fi !== null || hi !== null) && (dy(), uy())
    }
}

function As(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = rl(n);
    if (r === null) return null;
    n = r[t];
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
            (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
            break e;
        default:
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(M(231, t, typeof n));
    return n
}
var Qu = !1;
if (pn) try {
    var Zi = {};
    Object.defineProperty(Zi, "passive", {
        get: function() {
            Qu = !0
        }
    }), window.addEventListener("test", Zi, Zi), window.removeEventListener("test", Zi, Zi)
} catch {
    Qu = !1
}

function cb(e, t, n, r, i, s, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var gs = !1,
    ha = null,
    pa = !1,
    Yu = null,
    db = {
        onError: function(e) {
            gs = !0, ha = e
        }
    };

function fb(e, t, n, r, i, s, o, a, l) {
    gs = !1, ha = null, cb.apply(db, arguments)
}

function hb(e, t, n, r, i, s, o, a, l) {
    if (fb.apply(this, arguments), gs) {
        if (gs) {
            var u = ha;
            gs = !1, ha = null
        } else throw Error(M(198));
        pa || (pa = !0, Yu = u)
    }
}

function zr(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function hy(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function kh(e) {
    if (zr(e) !== e) throw Error(M(188))
}

function pb(e) {
    var t = e.alternate;
    if (!t) {
        if (t = zr(e), t === null) throw Error(M(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t;;) {
        var i = n.return;
        if (i === null) break;
        var s = i.alternate;
        if (s === null) {
            if (r = i.return, r !== null) {
                n = r;
                continue
            }
            break
        }
        if (i.child === s.child) {
            for (s = i.child; s;) {
                if (s === n) return kh(i), e;
                if (s === r) return kh(i), t;
                s = s.sibling
            }
            throw Error(M(188))
        }
        if (n.return !== r.return) n = i, r = s;
        else {
            for (var o = !1, a = i.child; a;) {
                if (a === n) {
                    o = !0, n = i, r = s;
                    break
                }
                if (a === r) {
                    o = !0, r = i, n = s;
                    break
                }
                a = a.sibling
            }
            if (!o) {
                for (a = s.child; a;) {
                    if (a === n) {
                        o = !0, n = s, r = i;
                        break
                    }
                    if (a === r) {
                        o = !0, r = s, n = i;
                        break
                    }
                    a = a.sibling
                }
                if (!o) throw Error(M(189))
            }
        }
        if (n.alternate !== r) throw Error(M(190))
    }
    if (n.tag !== 3) throw Error(M(188));
    return n.stateNode.current === n ? e : t
}

function py(e) {
    return e = pb(e), e !== null ? my(e) : null
}

function my(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = my(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var gy = lt.unstable_scheduleCallback,
    Eh = lt.unstable_cancelCallback,
    mb = lt.unstable_shouldYield,
    gb = lt.unstable_requestPaint,
    xe = lt.unstable_now,
    yb = lt.unstable_getCurrentPriorityLevel,
    bd = lt.unstable_ImmediatePriority,
    yy = lt.unstable_UserBlockingPriority,
    ma = lt.unstable_NormalPriority,
    vb = lt.unstable_LowPriority,
    vy = lt.unstable_IdlePriority,
    Ja = null,
    Xt = null;

function xb(e) {
    if (Xt && typeof Xt.onCommitFiberRoot == "function") try {
        Xt.onCommitFiberRoot(Ja, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var It = Math.clz32 ? Math.clz32 : Sb,
    wb = Math.log,
    bb = Math.LN2;

function Sb(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (wb(e) / bb | 0) | 0
}
var Eo = 64,
    To = 4194304;

function cs(e) {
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
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}

function ga(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
        i = e.suspendedLanes,
        s = e.pingedLanes,
        o = n & 268435455;
    if (o !== 0) {
        var a = o & ~i;
        a !== 0 ? r = cs(a) : (s &= o, s !== 0 && (r = cs(s)))
    } else o = n & ~i, o !== 0 ? r = cs(o) : s !== 0 && (r = cs(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && !(t & i) && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
    if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - It(t), i = 1 << n, r |= e[n], t &= ~i;
    return r
}

function Cb(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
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
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}

function kb(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s;) {
        var o = 31 - It(s),
            a = 1 << o,
            l = i[o];
        l === -1 ? (!(a & n) || a & r) && (i[o] = Cb(a, t)) : l <= t && (e.expiredLanes |= a), s &= ~a
    }
}

function Xu(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function xy() {
    var e = Eo;
    return Eo <<= 1, !(Eo & 4194240) && (Eo = 64), e
}

function Ul(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function so(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - It(t), e[t] = n
}

function Eb(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var i = 31 - It(n),
            s = 1 << i;
        t[i] = 0, r[i] = -1, e[i] = -1, n &= ~s
    }
}

function Sd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - It(n),
            i = 1 << r;
        i & t | e[r] & t && (e[r] |= t), n &= ~i
    }
}
var re = 0;

function wy(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var by, Cd, Sy, Cy, ky, qu = !1,
    Po = [],
    Kn = null,
    Gn = null,
    Qn = null,
    Ms = new Map,
    Ds = new Map,
    On = [],
    Tb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function Th(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            Kn = null;
            break;
        case "dragenter":
        case "dragleave":
            Gn = null;
            break;
        case "mouseover":
        case "mouseout":
            Qn = null;
            break;
        case "pointerover":
        case "pointerout":
            Ms.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ds.delete(t.pointerId)
    }
}

function Ji(e, t, n, r, i, s) {
    return e === null || e.nativeEvent !== s ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [i]
    }, t !== null && (t = ao(t), t !== null && Cd(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e)
}

function Pb(e, t, n, r, i) {
    switch (t) {
        case "focusin":
            return Kn = Ji(Kn, e, t, n, r, i), !0;
        case "dragenter":
            return Gn = Ji(Gn, e, t, n, r, i), !0;
        case "mouseover":
            return Qn = Ji(Qn, e, t, n, r, i), !0;
        case "pointerover":
            var s = i.pointerId;
            return Ms.set(s, Ji(Ms.get(s) || null, e, t, n, r, i)), !0;
        case "gotpointercapture":
            return s = i.pointerId, Ds.set(s, Ji(Ds.get(s) || null, e, t, n, r, i)), !0
    }
    return !1
}

function Ey(e) {
    var t = xr(e.target);
    if (t !== null) {
        var n = zr(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = hy(n), t !== null) {
                    e.blockedOn = t, ky(e.priority, function() {
                        Sy(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Yo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = Zu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            Ku = r, n.target.dispatchEvent(r), Ku = null
        } else return t = ao(n), t !== null && Cd(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function Ph(e, t, n) {
    Yo(e) && n.delete(t)
}

function Nb() {
    qu = !1, Kn !== null && Yo(Kn) && (Kn = null), Gn !== null && Yo(Gn) && (Gn = null), Qn !== null && Yo(Qn) && (Qn = null), Ms.forEach(Ph), Ds.forEach(Ph)
}

function es(e, t) {
    e.blockedOn === t && (e.blockedOn = null, qu || (qu = !0, lt.unstable_scheduleCallback(lt.unstable_NormalPriority, Nb)))
}

function Ls(e) {
    function t(i) {
        return es(i, e)
    }
    if (0 < Po.length) {
        es(Po[0], e);
        for (var n = 1; n < Po.length; n++) {
            var r = Po[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Kn !== null && es(Kn, e), Gn !== null && es(Gn, e), Qn !== null && es(Qn, e), Ms.forEach(t), Ds.forEach(t), n = 0; n < On.length; n++) r = On[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < On.length && (n = On[0], n.blockedOn === null);) Ey(n), n.blockedOn === null && On.shift()
}
var pi = bn.ReactCurrentBatchConfig,
    ya = !0;

function jb(e, t, n, r) {
    var i = re,
        s = pi.transition;
    pi.transition = null;
    try {
        re = 1, kd(e, t, n, r)
    } finally {
        re = i, pi.transition = s
    }
}

function Rb(e, t, n, r) {
    var i = re,
        s = pi.transition;
    pi.transition = null;
    try {
        re = 4, kd(e, t, n, r)
    } finally {
        re = i, pi.transition = s
    }
}

function kd(e, t, n, r) {
    if (ya) {
        var i = Zu(e, t, n, r);
        if (i === null) Jl(e, t, r, va, n), Th(e, r);
        else if (Pb(i, e, t, n, r)) r.stopPropagation();
        else if (Th(e, r), t & 4 && -1 < Tb.indexOf(e)) {
            for (; i !== null;) {
                var s = ao(i);
                if (s !== null && by(s), s = Zu(e, t, n, r), s === null && Jl(e, t, r, va, n), s === i) break;
                i = s
            }
            i !== null && r.stopPropagation()
        } else Jl(e, t, r, null, n)
    }
}
var va = null;

function Zu(e, t, n, r) {
    if (va = null, e = wd(r), e = xr(e), e !== null)
        if (t = zr(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = hy(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return va = e, null
}

function Ty(e) {
    switch (e) {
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
        case "resize":
        case "seeked":
        case "submit":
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
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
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
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (yb()) {
                case bd:
                    return 1;
                case yy:
                    return 4;
                case ma:
                case vb:
                    return 16;
                case vy:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var $n = null,
    Ed = null,
    Xo = null;

function Py() {
    if (Xo) return Xo;
    var e, t = Ed,
        n = t.length,
        r, i = "value" in $n ? $n.value : $n.textContent,
        s = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++);
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === i[s - r]; r++);
    return Xo = i.slice(e, 1 < r ? 1 - r : void 0)
}

function qo(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function No() {
    return !0
}

function Nh() {
    return !1
}

function ct(e) {
    function t(n, r, i, s, o) {
        this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = o, this.currentTarget = null;
        for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(s) : s[a]);
        return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? No : Nh, this.isPropagationStopped = Nh, this
    }
    return ge(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = No)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = No)
        },
        persist: function() {},
        isPersistent: No
    }), t
}
var Bi = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    Td = ct(Bi),
    oo = ge({}, Bi, {
        view: 0,
        detail: 0
    }),
    Ab = ct(oo),
    Wl, Hl, ts, el = ge({}, oo, {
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
        getModifierState: Pd,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== ts && (ts && e.type === "mousemove" ? (Wl = e.screenX - ts.screenX, Hl = e.screenY - ts.screenY) : Hl = Wl = 0, ts = e), Wl)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : Hl
        }
    }),
    jh = ct(el),
    Mb = ge({}, el, {
        dataTransfer: 0
    }),
    Db = ct(Mb),
    Lb = ge({}, oo, {
        relatedTarget: 0
    }),
    Kl = ct(Lb),
    Ob = ge({}, Bi, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    Ib = ct(Ob),
    Vb = ge({}, Bi, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    Fb = ct(Vb),
    _b = ge({}, Bi, {
        data: 0
    }),
    Rh = ct(_b),
    zb = {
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
    },
    Bb = {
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
    },
    $b = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function Ub(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = $b[e]) ? !!t[e] : !1
}

function Pd() {
    return Ub
}
var Wb = ge({}, oo, {
        key: function(e) {
            if (e.key) {
                var t = zb[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = qo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Bb[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Pd,
        charCode: function(e) {
            return e.type === "keypress" ? qo(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? qo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    Hb = ct(Wb),
    Kb = ge({}, el, {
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
    }),
    Ah = ct(Kb),
    Gb = ge({}, oo, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Pd
    }),
    Qb = ct(Gb),
    Yb = ge({}, Bi, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    Xb = ct(Yb),
    qb = ge({}, el, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    Zb = ct(qb),
    Jb = [9, 13, 27, 32],
    Nd = pn && "CompositionEvent" in window,
    ys = null;
pn && "documentMode" in document && (ys = document.documentMode);
var eS = pn && "TextEvent" in window && !ys,
    Ny = pn && (!Nd || ys && 8 < ys && 11 >= ys),
    Mh = " ",
    Dh = !1;

function jy(e, t) {
    switch (e) {
        case "keyup":
            return Jb.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function Ry(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var qr = !1;

function tS(e, t) {
    switch (e) {
        case "compositionend":
            return Ry(t);
        case "keypress":
            return t.which !== 32 ? null : (Dh = !0, Mh);
        case "textInput":
            return e = t.data, e === Mh && Dh ? null : e;
        default:
            return null
    }
}

function nS(e, t) {
    if (qr) return e === "compositionend" || !Nd && jy(e, t) ? (e = Py(), Xo = Ed = $n = null, qr = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Ny && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var rS = {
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

function Lh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!rS[e.type] : t === "textarea"
}

function Ay(e, t, n, r) {
    ly(r), t = xa(t, "onChange"), 0 < t.length && (n = new Td("onChange", "change", null, n, r), e.push({
        event: n,
        listeners: t
    }))
}
var vs = null,
    Os = null;

function iS(e) {
    $y(e, 0)
}

function tl(e) {
    var t = ei(e);
    if (ty(t)) return e
}

function sS(e, t) {
    if (e === "change") return t
}
var My = !1;
if (pn) {
    var Gl;
    if (pn) {
        var Ql = "oninput" in document;
        if (!Ql) {
            var Oh = document.createElement("div");
            Oh.setAttribute("oninput", "return;"), Ql = typeof Oh.oninput == "function"
        }
        Gl = Ql
    } else Gl = !1;
    My = Gl && (!document.documentMode || 9 < document.documentMode)
}

function Ih() {
    vs && (vs.detachEvent("onpropertychange", Dy), Os = vs = null)
}

function Dy(e) {
    if (e.propertyName === "value" && tl(Os)) {
        var t = [];
        Ay(t, Os, e, wd(e)), fy(iS, t)
    }
}

function oS(e, t, n) {
    e === "focusin" ? (Ih(), vs = t, Os = n, vs.attachEvent("onpropertychange", Dy)) : e === "focusout" && Ih()
}

function aS(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return tl(Os)
}

function lS(e, t) {
    if (e === "click") return tl(t)
}

function uS(e, t) {
    if (e === "input" || e === "change") return tl(t)
}

function cS(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Ft = typeof Object.is == "function" ? Object.is : cS;

function Is(e, t) {
    if (Ft(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Lu.call(t, i) || !Ft(e[i], t[i])) return !1
    }
    return !0
}

function Vh(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function Fh(e, t) {
    var n = Vh(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t) return {
                node: n,
                offset: t - e
            };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Vh(n)
    }
}

function Ly(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ly(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function Oy() {
    for (var e = window, t = fa(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = fa(e.document)
    }
    return t
}

function jd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function dS(e) {
    var t = Oy(),
        n = e.focusedElem,
        r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ly(n.ownerDocument.documentElement, n)) {
        if (r !== null && jd(n)) {
            if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var i = n.textContent.length,
                    s = Math.min(r.start, i);
                r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = Fh(n, s);
                var o = Fh(n, r);
                i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var fS = pn && "documentMode" in document && 11 >= document.documentMode,
    Zr = null,
    Ju = null,
    xs = null,
    ec = !1;

function _h(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ec || Zr == null || Zr !== fa(r) || (r = Zr, "selectionStart" in r && jd(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }), xs && Is(xs, r) || (xs = r, r = xa(Ju, "onSelect"), 0 < r.length && (t = new Td("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: r
    }), t.target = Zr)))
}

function jo(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var Jr = {
        animationend: jo("Animation", "AnimationEnd"),
        animationiteration: jo("Animation", "AnimationIteration"),
        animationstart: jo("Animation", "AnimationStart"),
        transitionend: jo("Transition", "TransitionEnd")
    },
    Yl = {},
    Iy = {};
pn && (Iy = document.createElement("div").style, "AnimationEvent" in window || (delete Jr.animationend.animation, delete Jr.animationiteration.animation, delete Jr.animationstart.animation), "TransitionEvent" in window || delete Jr.transitionend.transition);

function nl(e) {
    if (Yl[e]) return Yl[e];
    if (!Jr[e]) return e;
    var t = Jr[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Iy) return Yl[e] = t[n];
    return e
}
var Vy = nl("animationend"),
    Fy = nl("animationiteration"),
    _y = nl("animationstart"),
    zy = nl("transitionend"),
    By = new Map,
    zh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function lr(e, t) {
    By.set(e, t), _r(t, [e])
}
for (var Xl = 0; Xl < zh.length; Xl++) {
    var ql = zh[Xl],
        hS = ql.toLowerCase(),
        pS = ql[0].toUpperCase() + ql.slice(1);
    lr(hS, "on" + pS)
}
lr(Vy, "onAnimationEnd");
lr(Fy, "onAnimationIteration");
lr(_y, "onAnimationStart");
lr("dblclick", "onDoubleClick");
lr("focusin", "onFocus");
lr("focusout", "onBlur");
lr(zy, "onTransitionEnd");
ji("onMouseEnter", ["mouseout", "mouseover"]);
ji("onMouseLeave", ["mouseout", "mouseover"]);
ji("onPointerEnter", ["pointerout", "pointerover"]);
ji("onPointerLeave", ["pointerout", "pointerover"]);
_r("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
_r("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
_r("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
_r("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
_r("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
_r("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var ds = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    mS = new Set("cancel close invalid load scroll toggle".split(" ").concat(ds));

function Bh(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, hb(r, t, void 0, e), e.currentTarget = null
}

function $y(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n],
            i = r.event;
        r = r.listeners;
        e: {
            var s = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var a = r[o],
                        l = a.instance,
                        u = a.currentTarget;
                    if (a = a.listener, l !== s && i.isPropagationStopped()) break e;
                    Bh(i, a, u), s = l
                } else
                    for (o = 0; o < r.length; o++) {
                        if (a = r[o], l = a.instance, u = a.currentTarget, a = a.listener, l !== s && i.isPropagationStopped()) break e;
                        Bh(i, a, u), s = l
                    }
        }
    }
    if (pa) throw e = Yu, pa = !1, Yu = null, e
}

function ae(e, t) {
    var n = t[sc];
    n === void 0 && (n = t[sc] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Uy(t, e, 2, !1), n.add(r))
}

function Zl(e, t, n) {
    var r = 0;
    t && (r |= 4), Uy(n, e, r, t)
}
var Ro = "_reactListening" + Math.random().toString(36).slice(2);

function Vs(e) {
    if (!e[Ro]) {
        e[Ro] = !0, Xg.forEach(function(n) {
            n !== "selectionchange" && (mS.has(n) || Zl(n, !1, e), Zl(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Ro] || (t[Ro] = !0, Zl("selectionchange", !1, t))
    }
}

function Uy(e, t, n, r) {
    switch (Ty(t)) {
        case 1:
            var i = jb;
            break;
        case 4:
            i = Rb;
            break;
        default:
            i = kd
    }
    n = i.bind(null, t, n, e), i = void 0, !Qu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
    }) : e.addEventListener(t, n, !1)
}

function Jl(e, t, n, r, i) {
    var s = r;
    if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
        if (r === null) return;
        var o = r.tag;
        if (o === 3 || o === 4) {
            var a = r.stateNode.containerInfo;
            if (a === i || a.nodeType === 8 && a.parentNode === i) break;
            if (o === 4)
                for (o = r.return; o !== null;) {
                    var l = o.tag;
                    if ((l === 3 || l === 4) && (l = o.stateNode.containerInfo, l === i || l.nodeType === 8 && l.parentNode === i)) return;
                    o = o.return
                }
            for (; a !== null;) {
                if (o = xr(a), o === null) return;
                if (l = o.tag, l === 5 || l === 6) {
                    r = s = o;
                    continue e
                }
                a = a.parentNode
            }
        }
        r = r.return
    }
    fy(function() {
        var u = s,
            c = wd(n),
            d = [];
        e: {
            var h = By.get(e);
            if (h !== void 0) {
                var p = Td,
                    w = e;
                switch (e) {
                    case "keypress":
                        if (qo(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        p = Hb;
                        break;
                    case "focusin":
                        w = "focus", p = Kl;
                        break;
                    case "focusout":
                        w = "blur", p = Kl;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        p = Kl;
                        break;
                    case "click":
                        if (n.button === 2) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        p = jh;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        p = Db;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        p = Qb;
                        break;
                    case Vy:
                    case Fy:
                    case _y:
                        p = Ib;
                        break;
                    case zy:
                        p = Xb;
                        break;
                    case "scroll":
                        p = Ab;
                        break;
                    case "wheel":
                        p = Zb;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        p = Fb;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        p = Ah
                }
                var y = (t & 4) !== 0,
                    b = !y && e === "scroll",
                    m = y ? h !== null ? h + "Capture" : null : h;
                y = [];
                for (var g = u, v; g !== null;) {
                    v = g;
                    var S = v.stateNode;
                    if (v.tag === 5 && S !== null && (v = S, m !== null && (S = As(g, m), S != null && y.push(Fs(g, S, v)))), b) break;
                    g = g.return
                }
                0 < y.length && (h = new p(h, w, null, n, c), d.push({
                    event: h,
                    listeners: y
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (h = e === "mouseover" || e === "pointerover", p = e === "mouseout" || e === "pointerout", h && n !== Ku && (w = n.relatedTarget || n.fromElement) && (xr(w) || w[mn])) break e;
                if ((p || h) && (h = c.window === c ? c : (h = c.ownerDocument) ? h.defaultView || h.parentWindow : window, p ? (w = n.relatedTarget || n.toElement, p = u, w = w ? xr(w) : null, w !== null && (b = zr(w), w !== b || w.tag !== 5 && w.tag !== 6) && (w = null)) : (p = null, w = u), p !== w)) {
                    if (y = jh, S = "onMouseLeave", m = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (y = Ah, S = "onPointerLeave", m = "onPointerEnter", g = "pointer"), b = p == null ? h : ei(p), v = w == null ? h : ei(w), h = new y(S, g + "leave", p, n, c), h.target = b, h.relatedTarget = v, S = null, xr(c) === u && (y = new y(m, g + "enter", w, n, c), y.target = v, y.relatedTarget = b, S = y), b = S, p && w) t: {
                        for (y = p, m = w, g = 0, v = y; v; v = Gr(v)) g++;
                        for (v = 0, S = m; S; S = Gr(S)) v++;
                        for (; 0 < g - v;) y = Gr(y),
                        g--;
                        for (; 0 < v - g;) m = Gr(m),
                        v--;
                        for (; g--;) {
                            if (y === m || m !== null && y === m.alternate) break t;
                            y = Gr(y), m = Gr(m)
                        }
                        y = null
                    }
                    else y = null;
                    p !== null && $h(d, h, p, y, !1), w !== null && b !== null && $h(d, b, w, y, !0)
                }
            }
            e: {
                if (h = u ? ei(u) : window, p = h.nodeName && h.nodeName.toLowerCase(), p === "select" || p === "input" && h.type === "file") var C = sS;
                else if (Lh(h))
                    if (My) C = uS;
                    else {
                        C = aS;
                        var k = oS
                    }
                else(p = h.nodeName) && p.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (C = lS);
                if (C && (C = C(e, u))) {
                    Ay(d, C, n, c);
                    break e
                }
                k && k(e, h, u),
                e === "focusout" && (k = h._wrapperState) && k.controlled && h.type === "number" && Bu(h, "number", h.value)
            }
            switch (k = u ? ei(u) : window, e) {
                case "focusin":
                    (Lh(k) || k.contentEditable === "true") && (Zr = k, Ju = u, xs = null);
                    break;
                case "focusout":
                    xs = Ju = Zr = null;
                    break;
                case "mousedown":
                    ec = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    ec = !1, _h(d, n, c);
                    break;
                case "selectionchange":
                    if (fS) break;
                case "keydown":
                case "keyup":
                    _h(d, n, c)
            }
            var E;
            if (Nd) e: {
                switch (e) {
                    case "compositionstart":
                        var T = "onCompositionStart";
                        break e;
                    case "compositionend":
                        T = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        T = "onCompositionUpdate";
                        break e
                }
                T = void 0
            }
            else qr ? jy(e, n) && (T = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");T && (Ny && n.locale !== "ko" && (qr || T !== "onCompositionStart" ? T === "onCompositionEnd" && qr && (E = Py()) : ($n = c, Ed = "value" in $n ? $n.value : $n.textContent, qr = !0)), k = xa(u, T), 0 < k.length && (T = new Rh(T, e, null, n, c), d.push({
                event: T,
                listeners: k
            }), E ? T.data = E : (E = Ry(n), E !== null && (T.data = E)))),
            (E = eS ? tS(e, n) : nS(e, n)) && (u = xa(u, "onBeforeInput"), 0 < u.length && (c = new Rh("onBeforeInput", "beforeinput", null, n, c), d.push({
                event: c,
                listeners: u
            }), c.data = E))
        }
        $y(d, t)
    })
}

function Fs(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function xa(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var i = e,
            s = i.stateNode;
        i.tag === 5 && s !== null && (i = s, s = As(e, n), s != null && r.unshift(Fs(e, s, i)), s = As(e, t), s != null && r.push(Fs(e, s, i))), e = e.return
    }
    return r
}

function Gr(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function $h(e, t, n, r, i) {
    for (var s = t._reactName, o = []; n !== null && n !== r;) {
        var a = n,
            l = a.alternate,
            u = a.stateNode;
        if (l !== null && l === r) break;
        a.tag === 5 && u !== null && (a = u, i ? (l = As(n, s), l != null && o.unshift(Fs(n, l, a))) : i || (l = As(n, s), l != null && o.push(Fs(n, l, a)))), n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var gS = /\r\n?/g,
    yS = /\u0000|\uFFFD/g;

function Uh(e) {
    return (typeof e == "string" ? e : "" + e).replace(gS, `
`).replace(yS, "")
}

function Ao(e, t, n) {
    if (t = Uh(t), Uh(e) !== t && n) throw Error(M(425))
}

function wa() {}
var tc = null,
    nc = null;

function rc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var ic = typeof setTimeout == "function" ? setTimeout : void 0,
    vS = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Wh = typeof Promise == "function" ? Promise : void 0,
    xS = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wh < "u" ? function(e) {
        return Wh.resolve(null).then(e).catch(wS)
    } : ic;

function wS(e) {
    setTimeout(function() {
        throw e
    })
}

function eu(e, t) {
    var n = t,
        r = 0;
    do {
        var i = n.nextSibling;
        if (e.removeChild(n), i && i.nodeType === 8)
            if (n = i.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(i), Ls(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = i
    } while (n);
    Ls(t)
}

function Yn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function Hh(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var $i = Math.random().toString(36).slice(2),
    Qt = "__reactFiber$" + $i,
    _s = "__reactProps$" + $i,
    mn = "__reactContainer$" + $i,
    sc = "__reactEvents$" + $i,
    bS = "__reactListeners$" + $i,
    SS = "__reactHandles$" + $i;

function xr(e) {
    var t = e[Qt];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[mn] || n[Qt]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = Hh(e); e !== null;) {
                    if (n = e[Qt]) return n;
                    e = Hh(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function ao(e) {
    return e = e[Qt] || e[mn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function ei(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(M(33))
}

function rl(e) {
    return e[_s] || null
}
var oc = [],
    ti = -1;

function ur(e) {
    return {
        current: e
    }
}

function le(e) {
    0 > ti || (e.current = oc[ti], oc[ti] = null, ti--)
}

function se(e, t) {
    ti++, oc[ti] = e.current, e.current = t
}
var tr = {},
    ze = ur(tr),
    Ze = ur(!1),
    Dr = tr;

function Ri(e, t) {
    var n = e.type.contextTypes;
    if (!n) return tr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {},
        s;
    for (s in n) i[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i
}

function Je(e) {
    return e = e.childContextTypes, e != null
}

function ba() {
    le(Ze), le(ze)
}

function Kh(e, t, n) {
    if (ze.current !== tr) throw Error(M(168));
    se(ze, t), se(Ze, n)
}

function Wy(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r)
        if (!(i in t)) throw Error(M(108, ob(e) || "Unknown", i));
    return ge({}, n, r)
}

function Sa(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || tr, Dr = ze.current, se(ze, e), se(Ze, Ze.current), !0
}

function Gh(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(M(169));
    n ? (e = Wy(e, t, Dr), r.__reactInternalMemoizedMergedChildContext = e, le(Ze), le(ze), se(ze, e)) : le(Ze), se(Ze, n)
}
var un = null,
    il = !1,
    tu = !1;

function Hy(e) {
    un === null ? un = [e] : un.push(e)
}

function CS(e) {
    il = !0, Hy(e)
}

function cr() {
    if (!tu && un !== null) {
        tu = !0;
        var e = 0,
            t = re;
        try {
            var n = un;
            for (re = 1; e < n.length; e++) {
                var r = n[e];
                do r = r(!0); while (r !== null)
            }
            un = null, il = !1
        } catch (i) {
            throw un !== null && (un = un.slice(e + 1)), gy(bd, cr), i
        } finally {
            re = t, tu = !1
        }
    }
    return null
}
var ni = [],
    ri = 0,
    Ca = null,
    ka = 0,
    mt = [],
    gt = 0,
    Lr = null,
    dn = 1,
    fn = "";

function gr(e, t) {
    ni[ri++] = ka, ni[ri++] = Ca, Ca = e, ka = t
}

function Ky(e, t, n) {
    mt[gt++] = dn, mt[gt++] = fn, mt[gt++] = Lr, Lr = e;
    var r = dn;
    e = fn;
    var i = 32 - It(r) - 1;
    r &= ~(1 << i), n += 1;
    var s = 32 - It(t) + i;
    if (30 < s) {
        var o = i - i % 5;
        s = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, dn = 1 << 32 - It(t) + i | n << i | r, fn = s + e
    } else dn = 1 << s | n << i | r, fn = e
}

function Rd(e) {
    e.return !== null && (gr(e, 1), Ky(e, 1, 0))
}

function Ad(e) {
    for (; e === Ca;) Ca = ni[--ri], ni[ri] = null, ka = ni[--ri], ni[ri] = null;
    for (; e === Lr;) Lr = mt[--gt], mt[gt] = null, fn = mt[--gt], mt[gt] = null, dn = mt[--gt], mt[gt] = null
}
var ot = null,
    st = null,
    de = !1,
    Ot = null;

function Gy(e, t) {
    var n = yt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function Qh(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ot = e, st = Yn(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ot = e, st = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Lr !== null ? {
                id: dn,
                overflow: fn
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = yt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, ot = e, st = null, !0) : !1;
        default:
            return !1
    }
}

function ac(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function lc(e) {
    if (de) {
        var t = st;
        if (t) {
            var n = t;
            if (!Qh(e, t)) {
                if (ac(e)) throw Error(M(418));
                t = Yn(n.nextSibling);
                var r = ot;
                t && Qh(e, t) ? Gy(r, n) : (e.flags = e.flags & -4097 | 2, de = !1, ot = e)
            }
        } else {
            if (ac(e)) throw Error(M(418));
            e.flags = e.flags & -4097 | 2, de = !1, ot = e
        }
    }
}

function Yh(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    ot = e
}

function Mo(e) {
    if (e !== ot) return !1;
    if (!de) return Yh(e), de = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !rc(e.type, e.memoizedProps)), t && (t = st)) {
        if (ac(e)) throw Qy(), Error(M(418));
        for (; t;) Gy(e, t), t = Yn(t.nextSibling)
    }
    if (Yh(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(M(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            st = Yn(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            st = null
        }
    } else st = ot ? Yn(e.stateNode.nextSibling) : null;
    return !0
}

function Qy() {
    for (var e = st; e;) e = Yn(e.nextSibling)
}

function Ai() {
    st = ot = null, de = !1
}

function Md(e) {
    Ot === null ? Ot = [e] : Ot.push(e)
}
var kS = bn.ReactCurrentBatchConfig;

function ns(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(M(309));
                var r = n.stateNode
            }
            if (!r) throw Error(M(147, e));
            var i = r,
                s = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(o) {
                var a = i.refs;
                o === null ? delete a[s] : a[s] = o
            }, t._stringRef = s, t)
        }
        if (typeof e != "string") throw Error(M(284));
        if (!n._owner) throw Error(M(290, e))
    }
    return e
}

function Do(e, t) {
    throw e = Object.prototype.toString.call(t), Error(M(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function Xh(e) {
    var t = e._init;
    return t(e._payload)
}

function Yy(e) {
    function t(m, g) {
        if (e) {
            var v = m.deletions;
            v === null ? (m.deletions = [g], m.flags |= 16) : v.push(g)
        }
    }

    function n(m, g) {
        if (!e) return null;
        for (; g !== null;) t(m, g), g = g.sibling;
        return null
    }

    function r(m, g) {
        for (m = new Map; g !== null;) g.key !== null ? m.set(g.key, g) : m.set(g.index, g), g = g.sibling;
        return m
    }

    function i(m, g) {
        return m = Jn(m, g), m.index = 0, m.sibling = null, m
    }

    function s(m, g, v) {
        return m.index = v, e ? (v = m.alternate, v !== null ? (v = v.index, v < g ? (m.flags |= 2, g) : v) : (m.flags |= 2, g)) : (m.flags |= 1048576, g)
    }

    function o(m) {
        return e && m.alternate === null && (m.flags |= 2), m
    }

    function a(m, g, v, S) {
        return g === null || g.tag !== 6 ? (g = lu(v, m.mode, S), g.return = m, g) : (g = i(g, v), g.return = m, g)
    }

    function l(m, g, v, S) {
        var C = v.type;
        return C === Xr ? c(m, g, v.props.children, S, v.key) : g !== null && (g.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Dn && Xh(C) === g.type) ? (S = i(g, v.props), S.ref = ns(m, g, v), S.return = m, S) : (S = ia(v.type, v.key, v.props, null, m.mode, S), S.ref = ns(m, g, v), S.return = m, S)
    }

    function u(m, g, v, S) {
        return g === null || g.tag !== 4 || g.stateNode.containerInfo !== v.containerInfo || g.stateNode.implementation !== v.implementation ? (g = uu(v, m.mode, S), g.return = m, g) : (g = i(g, v.children || []), g.return = m, g)
    }

    function c(m, g, v, S, C) {
        return g === null || g.tag !== 7 ? (g = Ar(v, m.mode, S, C), g.return = m, g) : (g = i(g, v), g.return = m, g)
    }

    function d(m, g, v) {
        if (typeof g == "string" && g !== "" || typeof g == "number") return g = lu("" + g, m.mode, v), g.return = m, g;
        if (typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
                case So:
                    return v = ia(g.type, g.key, g.props, null, m.mode, v), v.ref = ns(m, null, g), v.return = m, v;
                case Yr:
                    return g = uu(g, m.mode, v), g.return = m, g;
                case Dn:
                    var S = g._init;
                    return d(m, S(g._payload), v)
            }
            if (us(g) || qi(g)) return g = Ar(g, m.mode, v, null), g.return = m, g;
            Do(m, g)
        }
        return null
    }

    function h(m, g, v, S) {
        var C = g !== null ? g.key : null;
        if (typeof v == "string" && v !== "" || typeof v == "number") return C !== null ? null : a(m, g, "" + v, S);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
                case So:
                    return v.key === C ? l(m, g, v, S) : null;
                case Yr:
                    return v.key === C ? u(m, g, v, S) : null;
                case Dn:
                    return C = v._init, h(m, g, C(v._payload), S)
            }
            if (us(v) || qi(v)) return C !== null ? null : c(m, g, v, S, null);
            Do(m, v)
        }
        return null
    }

    function p(m, g, v, S, C) {
        if (typeof S == "string" && S !== "" || typeof S == "number") return m = m.get(v) || null, a(g, m, "" + S, C);
        if (typeof S == "object" && S !== null) {
            switch (S.$$typeof) {
                case So:
                    return m = m.get(S.key === null ? v : S.key) || null, l(g, m, S, C);
                case Yr:
                    return m = m.get(S.key === null ? v : S.key) || null, u(g, m, S, C);
                case Dn:
                    var k = S._init;
                    return p(m, g, v, k(S._payload), C)
            }
            if (us(S) || qi(S)) return m = m.get(v) || null, c(g, m, S, C, null);
            Do(g, S)
        }
        return null
    }

    function w(m, g, v, S) {
        for (var C = null, k = null, E = g, T = g = 0, R = null; E !== null && T < v.length; T++) {
            E.index > T ? (R = E, E = null) : R = E.sibling;
            var A = h(m, E, v[T], S);
            if (A === null) {
                E === null && (E = R);
                break
            }
            e && E && A.alternate === null && t(m, E), g = s(A, g, T), k === null ? C = A : k.sibling = A, k = A, E = R
        }
        if (T === v.length) return n(m, E), de && gr(m, T), C;
        if (E === null) {
            for (; T < v.length; T++) E = d(m, v[T], S), E !== null && (g = s(E, g, T), k === null ? C = E : k.sibling = E, k = E);
            return de && gr(m, T), C
        }
        for (E = r(m, E); T < v.length; T++) R = p(E, m, T, v[T], S), R !== null && (e && R.alternate !== null && E.delete(R.key === null ? T : R.key), g = s(R, g, T), k === null ? C = R : k.sibling = R, k = R);
        return e && E.forEach(function(B) {
            return t(m, B)
        }), de && gr(m, T), C
    }

    function y(m, g, v, S) {
        var C = qi(v);
        if (typeof C != "function") throw Error(M(150));
        if (v = C.call(v), v == null) throw Error(M(151));
        for (var k = C = null, E = g, T = g = 0, R = null, A = v.next(); E !== null && !A.done; T++, A = v.next()) {
            E.index > T ? (R = E, E = null) : R = E.sibling;
            var B = h(m, E, A.value, S);
            if (B === null) {
                E === null && (E = R);
                break
            }
            e && E && B.alternate === null && t(m, E), g = s(B, g, T), k === null ? C = B : k.sibling = B, k = B, E = R
        }
        if (A.done) return n(m, E), de && gr(m, T), C;
        if (E === null) {
            for (; !A.done; T++, A = v.next()) A = d(m, A.value, S), A !== null && (g = s(A, g, T), k === null ? C = A : k.sibling = A, k = A);
            return de && gr(m, T), C
        }
        for (E = r(m, E); !A.done; T++, A = v.next()) A = p(E, m, T, A.value, S), A !== null && (e && A.alternate !== null && E.delete(A.key === null ? T : A.key), g = s(A, g, T), k === null ? C = A : k.sibling = A, k = A);
        return e && E.forEach(function(V) {
            return t(m, V)
        }), de && gr(m, T), C
    }

    function b(m, g, v, S) {
        if (typeof v == "object" && v !== null && v.type === Xr && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
                case So:
                    e: {
                        for (var C = v.key, k = g; k !== null;) {
                            if (k.key === C) {
                                if (C = v.type, C === Xr) {
                                    if (k.tag === 7) {
                                        n(m, k.sibling), g = i(k, v.props.children), g.return = m, m = g;
                                        break e
                                    }
                                } else if (k.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Dn && Xh(C) === k.type) {
                                    n(m, k.sibling), g = i(k, v.props), g.ref = ns(m, k, v), g.return = m, m = g;
                                    break e
                                }
                                n(m, k);
                                break
                            } else t(m, k);
                            k = k.sibling
                        }
                        v.type === Xr ? (g = Ar(v.props.children, m.mode, S, v.key), g.return = m, m = g) : (S = ia(v.type, v.key, v.props, null, m.mode, S), S.ref = ns(m, g, v), S.return = m, m = S)
                    }
                    return o(m);
                case Yr:
                    e: {
                        for (k = v.key; g !== null;) {
                            if (g.key === k)
                                if (g.tag === 4 && g.stateNode.containerInfo === v.containerInfo && g.stateNode.implementation === v.implementation) {
                                    n(m, g.sibling), g = i(g, v.children || []), g.return = m, m = g;
                                    break e
                                } else {
                                    n(m, g);
                                    break
                                }
                            else t(m, g);
                            g = g.sibling
                        }
                        g = uu(v, m.mode, S),
                        g.return = m,
                        m = g
                    }
                    return o(m);
                case Dn:
                    return k = v._init, b(m, g, k(v._payload), S)
            }
            if (us(v)) return w(m, g, v, S);
            if (qi(v)) return y(m, g, v, S);
            Do(m, v)
        }
        return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, g !== null && g.tag === 6 ? (n(m, g.sibling), g = i(g, v), g.return = m, m = g) : (n(m, g), g = lu(v, m.mode, S), g.return = m, m = g), o(m)) : n(m, g)
    }
    return b
}
var Mi = Yy(!0),
    Xy = Yy(!1),
    Ea = ur(null),
    Ta = null,
    ii = null,
    Dd = null;

function Ld() {
    Dd = ii = Ta = null
}

function Od(e) {
    var t = Ea.current;
    le(Ea), e._currentValue = t
}

function uc(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
        e = e.return
    }
}

function mi(e, t) {
    Ta = e, Dd = ii = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (qe = !0), e.firstContext = null)
}

function bt(e) {
    var t = e._currentValue;
    if (Dd !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, ii === null) {
            if (Ta === null) throw Error(M(308));
            ii = e, Ta.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else ii = ii.next = e;
    return t
}
var wr = null;

function Id(e) {
    wr === null ? wr = [e] : wr.push(e)
}

function qy(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, Id(t)) : (n.next = i.next, i.next = n), t.interleaved = n, gn(e, r)
}

function gn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var Ln = !1;

function Vd(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function Zy(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function hn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function Xn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, J & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, gn(e, n)
    }
    return i = r.interleaved, i === null ? (t.next = t, Id(r)) : (t.next = i.next, i.next = t), r.interleaved = t, gn(e, n)
}

function Zo(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Sd(e, n)
    }
}

function qh(e, t) {
    var n = e.updateQueue,
        r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
        var i = null,
            s = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                s === null ? i = s = o : s = s.next = o, n = n.next
            } while (n !== null);
            s === null ? i = s = t : s = s.next = t
        } else i = s = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: s,
            shared: r.shared,
            effects: r.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function Pa(e, t, n, r) {
    var i = e.updateQueue;
    Ln = !1;
    var s = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        a = i.shared.pending;
    if (a !== null) {
        i.shared.pending = null;
        var l = a,
            u = l.next;
        l.next = null, o === null ? s = u : o.next = u, o = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue, a = c.lastBaseUpdate, a !== o && (a === null ? c.firstBaseUpdate = u : a.next = u, c.lastBaseUpdate = l))
    }
    if (s !== null) {
        var d = i.baseState;
        o = 0, c = u = l = null, a = s;
        do {
            var h = a.lane,
                p = a.eventTime;
            if ((r & h) === h) {
                c !== null && (c = c.next = {
                    eventTime: p,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var w = e,
                        y = a;
                    switch (h = t, p = n, y.tag) {
                        case 1:
                            if (w = y.payload, typeof w == "function") {
                                d = w.call(p, d, h);
                                break e
                            }
                            d = w;
                            break e;
                        case 3:
                            w.flags = w.flags & -65537 | 128;
                        case 0:
                            if (w = y.payload, h = typeof w == "function" ? w.call(p, d, h) : w, h == null) break e;
                            d = ge({}, d, h);
                            break e;
                        case 2:
                            Ln = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64, h = i.effects, h === null ? i.effects = [a] : h.push(a))
            } else p = {
                eventTime: p,
                lane: h,
                tag: a.tag,
                payload: a.payload,
                callback: a.callback,
                next: null
            }, c === null ? (u = c = p, l = d) : c = c.next = p, o |= h;
            if (a = a.next, a === null) {
                if (a = i.shared.pending, a === null) break;
                h = a, a = h.next, h.next = null, i.lastBaseUpdate = h, i.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d), i.baseState = l, i.firstBaseUpdate = u, i.lastBaseUpdate = c, t = i.shared.interleaved, t !== null) {
            i = t;
            do o |= i.lane, i = i.next; while (i !== t)
        } else s === null && (i.shared.lanes = 0);
        Ir |= o, e.lanes = o, e.memoizedState = d
    }
}

function Zh(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t],
                i = r.callback;
            if (i !== null) {
                if (r.callback = null, r = n, typeof i != "function") throw Error(M(191, i));
                i.call(r)
            }
        }
}
var lo = {},
    qt = ur(lo),
    zs = ur(lo),
    Bs = ur(lo);

function br(e) {
    if (e === lo) throw Error(M(174));
    return e
}

function Fd(e, t) {
    switch (se(Bs, t), se(zs, e), se(qt, lo), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : Uu(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Uu(t, e)
    }
    le(qt), se(qt, t)
}

function Di() {
    le(qt), le(zs), le(Bs)
}

function Jy(e) {
    br(Bs.current);
    var t = br(qt.current),
        n = Uu(t, e.type);
    t !== n && (se(zs, e), se(qt, n))
}

function _d(e) {
    zs.current === e && (le(qt), le(zs))
}
var he = ur(0);

function Na(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var nu = [];

function zd() {
    for (var e = 0; e < nu.length; e++) nu[e]._workInProgressVersionPrimary = null;
    nu.length = 0
}
var Jo = bn.ReactCurrentDispatcher,
    ru = bn.ReactCurrentBatchConfig,
    Or = 0,
    me = null,
    ke = null,
    Pe = null,
    ja = !1,
    ws = !1,
    $s = 0,
    ES = 0;

function Oe() {
    throw Error(M(321))
}

function Bd(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Ft(e[n], t[n])) return !1;
    return !0
}

function $d(e, t, n, r, i, s) {
    if (Or = s, me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Jo.current = e === null || e.memoizedState === null ? jS : RS, e = n(r, i), ws) {
        s = 0;
        do {
            if (ws = !1, $s = 0, 25 <= s) throw Error(M(301));
            s += 1, Pe = ke = null, t.updateQueue = null, Jo.current = AS, e = n(r, i)
        } while (ws)
    }
    if (Jo.current = Ra, t = ke !== null && ke.next !== null, Or = 0, Pe = ke = me = null, ja = !1, t) throw Error(M(300));
    return e
}

function Ud() {
    var e = $s !== 0;
    return $s = 0, e
}

function Wt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Pe === null ? me.memoizedState = Pe = e : Pe = Pe.next = e, Pe
}

function St() {
    if (ke === null) {
        var e = me.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = ke.next;
    var t = Pe === null ? me.memoizedState : Pe.next;
    if (t !== null) Pe = t, ke = e;
    else {
        if (e === null) throw Error(M(310));
        ke = e, e = {
            memoizedState: ke.memoizedState,
            baseState: ke.baseState,
            baseQueue: ke.baseQueue,
            queue: ke.queue,
            next: null
        }, Pe === null ? me.memoizedState = Pe = e : Pe = Pe.next = e
    }
    return Pe
}

function Us(e, t) {
    return typeof t == "function" ? t(e) : t
}

function iu(e) {
    var t = St(),
        n = t.queue;
    if (n === null) throw Error(M(311));
    n.lastRenderedReducer = e;
    var r = ke,
        i = r.baseQueue,
        s = n.pending;
    if (s !== null) {
        if (i !== null) {
            var o = i.next;
            i.next = s.next, s.next = o
        }
        r.baseQueue = i = s, n.pending = null
    }
    if (i !== null) {
        s = i.next, r = r.baseState;
        var a = o = null,
            l = null,
            u = s;
        do {
            var c = u.lane;
            if ((Or & c) === c) l !== null && (l = l.next = {
                lane: 0,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null
            }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d, o = r) : l = l.next = d, me.lanes |= c, Ir |= c
            }
            u = u.next
        } while (u !== null && u !== s);
        l === null ? o = r : l.next = a, Ft(r, t.memoizedState) || (qe = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = l, n.lastRenderedState = r
    }
    if (e = n.interleaved, e !== null) {
        i = e;
        do s = i.lane, me.lanes |= s, Ir |= s, i = i.next; while (i !== e)
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function su(e) {
    var t = St(),
        n = t.queue;
    if (n === null) throw Error(M(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
        i = n.pending,
        s = t.memoizedState;
    if (i !== null) {
        n.pending = null;
        var o = i = i.next;
        do s = e(s, o.action), o = o.next; while (o !== i);
        Ft(s, t.memoizedState) || (qe = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s
    }
    return [s, r]
}

function e0() {}

function t0(e, t) {
    var n = me,
        r = St(),
        i = t(),
        s = !Ft(r.memoizedState, i);
    if (s && (r.memoizedState = i, qe = !0), r = r.queue, Wd(i0.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || Pe !== null && Pe.memoizedState.tag & 1) {
        if (n.flags |= 2048, Ws(9, r0.bind(null, n, r, i, t), void 0, null), Ne === null) throw Error(M(349));
        Or & 30 || n0(n, t, i)
    }
    return i
}

function n0(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = me.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function r0(e, t, n, r) {
    t.value = n, t.getSnapshot = r, s0(t) && o0(e)
}

function i0(e, t, n) {
    return n(function() {
        s0(t) && o0(e)
    })
}

function s0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Ft(e, n)
    } catch {
        return !0
    }
}

function o0(e) {
    var t = gn(e, 1);
    t !== null && Vt(t, e, 1, -1)
}

function Jh(e) {
    var t = Wt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Us,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = NS.bind(null, me, e), [t.memoizedState, e]
}

function Ws(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    }, t = me.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, me.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
}

function a0() {
    return St().memoizedState
}

function ea(e, t, n, r) {
    var i = Wt();
    me.flags |= e, i.memoizedState = Ws(1 | t, n, void 0, r === void 0 ? null : r)
}

function sl(e, t, n, r) {
    var i = St();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (ke !== null) {
        var o = ke.memoizedState;
        if (s = o.destroy, r !== null && Bd(r, o.deps)) {
            i.memoizedState = Ws(t, n, s, r);
            return
        }
    }
    me.flags |= e, i.memoizedState = Ws(1 | t, n, s, r)
}

function ep(e, t) {
    return ea(8390656, 8, e, t)
}

function Wd(e, t) {
    return sl(2048, 8, e, t)
}

function l0(e, t) {
    return sl(4, 2, e, t)
}

function u0(e, t) {
    return sl(4, 4, e, t)
}

function c0(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function d0(e, t, n) {
    return n = n != null ? n.concat([e]) : null, sl(4, 4, c0.bind(null, t, e), n)
}

function Hd() {}

function f0(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bd(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
}

function h0(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bd(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
}

function p0(e, t, n) {
    return Or & 21 ? (Ft(n, t) || (n = xy(), me.lanes |= n, Ir |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, qe = !0), e.memoizedState = n)
}

function TS(e, t) {
    var n = re;
    re = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = ru.transition;
    ru.transition = {};
    try {
        e(!1), t()
    } finally {
        re = n, ru.transition = r
    }
}

function m0() {
    return St().memoizedState
}

function PS(e, t, n) {
    var r = Zn(e);
    if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, g0(e)) y0(t, n);
    else if (n = qy(e, t, n, r), n !== null) {
        var i = Ke();
        Vt(n, e, r, i), v0(n, t, r)
    }
}

function NS(e, t, n) {
    var r = Zn(e),
        i = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (g0(e)) y0(t, i);
    else {
        var s = e.alternate;
        if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
            var o = t.lastRenderedState,
                a = s(o, n);
            if (i.hasEagerState = !0, i.eagerState = a, Ft(a, o)) {
                var l = t.interleaved;
                l === null ? (i.next = i, Id(t)) : (i.next = l.next, l.next = i), t.interleaved = i;
                return
            }
        } catch {} finally {}
        n = qy(e, t, i, r), n !== null && (i = Ke(), Vt(n, e, r, i), v0(n, t, r))
    }
}

function g0(e) {
    var t = e.alternate;
    return e === me || t !== null && t === me
}

function y0(e, t) {
    ws = ja = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function v0(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Sd(e, n)
    }
}
var Ra = {
        readContext: bt,
        useCallback: Oe,
        useContext: Oe,
        useEffect: Oe,
        useImperativeHandle: Oe,
        useInsertionEffect: Oe,
        useLayoutEffect: Oe,
        useMemo: Oe,
        useReducer: Oe,
        useRef: Oe,
        useState: Oe,
        useDebugValue: Oe,
        useDeferredValue: Oe,
        useTransition: Oe,
        useMutableSource: Oe,
        useSyncExternalStore: Oe,
        useId: Oe,
        unstable_isNewReconciler: !1
    },
    jS = {
        readContext: bt,
        useCallback: function(e, t) {
            return Wt().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: bt,
        useEffect: ep,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, ea(4194308, 4, c0.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return ea(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return ea(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = Wt();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var r = Wt();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = PS.bind(null, me, e), [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = Wt();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: Jh,
        useDebugValue: Hd,
        useDeferredValue: function(e) {
            return Wt().memoizedState = e
        },
        useTransition: function() {
            var e = Jh(!1),
                t = e[0];
            return e = TS.bind(null, e[1]), Wt().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var r = me,
                i = Wt();
            if (de) {
                if (n === void 0) throw Error(M(407));
                n = n()
            } else {
                if (n = t(), Ne === null) throw Error(M(349));
                Or & 30 || n0(r, t, n)
            }
            i.memoizedState = n;
            var s = {
                value: n,
                getSnapshot: t
            };
            return i.queue = s, ep(i0.bind(null, r, s, e), [e]), r.flags |= 2048, Ws(9, r0.bind(null, r, s, n, t), void 0, null), n
        },
        useId: function() {
            var e = Wt(),
                t = Ne.identifierPrefix;
            if (de) {
                var n = fn,
                    r = dn;
                n = (r & ~(1 << 32 - It(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = $s++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = ES++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    RS = {
        readContext: bt,
        useCallback: f0,
        useContext: bt,
        useEffect: Wd,
        useImperativeHandle: d0,
        useInsertionEffect: l0,
        useLayoutEffect: u0,
        useMemo: h0,
        useReducer: iu,
        useRef: a0,
        useState: function() {
            return iu(Us)
        },
        useDebugValue: Hd,
        useDeferredValue: function(e) {
            var t = St();
            return p0(t, ke.memoizedState, e)
        },
        useTransition: function() {
            var e = iu(Us)[0],
                t = St().memoizedState;
            return [e, t]
        },
        useMutableSource: e0,
        useSyncExternalStore: t0,
        useId: m0,
        unstable_isNewReconciler: !1
    },
    AS = {
        readContext: bt,
        useCallback: f0,
        useContext: bt,
        useEffect: Wd,
        useImperativeHandle: d0,
        useInsertionEffect: l0,
        useLayoutEffect: u0,
        useMemo: h0,
        useReducer: su,
        useRef: a0,
        useState: function() {
            return su(Us)
        },
        useDebugValue: Hd,
        useDeferredValue: function(e) {
            var t = St();
            return ke === null ? t.memoizedState = e : p0(t, ke.memoizedState, e)
        },
        useTransition: function() {
            var e = su(Us)[0],
                t = St().memoizedState;
            return [e, t]
        },
        useMutableSource: e0,
        useSyncExternalStore: t0,
        useId: m0,
        unstable_isNewReconciler: !1
    };

function Rt(e, t) {
    if (e && e.defaultProps) {
        t = ge({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function cc(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : ge({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var ol = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? zr(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ke(),
            i = Zn(e),
            s = hn(r, i);
        s.payload = t, n != null && (s.callback = n), t = Xn(e, s, i), t !== null && (Vt(t, e, i, r), Zo(t, e, i))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ke(),
            i = Zn(e),
            s = hn(r, i);
        s.tag = 1, s.payload = t, n != null && (s.callback = n), t = Xn(e, s, i), t !== null && (Vt(t, e, i, r), Zo(t, e, i))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ke(),
            r = Zn(e),
            i = hn(n, r);
        i.tag = 2, t != null && (i.callback = t), t = Xn(e, i, r), t !== null && (Vt(t, e, r, n), Zo(t, e, r))
    }
};

function tp(e, t, n, r, i, s, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, o) : t.prototype && t.prototype.isPureReactComponent ? !Is(n, r) || !Is(i, s) : !0
}

function x0(e, t, n) {
    var r = !1,
        i = tr,
        s = t.contextType;
    return typeof s == "object" && s !== null ? s = bt(s) : (i = Je(t) ? Dr : ze.current, r = t.contextTypes, s = (r = r != null) ? Ri(e, i) : tr), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ol, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t
}

function np(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ol.enqueueReplaceState(t, t.state, null)
}

function dc(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, Vd(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = bt(s) : (s = Je(t) ? Dr : ze.current, i.context = Ri(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (cc(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && ol.enqueueReplaceState(i, i.state, null), Pa(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308)
}

function Li(e, t) {
    try {
        var n = "",
            r = t;
        do n += sb(r), r = r.return; while (r);
        var i = n
    } catch (s) {
        i = `
Error generating stack: ` + s.message + `
` + s.stack
    }
    return {
        value: e,
        source: t,
        stack: i,
        digest: null
    }
}

function ou(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function fc(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var MS = typeof WeakMap == "function" ? WeakMap : Map;

function w0(e, t, n) {
    n = hn(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Ma || (Ma = !0, Sc = r), fc(e, t)
    }, n
}

function b0(e, t, n) {
    n = hn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var i = t.value;
        n.payload = function() {
            return r(i)
        }, n.callback = function() {
            fc(e, t)
        }
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
        fc(e, t), typeof r != "function" && (qn === null ? qn = new Set([this]) : qn.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }), n
}

function rp(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new MS;
        var i = new Set;
        r.set(t, i)
    } else i = r.get(t), i === void 0 && (i = new Set, r.set(t, i));
    i.has(n) || (i.add(n), e = KS.bind(null, e, t, n), t.then(e, e))
}

function ip(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function sp(e, t, n, r, i) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = hn(-1, 1), t.tag = 2, Xn(n, t, 1))), n.lanes |= 1), e)
}
var DS = bn.ReactCurrentOwner,
    qe = !1;

function $e(e, t, n, r) {
    t.child = e === null ? Xy(t, null, n, r) : Mi(t, e.child, n, r)
}

function op(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return mi(t, i), r = $d(e, t, n, r, s, i), n = Ud(), e !== null && !qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, yn(e, t, i)) : (de && n && Rd(t), t.flags |= 1, $e(e, t, r, i), t.child)
}

function ap(e, t, n, r, i) {
    if (e === null) {
        var s = n.type;
        return typeof s == "function" && !Jd(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, S0(e, t, s, r, i)) : (e = ia(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (s = e.child, !(e.lanes & i)) {
        var o = s.memoizedProps;
        if (n = n.compare, n = n !== null ? n : Is, n(o, r) && e.ref === t.ref) return yn(e, t, i)
    }
    return t.flags |= 1, e = Jn(s, r), e.ref = t.ref, e.return = t, t.child = e
}

function S0(e, t, n, r, i) {
    if (e !== null) {
        var s = e.memoizedProps;
        if (Is(s, r) && e.ref === t.ref)
            if (qe = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) e.flags & 131072 && (qe = !0);
            else return t.lanes = e.lanes, yn(e, t, i)
    }
    return hc(e, t, n, r, i)
}

function C0(e, t, n) {
    var r = t.pendingProps,
        i = r.children,
        s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, se(oi, rt), rt |= n;
        else {
            if (!(n & 1073741824)) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, se(oi, rt), rt |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = s !== null ? s.baseLanes : n, se(oi, rt), rt |= r
        }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, se(oi, rt), rt |= r;
    return $e(e, t, i, n), t.child
}

function k0(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function hc(e, t, n, r, i) {
    var s = Je(n) ? Dr : ze.current;
    return s = Ri(t, s), mi(t, i), n = $d(e, t, n, r, s, i), r = Ud(), e !== null && !qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, yn(e, t, i)) : (de && r && Rd(t), t.flags |= 1, $e(e, t, n, i), t.child)
}

function lp(e, t, n, r, i) {
    if (Je(n)) {
        var s = !0;
        Sa(t)
    } else s = !1;
    if (mi(t, i), t.stateNode === null) ta(e, t), x0(t, n, r), dc(t, n, r, i), r = !0;
    else if (e === null) {
        var o = t.stateNode,
            a = t.memoizedProps;
        o.props = a;
        var l = o.context,
            u = n.contextType;
        typeof u == "object" && u !== null ? u = bt(u) : (u = Je(n) ? Dr : ze.current, u = Ri(t, u));
        var c = n.getDerivedStateFromProps,
            d = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || l !== u) && np(t, o, r, u), Ln = !1;
        var h = t.memoizedState;
        o.state = h, Pa(t, r, o, i), l = t.memoizedState, a !== r || h !== l || Ze.current || Ln ? (typeof c == "function" && (cc(t, n, c, r), l = t.memoizedState), (a = Ln || tp(t, n, a, r, h, l, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), o.props = r, o.state = l, o.context = u, r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
    } else {
        o = t.stateNode, Zy(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : Rt(t.type, a), o.props = u, d = t.pendingProps, h = o.context, l = n.contextType, typeof l == "object" && l !== null ? l = bt(l) : (l = Je(n) ? Dr : ze.current, l = Ri(t, l));
        var p = n.getDerivedStateFromProps;
        (c = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== d || h !== l) && np(t, o, r, l), Ln = !1, h = t.memoizedState, o.state = h, Pa(t, r, o, i);
        var w = t.memoizedState;
        a !== d || h !== w || Ze.current || Ln ? (typeof p == "function" && (cc(t, n, p, r), w = t.memoizedState), (u = Ln || tp(t, n, u, r, h, w, l) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, w, l), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, w, l)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), o.props = r, o.state = w, o.context = l, r = u) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), r = !1)
    }
    return pc(e, t, n, r, s, i)
}

function pc(e, t, n, r, i, s) {
    k0(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return i && Gh(t, n, !1), yn(e, t, s);
    r = t.stateNode, DS.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = Mi(t, e.child, null, s), t.child = Mi(t, null, a, s)) : $e(e, t, a, s), t.memoizedState = r.state, i && Gh(t, n, !0), t.child
}

function E0(e) {
    var t = e.stateNode;
    t.pendingContext ? Kh(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Kh(e, t.context, !1), Fd(e, t.containerInfo)
}

function up(e, t, n, r, i) {
    return Ai(), Md(i), t.flags |= 256, $e(e, t, n, r), t.child
}
var mc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function gc(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function T0(e, t, n) {
    var r = t.pendingProps,
        i = he.current,
        s = !1,
        o = (t.flags & 128) !== 0,
        a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), a ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), se(he, i & 1), e === null) return lc(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, o = {
        mode: "hidden",
        children: o
    }, !(r & 1) && s !== null ? (s.childLanes = 0, s.pendingProps = o) : s = ul(o, r, 0, null), e = Ar(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = gc(n), t.memoizedState = mc, e) : Kd(t, o));
    if (i = e.memoizedState, i !== null && (a = i.dehydrated, a !== null)) return LS(e, t, o, r, a, i, n);
    if (s) {
        s = r.fallback, o = t.mode, i = e.child, a = i.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = l, t.deletions = null) : (r = Jn(i, l), r.subtreeFlags = i.subtreeFlags & 14680064), a !== null ? s = Jn(a, s) : (s = Ar(s, o, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, o = e.child.memoizedState, o = o === null ? gc(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        }, s.memoizedState = o, s.childLanes = e.childLanes & ~n, t.memoizedState = mc, r
    }
    return s = e.child, e = s.sibling, r = Jn(s, {
        mode: "visible",
        children: r.children
    }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
}

function Kd(e, t) {
    return t = ul({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function Lo(e, t, n, r) {
    return r !== null && Md(r), Mi(t, e.child, null, n), e = Kd(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function LS(e, t, n, r, i, s, o) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = ou(Error(M(422))), Lo(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = ul({
        mode: "visible",
        children: r.children
    }, i, 0, null), s = Ar(s, i, o, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, t.mode & 1 && Mi(t, e.child, null, o), t.child.memoizedState = gc(o), t.memoizedState = mc, s);
    if (!(t.mode & 1)) return Lo(e, t, o, null);
    if (i.data === "$!") {
        if (r = i.nextSibling && i.nextSibling.dataset, r) var a = r.dgst;
        return r = a, s = Error(M(419)), r = ou(s, r, void 0), Lo(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0, qe || a) {
        if (r = Ne, r !== null) {
            switch (o & -o) {
                case 4:
                    i = 2;
                    break;
                case 16:
                    i = 8;
                    break;
                case 64:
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
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    i = 32;
                    break;
                case 536870912:
                    i = 268435456;
                    break;
                default:
                    i = 0
            }
            i = i & (r.suspendedLanes | o) ? 0 : i, i !== 0 && i !== s.retryLane && (s.retryLane = i, gn(e, i), Vt(r, e, i, -1))
        }
        return Zd(), r = ou(Error(M(421))), Lo(e, t, o, r)
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = GS.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, st = Yn(i.nextSibling), ot = t, de = !0, Ot = null, e !== null && (mt[gt++] = dn, mt[gt++] = fn, mt[gt++] = Lr, dn = e.id, fn = e.overflow, Lr = t), t = Kd(t, r.children), t.flags |= 4096, t)
}

function cp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), uc(e.return, t, n)
}

function au(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i)
}

function P0(e, t, n) {
    var r = t.pendingProps,
        i = r.revealOrder,
        s = r.tail;
    if ($e(e, t, r.children, n), r = he.current, r & 2) r = r & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && cp(e, n, t);
            else if (e.tag === 19) cp(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
    }
    if (se(he, r), !(t.mode & 1)) t.memoizedState = null;
    else switch (i) {
        case "forwards":
            for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && Na(e) === null && (i = n), n = n.sibling;
            n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), au(t, !1, i, n, s);
            break;
        case "backwards":
            for (n = null, i = t.child, t.child = null; i !== null;) {
                if (e = i.alternate, e !== null && Na(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling, i.sibling = n, n = i, i = e
            }
            au(t, !0, n, null, s);
            break;
        case "together":
            au(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function ta(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function yn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ir |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(M(153));
    if (t.child !== null) {
        for (e = t.child, n = Jn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Jn(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function OS(e, t, n) {
    switch (t.tag) {
        case 3:
            E0(t), Ai();
            break;
        case 5:
            Jy(t);
            break;
        case 1:
            Je(t.type) && Sa(t);
            break;
        case 4:
            Fd(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context,
                i = t.memoizedProps.value;
            se(Ea, r._currentValue), r._currentValue = i;
            break;
        case 13:
            if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (se(he, he.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? T0(e, t, n) : (se(he, he.current & 1), e = yn(e, t, n), e !== null ? e.sibling : null);
            se(he, he.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                if (r) return P0(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), se(he, he.current), r) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, C0(e, t, n)
    }
    return yn(e, t, n)
}
var N0, yc, j0, R0;
N0 = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
yc = function() {};
j0 = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
        e = t.stateNode, br(qt.current);
        var s = null;
        switch (n) {
            case "input":
                i = _u(e, i), r = _u(e, r), s = [];
                break;
            case "select":
                i = ge({}, i, {
                    value: void 0
                }), r = ge({}, r, {
                    value: void 0
                }), s = [];
                break;
            case "textarea":
                i = $u(e, i), r = $u(e, r), s = [];
                break;
            default:
                typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = wa)
        }
        Wu(n, r);
        var o;
        n = null;
        for (u in i)
            if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                if (u === "style") {
                    var a = i[u];
                    for (o in a) a.hasOwnProperty(o) && (n || (n = {}), n[o] = "")
                } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (js.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = i != null ? i[u] : void 0, r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (o in a) !a.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
                        for (o in l) l.hasOwnProperty(o) && a[o] !== l[o] && (n || (n = {}), n[o] = l[o])
                    } else n || (s || (s = []), s.push(u, n)), n = l;
            else u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, a = a ? a.__html : void 0, l != null && a !== l && (s = s || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (s = s || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (js.hasOwnProperty(u) ? (l != null && u === "onScroll" && ae("scroll", e), s || a === l || (s = [])) : (s = s || []).push(u, l))
        }
        n && (s = s || []).push("style", n);
        var u = s;
        (t.updateQueue = u) && (t.flags |= 4)
    }
};
R0 = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
};

function rs(e, t) {
    if (!de) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}

function Ie(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
    if (t)
        for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else
        for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t
}

function IS(e, t, n) {
    var r = t.pendingProps;
    switch (Ad(t), t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Ie(t), null;
        case 1:
            return Je(t.type) && ba(), Ie(t), null;
        case 3:
            return r = t.stateNode, Di(), le(Ze), le(ze), zd(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Mo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ot !== null && (Ec(Ot), Ot = null))), yc(e, t), Ie(t), null;
        case 5:
            _d(t);
            var i = br(Bs.current);
            if (n = t.type, e !== null && t.stateNode != null) j0(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null) throw Error(M(166));
                    return Ie(t), null
                }
                if (e = br(qt.current), Mo(t)) {
                    r = t.stateNode, n = t.type;
                    var s = t.memoizedProps;
                    switch (r[Qt] = t, r[_s] = s, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            ae("cancel", r), ae("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            ae("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (i = 0; i < ds.length; i++) ae(ds[i], r);
                            break;
                        case "source":
                            ae("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            ae("error", r), ae("load", r);
                            break;
                        case "details":
                            ae("toggle", r);
                            break;
                        case "input":
                            xh(r, s), ae("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!s.multiple
                            }, ae("invalid", r);
                            break;
                        case "textarea":
                            bh(r, s), ae("invalid", r)
                    }
                    Wu(n, s), i = null;
                    for (var o in s)
                        if (s.hasOwnProperty(o)) {
                            var a = s[o];
                            o === "children" ? typeof a == "string" ? r.textContent !== a && (s.suppressHydrationWarning !== !0 && Ao(r.textContent, a, e), i = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (s.suppressHydrationWarning !== !0 && Ao(r.textContent, a, e), i = ["children", "" + a]) : js.hasOwnProperty(o) && a != null && o === "onScroll" && ae("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            Co(r), wh(r, s, !0);
                            break;
                        case "textarea":
                            Co(r), Sh(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof s.onClick == "function" && (r.onclick = wa)
                    }
                    r = i, t.updateQueue = r, r !== null && (t.flags |= 4)
                } else {
                    o = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = iy(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                        is: r.is
                    }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Qt] = t, e[_s] = r, N0(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (o = Hu(n, r), n) {
                            case "dialog":
                                ae("cancel", e), ae("close", e), i = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                ae("load", e), i = r;
                                break;
                            case "video":
                            case "audio":
                                for (i = 0; i < ds.length; i++) ae(ds[i], e);
                                i = r;
                                break;
                            case "source":
                                ae("error", e), i = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                ae("error", e), ae("load", e), i = r;
                                break;
                            case "details":
                                ae("toggle", e), i = r;
                                break;
                            case "input":
                                xh(e, r), i = _u(e, r), ae("invalid", e);
                                break;
                            case "option":
                                i = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, i = ge({}, r, {
                                    value: void 0
                                }), ae("invalid", e);
                                break;
                            case "textarea":
                                bh(e, r), i = $u(e, r), ae("invalid", e);
                                break;
                            default:
                                i = r
                        }
                        Wu(n, i),
                        a = i;
                        for (s in a)
                            if (a.hasOwnProperty(s)) {
                                var l = a[s];
                                s === "style" ? ay(e, l) : s === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, l != null && sy(e, l)) : s === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Rs(e, l) : typeof l == "number" && Rs(e, "" + l) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (js.hasOwnProperty(s) ? l != null && s === "onScroll" && ae("scroll", e) : l != null && gd(e, s, l, o))
                            }
                        switch (n) {
                            case "input":
                                Co(e), wh(e, r, !1);
                                break;
                            case "textarea":
                                Co(e), Sh(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + er(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple, s = r.value, s != null ? di(e, !!r.multiple, s, !1) : r.defaultValue != null && di(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof i.onClick == "function" && (e.onclick = wa)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                r = !!r.autoFocus;
                                break e;
                            case "img":
                                r = !0;
                                break e;
                            default:
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return Ie(t), null;
        case 6:
            if (e && t.stateNode != null) R0(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null) throw Error(M(166));
                if (n = br(Bs.current), br(qt.current), Mo(t)) {
                    if (r = t.stateNode, n = t.memoizedProps, r[Qt] = t, (s = r.nodeValue !== n) && (e = ot, e !== null)) switch (e.tag) {
                        case 3:
                            Ao(r.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && Ao(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    s && (t.flags |= 4)
                } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Qt] = t, t.stateNode = r
            }
            return Ie(t), null;
        case 13:
            if (le(he), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (de && st !== null && t.mode & 1 && !(t.flags & 128)) Qy(), Ai(), t.flags |= 98560, s = !1;
                else if (s = Mo(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!s) throw Error(M(318));
                        if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(M(317));
                        s[Qt] = t
                    } else Ai(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    Ie(t), s = !1
                } else Ot !== null && (Ec(Ot), Ot = null), s = !0;
                if (!s) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || he.current & 1 ? Te === 0 && (Te = 3) : Zd())), t.updateQueue !== null && (t.flags |= 4), Ie(t), null);
        case 4:
            return Di(), yc(e, t), e === null && Vs(t.stateNode.containerInfo), Ie(t), null;
        case 10:
            return Od(t.type._context), Ie(t), null;
        case 17:
            return Je(t.type) && ba(), Ie(t), null;
        case 19:
            if (le(he), s = t.memoizedState, s === null) return Ie(t), null;
            if (r = (t.flags & 128) !== 0, o = s.rendering, o === null)
                if (r) rs(s, !1);
                else {
                    if (Te !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (o = Na(e), o !== null) {
                                for (t.flags |= 128, rs(s, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) s = n, e = r, s.flags &= 14680066, o = s.alternate, o === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = o.childLanes, s.lanes = o.lanes, s.child = o.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = o.memoizedProps, s.memoizedState = o.memoizedState, s.updateQueue = o.updateQueue, s.type = o.type, e = o.dependencies, s.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return se(he, he.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    s.tail !== null && xe() > Oi && (t.flags |= 128, r = !0, rs(s, !1), t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = Na(o), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), rs(s, !0), s.tail === null && s.tailMode === "hidden" && !o.alternate && !de) return Ie(t), null
                    } else 2 * xe() - s.renderingStartTime > Oi && n !== 1073741824 && (t.flags |= 128, r = !0, rs(s, !1), t.lanes = 4194304);
                s.isBackwards ? (o.sibling = t.child, t.child = o) : (n = s.last, n !== null ? n.sibling = o : t.child = o, s.last = o)
            }
            return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = xe(), t.sibling = null, n = he.current, se(he, r ? n & 1 | 2 : n & 1), t) : (Ie(t), null);
        case 22:
        case 23:
            return qd(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? rt & 1073741824 && (Ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ie(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(M(156, t.tag))
}

function VS(e, t) {
    switch (Ad(t), t.tag) {
        case 1:
            return Je(t.type) && ba(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return Di(), le(Ze), le(ze), zd(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return _d(t), null;
        case 13:
            if (le(he), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(M(340));
                Ai()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return le(he), null;
        case 4:
            return Di(), null;
        case 10:
            return Od(t.type._context), null;
        case 22:
        case 23:
            return qd(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var Oo = !1,
    Fe = !1,
    FS = typeof WeakSet == "function" ? WeakSet : Set,
    _ = null;

function si(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (r) {
            ve(e, t, r)
        } else n.current = null
}

function vc(e, t, n) {
    try {
        n()
    } catch (r) {
        ve(e, t, r)
    }
}
var dp = !1;

function _S(e, t) {
    if (tc = ya, e = Oy(), jd(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
                n = r.anchorNode;
                var i = r.anchorOffset,
                    s = r.focusNode;
                r = r.focusOffset;
                try {
                    n.nodeType, s.nodeType
                } catch {
                    n = null;
                    break e
                }
                var o = 0,
                    a = -1,
                    l = -1,
                    u = 0,
                    c = 0,
                    d = e,
                    h = null;
                t: for (;;) {
                    for (var p; d !== n || i !== 0 && d.nodeType !== 3 || (a = o + i), d !== s || r !== 0 && d.nodeType !== 3 || (l = o + r), d.nodeType === 3 && (o += d.nodeValue.length), (p = d.firstChild) !== null;) h = d, d = p;
                    for (;;) {
                        if (d === e) break t;
                        if (h === n && ++u === i && (a = o), h === s && ++c === r && (l = o), (p = d.nextSibling) !== null) break;
                        d = h, h = d.parentNode
                    }
                    d = p
                }
                n = a === -1 || l === -1 ? null : {
                    start: a,
                    end: l
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (nc = {
            focusedElem: e,
            selectionRange: n
        }, ya = !1, _ = t; _ !== null;)
        if (t = _, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _ = e;
        else
            for (; _ !== null;) {
                t = _;
                try {
                    var w = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (w !== null) {
                                var y = w.memoizedProps,
                                    b = w.memoizedState,
                                    m = t.stateNode,
                                    g = m.getSnapshotBeforeUpdate(t.elementType === t.type ? y : Rt(t.type, y), b);
                                m.__reactInternalSnapshotBeforeUpdate = g
                            }
                            break;
                        case 3:
                            var v = t.stateNode.containerInfo;
                            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(M(163))
                    }
                } catch (S) {
                    ve(t, t.return, S)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, _ = e;
                    break
                }
                _ = t.return
            }
    return w = dp, dp = !1, w
}

function bs(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
        var i = r = r.next;
        do {
            if ((i.tag & e) === e) {
                var s = i.destroy;
                i.destroy = void 0, s !== void 0 && vc(t, n, s)
            }
            i = i.next
        } while (i !== r)
    }
}

function al(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}

function xc(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function A0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, A0(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Qt], delete t[_s], delete t[sc], delete t[bS], delete t[SS])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function M0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function fp(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || M0(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function wc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = wa));
    else if (r !== 4 && (e = e.child, e !== null))
        for (wc(e, t, n), e = e.sibling; e !== null;) wc(e, t, n), e = e.sibling
}

function bc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null))
        for (bc(e, t, n), e = e.sibling; e !== null;) bc(e, t, n), e = e.sibling
}
var je = null,
    Lt = !1;

function Nn(e, t, n) {
    for (n = n.child; n !== null;) D0(e, t, n), n = n.sibling
}

function D0(e, t, n) {
    if (Xt && typeof Xt.onCommitFiberUnmount == "function") try {
        Xt.onCommitFiberUnmount(Ja, n)
    } catch {}
    switch (n.tag) {
        case 5:
            Fe || si(n, t);
        case 6:
            var r = je,
                i = Lt;
            je = null, Nn(e, t, n), je = r, Lt = i, je !== null && (Lt ? (e = je, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : je.removeChild(n.stateNode));
            break;
        case 18:
            je !== null && (Lt ? (e = je, n = n.stateNode, e.nodeType === 8 ? eu(e.parentNode, n) : e.nodeType === 1 && eu(e, n), Ls(e)) : eu(je, n.stateNode));
            break;
        case 4:
            r = je, i = Lt, je = n.stateNode.containerInfo, Lt = !0, Nn(e, t, n), je = r, Lt = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!Fe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                i = r = r.next;
                do {
                    var s = i,
                        o = s.destroy;
                    s = s.tag, o !== void 0 && (s & 2 || s & 4) && vc(n, t, o), i = i.next
                } while (i !== r)
            }
            Nn(e, t, n);
            break;
        case 1:
            if (!Fe && (si(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
            } catch (a) {
                ve(n, t, a)
            }
            Nn(e, t, n);
            break;
        case 21:
            Nn(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (Fe = (r = Fe) || n.memoizedState !== null, Nn(e, t, n), Fe = r) : Nn(e, t, n);
            break;
        default:
            Nn(e, t, n)
    }
}

function hp(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new FS), t.forEach(function(r) {
            var i = QS.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(i, i))
        })
    }
}

function Tt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var i = n[r];
            try {
                var s = e,
                    o = t,
                    a = o;
                e: for (; a !== null;) {
                    switch (a.tag) {
                        case 5:
                            je = a.stateNode, Lt = !1;
                            break e;
                        case 3:
                            je = a.stateNode.containerInfo, Lt = !0;
                            break e;
                        case 4:
                            je = a.stateNode.containerInfo, Lt = !0;
                            break e
                    }
                    a = a.return
                }
                if (je === null) throw Error(M(160));
                D0(s, o, i), je = null, Lt = !1;
                var l = i.alternate;
                l !== null && (l.return = null), i.return = null
            } catch (u) {
                ve(i, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) L0(t, e), t = t.sibling
}

function L0(e, t) {
    var n = e.alternate,
        r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Tt(t, e), Ut(e), r & 4) {
                try {
                    bs(3, e, e.return), al(3, e)
                } catch (y) {
                    ve(e, e.return, y)
                }
                try {
                    bs(5, e, e.return)
                } catch (y) {
                    ve(e, e.return, y)
                }
            }
            break;
        case 1:
            Tt(t, e), Ut(e), r & 512 && n !== null && si(n, n.return);
            break;
        case 5:
            if (Tt(t, e), Ut(e), r & 512 && n !== null && si(n, n.return), e.flags & 32) {
                var i = e.stateNode;
                try {
                    Rs(i, "")
                } catch (y) {
                    ve(e, e.return, y)
                }
            }
            if (r & 4 && (i = e.stateNode, i != null)) {
                var s = e.memoizedProps,
                    o = n !== null ? n.memoizedProps : s,
                    a = e.type,
                    l = e.updateQueue;
                if (e.updateQueue = null, l !== null) try {
                    a === "input" && s.type === "radio" && s.name != null && ny(i, s), Hu(a, o);
                    var u = Hu(a, s);
                    for (o = 0; o < l.length; o += 2) {
                        var c = l[o],
                            d = l[o + 1];
                        c === "style" ? ay(i, d) : c === "dangerouslySetInnerHTML" ? sy(i, d) : c === "children" ? Rs(i, d) : gd(i, c, d, u)
                    }
                    switch (a) {
                        case "input":
                            zu(i, s);
                            break;
                        case "textarea":
                            ry(i, s);
                            break;
                        case "select":
                            var h = i._wrapperState.wasMultiple;
                            i._wrapperState.wasMultiple = !!s.multiple;
                            var p = s.value;
                            p != null ? di(i, !!s.multiple, p, !1) : h !== !!s.multiple && (s.defaultValue != null ? di(i, !!s.multiple, s.defaultValue, !0) : di(i, !!s.multiple, s.multiple ? [] : "", !1))
                    }
                    i[_s] = s
                } catch (y) {
                    ve(e, e.return, y)
                }
            }
            break;
        case 6:
            if (Tt(t, e), Ut(e), r & 4) {
                if (e.stateNode === null) throw Error(M(162));
                i = e.stateNode, s = e.memoizedProps;
                try {
                    i.nodeValue = s
                } catch (y) {
                    ve(e, e.return, y)
                }
            }
            break;
        case 3:
            if (Tt(t, e), Ut(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                Ls(t.containerInfo)
            } catch (y) {
                ve(e, e.return, y)
            }
            break;
        case 4:
            Tt(t, e), Ut(e);
            break;
        case 13:
            Tt(t, e), Ut(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (Yd = xe())), r & 4 && hp(e);
            break;
        case 22:
            if (c = n !== null && n.memoizedState !== null, e.mode & 1 ? (Fe = (u = Fe) || c, Tt(t, e), Fe = u) : Tt(t, e), Ut(e), r & 8192) {
                if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !c && e.mode & 1)
                    for (_ = e, c = e.child; c !== null;) {
                        for (d = _ = c; _ !== null;) {
                            switch (h = _, p = h.child, h.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    bs(4, h, h.return);
                                    break;
                                case 1:
                                    si(h, h.return);
                                    var w = h.stateNode;
                                    if (typeof w.componentWillUnmount == "function") {
                                        r = h, n = h.return;
                                        try {
                                            t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount()
                                        } catch (y) {
                                            ve(r, n, y)
                                        }
                                    }
                                    break;
                                case 5:
                                    si(h, h.return);
                                    break;
                                case 22:
                                    if (h.memoizedState !== null) {
                                        mp(d);
                                        continue
                                    }
                            }
                            p !== null ? (p.return = h, _ = p) : mp(d)
                        }
                        c = c.sibling
                    }
                e: for (c = null, d = e;;) {
                    if (d.tag === 5) {
                        if (c === null) {
                            c = d;
                            try {
                                i = d.stateNode, u ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (a = d.stateNode, l = d.memoizedProps.style, o = l != null && l.hasOwnProperty("display") ? l.display : null, a.style.display = oy("display", o))
                            } catch (y) {
                                ve(e, e.return, y)
                            }
                        }
                    } else if (d.tag === 6) {
                        if (c === null) try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (y) {
                            ve(e, e.return, y)
                        }
                    } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                        d.child.return = d, d = d.child;
                        continue
                    }
                    if (d === e) break e;
                    for (; d.sibling === null;) {
                        if (d.return === null || d.return === e) break e;
                        c === d && (c = null), d = d.return
                    }
                    c === d && (c = null), d.sibling.return = d.return, d = d.sibling
                }
            }
            break;
        case 19:
            Tt(t, e), Ut(e), r & 4 && hp(e);
            break;
        case 21:
            break;
        default:
            Tt(t, e), Ut(e)
    }
}

function Ut(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (M0(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(M(160))
            }
            switch (r.tag) {
                case 5:
                    var i = r.stateNode;
                    r.flags & 32 && (Rs(i, ""), r.flags &= -33);
                    var s = fp(e);
                    bc(e, s, i);
                    break;
                case 3:
                case 4:
                    var o = r.stateNode.containerInfo,
                        a = fp(e);
                    wc(e, a, o);
                    break;
                default:
                    throw Error(M(161))
            }
        }
        catch (l) {
            ve(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function zS(e, t, n) {
    _ = e, O0(e)
}

function O0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; _ !== null;) {
        var i = _,
            s = i.child;
        if (i.tag === 22 && r) {
            var o = i.memoizedState !== null || Oo;
            if (!o) {
                var a = i.alternate,
                    l = a !== null && a.memoizedState !== null || Fe;
                a = Oo;
                var u = Fe;
                if (Oo = o, (Fe = l) && !u)
                    for (_ = i; _ !== null;) o = _, l = o.child, o.tag === 22 && o.memoizedState !== null ? gp(i) : l !== null ? (l.return = o, _ = l) : gp(i);
                for (; s !== null;) _ = s, O0(s), s = s.sibling;
                _ = i, Oo = a, Fe = u
            }
            pp(e)
        } else i.subtreeFlags & 8772 && s !== null ? (s.return = i, _ = s) : pp(e)
    }
}

function pp(e) {
    for (; _ !== null;) {
        var t = _;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Fe || al(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Fe)
                            if (n === null) r.componentDidMount();
                            else {
                                var i = t.elementType === t.type ? n.memoizedProps : Rt(t.type, n.memoizedProps);
                                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var s = t.updateQueue;
                        s !== null && Zh(t, s, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            Zh(t, o, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    l.autoFocus && n.focus();
                                    break;
                                case "img":
                                    l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && Ls(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(M(163))
                }
                Fe || t.flags & 512 && xc(t)
            } catch (h) {
                ve(t, t.return, h)
            }
        }
        if (t === e) {
            _ = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, _ = n;
            break
        }
        _ = t.return
    }
}

function mp(e) {
    for (; _ !== null;) {
        var t = _;
        if (t === e) {
            _ = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, _ = n;
            break
        }
        _ = t.return
    }
}

function gp(e) {
    for (; _ !== null;) {
        var t = _;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        al(4, t)
                    } catch (l) {
                        ve(t, n, l)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var i = t.return;
                        try {
                            r.componentDidMount()
                        } catch (l) {
                            ve(t, i, l)
                        }
                    }
                    var s = t.return;
                    try {
                        xc(t)
                    } catch (l) {
                        ve(t, s, l)
                    }
                    break;
                case 5:
                    var o = t.return;
                    try {
                        xc(t)
                    } catch (l) {
                        ve(t, o, l)
                    }
            }
        } catch (l) {
            ve(t, t.return, l)
        }
        if (t === e) {
            _ = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return, _ = a;
            break
        }
        _ = t.return
    }
}
var BS = Math.ceil,
    Aa = bn.ReactCurrentDispatcher,
    Gd = bn.ReactCurrentOwner,
    xt = bn.ReactCurrentBatchConfig,
    J = 0,
    Ne = null,
    Se = null,
    Ae = 0,
    rt = 0,
    oi = ur(0),
    Te = 0,
    Hs = null,
    Ir = 0,
    ll = 0,
    Qd = 0,
    Ss = null,
    Xe = null,
    Yd = 0,
    Oi = 1 / 0,
    ln = null,
    Ma = !1,
    Sc = null,
    qn = null,
    Io = !1,
    Un = null,
    Da = 0,
    Cs = 0,
    Cc = null,
    na = -1,
    ra = 0;

function Ke() {
    return J & 6 ? xe() : na !== -1 ? na : na = xe()
}

function Zn(e) {
    return e.mode & 1 ? J & 2 && Ae !== 0 ? Ae & -Ae : kS.transition !== null ? (ra === 0 && (ra = xy()), ra) : (e = re, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ty(e.type)), e) : 1
}

function Vt(e, t, n, r) {
    if (50 < Cs) throw Cs = 0, Cc = null, Error(M(185));
    so(e, n, r), (!(J & 2) || e !== Ne) && (e === Ne && (!(J & 2) && (ll |= n), Te === 4 && In(e, Ae)), et(e, r), n === 1 && J === 0 && !(t.mode & 1) && (Oi = xe() + 500, il && cr()))
}

function et(e, t) {
    var n = e.callbackNode;
    kb(e, t);
    var r = ga(e, e === Ne ? Ae : 0);
    if (r === 0) n !== null && Eh(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && Eh(n), t === 1) e.tag === 0 ? CS(yp.bind(null, e)) : Hy(yp.bind(null, e)), xS(function() {
            !(J & 6) && cr()
        }), n = null;
        else {
            switch (wy(r)) {
                case 1:
                    n = bd;
                    break;
                case 4:
                    n = yy;
                    break;
                case 16:
                    n = ma;
                    break;
                case 536870912:
                    n = vy;
                    break;
                default:
                    n = ma
            }
            n = U0(n, I0.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function I0(e, t) {
    if (na = -1, ra = 0, J & 6) throw Error(M(327));
    var n = e.callbackNode;
    if (gi() && e.callbackNode !== n) return null;
    var r = ga(e, e === Ne ? Ae : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = La(e, r);
    else {
        t = r;
        var i = J;
        J |= 2;
        var s = F0();
        (Ne !== e || Ae !== t) && (ln = null, Oi = xe() + 500, Rr(e, t));
        do try {
            WS();
            break
        } catch (a) {
            V0(e, a)
        }
        while (!0);
        Ld(), Aa.current = s, J = i, Se !== null ? t = 0 : (Ne = null, Ae = 0, t = Te)
    }
    if (t !== 0) {
        if (t === 2 && (i = Xu(e), i !== 0 && (r = i, t = kc(e, i))), t === 1) throw n = Hs, Rr(e, 0), In(e, r), et(e, xe()), n;
        if (t === 6) In(e, r);
        else {
            if (i = e.current.alternate, !(r & 30) && !$S(i) && (t = La(e, r), t === 2 && (s = Xu(e), s !== 0 && (r = s, t = kc(e, s))), t === 1)) throw n = Hs, Rr(e, 0), In(e, r), et(e, xe()), n;
            switch (e.finishedWork = i, e.finishedLanes = r, t) {
                case 0:
                case 1:
                    throw Error(M(345));
                case 2:
                    yr(e, Xe, ln);
                    break;
                case 3:
                    if (In(e, r), (r & 130023424) === r && (t = Yd + 500 - xe(), 10 < t)) {
                        if (ga(e, 0) !== 0) break;
                        if (i = e.suspendedLanes, (i & r) !== r) {
                            Ke(), e.pingedLanes |= e.suspendedLanes & i;
                            break
                        }
                        e.timeoutHandle = ic(yr.bind(null, e, Xe, ln), t);
                        break
                    }
                    yr(e, Xe, ln);
                    break;
                case 4:
                    if (In(e, r), (r & 4194240) === r) break;
                    for (t = e.eventTimes, i = -1; 0 < r;) {
                        var o = 31 - It(r);
                        s = 1 << o, o = t[o], o > i && (i = o), r &= ~s
                    }
                    if (r = i, r = xe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * BS(r / 1960)) - r, 10 < r) {
                        e.timeoutHandle = ic(yr.bind(null, e, Xe, ln), r);
                        break
                    }
                    yr(e, Xe, ln);
                    break;
                case 5:
                    yr(e, Xe, ln);
                    break;
                default:
                    throw Error(M(329))
            }
        }
    }
    return et(e, xe()), e.callbackNode === n ? I0.bind(null, e) : null
}

function kc(e, t) {
    var n = Ss;
    return e.current.memoizedState.isDehydrated && (Rr(e, t).flags |= 256), e = La(e, t), e !== 2 && (t = Xe, Xe = n, t !== null && Ec(t)), e
}

function Ec(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e)
}

function $S(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var r = 0; r < n.length; r++) {
                    var i = n[r],
                        s = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!Ft(s(), i)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function In(e, t) {
    for (t &= ~Qd, t &= ~ll, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - It(t),
            r = 1 << n;
        e[n] = -1, t &= ~r
    }
}

function yp(e) {
    if (J & 6) throw Error(M(327));
    gi();
    var t = ga(e, 0);
    if (!(t & 1)) return et(e, xe()), null;
    var n = La(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Xu(e);
        r !== 0 && (t = r, n = kc(e, r))
    }
    if (n === 1) throw n = Hs, Rr(e, 0), In(e, t), et(e, xe()), n;
    if (n === 6) throw Error(M(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, yr(e, Xe, ln), et(e, xe()), null
}

function Xd(e, t) {
    var n = J;
    J |= 1;
    try {
        return e(t)
    } finally {
        J = n, J === 0 && (Oi = xe() + 500, il && cr())
    }
}

function Vr(e) {
    Un !== null && Un.tag === 0 && !(J & 6) && gi();
    var t = J;
    J |= 1;
    var n = xt.transition,
        r = re;
    try {
        if (xt.transition = null, re = 1, e) return e()
    } finally {
        re = r, xt.transition = n, J = t, !(J & 6) && cr()
    }
}

function qd() {
    rt = oi.current, le(oi)
}

function Rr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, vS(n)), Se !== null)
        for (n = Se.return; n !== null;) {
            var r = n;
            switch (Ad(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && ba();
                    break;
                case 3:
                    Di(), le(Ze), le(ze), zd();
                    break;
                case 5:
                    _d(r);
                    break;
                case 4:
                    Di();
                    break;
                case 13:
                    le(he);
                    break;
                case 19:
                    le(he);
                    break;
                case 10:
                    Od(r.type._context);
                    break;
                case 22:
                case 23:
                    qd()
            }
            n = n.return
        }
    if (Ne = e, Se = e = Jn(e.current, null), Ae = rt = t, Te = 0, Hs = null, Qd = ll = Ir = 0, Xe = Ss = null, wr !== null) {
        for (t = 0; t < wr.length; t++)
            if (n = wr[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var i = r.next,
                    s = n.pending;
                if (s !== null) {
                    var o = s.next;
                    s.next = i, r.next = o
                }
                n.pending = r
            }
        wr = null
    }
    return e
}

function V0(e, t) {
    do {
        var n = Se;
        try {
            if (Ld(), Jo.current = Ra, ja) {
                for (var r = me.memoizedState; r !== null;) {
                    var i = r.queue;
                    i !== null && (i.pending = null), r = r.next
                }
                ja = !1
            }
            if (Or = 0, Pe = ke = me = null, ws = !1, $s = 0, Gd.current = null, n === null || n.return === null) {
                Te = 1, Hs = t, Se = null;
                break
            }
            e: {
                var s = e,
                    o = n.return,
                    a = n,
                    l = t;
                if (t = Ae, a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l,
                        c = a,
                        d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var h = c.alternate;
                        h ? (c.updateQueue = h.updateQueue, c.memoizedState = h.memoizedState, c.lanes = h.lanes) : (c.updateQueue = null, c.memoizedState = null)
                    }
                    var p = ip(o);
                    if (p !== null) {
                        p.flags &= -257, sp(p, o, a, s, t), p.mode & 1 && rp(s, u, t), t = p, l = u;
                        var w = t.updateQueue;
                        if (w === null) {
                            var y = new Set;
                            y.add(l), t.updateQueue = y
                        } else w.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            rp(s, u, t), Zd();
                            break e
                        }
                        l = Error(M(426))
                    }
                } else if (de && a.mode & 1) {
                    var b = ip(o);
                    if (b !== null) {
                        !(b.flags & 65536) && (b.flags |= 256), sp(b, o, a, s, t), Md(Li(l, a));
                        break e
                    }
                }
                s = l = Li(l, a),
                Te !== 4 && (Te = 2),
                Ss === null ? Ss = [s] : Ss.push(s),
                s = o;do {
                    switch (s.tag) {
                        case 3:
                            s.flags |= 65536, t &= -t, s.lanes |= t;
                            var m = w0(s, l, t);
                            qh(s, m);
                            break e;
                        case 1:
                            a = l;
                            var g = s.type,
                                v = s.stateNode;
                            if (!(s.flags & 128) && (typeof g.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (qn === null || !qn.has(v)))) {
                                s.flags |= 65536, t &= -t, s.lanes |= t;
                                var S = b0(s, a, t);
                                qh(s, S);
                                break e
                            }
                    }
                    s = s.return
                } while (s !== null)
            }
            z0(n)
        } catch (C) {
            t = C, Se === n && n !== null && (Se = n = n.return);
            continue
        }
        break
    } while (!0)
}

function F0() {
    var e = Aa.current;
    return Aa.current = Ra, e === null ? Ra : e
}

function Zd() {
    (Te === 0 || Te === 3 || Te === 2) && (Te = 4), Ne === null || !(Ir & 268435455) && !(ll & 268435455) || In(Ne, Ae)
}

function La(e, t) {
    var n = J;
    J |= 2;
    var r = F0();
    (Ne !== e || Ae !== t) && (ln = null, Rr(e, t));
    do try {
        US();
        break
    } catch (i) {
        V0(e, i)
    }
    while (!0);
    if (Ld(), J = n, Aa.current = r, Se !== null) throw Error(M(261));
    return Ne = null, Ae = 0, Te
}

function US() {
    for (; Se !== null;) _0(Se)
}

function WS() {
    for (; Se !== null && !mb();) _0(Se)
}

function _0(e) {
    var t = $0(e.alternate, e, rt);
    e.memoizedProps = e.pendingProps, t === null ? z0(e) : Se = t, Gd.current = null
}

function z0(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = VS(n, t), n !== null) {
                n.flags &= 32767, Se = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                Te = 6, Se = null;
                return
            }
        } else if (n = IS(n, t, rt), n !== null) {
            Se = n;
            return
        }
        if (t = t.sibling, t !== null) {
            Se = t;
            return
        }
        Se = t = e
    } while (t !== null);
    Te === 0 && (Te = 5)
}

function yr(e, t, n) {
    var r = re,
        i = xt.transition;
    try {
        xt.transition = null, re = 1, HS(e, t, n, r)
    } finally {
        xt.transition = i, re = r
    }
    return null
}

function HS(e, t, n, r) {
    do gi(); while (Un !== null);
    if (J & 6) throw Error(M(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(M(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Eb(e, s), e === Ne && (Se = Ne = null, Ae = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Io || (Io = !0, U0(ma, function() {
            return gi(), null
        })), s = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || s) {
        s = xt.transition, xt.transition = null;
        var o = re;
        re = 1;
        var a = J;
        J |= 4, Gd.current = null, _S(e, n), L0(n, e), dS(nc), ya = !!tc, nc = tc = null, e.current = n, zS(n), gb(), J = a, re = o, xt.transition = s
    } else e.current = n;
    if (Io && (Io = !1, Un = e, Da = i), s = e.pendingLanes, s === 0 && (qn = null), xb(n.stateNode), et(e, xe()), t !== null)
        for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, {
            componentStack: i.stack,
            digest: i.digest
        });
    if (Ma) throw Ma = !1, e = Sc, Sc = null, e;
    return Da & 1 && e.tag !== 0 && gi(), s = e.pendingLanes, s & 1 ? e === Cc ? Cs++ : (Cs = 0, Cc = e) : Cs = 0, cr(), null
}

function gi() {
    if (Un !== null) {
        var e = wy(Da),
            t = xt.transition,
            n = re;
        try {
            if (xt.transition = null, re = 16 > e ? 16 : e, Un === null) var r = !1;
            else {
                if (e = Un, Un = null, Da = 0, J & 6) throw Error(M(331));
                var i = J;
                for (J |= 4, _ = e.current; _ !== null;) {
                    var s = _,
                        o = s.child;
                    if (_.flags & 16) {
                        var a = s.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (_ = u; _ !== null;) {
                                    var c = _;
                                    switch (c.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            bs(8, c, s)
                                    }
                                    var d = c.child;
                                    if (d !== null) d.return = c, _ = d;
                                    else
                                        for (; _ !== null;) {
                                            c = _;
                                            var h = c.sibling,
                                                p = c.return;
                                            if (A0(c), c === u) {
                                                _ = null;
                                                break
                                            }
                                            if (h !== null) {
                                                h.return = p, _ = h;
                                                break
                                            }
                                            _ = p
                                        }
                                }
                            }
                            var w = s.alternate;
                            if (w !== null) {
                                var y = w.child;
                                if (y !== null) {
                                    w.child = null;
                                    do {
                                        var b = y.sibling;
                                        y.sibling = null, y = b
                                    } while (y !== null)
                                }
                            }
                            _ = s
                        }
                    }
                    if (s.subtreeFlags & 2064 && o !== null) o.return = s, _ = o;
                    else e: for (; _ !== null;) {
                        if (s = _, s.flags & 2048) switch (s.tag) {
                            case 0:
                            case 11:
                            case 15:
                                bs(9, s, s.return)
                        }
                        var m = s.sibling;
                        if (m !== null) {
                            m.return = s.return, _ = m;
                            break e
                        }
                        _ = s.return
                    }
                }
                var g = e.current;
                for (_ = g; _ !== null;) {
                    o = _;
                    var v = o.child;
                    if (o.subtreeFlags & 2064 && v !== null) v.return = o, _ = v;
                    else e: for (o = g; _ !== null;) {
                        if (a = _, a.flags & 2048) try {
                            switch (a.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    al(9, a)
                            }
                        } catch (C) {
                            ve(a, a.return, C)
                        }
                        if (a === o) {
                            _ = null;
                            break e
                        }
                        var S = a.sibling;
                        if (S !== null) {
                            S.return = a.return, _ = S;
                            break e
                        }
                        _ = a.return
                    }
                }
                if (J = i, cr(), Xt && typeof Xt.onPostCommitFiberRoot == "function") try {
                    Xt.onPostCommitFiberRoot(Ja, e)
                } catch {}
                r = !0
            }
            return r
        } finally {
            re = n, xt.transition = t
        }
    }
    return !1
}

function vp(e, t, n) {
    t = Li(n, t), t = w0(e, t, 1), e = Xn(e, t, 1), t = Ke(), e !== null && (so(e, 1, t), et(e, t))
}

function ve(e, t, n) {
    if (e.tag === 3) vp(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                vp(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (qn === null || !qn.has(r))) {
                    e = Li(n, e), e = b0(t, e, 1), t = Xn(t, e, 1), e = Ke(), t !== null && (so(t, 1, e), et(t, e));
                    break
                }
            }
            t = t.return
        }
}

function KS(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ke(), e.pingedLanes |= e.suspendedLanes & n, Ne === e && (Ae & n) === n && (Te === 4 || Te === 3 && (Ae & 130023424) === Ae && 500 > xe() - Yd ? Rr(e, 0) : Qd |= n), et(e, t)
}

function B0(e, t) {
    t === 0 && (e.mode & 1 ? (t = To, To <<= 1, !(To & 130023424) && (To = 4194304)) : t = 1);
    var n = Ke();
    e = gn(e, t), e !== null && (so(e, t, n), et(e, n))
}

function GS(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), B0(e, n)
}

function QS(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode,
                i = e.memoizedState;
            i !== null && (n = i.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error(M(314))
    }
    r !== null && r.delete(t), B0(e, n)
}
var $0;
$0 = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ze.current) qe = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return qe = !1, OS(e, t, n);
            qe = !!(e.flags & 131072)
        }
    else qe = !1, de && t.flags & 1048576 && Ky(t, ka, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var r = t.type;
            ta(e, t), e = t.pendingProps;
            var i = Ri(t, ze.current);
            mi(t, n), i = $d(null, t, r, e, i, n);
            var s = Ud();
            return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Je(r) ? (s = !0, Sa(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Vd(t), i.updater = ol, t.stateNode = i, i._reactInternals = t, dc(t, r, e, n), t = pc(null, t, r, !0, s, n)) : (t.tag = 0, de && s && Rd(t), $e(null, t, i, n), t = t.child), t;
        case 16:
            r = t.elementType;
            e: {
                switch (ta(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = XS(r), e = Rt(r, e), i) {
                    case 0:
                        t = hc(null, t, r, e, n);
                        break e;
                    case 1:
                        t = lp(null, t, r, e, n);
                        break e;
                    case 11:
                        t = op(null, t, r, e, n);
                        break e;
                    case 14:
                        t = ap(null, t, r, Rt(r.type, e), n);
                        break e
                }
                throw Error(M(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Rt(r, i), hc(e, t, r, i, n);
        case 1:
            return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Rt(r, i), lp(e, t, r, i, n);
        case 3:
            e: {
                if (E0(t), e === null) throw Error(M(387));r = t.pendingProps,
                s = t.memoizedState,
                i = s.element,
                Zy(e, t),
                Pa(t, r, null, n);
                var o = t.memoizedState;
                if (r = o.element, s.isDehydrated)
                    if (s = {
                            element: r,
                            isDehydrated: !1,
                            cache: o.cache,
                            pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                            transitions: o.transitions
                        }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
                        i = Li(Error(M(423)), t), t = up(e, t, r, n, i);
                        break e
                    } else if (r !== i) {
                    i = Li(Error(M(424)), t), t = up(e, t, r, n, i);
                    break e
                } else
                    for (st = Yn(t.stateNode.containerInfo.firstChild), ot = t, de = !0, Ot = null, n = Xy(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (Ai(), r === i) {
                        t = yn(e, t, n);
                        break e
                    }
                    $e(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return Jy(t), e === null && lc(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, o = i.children, rc(r, i) ? o = null : s !== null && rc(r, s) && (t.flags |= 32), k0(e, t), $e(e, t, o, n), t.child;
        case 6:
            return e === null && lc(t), null;
        case 13:
            return T0(e, t, n);
        case 4:
            return Fd(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Mi(t, null, r, n) : $e(e, t, r, n), t.child;
        case 11:
            return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Rt(r, i), op(e, t, r, i, n);
        case 7:
            return $e(e, t, t.pendingProps, n), t.child;
        case 8:
            return $e(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return $e(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, o = i.value, se(Ea, r._currentValue), r._currentValue = o, s !== null)
                    if (Ft(s.value, o)) {
                        if (s.children === i.children && !Ze.current) {
                            t = yn(e, t, n);
                            break e
                        }
                    } else
                        for (s = t.child, s !== null && (s.return = t); s !== null;) {
                            var a = s.dependencies;
                            if (a !== null) {
                                o = s.child;
                                for (var l = a.firstContext; l !== null;) {
                                    if (l.context === r) {
                                        if (s.tag === 1) {
                                            l = hn(-1, n & -n), l.tag = 2;
                                            var u = s.updateQueue;
                                            if (u !== null) {
                                                u = u.shared;
                                                var c = u.pending;
                                                c === null ? l.next = l : (l.next = c.next, c.next = l), u.pending = l
                                            }
                                        }
                                        s.lanes |= n, l = s.alternate, l !== null && (l.lanes |= n), uc(s.return, n, t), a.lanes |= n;
                                        break
                                    }
                                    l = l.next
                                }
                            } else if (s.tag === 10) o = s.type === t.type ? null : s.child;
                            else if (s.tag === 18) {
                                if (o = s.return, o === null) throw Error(M(341));
                                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), uc(o, n, t), o = s.sibling
                            } else o = s.child;
                            if (o !== null) o.return = s;
                            else
                                for (o = s; o !== null;) {
                                    if (o === t) {
                                        o = null;
                                        break
                                    }
                                    if (s = o.sibling, s !== null) {
                                        s.return = o.return, o = s;
                                        break
                                    }
                                    o = o.return
                                }
                            s = o
                        }
                $e(e, t, i.children, n),
                t = t.child
            }
            return t;
        case 9:
            return i = t.type, r = t.pendingProps.children, mi(t, n), i = bt(i), r = r(i), t.flags |= 1, $e(e, t, r, n), t.child;
        case 14:
            return r = t.type, i = Rt(r, t.pendingProps), i = Rt(r.type, i), ap(e, t, r, i, n);
        case 15:
            return S0(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Rt(r, i), ta(e, t), t.tag = 1, Je(r) ? (e = !0, Sa(t)) : e = !1, mi(t, n), x0(t, r, i), dc(t, r, i, n), pc(null, t, r, !0, e, n);
        case 19:
            return P0(e, t, n);
        case 22:
            return C0(e, t, n)
    }
    throw Error(M(156, t.tag))
};

function U0(e, t) {
    return gy(e, t)
}

function YS(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function yt(e, t, n, r) {
    return new YS(e, t, n, r)
}

function Jd(e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function XS(e) {
    if (typeof e == "function") return Jd(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === vd) return 11;
        if (e === xd) return 14
    }
    return 2
}

function Jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = yt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function ia(e, t, n, r, i, s) {
    var o = 2;
    if (r = e, typeof e == "function") Jd(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
        case Xr:
            return Ar(n.children, i, s, t);
        case yd:
            o = 8, i |= 8;
            break;
        case Ou:
            return e = yt(12, n, t, i | 2), e.elementType = Ou, e.lanes = s, e;
        case Iu:
            return e = yt(13, n, t, i), e.elementType = Iu, e.lanes = s, e;
        case Vu:
            return e = yt(19, n, t, i), e.elementType = Vu, e.lanes = s, e;
        case Jg:
            return ul(n, i, s, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case qg:
                    o = 10;
                    break e;
                case Zg:
                    o = 9;
                    break e;
                case vd:
                    o = 11;
                    break e;
                case xd:
                    o = 14;
                    break e;
                case Dn:
                    o = 16, r = null;
                    break e
            }
            throw Error(M(130, e == null ? e : typeof e, ""))
    }
    return t = yt(o, n, t, i), t.elementType = e, t.type = r, t.lanes = s, t
}

function Ar(e, t, n, r) {
    return e = yt(7, e, r, t), e.lanes = n, e
}

function ul(e, t, n, r) {
    return e = yt(22, e, r, t), e.elementType = Jg, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function lu(e, t, n) {
    return e = yt(6, e, null, t), e.lanes = n, e
}

function uu(e, t, n) {
    return t = yt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function qS(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ul(0), this.expirationTimes = Ul(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ul(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null
}

function ef(e, t, n, r, i, s, o, a, l) {
    return e = new qS(e, t, n, a, l), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = yt(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, Vd(s), e
}

function ZS(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Yr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function W0(e) {
    if (!e) return tr;
    e = e._reactInternals;
    e: {
        if (zr(e) !== e || e.tag !== 1) throw Error(M(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (Je(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(M(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Je(n)) return Wy(e, n, t)
    }
    return t
}

function H0(e, t, n, r, i, s, o, a, l) {
    return e = ef(n, r, !0, e, i, s, o, a, l), e.context = W0(null), n = e.current, r = Ke(), i = Zn(n), s = hn(r, i), s.callback = t ? ? null, Xn(n, s, i), e.current.lanes = i, so(e, i, r), et(e, r), e
}

function cl(e, t, n, r) {
    var i = t.current,
        s = Ke(),
        o = Zn(i);
    return n = W0(n), t.context === null ? t.context = n : t.pendingContext = n, t = hn(s, o), t.payload = {
        element: e
    }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Xn(i, t, o), e !== null && (Vt(e, i, o, s), Zo(e, i, o)), o
}

function Oa(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function xp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function tf(e, t) {
    xp(e, t), (e = e.alternate) && xp(e, t)
}

function JS() {
    return null
}
var K0 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function nf(e) {
    this._internalRoot = e
}
dl.prototype.render = nf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(M(409));
    cl(e, t, null, null)
};
dl.prototype.unmount = nf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Vr(function() {
            cl(null, e, null, null)
        }), t[mn] = null
    }
};

function dl(e) {
    this._internalRoot = e
}
dl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Cy();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < On.length && t !== 0 && t < On[n].priority; n++);
        On.splice(n, 0, e), n === 0 && Ey(e)
    }
};

function rf(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function fl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function wp() {}

function eC(e, t, n, r, i) {
    if (i) {
        if (typeof r == "function") {
            var s = r;
            r = function() {
                var u = Oa(o);
                s.call(u)
            }
        }
        var o = H0(t, r, e, 0, null, !1, !1, "", wp);
        return e._reactRootContainer = o, e[mn] = o.current, Vs(e.nodeType === 8 ? e.parentNode : e), Vr(), o
    }
    for (; i = e.lastChild;) e.removeChild(i);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = Oa(l);
            a.call(u)
        }
    }
    var l = ef(e, 0, !1, null, null, !1, !1, "", wp);
    return e._reactRootContainer = l, e[mn] = l.current, Vs(e.nodeType === 8 ? e.parentNode : e), Vr(function() {
        cl(t, l, n, r)
    }), l
}

function hl(e, t, n, r, i) {
    var s = n._reactRootContainer;
    if (s) {
        var o = s;
        if (typeof i == "function") {
            var a = i;
            i = function() {
                var l = Oa(o);
                a.call(l)
            }
        }
        cl(t, o, e, i)
    } else o = eC(n, t, e, i, r);
    return Oa(o)
}
by = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = cs(t.pendingLanes);
                n !== 0 && (Sd(t, n | 1), et(t, xe()), !(J & 6) && (Oi = xe() + 500, cr()))
            }
            break;
        case 13:
            Vr(function() {
                var r = gn(e, 1);
                if (r !== null) {
                    var i = Ke();
                    Vt(r, e, 1, i)
                }
            }), tf(e, 1)
    }
};
Cd = function(e) {
    if (e.tag === 13) {
        var t = gn(e, 134217728);
        if (t !== null) {
            var n = Ke();
            Vt(t, e, 134217728, n)
        }
        tf(e, 134217728)
    }
};
Sy = function(e) {
    if (e.tag === 13) {
        var t = Zn(e),
            n = gn(e, t);
        if (n !== null) {
            var r = Ke();
            Vt(n, e, t, r)
        }
        tf(e, t)
    }
};
Cy = function() {
    return re
};
ky = function(e, t) {
    var n = re;
    try {
        return re = e, t()
    } finally {
        re = n
    }
};
Gu = function(e, t, n) {
    switch (t) {
        case "input":
            if (zu(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var i = rl(r);
                        if (!i) throw Error(M(90));
                        ty(r), zu(r, i)
                    }
                }
            }
            break;
        case "textarea":
            ry(e, n);
            break;
        case "select":
            t = n.value, t != null && di(e, !!n.multiple, t, !1)
    }
};
cy = Xd;
dy = Vr;
var tC = {
        usingClientEntryPoint: !1,
        Events: [ao, ei, rl, ly, uy, Xd]
    },
    is = {
        findFiberByHostInstance: xr,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    nC = {
        bundleType: is.bundleType,
        version: is.version,
        rendererPackageName: is.rendererPackageName,
        rendererConfig: is.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: bn.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = py(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: is.findFiberByHostInstance || JS,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Vo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Vo.isDisabled && Vo.supportsFiber) try {
        Ja = Vo.inject(nC), Xt = Vo
    } catch {}
}
ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tC;
ut.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!rf(t)) throw Error(M(200));
    return ZS(e, t, null, n)
};
ut.createRoot = function(e, t) {
    if (!rf(e)) throw Error(M(299));
    var n = !1,
        r = "",
        i = K0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = ef(e, 1, !1, null, null, n, !1, r, i), e[mn] = t.current, Vs(e.nodeType === 8 ? e.parentNode : e), new nf(t)
};
ut.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(M(188)) : (e = Object.keys(e).join(","), Error(M(268, e)));
    return e = py(t), e = e === null ? null : e.stateNode, e
};
ut.flushSync = function(e) {
    return Vr(e)
};
ut.hydrate = function(e, t, n) {
    if (!fl(t)) throw Error(M(200));
    return hl(null, e, t, !0, n)
};
ut.hydrateRoot = function(e, t, n) {
    if (!rf(e)) throw Error(M(405));
    var r = n != null && n.hydratedSources || null,
        i = !1,
        s = "",
        o = K0;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = H0(t, null, e, 1, n ? ? null, i, !1, s, o), e[mn] = t.current, Vs(e), r)
        for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
    return new dl(t)
};
ut.render = function(e, t, n) {
    if (!fl(t)) throw Error(M(200));
    return hl(null, e, t, !1, n)
};
ut.unmountComponentAtNode = function(e) {
    if (!fl(e)) throw Error(M(40));
    return e._reactRootContainer ? (Vr(function() {
        hl(null, null, e, !1, function() {
            e._reactRootContainer = null, e[mn] = null
        })
    }), !0) : !1
};
ut.unstable_batchedUpdates = Xd;
ut.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!fl(n)) throw Error(M(200));
    if (e == null || e._reactInternals === void 0) throw Error(M(38));
    return hl(e, t, n, !1, r)
};
ut.version = "18.3.1-next-f1338f8080-20240426";

function G0() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(G0)
    } catch (e) {
        console.error(e)
    }
}
G0(), Gg.exports = ut;
var uo = Gg.exports;
const Q0 = Lg(uo);
var Y0, bp = uo;
Y0 = bp.createRoot, bp.hydrateRoot;
const rC = 1,
    iC = 1e6;
let cu = 0;

function sC() {
    return cu = (cu + 1) % Number.MAX_SAFE_INTEGER, cu.toString()
}
const du = new Map,
    Sp = e => {
        if (du.has(e)) return;
        const t = setTimeout(() => {
            du.delete(e), ks({
                type: "REMOVE_TOAST",
                toastId: e
            })
        }, iC);
        du.set(e, t)
    },
    oC = (e, t) => {
        switch (t.type) {
            case "ADD_TOAST":
                return { ...e,
                    toasts: [t.toast, ...e.toasts].slice(0, rC)
                };
            case "UPDATE_TOAST":
                return { ...e,
                    toasts: e.toasts.map(n => n.id === t.toast.id ? { ...n,
                        ...t.toast
                    } : n)
                };
            case "DISMISS_TOAST":
                {
                    const {
                        toastId: n
                    } = t;
                    return n ? Sp(n) : e.toasts.forEach(r => {
                        Sp(r.id)
                    }),
                    { ...e,
                        toasts: e.toasts.map(r => r.id === n || n === void 0 ? { ...r,
                            open: !1
                        } : r)
                    }
                }
            case "REMOVE_TOAST":
                return t.toastId === void 0 ? { ...e,
                    toasts: []
                } : { ...e,
                    toasts: e.toasts.filter(n => n.id !== t.toastId)
                }
        }
    },
    sa = [];
let oa = {
    toasts: []
};

function ks(e) {
    oa = oC(oa, e), sa.forEach(t => {
        t(oa)
    })
}

function aC({ ...e
}) {
    const t = sC(),
        n = i => ks({
            type: "UPDATE_TOAST",
            toast: { ...i,
                id: t
            }
        }),
        r = () => ks({
            type: "DISMISS_TOAST",
            toastId: t
        });
    return ks({
        type: "ADD_TOAST",
        toast: { ...e,
            id: t,
            open: !0,
            onOpenChange: i => {
                i || r()
            }
        }
    }), {
        id: t,
        dismiss: r,
        update: n
    }
}

function X0() {
    const [e, t] = x.useState(oa);
    return x.useEffect(() => (sa.push(t), () => {
        const n = sa.indexOf(t);
        n > -1 && sa.splice(n, 1)
    }), [e]), { ...e,
        toast: aC,
        dismiss: n => ks({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}

function Ee(e, t, {
    checkForDefaultPrevented: n = !0
} = {}) {
    return function(i) {
        if (e == null || e(i), n === !1 || !i.defaultPrevented) return t == null ? void 0 : t(i)
    }
}

function Cp(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t)
}

function q0(...e) {
    return t => {
        let n = !1;
        const r = e.map(i => {
            const s = Cp(i, t);
            return !n && typeof s == "function" && (n = !0), s
        });
        if (n) return () => {
            for (let i = 0; i < r.length; i++) {
                const s = r[i];
                typeof s == "function" ? s() : Cp(e[i], null)
            }
        }
    }
}

function _t(...e) {
    return x.useCallback(q0(...e), e)
}

function pl(e, t = []) {
    let n = [];

    function r(s, o) {
        const a = x.createContext(o),
            l = n.length;
        n = [...n, o];
        const u = d => {
            var m;
            const {
                scope: h,
                children: p,
                ...w
            } = d, y = ((m = h == null ? void 0 : h[e]) == null ? void 0 : m[l]) || a, b = x.useMemo(() => w, Object.values(w));
            return f.jsx(y.Provider, {
                value: b,
                children: p
            })
        };
        u.displayName = s + "Provider";

        function c(d, h) {
            var y;
            const p = ((y = h == null ? void 0 : h[e]) == null ? void 0 : y[l]) || a,
                w = x.useContext(p);
            if (w) return w;
            if (o !== void 0) return o;
            throw new Error(`\`${d}\` must be used within \`${s}\``)
        }
        return [u, c]
    }
    const i = () => {
        const s = n.map(o => x.createContext(o));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || s;
            return x.useMemo(() => ({
                [`__scope${e}`]: { ...a,
                    [e]: l
                }
            }), [a, l])
        }
    };
    return i.scopeName = e, [r, lC(i, ...t)]
}

function lC(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const r = e.map(i => ({
            useScope: i(),
            scopeName: i.scopeName
        }));
        return function(s) {
            const o = r.reduce((a, {
                useScope: l,
                scopeName: u
            }) => {
                const d = l(s)[`__scope${u}`];
                return { ...a,
                    ...d
                }
            }, {});
            return x.useMemo(() => ({
                [`__scope${t.scopeName}`]: o
            }), [o])
        }
    };
    return n.scopeName = t.scopeName, n
}

function Ia(e) {
    const t = cC(e),
        n = x.forwardRef((r, i) => {
            const {
                children: s,
                ...o
            } = r, a = x.Children.toArray(s), l = a.find(fC);
            if (l) {
                const u = l.props.children,
                    c = a.map(d => d === l ? x.Children.count(u) > 1 ? x.Children.only(null) : x.isValidElement(u) ? u.props.children : null : d);
                return f.jsx(t, { ...o,
                    ref: i,
                    children: x.isValidElement(u) ? x.cloneElement(u, void 0, c) : null
                })
            }
            return f.jsx(t, { ...o,
                ref: i,
                children: s
            })
        });
    return n.displayName = `${e}.Slot`, n
}
var uC = Ia("Slot");

function cC(e) {
    const t = x.forwardRef((n, r) => {
        const {
            children: i,
            ...s
        } = n;
        if (x.isValidElement(i)) {
            const o = pC(i),
                a = hC(s, i.props);
            return i.type !== x.Fragment && (a.ref = r ? q0(r, o) : o), x.cloneElement(i, a)
        }
        return x.Children.count(i) > 1 ? x.Children.only(null) : null
    });
    return t.displayName = `${e}.SlotClone`, t
}
var Z0 = Symbol("radix.slottable");

function dC(e) {
    const t = ({
        children: n
    }) => f.jsx(f.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`, t.__radixId = Z0, t
}

function fC(e) {
    return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Z0
}

function hC(e, t) {
    const n = { ...t
    };
    for (const r in t) {
        const i = e[r],
            s = t[r];
        /^on[A-Z]/.test(r) ? i && s ? n[r] = (...a) => {
            const l = s(...a);
            return i(...a), l
        } : i && (n[r] = i) : r === "style" ? n[r] = { ...i,
            ...s
        } : r === "className" && (n[r] = [i, s].filter(Boolean).join(" "))
    }
    return { ...e,
        ...n
    }
}

function pC(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function mC(e) {
    const t = e + "CollectionProvider",
        [n, r] = pl(t),
        [i, s] = n(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        o = y => {
            const {
                scope: b,
                children: m
            } = y, g = D.useRef(null), v = D.useRef(new Map).current;
            return f.jsx(i, {
                scope: b,
                itemMap: v,
                collectionRef: g,
                children: m
            })
        };
    o.displayName = t;
    const a = e + "CollectionSlot",
        l = Ia(a),
        u = D.forwardRef((y, b) => {
            const {
                scope: m,
                children: g
            } = y, v = s(a, m), S = _t(b, v.collectionRef);
            return f.jsx(l, {
                ref: S,
                children: g
            })
        });
    u.displayName = a;
    const c = e + "CollectionItemSlot",
        d = "data-radix-collection-item",
        h = Ia(c),
        p = D.forwardRef((y, b) => {
            const {
                scope: m,
                children: g,
                ...v
            } = y, S = D.useRef(null), C = _t(b, S), k = s(c, m);
            return D.useEffect(() => (k.itemMap.set(S, {
                ref: S,
                ...v
            }), () => void k.itemMap.delete(S))), f.jsx(h, {
                [d]: "",
                ref: C,
                children: g
            })
        });
    p.displayName = c;

    function w(y) {
        const b = s(e + "CollectionConsumer", y);
        return D.useCallback(() => {
            const g = b.collectionRef.current;
            if (!g) return [];
            const v = Array.from(g.querySelectorAll(`[${d}]`));
            return Array.from(b.itemMap.values()).sort((k, E) => v.indexOf(k.ref.current) - v.indexOf(E.ref.current))
        }, [b.collectionRef, b.itemMap])
    }
    return [{
        Provider: o,
        Slot: u,
        ItemSlot: p
    }, w, r]
}
var gC = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    nt = gC.reduce((e, t) => {
        const n = Ia(`Primitive.${t}`),
            r = x.forwardRef((i, s) => {
                const {
                    asChild: o,
                    ...a
                } = i, l = o ? n : t;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), f.jsx(l, { ...a,
                    ref: s
                })
            });
        return r.displayName = `Primitive.${t}`, { ...e,
            [t]: r
        }
    }, {});

function J0(e, t) {
    e && uo.flushSync(() => e.dispatchEvent(t))
}

function nr(e) {
    const t = x.useRef(e);
    return x.useEffect(() => {
        t.current = e
    }), x.useMemo(() => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }, [])
}

function yC(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = nr(e);
    x.useEffect(() => {
        const r = i => {
            i.key === "Escape" && n(i)
        };
        return t.addEventListener("keydown", r, {
            capture: !0
        }), () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }, [n, t])
}
var vC = "DismissableLayer",
    Tc = "dismissableLayer.update",
    xC = "dismissableLayer.pointerDownOutside",
    wC = "dismissableLayer.focusOutside",
    kp, ev = x.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set
    }),
    sf = x.forwardRef((e, t) => {
        const {
            disableOutsidePointerEvents: n = !1,
            onEscapeKeyDown: r,
            onPointerDownOutside: i,
            onFocusOutside: s,
            onInteractOutside: o,
            onDismiss: a,
            ...l
        } = e, u = x.useContext(ev), [c, d] = x.useState(null), h = (c == null ? void 0 : c.ownerDocument) ? ? (globalThis == null ? void 0 : globalThis.document), [, p] = x.useState({}), w = _t(t, E => d(E)), y = Array.from(u.layers), [b] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), m = y.indexOf(b), g = c ? y.indexOf(c) : -1, v = u.layersWithOutsidePointerEventsDisabled.size > 0, S = g >= m, C = SC(E => {
            const T = E.target,
                R = [...u.branches].some(A => A.contains(T));
            !S || R || (i == null || i(E), o == null || o(E), E.defaultPrevented || a == null || a())
        }, h), k = CC(E => {
            const T = E.target;
            [...u.branches].some(A => A.contains(T)) || (s == null || s(E), o == null || o(E), E.defaultPrevented || a == null || a())
        }, h);
        return yC(E => {
            g === u.layers.size - 1 && (r == null || r(E), !E.defaultPrevented && a && (E.preventDefault(), a()))
        }, h), x.useEffect(() => {
            if (c) return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (kp = h.body.style.pointerEvents, h.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(c)), u.layers.add(c), Ep(), () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (h.body.style.pointerEvents = kp)
            }
        }, [c, h, n, u]), x.useEffect(() => () => {
            c && (u.layers.delete(c), u.layersWithOutsidePointerEventsDisabled.delete(c), Ep())
        }, [c, u]), x.useEffect(() => {
            const E = () => p({});
            return document.addEventListener(Tc, E), () => document.removeEventListener(Tc, E)
        }, []), f.jsx(nt.div, { ...l,
            ref: w,
            style: {
                pointerEvents: v ? S ? "auto" : "none" : void 0,
                ...e.style
            },
            onFocusCapture: Ee(e.onFocusCapture, k.onFocusCapture),
            onBlurCapture: Ee(e.onBlurCapture, k.onBlurCapture),
            onPointerDownCapture: Ee(e.onPointerDownCapture, C.onPointerDownCapture)
        })
    });
sf.displayName = vC;
var bC = "DismissableLayerBranch",
    tv = x.forwardRef((e, t) => {
        const n = x.useContext(ev),
            r = x.useRef(null),
            i = _t(t, r);
        return x.useEffect(() => {
            const s = r.current;
            if (s) return n.branches.add(s), () => {
                n.branches.delete(s)
            }
        }, [n.branches]), f.jsx(nt.div, { ...e,
            ref: i
        })
    });
tv.displayName = bC;

function SC(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = nr(e),
        r = x.useRef(!1),
        i = x.useRef(() => {});
    return x.useEffect(() => {
        const s = a => {
                if (a.target && !r.current) {
                    let l = function() {
                        nv(xC, n, u, {
                            discrete: !0
                        })
                    };
                    const u = {
                        originalEvent: a
                    };
                    a.pointerType === "touch" ? (t.removeEventListener("click", i.current), i.current = l, t.addEventListener("click", i.current, {
                        once: !0
                    })) : l()
                } else t.removeEventListener("click", i.current);
                r.current = !1
            },
            o = window.setTimeout(() => {
                t.addEventListener("pointerdown", s)
            }, 0);
        return () => {
            window.clearTimeout(o), t.removeEventListener("pointerdown", s), t.removeEventListener("click", i.current)
        }
    }, [t, n]), {
        onPointerDownCapture: () => r.current = !0
    }
}

function CC(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = nr(e),
        r = x.useRef(!1);
    return x.useEffect(() => {
        const i = s => {
            s.target && !r.current && nv(wC, n, {
                originalEvent: s
            }, {
                discrete: !1
            })
        };
        return t.addEventListener("focusin", i), () => t.removeEventListener("focusin", i)
    }, [t, n]), {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}

function Ep() {
    const e = new CustomEvent(Tc);
    document.dispatchEvent(e)
}

function nv(e, t, n, {
    discrete: r
}) {
    const i = n.originalEvent.target,
        s = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && i.addEventListener(e, t, {
        once: !0
    }), r ? J0(i, s) : i.dispatchEvent(s)
}
var kC = sf,
    EC = tv,
    rr = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {},
    TC = "Portal",
    rv = x.forwardRef((e, t) => {
        var a;
        const {
            container: n,
            ...r
        } = e, [i, s] = x.useState(!1);
        rr(() => s(!0), []);
        const o = n || i && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
        return o ? Q0.createPortal(f.jsx(nt.div, { ...r,
            ref: t
        }), o) : null
    });
rv.displayName = TC;

function PC(e, t) {
    return x.useReducer((n, r) => t[n][r] ? ? n, e)
}
var of = e => {
    const {
        present: t,
        children: n
    } = e, r = NC(t), i = typeof n == "function" ? n({
        present: r.isPresent
    }) : x.Children.only(n), s = _t(r.ref, jC(i));
    return typeof n == "function" || r.isPresent ? x.cloneElement(i, {
        ref: s
    }) : null
}; of .displayName = "Presence";

function NC(e) {
    const [t, n] = x.useState(), r = x.useRef(null), i = x.useRef(e), s = x.useRef("none"), o = e ? "mounted" : "unmounted", [a, l] = PC(o, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return x.useEffect(() => {
        const u = Fo(r.current);
        s.current = a === "mounted" ? u : "none"
    }, [a]), rr(() => {
        const u = r.current,
            c = i.current;
        if (c !== e) {
            const h = s.current,
                p = Fo(u);
            e ? l("MOUNT") : p === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && h !== p ? "ANIMATION_OUT" : "UNMOUNT"), i.current = e
        }
    }, [e, l]), rr(() => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ? ? window,
                d = p => {
                    const y = Fo(r.current).includes(p.animationName);
                    if (p.target === t && y && (l("ANIMATION_END"), !i.current)) {
                        const b = t.style.animationFillMode;
                        t.style.animationFillMode = "forwards", u = c.setTimeout(() => {
                            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = b)
                        })
                    }
                },
                h = p => {
                    p.target === t && (s.current = Fo(r.current))
                };
            return t.addEventListener("animationstart", h), t.addEventListener("animationcancel", d), t.addEventListener("animationend", d), () => {
                c.clearTimeout(u), t.removeEventListener("animationstart", h), t.removeEventListener("animationcancel", d), t.removeEventListener("animationend", d)
            }
        } else l("ANIMATION_END")
    }, [t, l]), {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: x.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null, n(u)
        }, [])
    }
}

function Fo(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}

function jC(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var RC = Hg[" useInsertionEffect ".trim().toString()] || rr;

function AC({
    prop: e,
    defaultProp: t,
    onChange: n = () => {},
    caller: r
}) {
    const [i, s, o] = MC({
        defaultProp: t,
        onChange: n
    }), a = e !== void 0, l = a ? e : i; {
        const c = x.useRef(e !== void 0);
        x.useEffect(() => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d?"controlled":"uncontrolled"} to ${a?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), c.current = a
        }, [a, r])
    }
    const u = x.useCallback(c => {
        var d;
        if (a) {
            const h = DC(c) ? c(e) : c;
            h !== e && ((d = o.current) == null || d.call(o, h))
        } else s(c)
    }, [a, e, s, o]);
    return [l, u]
}

function MC({
    defaultProp: e,
    onChange: t
}) {
    const [n, r] = x.useState(e), i = x.useRef(n), s = x.useRef(t);
    return RC(() => {
        s.current = t
    }, [t]), x.useEffect(() => {
        var o;
        i.current !== n && ((o = s.current) == null || o.call(s, n), i.current = n)
    }, [n, i]), [n, r, s]
}

function DC(e) {
    return typeof e == "function"
}
var LC = Object.freeze({
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal"
    }),
    OC = "VisuallyHidden",
    ml = x.forwardRef((e, t) => f.jsx(nt.span, { ...e,
        ref: t,
        style: { ...LC,
            ...e.style
        }
    }));
ml.displayName = OC;
var IC = ml,
    af = "ToastProvider",
    [lf, VC, FC] = mC("Toast"),
    [iv, a4] = pl("Toast", [FC]),
    [_C, gl] = iv(af),
    sv = e => {
        const {
            __scopeToast: t,
            label: n = "Notification",
            duration: r = 5e3,
            swipeDirection: i = "right",
            swipeThreshold: s = 50,
            children: o
        } = e, [a, l] = x.useState(null), [u, c] = x.useState(0), d = x.useRef(!1), h = x.useRef(!1);
        return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${af}\`. Expected non-empty \`string\`.`), f.jsx(lf.Provider, {
            scope: t,
            children: f.jsx(_C, {
                scope: t,
                label: n,
                duration: r,
                swipeDirection: i,
                swipeThreshold: s,
                toastCount: u,
                viewport: a,
                onViewportChange: l,
                onToastAdd: x.useCallback(() => c(p => p + 1), []),
                onToastRemove: x.useCallback(() => c(p => p - 1), []),
                isFocusedToastEscapeKeyDownRef: d,
                isClosePausedRef: h,
                children: o
            })
        })
    };
sv.displayName = af;
var ov = "ToastViewport",
    zC = ["F8"],
    Pc = "toast.viewportPause",
    Nc = "toast.viewportResume",
    av = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            hotkey: r = zC,
            label: i = "Notifications ({hotkey})",
            ...s
        } = e, o = gl(ov, n), a = VC(n), l = x.useRef(null), u = x.useRef(null), c = x.useRef(null), d = x.useRef(null), h = _t(t, d, o.onViewportChange), p = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), w = o.toastCount > 0;
        x.useEffect(() => {
            const b = m => {
                var v;
                r.length !== 0 && r.every(S => m[S] || m.code === S) && ((v = d.current) == null || v.focus())
            };
            return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b)
        }, [r]), x.useEffect(() => {
            const b = l.current,
                m = d.current;
            if (w && b && m) {
                const g = () => {
                        if (!o.isClosePausedRef.current) {
                            const k = new CustomEvent(Pc);
                            m.dispatchEvent(k), o.isClosePausedRef.current = !0
                        }
                    },
                    v = () => {
                        if (o.isClosePausedRef.current) {
                            const k = new CustomEvent(Nc);
                            m.dispatchEvent(k), o.isClosePausedRef.current = !1
                        }
                    },
                    S = k => {
                        !b.contains(k.relatedTarget) && v()
                    },
                    C = () => {
                        b.contains(document.activeElement) || v()
                    };
                return b.addEventListener("focusin", g), b.addEventListener("focusout", S), b.addEventListener("pointermove", g), b.addEventListener("pointerleave", C), window.addEventListener("blur", g), window.addEventListener("focus", v), () => {
                    b.removeEventListener("focusin", g), b.removeEventListener("focusout", S), b.removeEventListener("pointermove", g), b.removeEventListener("pointerleave", C), window.removeEventListener("blur", g), window.removeEventListener("focus", v)
                }
            }
        }, [w, o.isClosePausedRef]);
        const y = x.useCallback(({
            tabbingDirection: b
        }) => {
            const g = a().map(v => {
                const S = v.ref.current,
                    C = [S, ...JC(S)];
                return b === "forwards" ? C : C.reverse()
            });
            return (b === "forwards" ? g.reverse() : g).flat()
        }, [a]);
        return x.useEffect(() => {
            const b = d.current;
            if (b) {
                const m = g => {
                    var C, k, E;
                    const v = g.altKey || g.ctrlKey || g.metaKey;
                    if (g.key === "Tab" && !v) {
                        const T = document.activeElement,
                            R = g.shiftKey;
                        if (g.target === b && R) {
                            (C = u.current) == null || C.focus();
                            return
                        }
                        const V = y({
                                tabbingDirection: R ? "backwards" : "forwards"
                            }),
                            Q = V.findIndex(O => O === T);
                        fu(V.slice(Q + 1)) ? g.preventDefault() : R ? (k = u.current) == null || k.focus() : (E = c.current) == null || E.focus()
                    }
                };
                return b.addEventListener("keydown", m), () => b.removeEventListener("keydown", m)
            }
        }, [a, y]), f.jsxs(EC, {
            ref: l,
            role: "region",
            "aria-label": i.replace("{hotkey}", p),
            tabIndex: -1,
            style: {
                pointerEvents: w ? void 0 : "none"
            },
            children: [w && f.jsx(jc, {
                ref: u,
                onFocusFromOutsideViewport: () => {
                    const b = y({
                        tabbingDirection: "forwards"
                    });
                    fu(b)
                }
            }), f.jsx(lf.Slot, {
                scope: n,
                children: f.jsx(nt.ol, {
                    tabIndex: -1,
                    ...s,
                    ref: h
                })
            }), w && f.jsx(jc, {
                ref: c,
                onFocusFromOutsideViewport: () => {
                    const b = y({
                        tabbingDirection: "backwards"
                    });
                    fu(b)
                }
            })]
        })
    });
av.displayName = ov;
var lv = "ToastFocusProxy",
    jc = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            onFocusFromOutsideViewport: r,
            ...i
        } = e, s = gl(lv, n);
        return f.jsx(ml, {
            "aria-hidden": !0,
            tabIndex: 0,
            ...i,
            ref: t,
            style: {
                position: "fixed"
            },
            onFocus: o => {
                var u;
                const a = o.relatedTarget;
                !((u = s.viewport) != null && u.contains(a)) && r()
            }
        })
    });
jc.displayName = lv;
var co = "Toast",
    BC = "toast.swipeStart",
    $C = "toast.swipeMove",
    UC = "toast.swipeCancel",
    WC = "toast.swipeEnd",
    uv = x.forwardRef((e, t) => {
        const {
            forceMount: n,
            open: r,
            defaultOpen: i,
            onOpenChange: s,
            ...o
        } = e, [a, l] = AC({
            prop: r,
            defaultProp: i ? ? !0,
            onChange: s,
            caller: co
        });
        return f.jsx( of , {
            present: n || a,
            children: f.jsx(GC, {
                open: a,
                ...o,
                ref: t,
                onClose: () => l(!1),
                onPause: nr(e.onPause),
                onResume: nr(e.onResume),
                onSwipeStart: Ee(e.onSwipeStart, u => {
                    u.currentTarget.setAttribute("data-swipe", "start")
                }),
                onSwipeMove: Ee(e.onSwipeMove, u => {
                    const {
                        x: c,
                        y: d
                    } = u.detail.delta;
                    u.currentTarget.setAttribute("data-swipe", "move"), u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
                }),
                onSwipeCancel: Ee(e.onSwipeCancel, u => {
                    u.currentTarget.setAttribute("data-swipe", "cancel"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
                }),
                onSwipeEnd: Ee(e.onSwipeEnd, u => {
                    const {
                        x: c,
                        y: d
                    } = u.detail.delta;
                    u.currentTarget.setAttribute("data-swipe", "end"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`), l(!1)
                })
            })
        })
    });
uv.displayName = co;
var [HC, KC] = iv(co, {
    onClose() {}
}), GC = x.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: r = "foreground",
        duration: i,
        open: s,
        onClose: o,
        onEscapeKeyDown: a,
        onPause: l,
        onResume: u,
        onSwipeStart: c,
        onSwipeMove: d,
        onSwipeCancel: h,
        onSwipeEnd: p,
        ...w
    } = e, y = gl(co, n), [b, m] = x.useState(null), g = _t(t, O => m(O)), v = x.useRef(null), S = x.useRef(null), C = i || y.duration, k = x.useRef(0), E = x.useRef(C), T = x.useRef(0), {
        onToastAdd: R,
        onToastRemove: A
    } = y, B = nr(() => {
        var Y;
        (b == null ? void 0 : b.contains(document.activeElement)) && ((Y = y.viewport) == null || Y.focus()), o()
    }), V = x.useCallback(O => {
        !O || O === 1 / 0 || (window.clearTimeout(T.current), k.current = new Date().getTime(), T.current = window.setTimeout(B, O))
    }, [B]);
    x.useEffect(() => {
        const O = y.viewport;
        if (O) {
            const Y = () => {
                    V(E.current), u == null || u()
                },
                U = () => {
                    const z = new Date().getTime() - k.current;
                    E.current = E.current - z, window.clearTimeout(T.current), l == null || l()
                };
            return O.addEventListener(Pc, U), O.addEventListener(Nc, Y), () => {
                O.removeEventListener(Pc, U), O.removeEventListener(Nc, Y)
            }
        }
    }, [y.viewport, C, l, u, V]), x.useEffect(() => {
        s && !y.isClosePausedRef.current && V(C)
    }, [s, C, y.isClosePausedRef, V]), x.useEffect(() => (R(), () => A()), [R, A]);
    const Q = x.useMemo(() => b ? gv(b) : null, [b]);
    return y.viewport ? f.jsxs(f.Fragment, {
        children: [Q && f.jsx(QC, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: Q
        }), f.jsx(HC, {
            scope: n,
            onClose: B,
            children: uo.createPortal(f.jsx(lf.ItemSlot, {
                scope: n,
                children: f.jsx(kC, {
                    asChild: !0,
                    onEscapeKeyDown: Ee(a, () => {
                        y.isFocusedToastEscapeKeyDownRef.current || B(), y.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: f.jsx(nt.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": s ? "open" : "closed",
                        "data-swipe-direction": y.swipeDirection,
                        ...w,
                        ref: g,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Ee(e.onKeyDown, O => {
                            O.key === "Escape" && (a == null || a(O.nativeEvent), O.nativeEvent.defaultPrevented || (y.isFocusedToastEscapeKeyDownRef.current = !0, B()))
                        }),
                        onPointerDown: Ee(e.onPointerDown, O => {
                            O.button === 0 && (v.current = {
                                x: O.clientX,
                                y: O.clientY
                            })
                        }),
                        onPointerMove: Ee(e.onPointerMove, O => {
                            if (!v.current) return;
                            const Y = O.clientX - v.current.x,
                                U = O.clientY - v.current.y,
                                z = !!S.current,
                                P = ["left", "right"].includes(y.swipeDirection),
                                j = ["left", "up"].includes(y.swipeDirection) ? Math.min : Math.max,
                                I = P ? j(0, Y) : 0,
                                W = P ? 0 : j(0, U),
                                $ = O.pointerType === "touch" ? 10 : 2,
                                X = {
                                    x: I,
                                    y: W
                                },
                                Z = {
                                    originalEvent: O,
                                    delta: X
                                };
                            z ? (S.current = X, _o($C, d, Z, {
                                discrete: !1
                            })) : Tp(X, y.swipeDirection, $) ? (S.current = X, _o(BC, c, Z, {
                                discrete: !1
                            }), O.target.setPointerCapture(O.pointerId)) : (Math.abs(Y) > $ || Math.abs(U) > $) && (v.current = null)
                        }),
                        onPointerUp: Ee(e.onPointerUp, O => {
                            const Y = S.current,
                                U = O.target;
                            if (U.hasPointerCapture(O.pointerId) && U.releasePointerCapture(O.pointerId), S.current = null, v.current = null, Y) {
                                const z = O.currentTarget,
                                    P = {
                                        originalEvent: O,
                                        delta: Y
                                    };
                                Tp(Y, y.swipeDirection, y.swipeThreshold) ? _o(WC, p, P, {
                                    discrete: !0
                                }) : _o(UC, h, P, {
                                    discrete: !0
                                }), z.addEventListener("click", j => j.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), y.viewport)
        })]
    }) : null
}), QC = e => {
    const {
        __scopeToast: t,
        children: n,
        ...r
    } = e, i = gl(co, t), [s, o] = x.useState(!1), [a, l] = x.useState(!1);
    return qC(() => o(!0)), x.useEffect(() => {
        const u = window.setTimeout(() => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }, []), a ? null : f.jsx(rv, {
        asChild: !0,
        children: f.jsx(ml, { ...r,
            children: s && f.jsxs(f.Fragment, {
                children: [i.label, " ", n]
            })
        })
    })
}, YC = "ToastTitle", cv = x.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        ...r
    } = e;
    return f.jsx(nt.div, { ...r,
        ref: t
    })
});
cv.displayName = YC;
var XC = "ToastDescription",
    dv = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...r
        } = e;
        return f.jsx(nt.div, { ...r,
            ref: t
        })
    });
dv.displayName = XC;
var fv = "ToastAction",
    hv = x.forwardRef((e, t) => {
        const {
            altText: n,
            ...r
        } = e;
        return n.trim() ? f.jsx(mv, {
            altText: n,
            asChild: !0,
            children: f.jsx(uf, { ...r,
                ref: t
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${fv}\`. Expected non-empty \`string\`.`), null)
    });
hv.displayName = fv;
var pv = "ToastClose",
    uf = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...r
        } = e, i = KC(pv, n);
        return f.jsx(mv, {
            asChild: !0,
            children: f.jsx(nt.button, {
                type: "button",
                ...r,
                ref: t,
                onClick: Ee(e.onClick, i.onClose)
            })
        })
    });
uf.displayName = pv;
var mv = x.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        altText: r,
        ...i
    } = e;
    return f.jsx(nt.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...i,
        ref: t
    })
});

function gv(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), ZC(r)) {
            const i = r.ariaHidden || r.hidden || r.style.display === "none",
                s = r.dataset.radixToastAnnounceExclude === "";
            if (!i)
                if (s) {
                    const o = r.dataset.radixToastAnnounceAlt;
                    o && t.push(o)
                } else t.push(...gv(r))
        }
    }), t
}

function _o(e, t, n, {
    discrete: r
}) {
    const i = n.originalEvent.currentTarget,
        s = new CustomEvent(e, {
            bubbles: !0,
            cancelable: !0,
            detail: n
        });
    t && i.addEventListener(e, t, {
        once: !0
    }), r ? J0(i, s) : i.dispatchEvent(s)
}
var Tp = (e, t, n = 0) => {
    const r = Math.abs(e.x),
        i = Math.abs(e.y),
        s = r > i;
    return t === "left" || t === "right" ? s && r > n : !s && i > n
};

function qC(e = () => {}) {
    const t = nr(e);
    rr(() => {
        let n = 0,
            r = 0;
        return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
            window.cancelAnimationFrame(n), window.cancelAnimationFrame(r)
        }
    }, [t])
}

function ZC(e) {
    return e.nodeType === e.ELEMENT_NODE
}

function JC(e) {
    const t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: r => {
                const i = r.tagName === "INPUT" && r.type === "hidden";
                return r.disabled || r.hidden || i ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function fu(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(), document.activeElement !== t))
}
var e2 = sv,
    yv = av,
    vv = uv,
    xv = cv,
    wv = dv,
    bv = hv,
    Sv = uf;

function Cv(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number") r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++) e[t] && (n = Cv(e[t])) && (r && (r += " "), r += n)
        } else
            for (n in e) e[n] && (r && (r += " "), r += n);
    return r
}

function kv() {
    for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)(e = arguments[n]) && (t = Cv(e)) && (r && (r += " "), r += t);
    return r
}
const Pp = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e,
    Np = kv,
    Ev = (e, t) => n => {
        var r;
        if ((t == null ? void 0 : t.variants) == null) return Np(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
        const {
            variants: i,
            defaultVariants: s
        } = t, o = Object.keys(i).map(u => {
            const c = n == null ? void 0 : n[u],
                d = s == null ? void 0 : s[u];
            if (c === null) return null;
            const h = Pp(c) || Pp(d);
            return i[u][h]
        }), a = n && Object.entries(n).reduce((u, c) => {
            let [d, h] = c;
            return h === void 0 || (u[d] = h), u
        }, {}), l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((u, c) => {
            let {
                class: d,
                className: h,
                ...p
            } = c;
            return Object.entries(p).every(w => {
                let [y, b] = w;
                return Array.isArray(b) ? b.includes({ ...s,
                    ...a
                }[y]) : { ...s,
                    ...a
                }[y] === b
            }) ? [...u, d, h] : u
        }, []);
        return Np(e, o, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
    };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t2 = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    Tv = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var n2 = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r2 = x.forwardRef(({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: i = "",
    children: s,
    iconNode: o,
    ...a
}, l) => x.createElement("svg", {
    ref: l,
    ...n2,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: Tv("lucide", i),
    ...a
}, [...o.map(([u, c]) => x.createElement(u, c)), ...Array.isArray(s) ? s : [s]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const te = (e, t) => {
    const n = x.forwardRef(({
        className: r,
        ...i
    }, s) => x.createElement(r2, {
        ref: s,
        iconNode: t,
        className: Tv(`lucide-${t2(e)}`, r),
        ...i
    }));
    return n.displayName = `${e}`, n
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pv = te("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nv = te("ArrowUpRight", [
    ["path", {
        d: "M7 7h10v10",
        key: "1tivn9"
    }],
    ["path", {
        d: "M7 17 17 7",
        key: "1vkiza"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i2 = te("Brain", [
    ["path", {
        d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
        key: "l5xja"
    }],
    ["path", {
        d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
        key: "ep3f8r"
    }],
    ["path", {
        d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",
        key: "1p4c4q"
    }],
    ["path", {
        d: "M17.599 6.5a3 3 0 0 0 .399-1.375",
        key: "tmeiqw"
    }],
    ["path", {
        d: "M6.003 5.125A3 3 0 0 0 6.401 6.5",
        key: "105sqy"
    }],
    ["path", {
        d: "M3.477 10.896a4 4 0 0 1 .585-.396",
        key: "ql3yin"
    }],
    ["path", {
        d: "M19.938 10.5a4 4 0 0 1 .585.396",
        key: "1qfode"
    }],
    ["path", {
        d: "M6 18a4 4 0 0 1-1.967-.516",
        key: "2e4loj"
    }],
    ["path", {
        d: "M19.967 17.484A4 4 0 0 1 18 18",
        key: "159ez6"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const s2 = te("Building2", [
    ["path", {
        d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
        key: "1b4qmf"
    }],
    ["path", {
        d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
        key: "i71pzd"
    }],
    ["path", {
        d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
        key: "10jefs"
    }],
    ["path", {
        d: "M10 6h4",
        key: "1itunk"
    }],
    ["path", {
        d: "M10 10h4",
        key: "tcdvrf"
    }],
    ["path", {
        d: "M10 14h4",
        key: "kelpxr"
    }],
    ["path", {
        d: "M10 18h4",
        key: "1ulq68"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jv = te("ChevronLeft", [
    ["path", {
        d: "m15 18-6-6 6-6",
        key: "1wnfg3"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rv = te("ChevronRight", [
    ["path", {
        d: "m9 18 6-6-6-6",
        key: "mthhwq"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o2 = te("CircleCheckBig", [
    ["path", {
        d: "M21.801 10A10 10 0 1 1 17 3.335",
        key: "yps3ct"
    }],
    ["path", {
        d: "m9 11 3 3L22 4",
        key: "1pflzl"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const a2 = te("Eye", [
    ["path", {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "3",
        key: "1v7zrd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l2 = te("Instagram", [
    ["rect", {
        width: "20",
        height: "20",
        x: "2",
        y: "2",
        rx: "5",
        ry: "5",
        key: "2e1cvw"
    }],
    ["path", {
        d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
        key: "9exkf1"
    }],
    ["line", {
        x1: "17.5",
        x2: "17.51",
        y1: "6.5",
        y2: "6.5",
        key: "r4j83e"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u2 = te("Layers", [
    ["path", {
        d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",
        key: "8b97xw"
    }],
    ["path", {
        d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",
        key: "dd6zsq"
    }],
    ["path", {
        d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",
        key: "ep9fru"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Av = te("Lightbulb", [
    ["path", {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb"
    }],
    ["path", {
        d: "M9 18h6",
        key: "x1upvd"
    }],
    ["path", {
        d: "M10 22h4",
        key: "ceow96"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Va = te("Mail", [
    ["rect", {
        width: "20",
        height: "16",
        x: "2",
        y: "4",
        rx: "2",
        key: "18n3k1"
    }],
    ["path", {
        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
        key: "1ocrg3"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mv = te("MapPin", [
    ["path", {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
    }],
    ["circle", {
        cx: "12",
        cy: "10",
        r: "3",
        key: "ilqhr7"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c2 = te("Maximize2", [
    ["polyline", {
        points: "15 3 21 3 21 9",
        key: "mznyad"
    }],
    ["polyline", {
        points: "9 21 3 21 3 15",
        key: "1avn1i"
    }],
    ["line", {
        x1: "21",
        x2: "14",
        y1: "3",
        y2: "10",
        key: "ota7mn"
    }],
    ["line", {
        x1: "3",
        x2: "10",
        y1: "21",
        y2: "14",
        key: "1atl0r"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d2 = te("Megaphone", [
    ["path", {
        d: "m3 11 18-5v12L3 14v-3z",
        key: "n962bs"
    }],
    ["path", {
        d: "M11.6 16.8a3 3 0 1 1-5.8-1.6",
        key: "1yl0tm"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f2 = te("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jp = te("MessageSquare", [
    ["path", {
        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
        key: "1lielz"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cf = te("Pause", [
    ["rect", {
        x: "14",
        y: "4",
        width: "4",
        height: "16",
        rx: "1",
        key: "zuxfzm"
    }],
    ["rect", {
        x: "6",
        y: "4",
        width: "4",
        height: "16",
        rx: "1",
        key: "1okwgv"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ks = te("Phone", [
    ["path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const df = te("Play", [
    ["polygon", {
        points: "6 3 20 12 6 21 6 3",
        key: "1oa8hb"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dv = te("RotateCcw", [
    ["path", {
        d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
        key: "1357e3"
    }],
    ["path", {
        d: "M3 3v5h5",
        key: "1xhq8a"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h2 = te("Send", [
    ["path", {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
    }],
    ["path", {
        d: "m21.854 2.147-10.94 10.939",
        key: "12cjpa"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ff = te("Sparkles", [
    ["path", {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx"
    }],
    ["path", {
        d: "M20 3v4",
        key: "1olli1"
    }],
    ["path", {
        d: "M22 5h-4",
        key: "1gvqau"
    }],
    ["path", {
        d: "M4 17v2",
        key: "vumght"
    }],
    ["path", {
        d: "M5 18H3",
        key: "zchphs"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p2 = te("Stethoscope", [
    ["path", {
        d: "M11 2v2",
        key: "1539x4"
    }],
    ["path", {
        d: "M5 2v2",
        key: "1yf1q8"
    }],
    ["path", {
        d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",
        key: "rb5t3r"
    }],
    ["path", {
        d: "M8 15a6 6 0 0 0 12 0v-3",
        key: "x18d4x"
    }],
    ["circle", {
        cx: "20",
        cy: "10",
        r: "2",
        key: "ts1r5v"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m2 = te("TrendingUp", [
    ["polyline", {
        points: "22 7 13.5 15.5 8.5 10.5 2 17",
        key: "126l90"
    }],
    ["polyline", {
        points: "16 7 22 7 22 13",
        key: "kwv8wd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lv = te("Trophy", [
    ["path", {
        d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6",
        key: "17hqa7"
    }],
    ["path", {
        d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18",
        key: "lmptdp"
    }],
    ["path", {
        d: "M4 22h16",
        key: "57wxv0"
    }],
    ["path", {
        d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
        key: "1nw9bq"
    }],
    ["path", {
        d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
        key: "1np0yb"
    }],
    ["path", {
        d: "M18 2H6v7a6 6 0 0 0 12 0V2Z",
        key: "u46fv3"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g2 = te("User", [
    ["path", {
        d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
        key: "975kel"
    }],
    ["circle", {
        cx: "12",
        cy: "7",
        r: "4",
        key: "17ys0d"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y2 = te("Users", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["path", {
        d: "M22 21v-2a4 4 0 0 0-3-3.87",
        key: "kshegd"
    }],
    ["path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75",
        key: "1da9ce"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hf = te("Volume2", [
    ["path", {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
    }],
    ["path", {
        d: "M16 9a5 5 0 0 1 0 6",
        key: "1q6k2b"
    }],
    ["path", {
        d: "M19.364 18.364a9 9 0 0 0 0-12.728",
        key: "ijwkga"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pf = te("VolumeX", [
    ["path", {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
    }],
    ["line", {
        x1: "22",
        x2: "16",
        y1: "9",
        y2: "15",
        key: "1ewh16"
    }],
    ["line", {
        x1: "16",
        x2: "22",
        y1: "9",
        y2: "15",
        key: "5ykzw1"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mf = te("X", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]),
    gf = "-",
    v2 = e => {
        const t = w2(e),
            {
                conflictingClassGroups: n,
                conflictingClassGroupModifiers: r
            } = e;
        return {
            getClassGroupId: o => {
                const a = o.split(gf);
                return a[0] === "" && a.length !== 1 && a.shift(), Ov(a, t) || x2(o)
            },
            getConflictingClassGroupIds: (o, a) => {
                const l = n[o] || [];
                return a && r[o] ? [...l, ...r[o]] : l
            }
        }
    },
    Ov = (e, t) => {
        var o;
        if (e.length === 0) return t.classGroupId;
        const n = e[0],
            r = t.nextPart.get(n),
            i = r ? Ov(e.slice(1), r) : void 0;
        if (i) return i;
        if (t.validators.length === 0) return;
        const s = e.join(gf);
        return (o = t.validators.find(({
            validator: a
        }) => a(s))) == null ? void 0 : o.classGroupId
    },
    Rp = /^\[(.+)\]$/,
    x2 = e => {
        if (Rp.test(e)) {
            const t = Rp.exec(e)[1],
                n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
            if (n) return "arbitrary.." + n
        }
    },
    w2 = e => {
        const {
            theme: t,
            prefix: n
        } = e, r = {
            nextPart: new Map,
            validators: []
        };
        return S2(Object.entries(e.classGroups), n).forEach(([s, o]) => {
            Rc(o, r, s, t)
        }), r
    },
    Rc = (e, t, n, r) => {
        e.forEach(i => {
            if (typeof i == "string") {
                const s = i === "" ? t : Ap(t, i);
                s.classGroupId = n;
                return
            }
            if (typeof i == "function") {
                if (b2(i)) {
                    Rc(i(r), t, n, r);
                    return
                }
                t.validators.push({
                    validator: i,
                    classGroupId: n
                });
                return
            }
            Object.entries(i).forEach(([s, o]) => {
                Rc(o, Ap(t, s), n, r)
            })
        })
    },
    Ap = (e, t) => {
        let n = e;
        return t.split(gf).forEach(r => {
            n.nextPart.has(r) || n.nextPart.set(r, {
                nextPart: new Map,
                validators: []
            }), n = n.nextPart.get(r)
        }), n
    },
    b2 = e => e.isThemeGetter,
    S2 = (e, t) => t ? e.map(([n, r]) => {
        const i = r.map(s => typeof s == "string" ? t + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map(([o, a]) => [t + o, a])) : s);
        return [n, i]
    }) : e,
    C2 = e => {
        if (e < 1) return {
            get: () => {},
            set: () => {}
        };
        let t = 0,
            n = new Map,
            r = new Map;
        const i = (s, o) => {
            n.set(s, o), t++, t > e && (t = 0, r = n, n = new Map)
        };
        return {
            get(s) {
                let o = n.get(s);
                if (o !== void 0) return o;
                if ((o = r.get(s)) !== void 0) return i(s, o), o
            },
            set(s, o) {
                n.has(s) ? n.set(s, o) : i(s, o)
            }
        }
    },
    Iv = "!",
    k2 = e => {
        const {
            separator: t,
            experimentalParseClassName: n
        } = e, r = t.length === 1, i = t[0], s = t.length, o = a => {
            const l = [];
            let u = 0,
                c = 0,
                d;
            for (let b = 0; b < a.length; b++) {
                let m = a[b];
                if (u === 0) {
                    if (m === i && (r || a.slice(b, b + s) === t)) {
                        l.push(a.slice(c, b)), c = b + s;
                        continue
                    }
                    if (m === "/") {
                        d = b;
                        continue
                    }
                }
                m === "[" ? u++ : m === "]" && u--
            }
            const h = l.length === 0 ? a : a.substring(c),
                p = h.startsWith(Iv),
                w = p ? h.substring(1) : h,
                y = d && d > c ? d - c : void 0;
            return {
                modifiers: l,
                hasImportantModifier: p,
                baseClassName: w,
                maybePostfixModifierPosition: y
            }
        };
        return n ? a => n({
            className: a,
            parseClassName: o
        }) : o
    },
    E2 = e => {
        if (e.length <= 1) return e;
        const t = [];
        let n = [];
        return e.forEach(r => {
            r[0] === "[" ? (t.push(...n.sort(), r), n = []) : n.push(r)
        }), t.push(...n.sort()), t
    },
    T2 = e => ({
        cache: C2(e.cacheSize),
        parseClassName: k2(e),
        ...v2(e)
    }),
    P2 = /\s+/,
    N2 = (e, t) => {
        const {
            parseClassName: n,
            getClassGroupId: r,
            getConflictingClassGroupIds: i
        } = t, s = [], o = e.trim().split(P2);
        let a = "";
        for (let l = o.length - 1; l >= 0; l -= 1) {
            const u = o[l],
                {
                    modifiers: c,
                    hasImportantModifier: d,
                    baseClassName: h,
                    maybePostfixModifierPosition: p
                } = n(u);
            let w = !!p,
                y = r(w ? h.substring(0, p) : h);
            if (!y) {
                if (!w) {
                    a = u + (a.length > 0 ? " " + a : a);
                    continue
                }
                if (y = r(h), !y) {
                    a = u + (a.length > 0 ? " " + a : a);
                    continue
                }
                w = !1
            }
            const b = E2(c).join(":"),
                m = d ? b + Iv : b,
                g = m + y;
            if (s.includes(g)) continue;
            s.push(g);
            const v = i(y, w);
            for (let S = 0; S < v.length; ++S) {
                const C = v[S];
                s.push(m + C)
            }
            a = u + (a.length > 0 ? " " + a : a)
        }
        return a
    };

function j2() {
    let e = 0,
        t, n, r = "";
    for (; e < arguments.length;)(t = arguments[e++]) && (n = Vv(t)) && (r && (r += " "), r += n);
    return r
}
const Vv = e => {
    if (typeof e == "string") return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++) e[r] && (t = Vv(e[r])) && (n && (n += " "), n += t);
    return n
};

function R2(e, ...t) {
    let n, r, i, s = o;

    function o(l) {
        const u = t.reduce((c, d) => d(c), e());
        return n = T2(u), r = n.cache.get, i = n.cache.set, s = a, a(l)
    }

    function a(l) {
        const u = r(l);
        if (u) return u;
        const c = N2(l, n);
        return i(l, c), c
    }
    return function() {
        return s(j2.apply(null, arguments))
    }
}
const oe = e => {
        const t = n => n[e] || [];
        return t.isThemeGetter = !0, t
    },
    Fv = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    A2 = /^\d+\/\d+$/,
    M2 = new Set(["px", "full", "screen"]),
    D2 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    L2 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    O2 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    I2 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    V2 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    on = e => yi(e) || M2.has(e) || A2.test(e),
    jn = e => Ui(e, "length", H2),
    yi = e => !!e && !Number.isNaN(Number(e)),
    hu = e => Ui(e, "number", yi),
    ss = e => !!e && Number.isInteger(Number(e)),
    F2 = e => e.endsWith("%") && yi(e.slice(0, -1)),
    G = e => Fv.test(e),
    Rn = e => D2.test(e),
    _2 = new Set(["length", "size", "percentage"]),
    z2 = e => Ui(e, _2, _v),
    B2 = e => Ui(e, "position", _v),
    $2 = new Set(["image", "url"]),
    U2 = e => Ui(e, $2, G2),
    W2 = e => Ui(e, "", K2),
    os = () => !0,
    Ui = (e, t, n) => {
        const r = Fv.exec(e);
        return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
    },
    H2 = e => L2.test(e) && !O2.test(e),
    _v = () => !1,
    K2 = e => I2.test(e),
    G2 = e => V2.test(e),
    Q2 = () => {
        const e = oe("colors"),
            t = oe("spacing"),
            n = oe("blur"),
            r = oe("brightness"),
            i = oe("borderColor"),
            s = oe("borderRadius"),
            o = oe("borderSpacing"),
            a = oe("borderWidth"),
            l = oe("contrast"),
            u = oe("grayscale"),
            c = oe("hueRotate"),
            d = oe("invert"),
            h = oe("gap"),
            p = oe("gradientColorStops"),
            w = oe("gradientColorStopPositions"),
            y = oe("inset"),
            b = oe("margin"),
            m = oe("opacity"),
            g = oe("padding"),
            v = oe("saturate"),
            S = oe("scale"),
            C = oe("sepia"),
            k = oe("skew"),
            E = oe("space"),
            T = oe("translate"),
            R = () => ["auto", "contain", "none"],
            A = () => ["auto", "hidden", "clip", "visible", "scroll"],
            B = () => ["auto", G, t],
            V = () => [G, t],
            Q = () => ["", on, jn],
            O = () => ["auto", yi, G],
            Y = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
            U = () => ["solid", "dashed", "dotted", "double", "none"],
            z = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
            j = () => ["", "0", G],
            I = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            W = () => [yi, G];
        return {
            cacheSize: 500,
            separator: ":",
            theme: {
                colors: [os],
                spacing: [on, jn],
                blur: ["none", "", Rn, G],
                brightness: W(),
                borderColor: [e],
                borderRadius: ["none", "", "full", Rn, G],
                borderSpacing: V(),
                borderWidth: Q(),
                contrast: W(),
                grayscale: j(),
                hueRotate: W(),
                invert: j(),
                gap: V(),
                gradientColorStops: [e],
                gradientColorStopPositions: [F2, jn],
                inset: B(),
                margin: B(),
                opacity: W(),
                padding: V(),
                saturate: W(),
                scale: W(),
                sepia: j(),
                skew: W(),
                space: V(),
                translate: V()
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", "video", G]
                }],
                container: ["container"],
                columns: [{
                    columns: [Rn]
                }],
                "break-after": [{
                    "break-after": I()
                }],
                "break-before": [{
                    "break-before": I()
                }],
                "break-inside": [{
                    "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                }],
                "box-decoration": [{
                    "box-decoration": ["slice", "clone"]
                }],
                box: [{
                    box: ["border", "content"]
                }],
                display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                float: [{
                    float: ["right", "left", "none", "start", "end"]
                }],
                clear: [{
                    clear: ["left", "right", "both", "none", "start", "end"]
                }],
                isolation: ["isolate", "isolation-auto"],
                "object-fit": [{
                    object: ["contain", "cover", "fill", "none", "scale-down"]
                }],
                "object-position": [{
                    object: [...Y(), G]
                }],
                overflow: [{
                    overflow: A()
                }],
                "overflow-x": [{
                    "overflow-x": A()
                }],
                "overflow-y": [{
                    "overflow-y": A()
                }],
                overscroll: [{
                    overscroll: R()
                }],
                "overscroll-x": [{
                    "overscroll-x": R()
                }],
                "overscroll-y": [{
                    "overscroll-y": R()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: [y]
                }],
                "inset-x": [{
                    "inset-x": [y]
                }],
                "inset-y": [{
                    "inset-y": [y]
                }],
                start: [{
                    start: [y]
                }],
                end: [{
                    end: [y]
                }],
                top: [{
                    top: [y]
                }],
                right: [{
                    right: [y]
                }],
                bottom: [{
                    bottom: [y]
                }],
                left: [{
                    left: [y]
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: ["auto", ss, G]
                }],
                basis: [{
                    basis: B()
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["wrap", "wrap-reverse", "nowrap"]
                }],
                flex: [{
                    flex: ["1", "auto", "initial", "none", G]
                }],
                grow: [{
                    grow: j()
                }],
                shrink: [{
                    shrink: j()
                }],
                order: [{
                    order: ["first", "last", "none", ss, G]
                }],
                "grid-cols": [{
                    "grid-cols": [os]
                }],
                "col-start-end": [{
                    col: ["auto", {
                        span: ["full", ss, G]
                    }, G]
                }],
                "col-start": [{
                    "col-start": O()
                }],
                "col-end": [{
                    "col-end": O()
                }],
                "grid-rows": [{
                    "grid-rows": [os]
                }],
                "row-start-end": [{
                    row: ["auto", {
                        span: [ss, G]
                    }, G]
                }],
                "row-start": [{
                    "row-start": O()
                }],
                "row-end": [{
                    "row-end": O()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": ["auto", "min", "max", "fr", G]
                }],
                "auto-rows": [{
                    "auto-rows": ["auto", "min", "max", "fr", G]
                }],
                gap: [{
                    gap: [h]
                }],
                "gap-x": [{
                    "gap-x": [h]
                }],
                "gap-y": [{
                    "gap-y": [h]
                }],
                "justify-content": [{
                    justify: ["normal", ...P()]
                }],
                "justify-items": [{
                    "justify-items": ["start", "end", "center", "stretch"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", "start", "end", "center", "stretch"]
                }],
                "align-content": [{
                    content: ["normal", ...P(), "baseline"]
                }],
                "align-items": [{
                    items: ["start", "end", "center", "baseline", "stretch"]
                }],
                "align-self": [{
                    self: ["auto", "start", "end", "center", "stretch", "baseline"]
                }],
                "place-content": [{
                    "place-content": [...P(), "baseline"]
                }],
                "place-items": [{
                    "place-items": ["start", "end", "center", "baseline", "stretch"]
                }],
                "place-self": [{
                    "place-self": ["auto", "start", "end", "center", "stretch"]
                }],
                p: [{
                    p: [g]
                }],
                px: [{
                    px: [g]
                }],
                py: [{
                    py: [g]
                }],
                ps: [{
                    ps: [g]
                }],
                pe: [{
                    pe: [g]
                }],
                pt: [{
                    pt: [g]
                }],
                pr: [{
                    pr: [g]
                }],
                pb: [{
                    pb: [g]
                }],
                pl: [{
                    pl: [g]
                }],
                m: [{
                    m: [b]
                }],
                mx: [{
                    mx: [b]
                }],
                my: [{
                    my: [b]
                }],
                ms: [{
                    ms: [b]
                }],
                me: [{
                    me: [b]
                }],
                mt: [{
                    mt: [b]
                }],
                mr: [{
                    mr: [b]
                }],
                mb: [{
                    mb: [b]
                }],
                ml: [{
                    ml: [b]
                }],
                "space-x": [{
                    "space-x": [E]
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": [E]
                }],
                "space-y-reverse": ["space-y-reverse"],
                w: [{
                    w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", G, t]
                }],
                "min-w": [{
                    "min-w": [G, t, "min", "max", "fit"]
                }],
                "max-w": [{
                    "max-w": [G, t, "none", "full", "min", "max", "fit", "prose", {
                        screen: [Rn]
                    }, Rn]
                }],
                h: [{
                    h: [G, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "min-h": [{
                    "min-h": [G, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "max-h": [{
                    "max-h": [G, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                size: [{
                    size: [G, t, "auto", "min", "max", "fit"]
                }],
                "font-size": [{
                    text: ["base", Rn, jn]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", hu]
                }],
                "font-family": [{
                    font: [os]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                tracking: [{
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", G]
                }],
                "line-clamp": [{
                    "line-clamp": ["none", yi, hu]
                }],
                leading: [{
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose", on, G]
                }],
                "list-image": [{
                    "list-image": ["none", G]
                }],
                "list-style-type": [{
                    list: ["none", "disc", "decimal", G]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "placeholder-color": [{
                    placeholder: [e]
                }],
                "placeholder-opacity": [{
                    "placeholder-opacity": [m]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "text-color": [{
                    text: [e]
                }],
                "text-opacity": [{
                    "text-opacity": [m]
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...U(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: ["auto", "from-font", on, jn]
                }],
                "underline-offset": [{
                    "underline-offset": ["auto", on, G]
                }],
                "text-decoration-color": [{
                    decoration: [e]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: V()
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", G]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", G]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-opacity": [{
                    "bg-opacity": [m]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: [...Y(), B2]
                }],
                "bg-repeat": [{
                    bg: ["no-repeat", {
                        repeat: ["", "x", "y", "round", "space"]
                    }]
                }],
                "bg-size": [{
                    bg: ["auto", "cover", "contain", z2]
                }],
                "bg-image": [{
                    bg: ["none", {
                        "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, U2]
                }],
                "bg-color": [{
                    bg: [e]
                }],
                "gradient-from-pos": [{
                    from: [w]
                }],
                "gradient-via-pos": [{
                    via: [w]
                }],
                "gradient-to-pos": [{
                    to: [w]
                }],
                "gradient-from": [{
                    from: [p]
                }],
                "gradient-via": [{
                    via: [p]
                }],
                "gradient-to": [{
                    to: [p]
                }],
                rounded: [{
                    rounded: [s]
                }],
                "rounded-s": [{
                    "rounded-s": [s]
                }],
                "rounded-e": [{
                    "rounded-e": [s]
                }],
                "rounded-t": [{
                    "rounded-t": [s]
                }],
                "rounded-r": [{
                    "rounded-r": [s]
                }],
                "rounded-b": [{
                    "rounded-b": [s]
                }],
                "rounded-l": [{
                    "rounded-l": [s]
                }],
                "rounded-ss": [{
                    "rounded-ss": [s]
                }],
                "rounded-se": [{
                    "rounded-se": [s]
                }],
                "rounded-ee": [{
                    "rounded-ee": [s]
                }],
                "rounded-es": [{
                    "rounded-es": [s]
                }],
                "rounded-tl": [{
                    "rounded-tl": [s]
                }],
                "rounded-tr": [{
                    "rounded-tr": [s]
                }],
                "rounded-br": [{
                    "rounded-br": [s]
                }],
                "rounded-bl": [{
                    "rounded-bl": [s]
                }],
                "border-w": [{
                    border: [a]
                }],
                "border-w-x": [{
                    "border-x": [a]
                }],
                "border-w-y": [{
                    "border-y": [a]
                }],
                "border-w-s": [{
                    "border-s": [a]
                }],
                "border-w-e": [{
                    "border-e": [a]
                }],
                "border-w-t": [{
                    "border-t": [a]
                }],
                "border-w-r": [{
                    "border-r": [a]
                }],
                "border-w-b": [{
                    "border-b": [a]
                }],
                "border-w-l": [{
                    "border-l": [a]
                }],
                "border-opacity": [{
                    "border-opacity": [m]
                }],
                "border-style": [{
                    border: [...U(), "hidden"]
                }],
                "divide-x": [{
                    "divide-x": [a]
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": [a]
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "divide-opacity": [{
                    "divide-opacity": [m]
                }],
                "divide-style": [{
                    divide: U()
                }],
                "border-color": [{
                    border: [i]
                }],
                "border-color-x": [{
                    "border-x": [i]
                }],
                "border-color-y": [{
                    "border-y": [i]
                }],
                "border-color-s": [{
                    "border-s": [i]
                }],
                "border-color-e": [{
                    "border-e": [i]
                }],
                "border-color-t": [{
                    "border-t": [i]
                }],
                "border-color-r": [{
                    "border-r": [i]
                }],
                "border-color-b": [{
                    "border-b": [i]
                }],
                "border-color-l": [{
                    "border-l": [i]
                }],
                "divide-color": [{
                    divide: [i]
                }],
                "outline-style": [{
                    outline: ["", ...U()]
                }],
                "outline-offset": [{
                    "outline-offset": [on, G]
                }],
                "outline-w": [{
                    outline: [on, jn]
                }],
                "outline-color": [{
                    outline: [e]
                }],
                "ring-w": [{
                    ring: Q()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: [e]
                }],
                "ring-opacity": [{
                    "ring-opacity": [m]
                }],
                "ring-offset-w": [{
                    "ring-offset": [on, jn]
                }],
                "ring-offset-color": [{
                    "ring-offset": [e]
                }],
                shadow: [{
                    shadow: ["", "inner", "none", Rn, W2]
                }],
                "shadow-color": [{
                    shadow: [os]
                }],
                opacity: [{
                    opacity: [m]
                }],
                "mix-blend": [{
                    "mix-blend": [...z(), "plus-lighter", "plus-darker"]
                }],
                "bg-blend": [{
                    "bg-blend": z()
                }],
                filter: [{
                    filter: ["", "none"]
                }],
                blur: [{
                    blur: [n]
                }],
                brightness: [{
                    brightness: [r]
                }],
                contrast: [{
                    contrast: [l]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", Rn, G]
                }],
                grayscale: [{
                    grayscale: [u]
                }],
                "hue-rotate": [{
                    "hue-rotate": [c]
                }],
                invert: [{
                    invert: [d]
                }],
                saturate: [{
                    saturate: [v]
                }],
                sepia: [{
                    sepia: [C]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none"]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": [n]
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [r]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [l]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [u]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [c]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [d]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [m]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [v]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [C]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": [o]
                }],
                "border-spacing-x": [{
                    "border-spacing-x": [o]
                }],
                "border-spacing-y": [{
                    "border-spacing-y": [o]
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", G]
                }],
                duration: [{
                    duration: W()
                }],
                ease: [{
                    ease: ["linear", "in", "out", "in-out", G]
                }],
                delay: [{
                    delay: W()
                }],
                animate: [{
                    animate: ["none", "spin", "ping", "pulse", "bounce", G]
                }],
                transform: [{
                    transform: ["", "gpu", "none"]
                }],
                scale: [{
                    scale: [S]
                }],
                "scale-x": [{
                    "scale-x": [S]
                }],
                "scale-y": [{
                    "scale-y": [S]
                }],
                rotate: [{
                    rotate: [ss, G]
                }],
                "translate-x": [{
                    "translate-x": [T]
                }],
                "translate-y": [{
                    "translate-y": [T]
                }],
                "skew-x": [{
                    "skew-x": [k]
                }],
                "skew-y": [{
                    "skew-y": [k]
                }],
                "transform-origin": [{
                    origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", G]
                }],
                accent: [{
                    accent: ["auto", e]
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", G]
                }],
                "caret-color": [{
                    caret: [e]
                }],
                "pointer-events": [{
                    "pointer-events": ["none", "auto"]
                }],
                resize: [{
                    resize: ["none", "y", "x", ""]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scroll-m": [{
                    "scroll-m": V()
                }],
                "scroll-mx": [{
                    "scroll-mx": V()
                }],
                "scroll-my": [{
                    "scroll-my": V()
                }],
                "scroll-ms": [{
                    "scroll-ms": V()
                }],
                "scroll-me": [{
                    "scroll-me": V()
                }],
                "scroll-mt": [{
                    "scroll-mt": V()
                }],
                "scroll-mr": [{
                    "scroll-mr": V()
                }],
                "scroll-mb": [{
                    "scroll-mb": V()
                }],
                "scroll-ml": [{
                    "scroll-ml": V()
                }],
                "scroll-p": [{
                    "scroll-p": V()
                }],
                "scroll-px": [{
                    "scroll-px": V()
                }],
                "scroll-py": [{
                    "scroll-py": V()
                }],
                "scroll-ps": [{
                    "scroll-ps": V()
                }],
                "scroll-pe": [{
                    "scroll-pe": V()
                }],
                "scroll-pt": [{
                    "scroll-pt": V()
                }],
                "scroll-pr": [{
                    "scroll-pr": V()
                }],
                "scroll-pb": [{
                    "scroll-pb": V()
                }],
                "scroll-pl": [{
                    "scroll-pl": V()
                }],
                "snap-align": [{
                    snap: ["start", "end", "center", "align-none"]
                }],
                "snap-stop": [{
                    snap: ["normal", "always"]
                }],
                "snap-type": [{
                    snap: ["none", "x", "y", "both"]
                }],
                "snap-strictness": [{
                    snap: ["mandatory", "proximity"]
                }],
                touch: [{
                    touch: ["auto", "none", "manipulation"]
                }],
                "touch-x": [{
                    "touch-pan": ["x", "left", "right"]
                }],
                "touch-y": [{
                    "touch-pan": ["y", "up", "down"]
                }],
                "touch-pz": ["touch-pinch-zoom"],
                select: [{
                    select: ["none", "text", "all", "auto"]
                }],
                "will-change": [{
                    "will-change": ["auto", "scroll", "contents", "transform", G]
                }],
                fill: [{
                    fill: [e, "none"]
                }],
                "stroke-w": [{
                    stroke: [on, jn, hu]
                }],
                stroke: [{
                    stroke: [e, "none"]
                }],
                sr: ["sr-only", "not-sr-only"],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                mx: ["mr", "ml"],
                my: ["mt", "mb"],
                size: ["w", "h"],
                "font-size": ["leading"],
                "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                "fvn-ordinal": ["fvn-normal"],
                "fvn-slashed-zero": ["fvn-normal"],
                "fvn-figure": ["fvn-normal"],
                "fvn-spacing": ["fvn-normal"],
                "fvn-fraction": ["fvn-normal"],
                "line-clamp": ["display", "overflow"],
                rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                "rounded-s": ["rounded-ss", "rounded-es"],
                "rounded-e": ["rounded-se", "rounded-ee"],
                "rounded-t": ["rounded-tl", "rounded-tr"],
                "rounded-r": ["rounded-tr", "rounded-br"],
                "rounded-b": ["rounded-br", "rounded-bl"],
                "rounded-l": ["rounded-tl", "rounded-bl"],
                "border-spacing": ["border-spacing-x", "border-spacing-y"],
                "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            }
        }
    },
    Y2 = R2(Q2);

function rn(...e) {
    return Y2(kv(e))
}
const X2 = e2,
    zv = x.forwardRef(({
        className: e,
        ...t
    }, n) => f.jsx(yv, {
        ref: n,
        className: rn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
        ...t
    }));
zv.displayName = yv.displayName;
const q2 = Ev("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
        variants: {
            variant: {
                default: "border bg-background text-foreground",
                destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }),
    Bv = x.forwardRef(({
        className: e,
        variant: t,
        ...n
    }, r) => f.jsx(vv, {
        ref: r,
        className: rn(q2({
            variant: t
        }), e),
        ...n
    }));
Bv.displayName = vv.displayName;
const Z2 = x.forwardRef(({
    className: e,
    ...t
}, n) => f.jsx(bv, {
    ref: n,
    className: rn("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
Z2.displayName = bv.displayName;
const $v = x.forwardRef(({
    className: e,
    ...t
}, n) => f.jsx(Sv, {
    ref: n,
    className: rn("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: f.jsx(mf, {
        className: "h-4 w-4"
    })
}));
$v.displayName = Sv.displayName;
const Uv = x.forwardRef(({
    className: e,
    ...t
}, n) => f.jsx(xv, {
    ref: n,
    className: rn("text-sm font-semibold", e),
    ...t
}));
Uv.displayName = xv.displayName;
const Wv = x.forwardRef(({
    className: e,
    ...t
}, n) => f.jsx(wv, {
    ref: n,
    className: rn("text-sm opacity-90", e),
    ...t
}));
Wv.displayName = wv.displayName;

function J2() {
    const {
        toasts: e
    } = X0();
    return f.jsxs(X2, {
        children: [e.map(function({
            id: t,
            title: n,
            description: r,
            action: i,
            ...s
        }) {
            return f.jsxs(Bv, { ...s,
                children: [f.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && f.jsx(Uv, {
                        children: n
                    }), r && f.jsx(Wv, {
                        children: r
                    })]
                }), i, f.jsx($v, {})]
            }, t)
        }), f.jsx(zv, {})]
    })
}
var Mp = ["light", "dark"],
    ek = "(prefers-color-scheme: dark)",
    tk = x.createContext(void 0),
    nk = {
        setTheme: e => {},
        themes: []
    },
    rk = () => {
        var e;
        return (e = x.useContext(tk)) != null ? e : nk
    };
x.memo(({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: r,
    enableColorScheme: i,
    defaultTheme: s,
    value: o,
    attrs: a,
    nonce: l
}) => {
    let u = s === "system",
        c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(w=>`'${w}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`,
        d = i ? Mp.includes(s) && s ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${s}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : "",
        h = (w, y = !1, b = !0) => {
            let m = o ? o[w] : w,
                g = y ? w + "|| ''" : `'${m}'`,
                v = "";
            return i && b && !y && Mp.includes(w) && (v += `d.style.colorScheme = '${w}';`), n === "class" ? y || m ? v += `c.add(${g})` : v += "null" : m && (v += `d[s](n,${g})`), v
        },
        p = e ? `!function(){${c}${h(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${ek}',m=window.matchMedia(t);if(m.media!==t||m.matches){${h("dark")}}else{${h("light")}}}else if(e){${o?`var x=${JSON.stringify(o)};`:""}${h(o?"x[e]":"e",!0)}}${u?"":"else{"+h(s,!1,!1)+"}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${o?`var x=${JSON.stringify(o)};`:""}${h(o?"x[e]":"e",!0)}}else{${h(s,!1,!1)};}${d}}catch(t){}}();`;
    return x.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: p
        }
    })
});
var ik = e => {
        switch (e) {
            case "success":
                return ak;
            case "info":
                return uk;
            case "warning":
                return lk;
            case "error":
                return ck;
            default:
                return null
        }
    },
    sk = Array(12).fill(0),
    ok = ({
        visible: e,
        className: t
    }) => D.createElement("div", {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e
    }, D.createElement("div", {
        className: "sonner-spinner"
    }, sk.map((n, r) => D.createElement("div", {
        className: "sonner-loading-bar",
        key: `spinner-bar-${r}`
    })))),
    ak = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd"
    })),
    lk = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd"
    })),
    uk = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd"
    })),
    ck = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd"
    })),
    dk = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, D.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), D.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    })),
    fk = () => {
        let [e, t] = D.useState(document.hidden);
        return D.useEffect(() => {
            let n = () => {
                t(document.hidden)
            };
            return document.addEventListener("visibilitychange", n), () => window.removeEventListener("visibilitychange", n)
        }, []), e
    },
    Ac = 1,
    hk = class {
        constructor() {
            this.subscribe = e => (this.subscribers.push(e), () => {
                let t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1)
            }), this.publish = e => {
                this.subscribers.forEach(t => t(e))
            }, this.addToast = e => {
                this.publish(e), this.toasts = [...this.toasts, e]
            }, this.create = e => {
                var t;
                let {
                    message: n,
                    ...r
                } = e, i = typeof(e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : Ac++, s = this.toasts.find(a => a.id === i), o = e.dismissible === void 0 ? !0 : e.dismissible;
                return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i), s ? this.toasts = this.toasts.map(a => a.id === i ? (this.publish({ ...a,
                    ...e,
                    id: i,
                    title: n
                }), { ...a,
                    ...e,
                    id: i,
                    dismissible: o,
                    title: n
                }) : a) : this.addToast({
                    title: n,
                    ...r,
                    dismissible: o,
                    id: i
                }), i
            }, this.dismiss = e => (this.dismissedToasts.add(e), e || this.toasts.forEach(t => {
                this.subscribers.forEach(n => n({
                    id: t.id,
                    dismiss: !0
                }))
            }), this.subscribers.forEach(t => t({
                id: e,
                dismiss: !0
            })), e), this.message = (e, t) => this.create({ ...t,
                message: e
            }), this.error = (e, t) => this.create({ ...t,
                message: e,
                type: "error"
            }), this.success = (e, t) => this.create({ ...t,
                type: "success",
                message: e
            }), this.info = (e, t) => this.create({ ...t,
                type: "info",
                message: e
            }), this.warning = (e, t) => this.create({ ...t,
                type: "warning",
                message: e
            }), this.loading = (e, t) => this.create({ ...t,
                type: "loading",
                message: e
            }), this.promise = (e, t) => {
                if (!t) return;
                let n;
                t.loading !== void 0 && (n = this.create({ ...t,
                    promise: e,
                    type: "loading",
                    message: t.loading,
                    description: typeof t.description != "function" ? t.description : void 0
                }));
                let r = e instanceof Promise ? e : e(),
                    i = n !== void 0,
                    s, o = r.then(async l => {
                        if (s = ["resolve", l], D.isValidElement(l)) i = !1, this.create({
                            id: n,
                            type: "default",
                            message: l
                        });
                        else if (mk(l) && !l.ok) {
                            i = !1;
                            let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error,
                                c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                            this.create({
                                id: n,
                                type: "error",
                                message: u,
                                description: c
                            })
                        } else if (t.success !== void 0) {
                            i = !1;
                            let u = typeof t.success == "function" ? await t.success(l) : t.success,
                                c = typeof t.description == "function" ? await t.description(l) : t.description;
                            this.create({
                                id: n,
                                type: "success",
                                message: u,
                                description: c
                            })
                        }
                    }).catch(async l => {
                        if (s = ["reject", l], t.error !== void 0) {
                            i = !1;
                            let u = typeof t.error == "function" ? await t.error(l) : t.error,
                                c = typeof t.description == "function" ? await t.description(l) : t.description;
                            this.create({
                                id: n,
                                type: "error",
                                message: u,
                                description: c
                            })
                        }
                    }).finally(() => {
                        var l;
                        i && (this.dismiss(n), n = void 0), (l = t.finally) == null || l.call(t)
                    }),
                    a = () => new Promise((l, u) => o.then(() => s[0] === "reject" ? u(s[1]) : l(s[1])).catch(u));
                return typeof n != "string" && typeof n != "number" ? {
                    unwrap: a
                } : Object.assign(n, {
                    unwrap: a
                })
            }, this.custom = (e, t) => {
                let n = (t == null ? void 0 : t.id) || Ac++;
                return this.create({
                    jsx: e(n),
                    id: n,
                    ...t
                }), n
            }, this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set
        }
    },
    Ye = new hk,
    pk = (e, t) => {
        let n = (t == null ? void 0 : t.id) || Ac++;
        return Ye.addToast({
            title: e,
            ...t,
            id: n
        }), n
    },
    mk = e => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number",
    gk = pk,
    yk = () => Ye.toasts,
    vk = () => Ye.getActiveToasts();
Object.assign(gk, {
    success: Ye.success,
    info: Ye.info,
    warning: Ye.warning,
    error: Ye.error,
    custom: Ye.custom,
    message: Ye.message,
    promise: Ye.promise,
    dismiss: Ye.dismiss,
    loading: Ye.loading
}, {
    getHistory: yk,
    getToasts: vk
});

function xk(e, {
    insertAt: t
} = {}) {
    if (typeof document > "u") return;
    let n = document.head || document.getElementsByTagName("head")[0],
        r = document.createElement("style");
    r.type = "text/css", t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r), r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
xk(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);

function zo(e) {
    return e.label !== void 0
}
var wk = 3,
    bk = "32px",
    Sk = "16px",
    Dp = 4e3,
    Ck = 356,
    kk = 14,
    Ek = 20,
    Tk = 200;

function Pt(...e) {
    return e.filter(Boolean).join(" ")
}

function Pk(e) {
    let [t, n] = e.split("-"), r = [];
    return t && r.push(t), n && r.push(n), r
}
var Nk = e => {
    var t, n, r, i, s, o, a, l, u, c, d;
    let {
        invert: h,
        toast: p,
        unstyled: w,
        interacting: y,
        setHeights: b,
        visibleToasts: m,
        heights: g,
        index: v,
        toasts: S,
        expanded: C,
        removeToast: k,
        defaultRichColors: E,
        closeButton: T,
        style: R,
        cancelButtonStyle: A,
        actionButtonStyle: B,
        className: V = "",
        descriptionClassName: Q = "",
        duration: O,
        position: Y,
        gap: U,
        loadingIcon: z,
        expandByDefault: P,
        classNames: j,
        icons: I,
        closeButtonAriaLabel: W = "Close toast",
        pauseWhenPageIsHidden: $
    } = e, [X, Z] = D.useState(null), [we, De] = D.useState(null), [ne, Br] = D.useState(!1), [Sn, fr] = D.useState(!1), [Cn, $r] = D.useState(!1), [kn, yo] = D.useState(!1), [Dl, vo] = D.useState(!1), [Ll, Yi] = D.useState(0), [Ur, oh] = D.useState(0), Xi = D.useRef(p.duration || O || Dp), ah = D.useRef(null), hr = D.useRef(null), Sw = v === 0, Cw = v + 1 <= m, ft = p.type, Wr = p.dismissible !== !1, kw = p.className || "", Ew = p.descriptionClassName || "", xo = D.useMemo(() => g.findIndex(H => H.toastId === p.id) || 0, [g, p.id]), Tw = D.useMemo(() => {
        var H;
        return (H = p.closeButton) != null ? H : T
    }, [p.closeButton, T]), lh = D.useMemo(() => p.duration || O || Dp, [p.duration, O]), Ol = D.useRef(0), Hr = D.useRef(0), uh = D.useRef(0), Kr = D.useRef(null), [Pw, Nw] = Y.split("-"), ch = D.useMemo(() => g.reduce((H, ie, ce) => ce >= xo ? H : H + ie.height, 0), [g, xo]), dh = fk(), jw = p.invert || h, Il = ft === "loading";
    Hr.current = D.useMemo(() => xo * U + ch, [xo, ch]), D.useEffect(() => {
        Xi.current = lh
    }, [lh]), D.useEffect(() => {
        Br(!0)
    }, []), D.useEffect(() => {
        let H = hr.current;
        if (H) {
            let ie = H.getBoundingClientRect().height;
            return oh(ie), b(ce => [{
                toastId: p.id,
                height: ie,
                position: p.position
            }, ...ce]), () => b(ce => ce.filter(Ct => Ct.toastId !== p.id))
        }
    }, [b, p.id]), D.useLayoutEffect(() => {
        if (!ne) return;
        let H = hr.current,
            ie = H.style.height;
        H.style.height = "auto";
        let ce = H.getBoundingClientRect().height;
        H.style.height = ie, oh(ce), b(Ct => Ct.find(kt => kt.toastId === p.id) ? Ct.map(kt => kt.toastId === p.id ? { ...kt,
            height: ce
        } : kt) : [{
            toastId: p.id,
            height: ce,
            position: p.position
        }, ...Ct])
    }, [ne, p.title, p.description, b, p.id]);
    let En = D.useCallback(() => {
        fr(!0), Yi(Hr.current), b(H => H.filter(ie => ie.toastId !== p.id)), setTimeout(() => {
            k(p)
        }, Tk)
    }, [p, k, b, Hr]);
    D.useEffect(() => {
        if (p.promise && ft === "loading" || p.duration === 1 / 0 || p.type === "loading") return;
        let H;
        return C || y || $ && dh ? (() => {
            if (uh.current < Ol.current) {
                let ie = new Date().getTime() - Ol.current;
                Xi.current = Xi.current - ie
            }
            uh.current = new Date().getTime()
        })() : Xi.current !== 1 / 0 && (Ol.current = new Date().getTime(), H = setTimeout(() => {
            var ie;
            (ie = p.onAutoClose) == null || ie.call(p, p), En()
        }, Xi.current)), () => clearTimeout(H)
    }, [C, y, p, ft, $, dh, En]), D.useEffect(() => {
        p.delete && En()
    }, [En, p.delete]);

    function Rw() {
        var H, ie, ce;
        return I != null && I.loading ? D.createElement("div", {
            className: Pt(j == null ? void 0 : j.loader, (H = p == null ? void 0 : p.classNames) == null ? void 0 : H.loader, "sonner-loader"),
            "data-visible": ft === "loading"
        }, I.loading) : z ? D.createElement("div", {
            className: Pt(j == null ? void 0 : j.loader, (ie = p == null ? void 0 : p.classNames) == null ? void 0 : ie.loader, "sonner-loader"),
            "data-visible": ft === "loading"
        }, z) : D.createElement(ok, {
            className: Pt(j == null ? void 0 : j.loader, (ce = p == null ? void 0 : p.classNames) == null ? void 0 : ce.loader),
            visible: ft === "loading"
        })
    }
    return D.createElement("li", {
        tabIndex: 0,
        ref: hr,
        className: Pt(V, kw, j == null ? void 0 : j.toast, (t = p == null ? void 0 : p.classNames) == null ? void 0 : t.toast, j == null ? void 0 : j.default, j == null ? void 0 : j[ft], (n = p == null ? void 0 : p.classNames) == null ? void 0 : n[ft]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = p.richColors) != null ? r : E,
        "data-styled": !(p.jsx || p.unstyled || w),
        "data-mounted": ne,
        "data-promise": !!p.promise,
        "data-swiped": Dl,
        "data-removed": Sn,
        "data-visible": Cw,
        "data-y-position": Pw,
        "data-x-position": Nw,
        "data-index": v,
        "data-front": Sw,
        "data-swiping": Cn,
        "data-dismissible": Wr,
        "data-type": ft,
        "data-invert": jw,
        "data-swipe-out": kn,
        "data-swipe-direction": we,
        "data-expanded": !!(C || P && ne),
        style: {
            "--index": v,
            "--toasts-before": v,
            "--z-index": S.length - v,
            "--offset": `${Sn?Ll:Hr.current}px`,
            "--initial-height": P ? "auto" : `${Ur}px`,
            ...R,
            ...p.style
        },
        onDragEnd: () => {
            $r(!1), Z(null), Kr.current = null
        },
        onPointerDown: H => {
            Il || !Wr || (ah.current = new Date, Yi(Hr.current), H.target.setPointerCapture(H.pointerId), H.target.tagName !== "BUTTON" && ($r(!0), Kr.current = {
                x: H.clientX,
                y: H.clientY
            }))
        },
        onPointerUp: () => {
            var H, ie, ce, Ct;
            if (kn || !Wr) return;
            Kr.current = null;
            let kt = Number(((H = hr.current) == null ? void 0 : H.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0),
                Tn = Number(((ie = hr.current) == null ? void 0 : ie.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0),
                pr = new Date().getTime() - ((ce = ah.current) == null ? void 0 : ce.getTime()),
                Et = X === "x" ? kt : Tn,
                Pn = Math.abs(Et) / pr;
            if (Math.abs(Et) >= Ek || Pn > .11) {
                Yi(Hr.current), (Ct = p.onDismiss) == null || Ct.call(p, p), De(X === "x" ? kt > 0 ? "right" : "left" : Tn > 0 ? "down" : "up"), En(), yo(!0), vo(!1);
                return
            }
            $r(!1), Z(null)
        },
        onPointerMove: H => {
            var ie, ce, Ct, kt;
            if (!Kr.current || !Wr || ((ie = window.getSelection()) == null ? void 0 : ie.toString().length) > 0) return;
            let Tn = H.clientY - Kr.current.y,
                pr = H.clientX - Kr.current.x,
                Et = (ce = e.swipeDirections) != null ? ce : Pk(Y);
            !X && (Math.abs(pr) > 1 || Math.abs(Tn) > 1) && Z(Math.abs(pr) > Math.abs(Tn) ? "x" : "y");
            let Pn = {
                x: 0,
                y: 0
            };
            X === "y" ? (Et.includes("top") || Et.includes("bottom")) && (Et.includes("top") && Tn < 0 || Et.includes("bottom") && Tn > 0) && (Pn.y = Tn) : X === "x" && (Et.includes("left") || Et.includes("right")) && (Et.includes("left") && pr < 0 || Et.includes("right") && pr > 0) && (Pn.x = pr), (Math.abs(Pn.x) > 0 || Math.abs(Pn.y) > 0) && vo(!0), (Ct = hr.current) == null || Ct.style.setProperty("--swipe-amount-x", `${Pn.x}px`), (kt = hr.current) == null || kt.style.setProperty("--swipe-amount-y", `${Pn.y}px`)
        }
    }, Tw && !p.jsx ? D.createElement("button", {
        "aria-label": W,
        "data-disabled": Il,
        "data-close-button": !0,
        onClick: Il || !Wr ? () => {} : () => {
            var H;
            En(), (H = p.onDismiss) == null || H.call(p, p)
        },
        className: Pt(j == null ? void 0 : j.closeButton, (i = p == null ? void 0 : p.classNames) == null ? void 0 : i.closeButton)
    }, (s = I == null ? void 0 : I.close) != null ? s : dk) : null, p.jsx || x.isValidElement(p.title) ? p.jsx ? p.jsx : typeof p.title == "function" ? p.title() : p.title : D.createElement(D.Fragment, null, ft || p.icon || p.promise ? D.createElement("div", {
        "data-icon": "",
        className: Pt(j == null ? void 0 : j.icon, (o = p == null ? void 0 : p.classNames) == null ? void 0 : o.icon)
    }, p.promise || p.type === "loading" && !p.icon ? p.icon || Rw() : null, p.type !== "loading" ? p.icon || (I == null ? void 0 : I[ft]) || ik(ft) : null) : null, D.createElement("div", {
        "data-content": "",
        className: Pt(j == null ? void 0 : j.content, (a = p == null ? void 0 : p.classNames) == null ? void 0 : a.content)
    }, D.createElement("div", {
        "data-title": "",
        className: Pt(j == null ? void 0 : j.title, (l = p == null ? void 0 : p.classNames) == null ? void 0 : l.title)
    }, typeof p.title == "function" ? p.title() : p.title), p.description ? D.createElement("div", {
        "data-description": "",
        className: Pt(Q, Ew, j == null ? void 0 : j.description, (u = p == null ? void 0 : p.classNames) == null ? void 0 : u.description)
    }, typeof p.description == "function" ? p.description() : p.description) : null), x.isValidElement(p.cancel) ? p.cancel : p.cancel && zo(p.cancel) ? D.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: p.cancelButtonStyle || A,
        onClick: H => {
            var ie, ce;
            zo(p.cancel) && Wr && ((ce = (ie = p.cancel).onClick) == null || ce.call(ie, H), En())
        },
        className: Pt(j == null ? void 0 : j.cancelButton, (c = p == null ? void 0 : p.classNames) == null ? void 0 : c.cancelButton)
    }, p.cancel.label) : null, x.isValidElement(p.action) ? p.action : p.action && zo(p.action) ? D.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: p.actionButtonStyle || B,
        onClick: H => {
            var ie, ce;
            zo(p.action) && ((ce = (ie = p.action).onClick) == null || ce.call(ie, H), !H.defaultPrevented && En())
        },
        className: Pt(j == null ? void 0 : j.actionButton, (d = p == null ? void 0 : p.classNames) == null ? void 0 : d.actionButton)
    }, p.action.label) : null))
};

function Lp() {
    if (typeof window > "u" || typeof document > "u") return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}

function jk(e, t) {
    let n = {};
    return [e, t].forEach((r, i) => {
        let s = i === 1,
            o = s ? "--mobile-offset" : "--offset",
            a = s ? Sk : bk;

        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${o}-${c}`] = typeof u == "number" ? `${u}px` : u
            })
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${o}-${u}`] = a : n[`${o}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }) : l(a)
    }), n
}
var Rk = x.forwardRef(function(e, t) {
    let {
        invert: n,
        position: r = "bottom-right",
        hotkey: i = ["altKey", "KeyT"],
        expand: s,
        closeButton: o,
        className: a,
        offset: l,
        mobileOffset: u,
        theme: c = "light",
        richColors: d,
        duration: h,
        style: p,
        visibleToasts: w = wk,
        toastOptions: y,
        dir: b = Lp(),
        gap: m = kk,
        loadingIcon: g,
        icons: v,
        containerAriaLabel: S = "Notifications",
        pauseWhenPageIsHidden: C
    } = e, [k, E] = D.useState([]), T = D.useMemo(() => Array.from(new Set([r].concat(k.filter($ => $.position).map($ => $.position)))), [k, r]), [R, A] = D.useState([]), [B, V] = D.useState(!1), [Q, O] = D.useState(!1), [Y, U] = D.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), z = D.useRef(null), P = i.join("+").replace(/Key/g, "").replace(/Digit/g, ""), j = D.useRef(null), I = D.useRef(!1), W = D.useCallback($ => {
        E(X => {
            var Z;
            return (Z = X.find(we => we.id === $.id)) != null && Z.delete || Ye.dismiss($.id), X.filter(({
                id: we
            }) => we !== $.id)
        })
    }, []);
    return D.useEffect(() => Ye.subscribe($ => {
        if ($.dismiss) {
            E(X => X.map(Z => Z.id === $.id ? { ...Z,
                delete: !0
            } : Z));
            return
        }
        setTimeout(() => {
            Q0.flushSync(() => {
                E(X => {
                    let Z = X.findIndex(we => we.id === $.id);
                    return Z !== -1 ? [...X.slice(0, Z), { ...X[Z],
                        ...$
                    }, ...X.slice(Z + 1)] : [$, ...X]
                })
            })
        })
    }), []), D.useEffect(() => {
        if (c !== "system") {
            U(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? U("dark") : U("light")), typeof window > "u") return;
        let $ = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            $.addEventListener("change", ({
                matches: X
            }) => {
                U(X ? "dark" : "light")
            })
        } catch {
            $.addListener(({
                matches: Z
            }) => {
                try {
                    U(Z ? "dark" : "light")
                } catch (we) {
                    console.error(we)
                }
            })
        }
    }, [c]), D.useEffect(() => {
        k.length <= 1 && V(!1)
    }, [k]), D.useEffect(() => {
        let $ = X => {
            var Z, we;
            i.every(De => X[De] || X.code === De) && (V(!0), (Z = z.current) == null || Z.focus()), X.code === "Escape" && (document.activeElement === z.current || (we = z.current) != null && we.contains(document.activeElement)) && V(!1)
        };
        return document.addEventListener("keydown", $), () => document.removeEventListener("keydown", $)
    }, [i]), D.useEffect(() => {
        if (z.current) return () => {
            j.current && (j.current.focus({
                preventScroll: !0
            }), j.current = null, I.current = !1)
        }
    }, [z.current]), D.createElement("section", {
        ref: t,
        "aria-label": `${S} ${P}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, T.map(($, X) => {
        var Z;
        let [we, De] = $.split("-");
        return k.length ? D.createElement("ol", {
            key: $,
            dir: b === "auto" ? Lp() : b,
            tabIndex: -1,
            ref: z,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": Y,
            "data-y-position": we,
            "data-lifted": B && k.length > 1 && !s,
            "data-x-position": De,
            style: {
                "--front-toast-height": `${((Z=R[0])==null?void 0:Z.height)||0}px`,
                "--width": `${Ck}px`,
                "--gap": `${m}px`,
                ...p,
                ...jk(l, u)
            },
            onBlur: ne => {
                I.current && !ne.currentTarget.contains(ne.relatedTarget) && (I.current = !1, j.current && (j.current.focus({
                    preventScroll: !0
                }), j.current = null))
            },
            onFocus: ne => {
                ne.target instanceof HTMLElement && ne.target.dataset.dismissible === "false" || I.current || (I.current = !0, j.current = ne.relatedTarget)
            },
            onMouseEnter: () => V(!0),
            onMouseMove: () => V(!0),
            onMouseLeave: () => {
                Q || V(!1)
            },
            onDragEnd: () => V(!1),
            onPointerDown: ne => {
                ne.target instanceof HTMLElement && ne.target.dataset.dismissible === "false" || O(!0)
            },
            onPointerUp: () => O(!1)
        }, k.filter(ne => !ne.position && X === 0 || ne.position === $).map((ne, Br) => {
            var Sn, fr;
            return D.createElement(Nk, {
                key: ne.id,
                icons: v,
                index: Br,
                toast: ne,
                defaultRichColors: d,
                duration: (Sn = y == null ? void 0 : y.duration) != null ? Sn : h,
                className: y == null ? void 0 : y.className,
                descriptionClassName: y == null ? void 0 : y.descriptionClassName,
                invert: n,
                visibleToasts: w,
                closeButton: (fr = y == null ? void 0 : y.closeButton) != null ? fr : o,
                interacting: Q,
                position: $,
                style: y == null ? void 0 : y.style,
                unstyled: y == null ? void 0 : y.unstyled,
                classNames: y == null ? void 0 : y.classNames,
                cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                removeToast: W,
                toasts: k.filter(Cn => Cn.position == ne.position),
                heights: R.filter(Cn => Cn.position == ne.position),
                setHeights: A,
                expandByDefault: s,
                gap: m,
                loadingIcon: g,
                expanded: B,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        })) : null
    }))
});
const Ak = ({ ...e
    }) => {
        const {
            theme: t = "system"
        } = rk();
        return f.jsx(Rk, {
            theme: t,
            className: "toaster group",
            toastOptions: {
                classNames: {
                    toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                    description: "group-[.toast]:text-muted-foreground",
                    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
                }
            },
            ...e
        })
    },
    Mk = ["top", "right", "bottom", "left"],
    ir = Math.min,
    it = Math.max,
    Fa = Math.round,
    Bo = Math.floor,
    Zt = e => ({
        x: e,
        y: e
    }),
    Dk = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
    },
    Lk = {
        start: "end",
        end: "start"
    };

function Mc(e, t, n) {
    return it(e, ir(t, n))
}

function vn(e, t) {
    return typeof e == "function" ? e(t) : e
}

function xn(e) {
    return e.split("-")[0]
}

function Wi(e) {
    return e.split("-")[1]
}

function yf(e) {
    return e === "x" ? "y" : "x"
}

function vf(e) {
    return e === "y" ? "height" : "width"
}
const Ok = new Set(["top", "bottom"]);

function Yt(e) {
    return Ok.has(xn(e)) ? "y" : "x"
}

function xf(e) {
    return yf(Yt(e))
}

function Ik(e, t, n) {
    n === void 0 && (n = !1);
    const r = Wi(e),
        i = xf(e),
        s = vf(i);
    let o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[s] > t.floating[s] && (o = _a(o)), [o, _a(o)]
}

function Vk(e) {
    const t = _a(e);
    return [Dc(e), t, Dc(t)]
}

function Dc(e) {
    return e.replace(/start|end/g, t => Lk[t])
}
const Op = ["left", "right"],
    Ip = ["right", "left"],
    Fk = ["top", "bottom"],
    _k = ["bottom", "top"];

function zk(e, t, n) {
    switch (e) {
        case "top":
        case "bottom":
            return n ? t ? Ip : Op : t ? Op : Ip;
        case "left":
        case "right":
            return t ? Fk : _k;
        default:
            return []
    }
}

function Bk(e, t, n, r) {
    const i = Wi(e);
    let s = zk(xn(e), n === "start", r);
    return i && (s = s.map(o => o + "-" + i), t && (s = s.concat(s.map(Dc)))), s
}

function _a(e) {
    return e.replace(/left|right|bottom|top/g, t => Dk[t])
}

function $k(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function Hv(e) {
    return typeof e != "number" ? $k(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}

function za(e) {
    const {
        x: t,
        y: n,
        width: r,
        height: i
    } = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n
    }
}

function Vp(e, t, n) {
    let {
        reference: r,
        floating: i
    } = e;
    const s = Yt(t),
        o = xf(t),
        a = vf(o),
        l = xn(t),
        u = s === "y",
        c = r.x + r.width / 2 - i.width / 2,
        d = r.y + r.height / 2 - i.height / 2,
        h = r[a] / 2 - i[a] / 2;
    let p;
    switch (l) {
        case "top":
            p = {
                x: c,
                y: r.y - i.height
            };
            break;
        case "bottom":
            p = {
                x: c,
                y: r.y + r.height
            };
            break;
        case "right":
            p = {
                x: r.x + r.width,
                y: d
            };
            break;
        case "left":
            p = {
                x: r.x - i.width,
                y: d
            };
            break;
        default:
            p = {
                x: r.x,
                y: r.y
            }
    }
    switch (Wi(t)) {
        case "start":
            p[o] -= h * (n && u ? -1 : 1);
            break;
        case "end":
            p[o] += h * (n && u ? -1 : 1);
            break
    }
    return p
}
const Uk = async (e, t, n) => {
    const {
        placement: r = "bottom",
        strategy: i = "absolute",
        middleware: s = [],
        platform: o
    } = n, a = s.filter(Boolean), l = await (o.isRTL == null ? void 0 : o.isRTL(t));
    let u = await o.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }),
        {
            x: c,
            y: d
        } = Vp(u, r, l),
        h = r,
        p = {},
        w = 0;
    for (let y = 0; y < a.length; y++) {
        const {
            name: b,
            fn: m
        } = a[y], {
            x: g,
            y: v,
            data: S,
            reset: C
        } = await m({
            x: c,
            y: d,
            initialPlacement: r,
            placement: h,
            strategy: i,
            middlewareData: p,
            rects: u,
            platform: o,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = g ? ? c, d = v ? ? d, p = { ...p,
            [b]: { ...p[b],
                ...S
            }
        }, C && w <= 50 && (w++, typeof C == "object" && (C.placement && (h = C.placement), C.rects && (u = C.rects === !0 ? await o.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }) : C.rects), {
            x: c,
            y: d
        } = Vp(u, h, l)), y = -1)
    }
    return {
        x: c,
        y: d,
        placement: h,
        strategy: i,
        middlewareData: p
    }
};
async function Gs(e, t) {
    var n;
    t === void 0 && (t = {});
    const {
        x: r,
        y: i,
        platform: s,
        rects: o,
        elements: a,
        strategy: l
    } = e, {
        boundary: u = "clippingAncestors",
        rootBoundary: c = "viewport",
        elementContext: d = "floating",
        altBoundary: h = !1,
        padding: p = 0
    } = vn(t, e), w = Hv(p), b = a[h ? d === "floating" ? "reference" : "floating" : d], m = za(await s.getClippingRect({
        element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    })), g = d === "floating" ? {
        x: r,
        y: i,
        width: o.floating.width,
        height: o.floating.height
    } : o.reference, v = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)), S = await (s.isElement == null ? void 0 : s.isElement(v)) ? await (s.getScale == null ? void 0 : s.getScale(v)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }, C = za(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: g,
        offsetParent: v,
        strategy: l
    }) : g);
    return {
        top: (m.top - C.top + w.top) / S.y,
        bottom: (C.bottom - m.bottom + w.bottom) / S.y,
        left: (m.left - C.left + w.left) / S.x,
        right: (C.right - m.right + w.right) / S.x
    }
}
const Wk = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
            const {
                x: n,
                y: r,
                placement: i,
                rects: s,
                platform: o,
                elements: a,
                middlewareData: l
            } = t, {
                element: u,
                padding: c = 0
            } = vn(e, t) || {};
            if (u == null) return {};
            const d = Hv(c),
                h = {
                    x: n,
                    y: r
                },
                p = xf(i),
                w = vf(p),
                y = await o.getDimensions(u),
                b = p === "y",
                m = b ? "top" : "left",
                g = b ? "bottom" : "right",
                v = b ? "clientHeight" : "clientWidth",
                S = s.reference[w] + s.reference[p] - h[p] - s.floating[w],
                C = h[p] - s.reference[p],
                k = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(u));
            let E = k ? k[v] : 0;
            (!E || !await (o.isElement == null ? void 0 : o.isElement(k))) && (E = a.floating[v] || s.floating[w]);
            const T = S / 2 - C / 2,
                R = E / 2 - y[w] / 2 - 1,
                A = ir(d[m], R),
                B = ir(d[g], R),
                V = A,
                Q = E - y[w] - B,
                O = E / 2 - y[w] / 2 + T,
                Y = Mc(V, O, Q),
                U = !l.arrow && Wi(i) != null && O !== Y && s.reference[w] / 2 - (O < V ? A : B) - y[w] / 2 < 0,
                z = U ? O < V ? O - V : O - Q : 0;
            return {
                [p]: h[p] + z,
                data: {
                    [p]: Y,
                    centerOffset: O - Y - z,
                    ...U && {
                        alignmentOffset: z
                    }
                },
                reset: U
            }
        }
    }),
    Hk = function(e) {
        return e === void 0 && (e = {}), {
            name: "flip",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    placement: i,
                    middlewareData: s,
                    rects: o,
                    initialPlacement: a,
                    platform: l,
                    elements: u
                } = t, {
                    mainAxis: c = !0,
                    crossAxis: d = !0,
                    fallbackPlacements: h,
                    fallbackStrategy: p = "bestFit",
                    fallbackAxisSideDirection: w = "none",
                    flipAlignment: y = !0,
                    ...b
                } = vn(e, t);
                if ((n = s.arrow) != null && n.alignmentOffset) return {};
                const m = xn(i),
                    g = Yt(a),
                    v = xn(a) === a,
                    S = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)),
                    C = h || (v || !y ? [_a(a)] : Vk(a)),
                    k = w !== "none";
                !h && k && C.push(...Bk(a, y, w, S));
                const E = [a, ...C],
                    T = await Gs(t, b),
                    R = [];
                let A = ((r = s.flip) == null ? void 0 : r.overflows) || [];
                if (c && R.push(T[m]), d) {
                    const O = Ik(i, o, S);
                    R.push(T[O[0]], T[O[1]])
                }
                if (A = [...A, {
                        placement: i,
                        overflows: R
                    }], !R.every(O => O <= 0)) {
                    var B, V;
                    const O = (((B = s.flip) == null ? void 0 : B.index) || 0) + 1,
                        Y = E[O];
                    if (Y && (!(d === "alignment" ? g !== Yt(Y) : !1) || A.every(P => P.overflows[0] > 0 && Yt(P.placement) === g))) return {
                        data: {
                            index: O,
                            overflows: A
                        },
                        reset: {
                            placement: Y
                        }
                    };
                    let U = (V = A.filter(z => z.overflows[0] <= 0).sort((z, P) => z.overflows[1] - P.overflows[1])[0]) == null ? void 0 : V.placement;
                    if (!U) switch (p) {
                        case "bestFit":
                            {
                                var Q;
                                const z = (Q = A.filter(P => {
                                    if (k) {
                                        const j = Yt(P.placement);
                                        return j === g || j === "y"
                                    }
                                    return !0
                                }).map(P => [P.placement, P.overflows.filter(j => j > 0).reduce((j, I) => j + I, 0)]).sort((P, j) => P[1] - j[1])[0]) == null ? void 0 : Q[0];z && (U = z);
                                break
                            }
                        case "initialPlacement":
                            U = a;
                            break
                    }
                    if (i !== U) return {
                        reset: {
                            placement: U
                        }
                    }
                }
                return {}
            }
        }
    };

function Fp(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}

function _p(e) {
    return Mk.some(t => e[t] >= 0)
}
const Kk = function(e) {
        return e === void 0 && (e = {}), {
            name: "hide",
            options: e,
            async fn(t) {
                const {
                    rects: n
                } = t, {
                    strategy: r = "referenceHidden",
                    ...i
                } = vn(e, t);
                switch (r) {
                    case "referenceHidden":
                        {
                            const s = await Gs(t, { ...i,
                                    elementContext: "reference"
                                }),
                                o = Fp(s, n.reference);
                            return {
                                data: {
                                    referenceHiddenOffsets: o,
                                    referenceHidden: _p(o)
                                }
                            }
                        }
                    case "escaped":
                        {
                            const s = await Gs(t, { ...i,
                                    altBoundary: !0
                                }),
                                o = Fp(s, n.floating);
                            return {
                                data: {
                                    escapedOffsets: o,
                                    escaped: _p(o)
                                }
                            }
                        }
                    default:
                        return {}
                }
            }
        }
    },
    Kv = new Set(["left", "top"]);
async function Gk(e, t) {
    const {
        placement: n,
        platform: r,
        elements: i
    } = e, s = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = xn(n), a = Wi(n), l = Yt(n) === "y", u = Kv.has(o) ? -1 : 1, c = s && l ? -1 : 1, d = vn(t, e);
    let {
        mainAxis: h,
        crossAxis: p,
        alignmentAxis: w
    } = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof w == "number" && (p = a === "end" ? w * -1 : w), l ? {
        x: p * c,
        y: h * u
    } : {
        x: h * u,
        y: p * c
    }
}
const Qk = function(e) {
        return e === void 0 && (e = 0), {
            name: "offset",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    x: i,
                    y: s,
                    placement: o,
                    middlewareData: a
                } = t, l = await Gk(t, e);
                return o === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                    x: i + l.x,
                    y: s + l.y,
                    data: { ...l,
                        placement: o
                    }
                }
            }
        }
    },
    Yk = function(e) {
        return e === void 0 && (e = {}), {
            name: "shift",
            options: e,
            async fn(t) {
                const {
                    x: n,
                    y: r,
                    placement: i
                } = t, {
                    mainAxis: s = !0,
                    crossAxis: o = !1,
                    limiter: a = {
                        fn: b => {
                            let {
                                x: m,
                                y: g
                            } = b;
                            return {
                                x: m,
                                y: g
                            }
                        }
                    },
                    ...l
                } = vn(e, t), u = {
                    x: n,
                    y: r
                }, c = await Gs(t, l), d = Yt(xn(i)), h = yf(d);
                let p = u[h],
                    w = u[d];
                if (s) {
                    const b = h === "y" ? "top" : "left",
                        m = h === "y" ? "bottom" : "right",
                        g = p + c[b],
                        v = p - c[m];
                    p = Mc(g, p, v)
                }
                if (o) {
                    const b = d === "y" ? "top" : "left",
                        m = d === "y" ? "bottom" : "right",
                        g = w + c[b],
                        v = w - c[m];
                    w = Mc(g, w, v)
                }
                const y = a.fn({ ...t,
                    [h]: p,
                    [d]: w
                });
                return { ...y,
                    data: {
                        x: y.x - n,
                        y: y.y - r,
                        enabled: {
                            [h]: s,
                            [d]: o
                        }
                    }
                }
            }
        }
    },
    Xk = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(t) {
                const {
                    x: n,
                    y: r,
                    placement: i,
                    rects: s,
                    middlewareData: o
                } = t, {
                    offset: a = 0,
                    mainAxis: l = !0,
                    crossAxis: u = !0
                } = vn(e, t), c = {
                    x: n,
                    y: r
                }, d = Yt(i), h = yf(d);
                let p = c[h],
                    w = c[d];
                const y = vn(a, t),
                    b = typeof y == "number" ? {
                        mainAxis: y,
                        crossAxis: 0
                    } : {
                        mainAxis: 0,
                        crossAxis: 0,
                        ...y
                    };
                if (l) {
                    const v = h === "y" ? "height" : "width",
                        S = s.reference[h] - s.floating[v] + b.mainAxis,
                        C = s.reference[h] + s.reference[v] - b.mainAxis;
                    p < S ? p = S : p > C && (p = C)
                }
                if (u) {
                    var m, g;
                    const v = h === "y" ? "width" : "height",
                        S = Kv.has(xn(i)),
                        C = s.reference[d] - s.floating[v] + (S && ((m = o.offset) == null ? void 0 : m[d]) || 0) + (S ? 0 : b.crossAxis),
                        k = s.reference[d] + s.reference[v] + (S ? 0 : ((g = o.offset) == null ? void 0 : g[d]) || 0) - (S ? b.crossAxis : 0);
                    w < C ? w = C : w > k && (w = k)
                }
                return {
                    [h]: p,
                    [d]: w
                }
            }
        }
    },
    qk = function(e) {
        return e === void 0 && (e = {}), {
            name: "size",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    placement: i,
                    rects: s,
                    platform: o,
                    elements: a
                } = t, {
                    apply: l = () => {},
                    ...u
                } = vn(e, t), c = await Gs(t, u), d = xn(i), h = Wi(i), p = Yt(i) === "y", {
                    width: w,
                    height: y
                } = s.floating;
                let b, m;
                d === "top" || d === "bottom" ? (b = d, m = h === (await (o.isRTL == null ? void 0 : o.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (m = d, b = h === "end" ? "top" : "bottom");
                const g = y - c.top - c.bottom,
                    v = w - c.left - c.right,
                    S = ir(y - c[b], g),
                    C = ir(w - c[m], v),
                    k = !t.middlewareData.shift;
                let E = S,
                    T = C;
                if ((n = t.middlewareData.shift) != null && n.enabled.x && (T = v), (r = t.middlewareData.shift) != null && r.enabled.y && (E = g), k && !h) {
                    const A = it(c.left, 0),
                        B = it(c.right, 0),
                        V = it(c.top, 0),
                        Q = it(c.bottom, 0);
                    p ? T = w - 2 * (A !== 0 || B !== 0 ? A + B : it(c.left, c.right)) : E = y - 2 * (V !== 0 || Q !== 0 ? V + Q : it(c.top, c.bottom))
                }
                await l({ ...t,
                    availableWidth: T,
                    availableHeight: E
                });
                const R = await o.getDimensions(a.floating);
                return w !== R.width || y !== R.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function yl() {
    return typeof window < "u"
}

function Hi(e) {
    return Gv(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function at(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function sn(e) {
    var t;
    return (t = (Gv(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}

function Gv(e) {
    return yl() ? e instanceof Node || e instanceof at(e).Node : !1
}

function zt(e) {
    return yl() ? e instanceof Element || e instanceof at(e).Element : !1
}

function tn(e) {
    return yl() ? e instanceof HTMLElement || e instanceof at(e).HTMLElement : !1
}

function zp(e) {
    return !yl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof at(e).ShadowRoot
}
const Zk = new Set(["inline", "contents"]);

function fo(e) {
    const {
        overflow: t,
        overflowX: n,
        overflowY: r,
        display: i
    } = Bt(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !Zk.has(i)
}
const Jk = new Set(["table", "td", "th"]);

function eE(e) {
    return Jk.has(Hi(e))
}
const tE = [":popover-open", ":modal"];

function vl(e) {
    return tE.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    })
}
const nE = ["transform", "translate", "scale", "rotate", "perspective"],
    rE = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
    iE = ["paint", "layout", "strict", "content"];

function wf(e) {
    const t = bf(),
        n = zt(e) ? Bt(e) : e;
    return nE.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || rE.some(r => (n.willChange || "").includes(r)) || iE.some(r => (n.contain || "").includes(r))
}

function sE(e) {
    let t = sr(e);
    for (; tn(t) && !Ii(t);) {
        if (wf(t)) return t;
        if (vl(t)) return null;
        t = sr(t)
    }
    return null
}

function bf() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const oE = new Set(["html", "body", "#document"]);

function Ii(e) {
    return oE.has(Hi(e))
}

function Bt(e) {
    return at(e).getComputedStyle(e)
}

function xl(e) {
    return zt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function sr(e) {
    if (Hi(e) === "html") return e;
    const t = e.assignedSlot || e.parentNode || zp(e) && e.host || sn(e);
    return zp(t) ? t.host : t
}

function Qv(e) {
    const t = sr(e);
    return Ii(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : tn(t) && fo(t) ? t : Qv(t)
}

function Qs(e, t, n) {
    var r;
    t === void 0 && (t = []), n === void 0 && (n = !0);
    const i = Qv(e),
        s = i === ((r = e.ownerDocument) == null ? void 0 : r.body),
        o = at(i);
    if (s) {
        const a = Lc(o);
        return t.concat(o, o.visualViewport || [], fo(i) ? i : [], a && n ? Qs(a) : [])
    }
    return t.concat(i, Qs(i, [], n))
}

function Lc(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function Yv(e) {
    const t = Bt(e);
    let n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0;
    const i = tn(e),
        s = i ? e.offsetWidth : n,
        o = i ? e.offsetHeight : r,
        a = Fa(n) !== s || Fa(r) !== o;
    return a && (n = s, r = o), {
        width: n,
        height: r,
        $: a
    }
}

function Sf(e) {
    return zt(e) ? e : e.contextElement
}

function vi(e) {
    const t = Sf(e);
    if (!tn(t)) return Zt(1);
    const n = t.getBoundingClientRect(),
        {
            width: r,
            height: i,
            $: s
        } = Yv(t);
    let o = (s ? Fa(n.width) : n.width) / r,
        a = (s ? Fa(n.height) : n.height) / i;
    return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
        x: o,
        y: a
    }
}
const aE = Zt(0);

function Xv(e) {
    const t = at(e);
    return !bf() || !t.visualViewport ? aE : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}

function lE(e, t, n) {
    return t === void 0 && (t = !1), !n || t && n !== at(e) ? !1 : t
}

function Fr(e, t, n, r) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    const i = e.getBoundingClientRect(),
        s = Sf(e);
    let o = Zt(1);
    t && (r ? zt(r) && (o = vi(r)) : o = vi(e));
    const a = lE(s, n, r) ? Xv(s) : Zt(0);
    let l = (i.left + a.x) / o.x,
        u = (i.top + a.y) / o.y,
        c = i.width / o.x,
        d = i.height / o.y;
    if (s) {
        const h = at(s),
            p = r && zt(r) ? at(r) : r;
        let w = h,
            y = Lc(w);
        for (; y && r && p !== w;) {
            const b = vi(y),
                m = y.getBoundingClientRect(),
                g = Bt(y),
                v = m.left + (y.clientLeft + parseFloat(g.paddingLeft)) * b.x,
                S = m.top + (y.clientTop + parseFloat(g.paddingTop)) * b.y;
            l *= b.x, u *= b.y, c *= b.x, d *= b.y, l += v, u += S, w = at(y), y = Lc(w)
        }
    }
    return za({
        width: c,
        height: d,
        x: l,
        y: u
    })
}

function Cf(e, t) {
    const n = xl(e).scrollLeft;
    return t ? t.left + n : Fr(sn(e)).left + n
}

function qv(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect(),
        i = r.left + t.scrollLeft - (n ? 0 : Cf(e, r)),
        s = r.top + t.scrollTop;
    return {
        x: i,
        y: s
    }
}

function uE(e) {
    let {
        elements: t,
        rect: n,
        offsetParent: r,
        strategy: i
    } = e;
    const s = i === "fixed",
        o = sn(r),
        a = t ? vl(t.floating) : !1;
    if (r === o || a && s) return n;
    let l = {
            scrollLeft: 0,
            scrollTop: 0
        },
        u = Zt(1);
    const c = Zt(0),
        d = tn(r);
    if ((d || !d && !s) && ((Hi(r) !== "body" || fo(o)) && (l = xl(r)), tn(r))) {
        const p = Fr(r);
        u = vi(r), c.x = p.x + r.clientLeft, c.y = p.y + r.clientTop
    }
    const h = o && !d && !s ? qv(o, l, !0) : Zt(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x + h.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y + h.y
    }
}

function cE(e) {
    return Array.from(e.getClientRects())
}

function dE(e) {
    const t = sn(e),
        n = xl(e),
        r = e.ownerDocument.body,
        i = it(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
        s = it(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let o = -n.scrollLeft + Cf(e);
    const a = -n.scrollTop;
    return Bt(r).direction === "rtl" && (o += it(t.clientWidth, r.clientWidth) - i), {
        width: i,
        height: s,
        x: o,
        y: a
    }
}

function fE(e, t) {
    const n = at(e),
        r = sn(e),
        i = n.visualViewport;
    let s = r.clientWidth,
        o = r.clientHeight,
        a = 0,
        l = 0;
    if (i) {
        s = i.width, o = i.height;
        const u = bf();
        (!u || u && t === "fixed") && (a = i.offsetLeft, l = i.offsetTop)
    }
    return {
        width: s,
        height: o,
        x: a,
        y: l
    }
}
const hE = new Set(["absolute", "fixed"]);

function pE(e, t) {
    const n = Fr(e, !0, t === "fixed"),
        r = n.top + e.clientTop,
        i = n.left + e.clientLeft,
        s = tn(e) ? vi(e) : Zt(1),
        o = e.clientWidth * s.x,
        a = e.clientHeight * s.y,
        l = i * s.x,
        u = r * s.y;
    return {
        width: o,
        height: a,
        x: l,
        y: u
    }
}

function Bp(e, t, n) {
    let r;
    if (t === "viewport") r = fE(e, n);
    else if (t === "document") r = dE(sn(e));
    else if (zt(t)) r = pE(t, n);
    else {
        const i = Xv(e);
        r = {
            x: t.x - i.x,
            y: t.y - i.y,
            width: t.width,
            height: t.height
        }
    }
    return za(r)
}

function Zv(e, t) {
    const n = sr(e);
    return n === t || !zt(n) || Ii(n) ? !1 : Bt(n).position === "fixed" || Zv(n, t)
}

function mE(e, t) {
    const n = t.get(e);
    if (n) return n;
    let r = Qs(e, [], !1).filter(a => zt(a) && Hi(a) !== "body"),
        i = null;
    const s = Bt(e).position === "fixed";
    let o = s ? sr(e) : e;
    for (; zt(o) && !Ii(o);) {
        const a = Bt(o),
            l = wf(o);
        !l && a.position === "fixed" && (i = null), (s ? !l && !i : !l && a.position === "static" && !!i && hE.has(i.position) || fo(o) && !l && Zv(e, o)) ? r = r.filter(c => c !== o) : i = a, o = sr(o)
    }
    return t.set(e, r), r
}

function gE(e) {
    let {
        element: t,
        boundary: n,
        rootBoundary: r,
        strategy: i
    } = e;
    const o = [...n === "clippingAncestors" ? vl(t) ? [] : mE(t, this._c) : [].concat(n), r],
        a = o[0],
        l = o.reduce((u, c) => {
            const d = Bp(t, c, i);
            return u.top = it(d.top, u.top), u.right = ir(d.right, u.right), u.bottom = ir(d.bottom, u.bottom), u.left = it(d.left, u.left), u
        }, Bp(t, a, i));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}

function yE(e) {
    const {
        width: t,
        height: n
    } = Yv(e);
    return {
        width: t,
        height: n
    }
}

function vE(e, t, n) {
    const r = tn(t),
        i = sn(t),
        s = n === "fixed",
        o = Fr(e, !0, s, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = Zt(0);

    function u() {
        l.x = Cf(i)
    }
    if (r || !r && !s)
        if ((Hi(t) !== "body" || fo(i)) && (a = xl(t)), r) {
            const p = Fr(t, !0, s, t);
            l.x = p.x + t.clientLeft, l.y = p.y + t.clientTop
        } else i && u();
    s && !r && i && u();
    const c = i && !r && !s ? qv(i, a) : Zt(0),
        d = o.left + a.scrollLeft - l.x - c.x,
        h = o.top + a.scrollTop - l.y - c.y;
    return {
        x: d,
        y: h,
        width: o.width,
        height: o.height
    }
}

function pu(e) {
    return Bt(e).position === "static"
}

function $p(e, t) {
    if (!tn(e) || Bt(e).position === "fixed") return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return sn(e) === n && (n = n.ownerDocument.body), n
}

function Jv(e, t) {
    const n = at(e);
    if (vl(e)) return n;
    if (!tn(e)) {
        let i = sr(e);
        for (; i && !Ii(i);) {
            if (zt(i) && !pu(i)) return i;
            i = sr(i)
        }
        return n
    }
    let r = $p(e, t);
    for (; r && eE(r) && pu(r);) r = $p(r, t);
    return r && Ii(r) && pu(r) && !wf(r) ? n : r || sE(e) || n
}
const xE = async function(e) {
    const t = this.getOffsetParent || Jv,
        n = this.getDimensions,
        r = await n(e.floating);
    return {
        reference: vE(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};

function wE(e) {
    return Bt(e).direction === "rtl"
}
const bE = {
    convertOffsetParentRelativeRectToViewportRelativeRect: uE,
    getDocumentElement: sn,
    getClippingRect: gE,
    getOffsetParent: Jv,
    getElementRects: xE,
    getClientRects: cE,
    getDimensions: yE,
    getScale: vi,
    isElement: zt,
    isRTL: wE
};

function ex(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}

function SE(e, t) {
    let n = null,
        r;
    const i = sn(e);

    function s() {
        var a;
        clearTimeout(r), (a = n) == null || a.disconnect(), n = null
    }

    function o(a, l) {
        a === void 0 && (a = !1), l === void 0 && (l = 1), s();
        const u = e.getBoundingClientRect(),
            {
                left: c,
                top: d,
                width: h,
                height: p
            } = u;
        if (a || t(), !h || !p) return;
        const w = Bo(d),
            y = Bo(i.clientWidth - (c + h)),
            b = Bo(i.clientHeight - (d + p)),
            m = Bo(c),
            v = {
                rootMargin: -w + "px " + -y + "px " + -b + "px " + -m + "px",
                threshold: it(0, ir(1, l)) || 1
            };
        let S = !0;

        function C(k) {
            const E = k[0].intersectionRatio;
            if (E !== l) {
                if (!S) return o();
                E ? o(!1, E) : r = setTimeout(() => {
                    o(!1, 1e-7)
                }, 1e3)
            }
            E === 1 && !ex(u, e.getBoundingClientRect()) && o(), S = !1
        }
        try {
            n = new IntersectionObserver(C, { ...v,
                root: i.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C, v)
        }
        n.observe(e)
    }
    return o(!0), s
}

function CE(e, t, n, r) {
    r === void 0 && (r = {});
    const {
        ancestorScroll: i = !0,
        ancestorResize: s = !0,
        elementResize: o = typeof ResizeObserver == "function",
        layoutShift: a = typeof IntersectionObserver == "function",
        animationFrame: l = !1
    } = r, u = Sf(e), c = i || s ? [...u ? Qs(u) : [], ...Qs(t)] : [];
    c.forEach(m => {
        i && m.addEventListener("scroll", n, {
            passive: !0
        }), s && m.addEventListener("resize", n)
    });
    const d = u && a ? SE(u, n) : null;
    let h = -1,
        p = null;
    o && (p = new ResizeObserver(m => {
        let [g] = m;
        g && g.target === u && p && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
            var v;
            (v = p) == null || v.observe(t)
        })), n()
    }), u && !l && p.observe(u), p.observe(t));
    let w, y = l ? Fr(e) : null;
    l && b();

    function b() {
        const m = Fr(e);
        y && !ex(y, m) && n(), y = m, w = requestAnimationFrame(b)
    }
    return n(), () => {
        var m;
        c.forEach(g => {
            i && g.removeEventListener("scroll", n), s && g.removeEventListener("resize", n)
        }), d == null || d(), (m = p) == null || m.disconnect(), p = null, l && cancelAnimationFrame(w)
    }
}
const kE = Qk,
    EE = Yk,
    TE = Hk,
    PE = qk,
    NE = Kk,
    Up = Wk,
    jE = Xk,
    RE = (e, t, n) => {
        const r = new Map,
            i = {
                platform: bE,
                ...n
            },
            s = { ...i.platform,
                _c: r
            };
        return Uk(e, t, { ...i,
            platform: s
        })
    };
var AE = typeof document < "u",
    ME = function() {},
    aa = AE ? x.useLayoutEffect : ME;

function Ba(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == "function" && e.toString() === t.toString()) return !0;
    let n, r, i;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length, n !== t.length) return !1;
            for (r = n; r-- !== 0;)
                if (!Ba(e[r], t[r])) return !1;
            return !0
        }
        if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
        for (r = n; r-- !== 0;)
            if (!{}.hasOwnProperty.call(t, i[r])) return !1;
        for (r = n; r-- !== 0;) {
            const s = i[r];
            if (!(s === "_owner" && e.$$typeof) && !Ba(e[s], t[s])) return !1
        }
        return !0
    }
    return e !== e && t !== t
}

function tx(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function Wp(e, t) {
    const n = tx(e);
    return Math.round(t * n) / n
}

function mu(e) {
    const t = x.useRef(e);
    return aa(() => {
        t.current = e
    }), t
}

function DE(e) {
    e === void 0 && (e = {});
    const {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: r = [],
        platform: i,
        elements: {
            reference: s,
            floating: o
        } = {},
        transform: a = !0,
        whileElementsMounted: l,
        open: u
    } = e, [c, d] = x.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    }), [h, p] = x.useState(r);
    Ba(h, r) || p(r);
    const [w, y] = x.useState(null), [b, m] = x.useState(null), g = x.useCallback(P => {
        P !== k.current && (k.current = P, y(P))
    }, []), v = x.useCallback(P => {
        P !== E.current && (E.current = P, m(P))
    }, []), S = s || w, C = o || b, k = x.useRef(null), E = x.useRef(null), T = x.useRef(c), R = l != null, A = mu(l), B = mu(i), V = mu(u), Q = x.useCallback(() => {
        if (!k.current || !E.current) return;
        const P = {
            placement: t,
            strategy: n,
            middleware: h
        };
        B.current && (P.platform = B.current), RE(k.current, E.current, P).then(j => {
            const I = { ...j,
                isPositioned: V.current !== !1
            };
            O.current && !Ba(T.current, I) && (T.current = I, uo.flushSync(() => {
                d(I)
            }))
        })
    }, [h, t, n, B, V]);
    aa(() => {
        u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, d(P => ({ ...P,
            isPositioned: !1
        })))
    }, [u]);
    const O = x.useRef(!1);
    aa(() => (O.current = !0, () => {
        O.current = !1
    }), []), aa(() => {
        if (S && (k.current = S), C && (E.current = C), S && C) {
            if (A.current) return A.current(S, C, Q);
            Q()
        }
    }, [S, C, Q, A, R]);
    const Y = x.useMemo(() => ({
            reference: k,
            floating: E,
            setReference: g,
            setFloating: v
        }), [g, v]),
        U = x.useMemo(() => ({
            reference: S,
            floating: C
        }), [S, C]),
        z = x.useMemo(() => {
            const P = {
                position: n,
                left: 0,
                top: 0
            };
            if (!U.floating) return P;
            const j = Wp(U.floating, c.x),
                I = Wp(U.floating, c.y);
            return a ? { ...P,
                transform: "translate(" + j + "px, " + I + "px)",
                ...tx(U.floating) >= 1.5 && {
                    willChange: "transform"
                }
            } : {
                position: n,
                left: j,
                top: I
            }
        }, [n, a, U.floating, c.x, c.y]);
    return x.useMemo(() => ({ ...c,
        update: Q,
        refs: Y,
        elements: U,
        floatingStyles: z
    }), [c, Q, Y, U, z])
}
const LE = e => {
        function t(n) {
            return {}.hasOwnProperty.call(n, "current")
        }
        return {
            name: "arrow",
            options: e,
            fn(n) {
                const {
                    element: r,
                    padding: i
                } = typeof e == "function" ? e(n) : e;
                return r && t(r) ? r.current != null ? Up({
                    element: r.current,
                    padding: i
                }).fn(n) : {} : r ? Up({
                    element: r,
                    padding: i
                }).fn(n) : {}
            }
        }
    },
    OE = (e, t) => ({ ...kE(e),
        options: [e, t]
    }),
    IE = (e, t) => ({ ...EE(e),
        options: [e, t]
    }),
    VE = (e, t) => ({ ...jE(e),
        options: [e, t]
    }),
    FE = (e, t) => ({ ...TE(e),
        options: [e, t]
    }),
    _E = (e, t) => ({ ...PE(e),
        options: [e, t]
    }),
    zE = (e, t) => ({ ...NE(e),
        options: [e, t]
    }),
    BE = (e, t) => ({ ...LE(e),
        options: [e, t]
    });
var $E = "Arrow",
    nx = x.forwardRef((e, t) => {
        const {
            children: n,
            width: r = 10,
            height: i = 5,
            ...s
        } = e;
        return f.jsx(nt.svg, { ...s,
            ref: t,
            width: r,
            height: i,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? n : f.jsx("polygon", {
                points: "0,0 30,0 15,10"
            })
        })
    });
nx.displayName = $E;
var UE = nx;

function WE(e) {
    const [t, n] = x.useState(void 0);
    return rr(() => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(i => {
                if (!Array.isArray(i) || !i.length) return;
                const s = i[0];
                let o, a;
                if ("borderBoxSize" in s) {
                    const l = s.borderBoxSize,
                        u = Array.isArray(l) ? l[0] : l;
                    o = u.inlineSize, a = u.blockSize
                } else o = e.offsetWidth, a = e.offsetHeight;
                n({
                    width: o,
                    height: a
                })
            });
            return r.observe(e, {
                box: "border-box"
            }), () => r.unobserve(e)
        } else n(void 0)
    }, [e]), t
}
var rx = "Popper",
    [ix, sx] = pl(rx),
    [l4, ox] = ix(rx),
    ax = "PopperAnchor",
    lx = x.forwardRef((e, t) => {
        const {
            __scopePopper: n,
            virtualRef: r,
            ...i
        } = e, s = ox(ax, n), o = x.useRef(null), a = _t(t, o);
        return x.useEffect(() => {
            s.onAnchorChange((r == null ? void 0 : r.current) || o.current)
        }), r ? null : f.jsx(nt.div, { ...i,
            ref: a
        })
    });
lx.displayName = ax;
var kf = "PopperContent",
    [HE, KE] = ix(kf),
    ux = x.forwardRef((e, t) => {
        var ne, Br, Sn, fr, Cn, $r;
        const {
            __scopePopper: n,
            side: r = "bottom",
            sideOffset: i = 0,
            align: s = "center",
            alignOffset: o = 0,
            arrowPadding: a = 0,
            avoidCollisions: l = !0,
            collisionBoundary: u = [],
            collisionPadding: c = 0,
            sticky: d = "partial",
            hideWhenDetached: h = !1,
            updatePositionStrategy: p = "optimized",
            onPlaced: w,
            ...y
        } = e, b = ox(kf, n), [m, g] = x.useState(null), v = _t(t, kn => g(kn)), [S, C] = x.useState(null), k = WE(S), E = (k == null ? void 0 : k.width) ? ? 0, T = (k == null ? void 0 : k.height) ? ? 0, R = r + (s !== "center" ? "-" + s : ""), A = typeof c == "number" ? c : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...c
        }, B = Array.isArray(u) ? u : [u], V = B.length > 0, Q = {
            padding: A,
            boundary: B.filter(QE),
            altBoundary: V
        }, {
            refs: O,
            floatingStyles: Y,
            placement: U,
            isPositioned: z,
            middlewareData: P
        } = DE({
            strategy: "fixed",
            placement: R,
            whileElementsMounted: (...kn) => CE(...kn, {
                animationFrame: p === "always"
            }),
            elements: {
                reference: b.anchor
            },
            middleware: [OE({
                mainAxis: i + T,
                alignmentAxis: o
            }), l && IE({
                mainAxis: !0,
                crossAxis: !1,
                limiter: d === "partial" ? VE() : void 0,
                ...Q
            }), l && FE({ ...Q
            }), _E({ ...Q,
                apply: ({
                    elements: kn,
                    rects: yo,
                    availableWidth: Dl,
                    availableHeight: vo
                }) => {
                    const {
                        width: Ll,
                        height: Yi
                    } = yo.reference, Ur = kn.floating.style;
                    Ur.setProperty("--radix-popper-available-width", `${Dl}px`), Ur.setProperty("--radix-popper-available-height", `${vo}px`), Ur.setProperty("--radix-popper-anchor-width", `${Ll}px`), Ur.setProperty("--radix-popper-anchor-height", `${Yi}px`)
                }
            }), S && BE({
                element: S,
                padding: a
            }), YE({
                arrowWidth: E,
                arrowHeight: T
            }), h && zE({
                strategy: "referenceHidden",
                ...Q
            })]
        }), [j, I] = fx(U), W = nr(w);
        rr(() => {
            z && (W == null || W())
        }, [z, W]);
        const $ = (ne = P.arrow) == null ? void 0 : ne.x,
            X = (Br = P.arrow) == null ? void 0 : Br.y,
            Z = ((Sn = P.arrow) == null ? void 0 : Sn.centerOffset) !== 0,
            [we, De] = x.useState();
        return rr(() => {
            m && De(window.getComputedStyle(m).zIndex)
        }, [m]), f.jsx("div", {
            ref: O.setFloating,
            "data-radix-popper-content-wrapper": "",
            style: { ...Y,
                transform: z ? Y.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: we,
                "--radix-popper-transform-origin": [(fr = P.transformOrigin) == null ? void 0 : fr.x, (Cn = P.transformOrigin) == null ? void 0 : Cn.y].join(" "),
                ...(($r = P.hide) == null ? void 0 : $r.referenceHidden) && {
                    visibility: "hidden",
                    pointerEvents: "none"
                }
            },
            dir: e.dir,
            children: f.jsx(HE, {
                scope: n,
                placedSide: j,
                onArrowChange: C,
                arrowX: $,
                arrowY: X,
                shouldHideArrow: Z,
                children: f.jsx(nt.div, {
                    "data-side": j,
                    "data-align": I,
                    ...y,
                    ref: v,
                    style: { ...y.style,
                        animation: z ? void 0 : "none"
                    }
                })
            })
        })
    });
ux.displayName = kf;
var cx = "PopperArrow",
    GE = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right"
    },
    dx = x.forwardRef(function(t, n) {
        const {
            __scopePopper: r,
            ...i
        } = t, s = KE(cx, r), o = GE[s.placedSide];
        return f.jsx("span", {
            ref: s.onArrowChange,
            style: {
                position: "absolute",
                left: s.arrowX,
                top: s.arrowY,
                [o]: 0,
                transformOrigin: {
                    top: "",
                    right: "0 0",
                    bottom: "center 0",
                    left: "100% 0"
                }[s.placedSide],
                transform: {
                    top: "translateY(100%)",
                    right: "translateY(50%) rotate(90deg) translateX(-50%)",
                    bottom: "rotate(180deg)",
                    left: "translateY(50%) rotate(-90deg) translateX(50%)"
                }[s.placedSide],
                visibility: s.shouldHideArrow ? "hidden" : void 0
            },
            children: f.jsx(UE, { ...i,
                ref: n,
                style: { ...i.style,
                    display: "block"
                }
            })
        })
    });
dx.displayName = cx;

function QE(e) {
    return e !== null
}
var YE = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var b, m, g;
        const {
            placement: n,
            rects: r,
            middlewareData: i
        } = t, o = ((b = i.arrow) == null ? void 0 : b.centerOffset) !== 0, a = o ? 0 : e.arrowWidth, l = o ? 0 : e.arrowHeight, [u, c] = fx(n), d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c], h = (((m = i.arrow) == null ? void 0 : m.x) ? ? 0) + a / 2, p = (((g = i.arrow) == null ? void 0 : g.y) ? ? 0) + l / 2;
        let w = "",
            y = "";
        return u === "bottom" ? (w = o ? d : `${h}px`, y = `${-l}px`) : u === "top" ? (w = o ? d : `${h}px`, y = `${r.floating.height+l}px`) : u === "right" ? (w = `${-l}px`, y = o ? d : `${p}px`) : u === "left" && (w = `${r.floating.width+l}px`, y = o ? d : `${p}px`), {
            data: {
                x: w,
                y
            }
        }
    }
});

function fx(e) {
    const [t, n = "center"] = e.split("-");
    return [t, n]
}
var XE = lx,
    qE = ux,
    ZE = dx,
    [wl, u4] = pl("Tooltip", [sx]),
    Ef = sx(),
    hx = "TooltipProvider",
    JE = 700,
    Hp = "tooltip.open",
    [eT, px] = wl(hx),
    mx = e => {
        const {
            __scopeTooltip: t,
            delayDuration: n = JE,
            skipDelayDuration: r = 300,
            disableHoverableContent: i = !1,
            children: s
        } = e, o = x.useRef(!0), a = x.useRef(!1), l = x.useRef(0);
        return x.useEffect(() => {
            const u = l.current;
            return () => window.clearTimeout(u)
        }, []), f.jsx(eT, {
            scope: t,
            isOpenDelayedRef: o,
            delayDuration: n,
            onOpen: x.useCallback(() => {
                window.clearTimeout(l.current), o.current = !1
            }, []),
            onClose: x.useCallback(() => {
                window.clearTimeout(l.current), l.current = window.setTimeout(() => o.current = !0, r)
            }, [r]),
            isPointerInTransitRef: a,
            onPointerInTransitChange: x.useCallback(u => {
                a.current = u
            }, []),
            disableHoverableContent: i,
            children: s
        })
    };
mx.displayName = hx;
var gx = "Tooltip",
    [c4, bl] = wl(gx),
    Oc = "TooltipTrigger",
    tT = x.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...r
        } = e, i = bl(Oc, n), s = px(Oc, n), o = Ef(n), a = x.useRef(null), l = _t(t, a, i.onTriggerChange), u = x.useRef(!1), c = x.useRef(!1), d = x.useCallback(() => u.current = !1, []);
        return x.useEffect(() => () => document.removeEventListener("pointerup", d), [d]), f.jsx(XE, {
            asChild: !0,
            ...o,
            children: f.jsx(nt.button, {
                "aria-describedby": i.open ? i.contentId : void 0,
                "data-state": i.stateAttribute,
                ...r,
                ref: l,
                onPointerMove: Ee(e.onPointerMove, h => {
                    h.pointerType !== "touch" && !c.current && !s.isPointerInTransitRef.current && (i.onTriggerEnter(), c.current = !0)
                }),
                onPointerLeave: Ee(e.onPointerLeave, () => {
                    i.onTriggerLeave(), c.current = !1
                }),
                onPointerDown: Ee(e.onPointerDown, () => {
                    i.open && i.onClose(), u.current = !0, document.addEventListener("pointerup", d, {
                        once: !0
                    })
                }),
                onFocus: Ee(e.onFocus, () => {
                    u.current || i.onOpen()
                }),
                onBlur: Ee(e.onBlur, i.onClose),
                onClick: Ee(e.onClick, i.onClose)
            })
        })
    });
tT.displayName = Oc;
var nT = "TooltipPortal",
    [d4, rT] = wl(nT, {
        forceMount: void 0
    }),
    Vi = "TooltipContent",
    yx = x.forwardRef((e, t) => {
        const n = rT(Vi, e.__scopeTooltip),
            {
                forceMount: r = n.forceMount,
                side: i = "top",
                ...s
            } = e,
            o = bl(Vi, e.__scopeTooltip);
        return f.jsx( of , {
            present: r || o.open,
            children: o.disableHoverableContent ? f.jsx(vx, {
                side: i,
                ...s,
                ref: t
            }) : f.jsx(iT, {
                side: i,
                ...s,
                ref: t
            })
        })
    }),
    iT = x.forwardRef((e, t) => {
        const n = bl(Vi, e.__scopeTooltip),
            r = px(Vi, e.__scopeTooltip),
            i = x.useRef(null),
            s = _t(t, i),
            [o, a] = x.useState(null),
            {
                trigger: l,
                onClose: u
            } = n,
            c = i.current,
            {
                onPointerInTransitChange: d
            } = r,
            h = x.useCallback(() => {
                a(null), d(!1)
            }, [d]),
            p = x.useCallback((w, y) => {
                const b = w.currentTarget,
                    m = {
                        x: w.clientX,
                        y: w.clientY
                    },
                    g = uT(m, b.getBoundingClientRect()),
                    v = cT(m, g),
                    S = dT(y.getBoundingClientRect()),
                    C = hT([...v, ...S]);
                a(C), d(!0)
            }, [d]);
        return x.useEffect(() => () => h(), [h]), x.useEffect(() => {
            if (l && c) {
                const w = b => p(b, c),
                    y = b => p(b, l);
                return l.addEventListener("pointerleave", w), c.addEventListener("pointerleave", y), () => {
                    l.removeEventListener("pointerleave", w), c.removeEventListener("pointerleave", y)
                }
            }
        }, [l, c, p, h]), x.useEffect(() => {
            if (o) {
                const w = y => {
                    const b = y.target,
                        m = {
                            x: y.clientX,
                            y: y.clientY
                        },
                        g = (l == null ? void 0 : l.contains(b)) || (c == null ? void 0 : c.contains(b)),
                        v = !fT(m, o);
                    g ? h() : v && (h(), u())
                };
                return document.addEventListener("pointermove", w), () => document.removeEventListener("pointermove", w)
            }
        }, [l, c, o, u, h]), f.jsx(vx, { ...e,
            ref: s
        })
    }),
    [sT, oT] = wl(gx, {
        isInside: !1
    }),
    aT = dC("TooltipContent"),
    vx = x.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            children: r,
            "aria-label": i,
            onEscapeKeyDown: s,
            onPointerDownOutside: o,
            ...a
        } = e, l = bl(Vi, n), u = Ef(n), {
            onClose: c
        } = l;
        return x.useEffect(() => (document.addEventListener(Hp, c), () => document.removeEventListener(Hp, c)), [c]), x.useEffect(() => {
            if (l.trigger) {
                const d = h => {
                    const p = h.target;
                    p != null && p.contains(l.trigger) && c()
                };
                return window.addEventListener("scroll", d, {
                    capture: !0
                }), () => window.removeEventListener("scroll", d, {
                    capture: !0
                })
            }
        }, [l.trigger, c]), f.jsx(sf, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: s,
            onPointerDownOutside: o,
            onFocusOutside: d => d.preventDefault(),
            onDismiss: c,
            children: f.jsxs(qE, {
                "data-state": l.stateAttribute,
                ...u,
                ...a,
                ref: t,
                style: { ...a.style,
                    "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                },
                children: [f.jsx(aT, {
                    children: r
                }), f.jsx(sT, {
                    scope: n,
                    isInside: !0,
                    children: f.jsx(IC, {
                        id: l.contentId,
                        role: "tooltip",
                        children: i || r
                    })
                })]
            })
        })
    });
yx.displayName = Vi;
var xx = "TooltipArrow",
    lT = x.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...r
        } = e, i = Ef(n);
        return oT(xx, n).isInside ? null : f.jsx(ZE, { ...i,
            ...r,
            ref: t
        })
    });
lT.displayName = xx;

function uT(e, t) {
    const n = Math.abs(t.top - e.y),
        r = Math.abs(t.bottom - e.y),
        i = Math.abs(t.right - e.x),
        s = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, s)) {
        case s:
            return "left";
        case i:
            return "right";
        case n:
            return "top";
        case r:
            return "bottom";
        default:
            throw new Error("unreachable")
    }
}

function cT(e, t, n = 5) {
    const r = [];
    switch (t) {
        case "top":
            r.push({
                x: e.x - n,
                y: e.y + n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "bottom":
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y - n
            });
            break;
        case "left":
            r.push({
                x: e.x + n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "right":
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x - n,
                y: e.y + n
            });
            break
    }
    return r
}

function dT(e) {
    const {
        top: t,
        right: n,
        bottom: r,
        left: i
    } = e;
    return [{
        x: i,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: i,
        y: r
    }]
}

function fT(e, t) {
    const {
        x: n,
        y: r
    } = e;
    let i = !1;
    for (let s = 0, o = t.length - 1; s < t.length; o = s++) {
        const a = t[s],
            l = t[o],
            u = a.x,
            c = a.y,
            d = l.x,
            h = l.y;
        c > r != h > r && n < (d - u) * (r - c) / (h - c) + u && (i = !i)
    }
    return i
}

function hT(e) {
    const t = e.slice();
    return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), pT(t)
}

function pT(e) {
    if (e.length <= 1) return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        for (; t.length >= 2;) {
            const s = t[t.length - 1],
                o = t[t.length - 2];
            if ((s.x - o.x) * (i.y - o.y) >= (s.y - o.y) * (i.x - o.x)) t.pop();
            else break
        }
        t.push(i)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const i = e[r];
        for (; n.length >= 2;) {
            const s = n[n.length - 1],
                o = n[n.length - 2];
            if ((s.x - o.x) * (i.y - o.y) >= (s.y - o.y) * (i.x - o.x)) n.pop();
            else break
        }
        n.push(i)
    }
    return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var mT = mx,
    wx = yx;
const gT = mT,
    yT = x.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, r) => f.jsx(wx, {
        ref: r,
        sideOffset: t,
        className: rn("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
        ...n
    }));
yT.displayName = wx.displayName;
var Sl = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(e) {
            return this.listeners.add(e), this.onSubscribe(), () => {
                this.listeners.delete(e), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    Cl = typeof window > "u" || "Deno" in globalThis;

function At() {}

function vT(e, t) {
    return typeof e == "function" ? e(t) : e
}

function xT(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function wT(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}

function Ic(e, t) {
    return typeof e == "function" ? e(t) : e
}

function bT(e, t) {
    return typeof e == "function" ? e(t) : e
}

function Kp(e, t) {
    const {
        type: n = "all",
        exact: r,
        fetchStatus: i,
        predicate: s,
        queryKey: o,
        stale: a
    } = e;
    if (o) {
        if (r) {
            if (t.queryHash !== Tf(o, t.options)) return !1
        } else if (!Xs(t.queryKey, o)) return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l) return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || i && i !== t.state.fetchStatus || s && !s(t))
}

function Gp(e, t) {
    const {
        exact: n,
        status: r,
        predicate: i,
        mutationKey: s
    } = e;
    if (s) {
        if (!t.options.mutationKey) return !1;
        if (n) {
            if (Ys(t.options.mutationKey) !== Ys(s)) return !1
        } else if (!Xs(t.options.mutationKey, s)) return !1
    }
    return !(r && t.state.status !== r || i && !i(t))
}

function Tf(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Ys)(e)
}

function Ys(e) {
    return JSON.stringify(e, (t, n) => Vc(n) ? Object.keys(n).sort().reduce((r, i) => (r[i] = n[i], r), {}) : n)
}

function Xs(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => Xs(e[n], t[n])) : !1
}

function bx(e, t) {
    if (e === t) return e;
    const n = Qp(e) && Qp(t);
    if (n || Vc(e) && Vc(t)) {
        const r = n ? e : Object.keys(e),
            i = r.length,
            s = n ? t : Object.keys(t),
            o = s.length,
            a = n ? [] : {},
            l = new Set(r);
        let u = 0;
        for (let c = 0; c < o; c++) {
            const d = n ? c : s[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0, u++) : (a[d] = bx(e[d], t[d]), a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return i === o && u === i ? e : a
    }
    return t
}

function Qp(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}

function Vc(e) {
    if (!Yp(e)) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const n = t.prototype;
    return !(!Yp(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function Yp(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function ST(e) {
    return new Promise(t => {
        setTimeout(t, e)
    })
}

function CT(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? bx(e, t) : t
}

function kT(e, t, n = 0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}

function ET(e, t, n = 0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var Pf = Symbol();

function Sx(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Pf ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var kr, Vn, bi, Tg, TT = (Tg = class extends Sl {
        constructor() {
            super();
            ee(this, kr);
            ee(this, Vn);
            ee(this, bi);
            K(this, bi, t => {
                if (!Cl && window.addEventListener) {
                    const n = () => t();
                    return window.addEventListener("visibilitychange", n, !1), () => {
                        window.removeEventListener("visibilitychange", n)
                    }
                }
            })
        }
        onSubscribe() {
            N(this, Vn) || this.setEventListener(N(this, bi))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = N(this, Vn)) == null || t.call(this), K(this, Vn, void 0))
        }
        setEventListener(t) {
            var n;
            K(this, bi, t), (n = N(this, Vn)) == null || n.call(this), K(this, Vn, t(r => {
                typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
            }))
        }
        setFocused(t) {
            N(this, kr) !== t && (K(this, kr, t), this.onFocus())
        }
        onFocus() {
            const t = this.isFocused();
            this.listeners.forEach(n => {
                n(t)
            })
        }
        isFocused() {
            var t;
            return typeof N(this, kr) == "boolean" ? N(this, kr) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
        }
    }, kr = new WeakMap, Vn = new WeakMap, bi = new WeakMap, Tg),
    Cx = new TT,
    Si, Fn, Ci, Pg, PT = (Pg = class extends Sl {
        constructor() {
            super();
            ee(this, Si, !0);
            ee(this, Fn);
            ee(this, Ci);
            K(this, Ci, t => {
                if (!Cl && window.addEventListener) {
                    const n = () => t(!0),
                        r = () => t(!1);
                    return window.addEventListener("online", n, !1), window.addEventListener("offline", r, !1), () => {
                        window.removeEventListener("online", n), window.removeEventListener("offline", r)
                    }
                }
            })
        }
        onSubscribe() {
            N(this, Fn) || this.setEventListener(N(this, Ci))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = N(this, Fn)) == null || t.call(this), K(this, Fn, void 0))
        }
        setEventListener(t) {
            var n;
            K(this, Ci, t), (n = N(this, Fn)) == null || n.call(this), K(this, Fn, t(this.setOnline.bind(this)))
        }
        setOnline(t) {
            N(this, Si) !== t && (K(this, Si, t), this.listeners.forEach(r => {
                r(t)
            }))
        }
        isOnline() {
            return N(this, Si)
        }
    }, Si = new WeakMap, Fn = new WeakMap, Ci = new WeakMap, Pg),
    $a = new PT;

function NT() {
    let e, t;
    const n = new Promise((i, s) => {
        e = i, t = s
    });
    n.status = "pending", n.catch(() => {});

    function r(i) {
        Object.assign(n, i), delete n.resolve, delete n.reject
    }
    return n.resolve = i => {
        r({
            status: "fulfilled",
            value: i
        }), e(i)
    }, n.reject = i => {
        r({
            status: "rejected",
            reason: i
        }), t(i)
    }, n
}

function jT(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}

function kx(e) {
    return (e ? ? "online") === "online" ? $a.isOnline() : !0
}
var Ex = class extends Error {
    constructor(e) {
        super("CancelledError"), this.revert = e == null ? void 0 : e.revert, this.silent = e == null ? void 0 : e.silent
    }
};

function gu(e) {
    return e instanceof Ex
}

function Tx(e) {
    let t = !1,
        n = 0,
        r = !1,
        i;
    const s = NT(),
        o = y => {
            var b;
            r || (h(new Ex(y)), (b = e.abort) == null || b.call(e))
        },
        a = () => {
            t = !0
        },
        l = () => {
            t = !1
        },
        u = () => Cx.isFocused() && (e.networkMode === "always" || $a.isOnline()) && e.canRun(),
        c = () => kx(e.networkMode) && e.canRun(),
        d = y => {
            var b;
            r || (r = !0, (b = e.onSuccess) == null || b.call(e, y), i == null || i(), s.resolve(y))
        },
        h = y => {
            var b;
            r || (r = !0, (b = e.onError) == null || b.call(e, y), i == null || i(), s.reject(y))
        },
        p = () => new Promise(y => {
            var b;
            i = m => {
                (r || u()) && y(m)
            }, (b = e.onPause) == null || b.call(e)
        }).then(() => {
            var y;
            i = void 0, r || (y = e.onContinue) == null || y.call(e)
        }),
        w = () => {
            if (r) return;
            let y;
            const b = n === 0 ? e.initialPromise : void 0;
            try {
                y = b ? ? e.fn()
            } catch (m) {
                y = Promise.reject(m)
            }
            Promise.resolve(y).then(d).catch(m => {
                var k;
                if (r) return;
                const g = e.retry ? ? (Cl ? 0 : 3),
                    v = e.retryDelay ? ? jT,
                    S = typeof v == "function" ? v(n, m) : v,
                    C = g === !0 || typeof g == "number" && n < g || typeof g == "function" && g(n, m);
                if (t || !C) {
                    h(m);
                    return
                }
                n++, (k = e.onFail) == null || k.call(e, n, m), ST(S).then(() => u() ? void 0 : p()).then(() => {
                    t ? h(m) : w()
                })
            })
        };
    return {
        promise: s,
        cancel: o,
        continue: () => (i == null || i(), s),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? w() : p().then(w), s)
    }
}
var RT = e => setTimeout(e, 0);

function AT() {
    let e = [],
        t = 0,
        n = a => {
            a()
        },
        r = a => {
            a()
        },
        i = RT;
    const s = a => {
            t ? e.push(a) : i(() => {
                n(a)
            })
        },
        o = () => {
            const a = e;
            e = [], a.length && i(() => {
                r(() => {
                    a.forEach(l => {
                        n(l)
                    })
                })
            })
        };
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--, t || o()
            }
            return l
        },
        batchCalls: a => (...l) => {
            s(() => {
                a(...l)
            })
        },
        schedule: s,
        setNotifyFunction: a => {
            n = a
        },
        setBatchNotifyFunction: a => {
            r = a
        },
        setScheduler: a => {
            i = a
        }
    }
}
var Ue = AT(),
    Er, Ng, Px = (Ng = class {
        constructor() {
            ee(this, Er)
        }
        destroy() {
            this.clearGcTimeout()
        }
        scheduleGc() {
            this.clearGcTimeout(), xT(this.gcTime) && K(this, Er, setTimeout(() => {
                this.optionalRemove()
            }, this.gcTime))
        }
        updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ? ? (Cl ? 1 / 0 : 5 * 60 * 1e3))
        }
        clearGcTimeout() {
            N(this, Er) && (clearTimeout(N(this, Er)), K(this, Er, void 0))
        }
    }, Er = new WeakMap, Ng),
    ki, Tr, pt, Pr, Ve, no, Nr, Mt, an, jg, MT = (jg = class extends Px {
        constructor(t) {
            super();
            ee(this, Mt);
            ee(this, ki);
            ee(this, Tr);
            ee(this, pt);
            ee(this, Pr);
            ee(this, Ve);
            ee(this, no);
            ee(this, Nr);
            K(this, Nr, !1), K(this, no, t.defaultOptions), this.setOptions(t.options), this.observers = [], K(this, Pr, t.client), K(this, pt, N(this, Pr).getQueryCache()), this.queryKey = t.queryKey, this.queryHash = t.queryHash, K(this, ki, LT(this.options)), this.state = t.state ? ? N(this, ki), this.scheduleGc()
        }
        get meta() {
            return this.options.meta
        }
        get promise() {
            var t;
            return (t = N(this, Ve)) == null ? void 0 : t.promise
        }
        setOptions(t) {
            this.options = { ...N(this, no),
                ...t
            }, this.updateGcTime(this.options.gcTime)
        }
        optionalRemove() {
            !this.observers.length && this.state.fetchStatus === "idle" && N(this, pt).remove(this)
        }
        setData(t, n) {
            const r = CT(this.state.data, t, this.options);
            return Le(this, Mt, an).call(this, {
                data: r,
                type: "success",
                dataUpdatedAt: n == null ? void 0 : n.updatedAt,
                manual: n == null ? void 0 : n.manual
            }), r
        }
        setState(t, n) {
            Le(this, Mt, an).call(this, {
                type: "setState",
                state: t,
                setStateOptions: n
            })
        }
        cancel(t) {
            var r, i;
            const n = (r = N(this, Ve)) == null ? void 0 : r.promise;
            return (i = N(this, Ve)) == null || i.cancel(t), n ? n.then(At).catch(At) : Promise.resolve()
        }
        destroy() {
            super.destroy(), this.cancel({
                silent: !0
            })
        }
        reset() {
            this.destroy(), this.setState(N(this, ki))
        }
        isActive() {
            return this.observers.some(t => bT(t.options.enabled, this) !== !1)
        }
        isDisabled() {
            return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Pf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
        }
        isStatic() {
            return this.getObserversCount() > 0 ? this.observers.some(t => Ic(t.options.staleTime, this) === "static") : !1
        }
        isStale() {
            return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
        }
        isStaleByTime(t = 0) {
            return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !wT(this.state.dataUpdatedAt, t)
        }
        onFocus() {
            var n;
            const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = N(this, Ve)) == null || n.continue()
        }
        onOnline() {
            var n;
            const t = this.observers.find(r => r.shouldFetchOnReconnect());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = N(this, Ve)) == null || n.continue()
        }
        addObserver(t) {
            this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), N(this, pt).notify({
                type: "observerAdded",
                query: this,
                observer: t
            }))
        }
        removeObserver(t) {
            this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t), this.observers.length || (N(this, Ve) && (N(this, Nr) ? N(this, Ve).cancel({
                revert: !0
            }) : N(this, Ve).cancelRetry()), this.scheduleGc()), N(this, pt).notify({
                type: "observerRemoved",
                query: this,
                observer: t
            }))
        }
        getObserversCount() {
            return this.observers.length
        }
        invalidate() {
            this.state.isInvalidated || Le(this, Mt, an).call(this, {
                type: "invalidate"
            })
        }
        fetch(t, n) {
            var u, c, d;
            if (this.state.fetchStatus !== "idle") {
                if (this.state.data !== void 0 && (n != null && n.cancelRefetch)) this.cancel({
                    silent: !0
                });
                else if (N(this, Ve)) return N(this, Ve).continueRetry(), N(this, Ve).promise
            }
            if (t && this.setOptions(t), !this.options.queryFn) {
                const h = this.observers.find(p => p.options.queryFn);
                h && this.setOptions(h.options)
            }
            const r = new AbortController,
                i = h => {
                    Object.defineProperty(h, "signal", {
                        enumerable: !0,
                        get: () => (K(this, Nr, !0), r.signal)
                    })
                },
                s = () => {
                    const h = Sx(this.options, n),
                        w = (() => {
                            const y = {
                                client: N(this, Pr),
                                queryKey: this.queryKey,
                                meta: this.meta
                            };
                            return i(y), y
                        })();
                    return K(this, Nr, !1), this.options.persister ? this.options.persister(h, w, this) : h(w)
                },
                a = (() => {
                    const h = {
                        fetchOptions: n,
                        options: this.options,
                        queryKey: this.queryKey,
                        client: N(this, Pr),
                        state: this.state,
                        fetchFn: s
                    };
                    return i(h), h
                })();
            (u = this.options.behavior) == null || u.onFetch(a, this), K(this, Tr, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && Le(this, Mt, an).call(this, {
                type: "fetch",
                meta: (d = a.fetchOptions) == null ? void 0 : d.meta
            });
            const l = h => {
                var p, w, y, b;
                gu(h) && h.silent || Le(this, Mt, an).call(this, {
                    type: "error",
                    error: h
                }), gu(h) || ((w = (p = N(this, pt).config).onError) == null || w.call(p, h, this), (b = (y = N(this, pt).config).onSettled) == null || b.call(y, this.state.data, h, this)), this.scheduleGc()
            };
            return K(this, Ve, Tx({
                initialPromise: n == null ? void 0 : n.initialPromise,
                fn: a.fetchFn,
                abort: r.abort.bind(r),
                onSuccess: h => {
                    var p, w, y, b;
                    if (h === void 0) {
                        l(new Error(`${this.queryHash} data is undefined`));
                        return
                    }
                    try {
                        this.setData(h)
                    } catch (m) {
                        l(m);
                        return
                    }(w = (p = N(this, pt).config).onSuccess) == null || w.call(p, h, this), (b = (y = N(this, pt).config).onSettled) == null || b.call(y, h, this.state.error, this), this.scheduleGc()
                },
                onError: l,
                onFail: (h, p) => {
                    Le(this, Mt, an).call(this, {
                        type: "failed",
                        failureCount: h,
                        error: p
                    })
                },
                onPause: () => {
                    Le(this, Mt, an).call(this, {
                        type: "pause"
                    })
                },
                onContinue: () => {
                    Le(this, Mt, an).call(this, {
                        type: "continue"
                    })
                },
                retry: a.options.retry,
                retryDelay: a.options.retryDelay,
                networkMode: a.options.networkMode,
                canRun: () => !0
            })), N(this, Ve).start()
        }
    }, ki = new WeakMap, Tr = new WeakMap, pt = new WeakMap, Pr = new WeakMap, Ve = new WeakMap, no = new WeakMap, Nr = new WeakMap, Mt = new WeakSet, an = function(t) {
        const n = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        fetchFailureCount: t.failureCount,
                        fetchFailureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return { ...r,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return { ...r,
                        ...DT(r.data, this.options),
                        fetchMeta: t.meta ? ? null
                    };
                case "success":
                    return K(this, Tr, void 0), { ...r,
                        data: t.data,
                        dataUpdateCount: r.dataUpdateCount + 1,
                        dataUpdatedAt: t.dataUpdatedAt ? ? Date.now(),
                        error: null,
                        isInvalidated: !1,
                        status: "success",
                        ...!t.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                case "error":
                    const i = t.error;
                    return gu(i) && i.revert && N(this, Tr) ? { ...N(this, Tr),
                        fetchStatus: "idle"
                    } : { ...r,
                        error: i,
                        errorUpdateCount: r.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: r.fetchFailureCount + 1,
                        fetchFailureReason: i,
                        fetchStatus: "idle",
                        status: "error"
                    };
                case "invalidate":
                    return { ...r,
                        isInvalidated: !0
                    };
                case "setState":
                    return { ...r,
                        ...t.state
                    }
            }
        };
        this.state = n(this.state), Ue.batch(() => {
            this.observers.forEach(r => {
                r.onQueryUpdate()
            }), N(this, pt).notify({
                query: this,
                type: "updated",
                action: t
            })
        })
    }, jg);

function DT(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: kx(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function LT(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
        n = t !== void 0,
        r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Ht, Rg, OT = (Rg = class extends Sl {
        constructor(t = {}) {
            super();
            ee(this, Ht);
            this.config = t, K(this, Ht, new Map)
        }
        build(t, n, r) {
            const i = n.queryKey,
                s = n.queryHash ? ? Tf(i, n);
            let o = this.get(s);
            return o || (o = new MT({
                client: t,
                queryKey: i,
                queryHash: s,
                options: t.defaultQueryOptions(n),
                state: r,
                defaultOptions: t.getQueryDefaults(i)
            }), this.add(o)), o
        }
        add(t) {
            N(this, Ht).has(t.queryHash) || (N(this, Ht).set(t.queryHash, t), this.notify({
                type: "added",
                query: t
            }))
        }
        remove(t) {
            const n = N(this, Ht).get(t.queryHash);
            n && (t.destroy(), n === t && N(this, Ht).delete(t.queryHash), this.notify({
                type: "removed",
                query: t
            }))
        }
        clear() {
            Ue.batch(() => {
                this.getAll().forEach(t => {
                    this.remove(t)
                })
            })
        }
        get(t) {
            return N(this, Ht).get(t)
        }
        getAll() {
            return [...N(this, Ht).values()]
        }
        find(t) {
            const n = {
                exact: !0,
                ...t
            };
            return this.getAll().find(r => Kp(n, r))
        }
        findAll(t = {}) {
            const n = this.getAll();
            return Object.keys(t).length > 0 ? n.filter(r => Kp(t, r)) : n
        }
        notify(t) {
            Ue.batch(() => {
                this.listeners.forEach(n => {
                    n(t)
                })
            })
        }
        onFocus() {
            Ue.batch(() => {
                this.getAll().forEach(t => {
                    t.onFocus()
                })
            })
        }
        onOnline() {
            Ue.batch(() => {
                this.getAll().forEach(t => {
                    t.onOnline()
                })
            })
        }
    }, Ht = new WeakMap, Rg),
    Kt, Be, jr, Gt, An, Ag, IT = (Ag = class extends Px {
        constructor(t) {
            super();
            ee(this, Gt);
            ee(this, Kt);
            ee(this, Be);
            ee(this, jr);
            this.mutationId = t.mutationId, K(this, Be, t.mutationCache), K(this, Kt, []), this.state = t.state || VT(), this.setOptions(t.options), this.scheduleGc()
        }
        setOptions(t) {
            this.options = t, this.updateGcTime(this.options.gcTime)
        }
        get meta() {
            return this.options.meta
        }
        addObserver(t) {
            N(this, Kt).includes(t) || (N(this, Kt).push(t), this.clearGcTimeout(), N(this, Be).notify({
                type: "observerAdded",
                mutation: this,
                observer: t
            }))
        }
        removeObserver(t) {
            K(this, Kt, N(this, Kt).filter(n => n !== t)), this.scheduleGc(), N(this, Be).notify({
                type: "observerRemoved",
                mutation: this,
                observer: t
            })
        }
        optionalRemove() {
            N(this, Kt).length || (this.state.status === "pending" ? this.scheduleGc() : N(this, Be).remove(this))
        }
        continue () {
            var t;
            return ((t = N(this, jr)) == null ? void 0 : t.continue()) ? ? this.execute(this.state.variables)
        }
        async execute(t) {
            var s, o, a, l, u, c, d, h, p, w, y, b, m, g, v, S, C, k, E, T;
            const n = () => {
                Le(this, Gt, An).call(this, {
                    type: "continue"
                })
            };
            K(this, jr, Tx({
                fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
                onFail: (R, A) => {
                    Le(this, Gt, An).call(this, {
                        type: "failed",
                        failureCount: R,
                        error: A
                    })
                },
                onPause: () => {
                    Le(this, Gt, An).call(this, {
                        type: "pause"
                    })
                },
                onContinue: n,
                retry: this.options.retry ? ? 0,
                retryDelay: this.options.retryDelay,
                networkMode: this.options.networkMode,
                canRun: () => N(this, Be).canRun(this)
            }));
            const r = this.state.status === "pending",
                i = !N(this, jr).canStart();
            try {
                if (r) n();
                else {
                    Le(this, Gt, An).call(this, {
                        type: "pending",
                        variables: t,
                        isPaused: i
                    }), await ((o = (s = N(this, Be).config).onMutate) == null ? void 0 : o.call(s, t, this));
                    const A = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                    A !== this.state.context && Le(this, Gt, An).call(this, {
                        type: "pending",
                        context: A,
                        variables: t,
                        isPaused: i
                    })
                }
                const R = await N(this, jr).start();
                return await ((c = (u = N(this, Be).config).onSuccess) == null ? void 0 : c.call(u, R, t, this.state.context, this)), await ((h = (d = this.options).onSuccess) == null ? void 0 : h.call(d, R, t, this.state.context)), await ((w = (p = N(this, Be).config).onSettled) == null ? void 0 : w.call(p, R, null, this.state.variables, this.state.context, this)), await ((b = (y = this.options).onSettled) == null ? void 0 : b.call(y, R, null, t, this.state.context)), Le(this, Gt, An).call(this, {
                    type: "success",
                    data: R
                }), R
            } catch (R) {
                try {
                    throw await ((g = (m = N(this, Be).config).onError) == null ? void 0 : g.call(m, R, t, this.state.context, this)), await ((S = (v = this.options).onError) == null ? void 0 : S.call(v, R, t, this.state.context)), await ((k = (C = N(this, Be).config).onSettled) == null ? void 0 : k.call(C, void 0, R, this.state.variables, this.state.context, this)), await ((T = (E = this.options).onSettled) == null ? void 0 : T.call(E, void 0, R, t, this.state.context)), R
                } finally {
                    Le(this, Gt, An).call(this, {
                        type: "error",
                        error: R
                    })
                }
            } finally {
                N(this, Be).runNext(this)
            }
        }
    }, Kt = new WeakMap, Be = new WeakMap, jr = new WeakMap, Gt = new WeakSet, An = function(t) {
        const n = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        failureCount: t.failureCount,
                        failureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        isPaused: !0
                    };
                case "continue":
                    return { ...r,
                        isPaused: !1
                    };
                case "pending":
                    return { ...r,
                        context: t.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: t.isPaused,
                        status: "pending",
                        variables: t.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...r,
                        data: t.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...r,
                        data: void 0,
                        error: t.error,
                        failureCount: r.failureCount + 1,
                        failureReason: t.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = n(this.state), Ue.batch(() => {
            N(this, Kt).forEach(r => {
                r.onMutationUpdate(t)
            }), N(this, Be).notify({
                mutation: this,
                type: "updated",
                action: t
            })
        })
    }, Ag);

function VT() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var cn, Dt, ro, Mg, FT = (Mg = class extends Sl {
    constructor(t = {}) {
        super();
        ee(this, cn);
        ee(this, Dt);
        ee(this, ro);
        this.config = t, K(this, cn, new Set), K(this, Dt, new Map), K(this, ro, 0)
    }
    build(t, n, r) {
        const i = new IT({
            mutationCache: this,
            mutationId: ++wo(this, ro)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(i), i
    }
    add(t) {
        N(this, cn).add(t);
        const n = $o(t);
        if (typeof n == "string") {
            const r = N(this, Dt).get(n);
            r ? r.push(t) : N(this, Dt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (N(this, cn).delete(t)) {
            const n = $o(t);
            if (typeof n == "string") {
                const r = N(this, Dt).get(n);
                if (r)
                    if (r.length > 1) {
                        const i = r.indexOf(t);
                        i !== -1 && r.splice(i, 1)
                    } else r[0] === t && N(this, Dt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = $o(t);
        if (typeof n == "string") {
            const r = N(this, Dt).get(n),
                i = r == null ? void 0 : r.find(s => s.state.status === "pending");
            return !i || i === t
        } else return !0
    }
    runNext(t) {
        var r;
        const n = $o(t);
        if (typeof n == "string") {
            const i = (r = N(this, Dt).get(n)) == null ? void 0 : r.find(s => s !== t && s.state.isPaused);
            return (i == null ? void 0 : i.continue()) ? ? Promise.resolve()
        } else return Promise.resolve()
    }
    clear() {
        Ue.batch(() => {
            N(this, cn).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }), N(this, cn).clear(), N(this, Dt).clear()
        })
    }
    getAll() {
        return Array.from(N(this, cn))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Gp(n, r))
    }
    findAll(t = {}) {
        return this.getAll().filter(n => Gp(t, n))
    }
    notify(t) {
        Ue.batch(() => {
            this.listeners.forEach(n => {
                n(t)
            })
        })
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Ue.batch(() => Promise.all(t.map(n => n.continue().catch(At))))
    }
}, cn = new WeakMap, Dt = new WeakMap, ro = new WeakMap, Mg);

function $o(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}

function Xp(e) {
    return {
        onFetch: (t, n) => {
            var c, d, h, p, w;
            const r = t.options,
                i = (h = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : h.direction,
                s = ((p = t.state.data) == null ? void 0 : p.pages) || [],
                o = ((w = t.state.data) == null ? void 0 : w.pageParams) || [];
            let a = {
                    pages: [],
                    pageParams: []
                },
                l = 0;
            const u = async () => {
                let y = !1;
                const b = v => {
                        Object.defineProperty(v, "signal", {
                            enumerable: !0,
                            get: () => (t.signal.aborted ? y = !0 : t.signal.addEventListener("abort", () => {
                                y = !0
                            }), t.signal)
                        })
                    },
                    m = Sx(t.options, t.fetchOptions),
                    g = async (v, S, C) => {
                        if (y) return Promise.reject();
                        if (S == null && v.pages.length) return Promise.resolve(v);
                        const E = (() => {
                                const B = {
                                    client: t.client,
                                    queryKey: t.queryKey,
                                    pageParam: S,
                                    direction: C ? "backward" : "forward",
                                    meta: t.options.meta
                                };
                                return b(B), B
                            })(),
                            T = await m(E),
                            {
                                maxPages: R
                            } = t.options,
                            A = C ? ET : kT;
                        return {
                            pages: A(v.pages, T, R),
                            pageParams: A(v.pageParams, S, R)
                        }
                    };
                if (i && s.length) {
                    const v = i === "backward",
                        S = v ? _T : qp,
                        C = {
                            pages: s,
                            pageParams: o
                        },
                        k = S(r, C);
                    a = await g(C, k, v)
                } else {
                    const v = e ? ? s.length;
                    do {
                        const S = l === 0 ? o[0] ? ? r.initialPageParam : qp(r, a);
                        if (l > 0 && S == null) break;
                        a = await g(a, S), l++
                    } while (l < v)
                }
                return a
            };
            t.options.persister ? t.fetchFn = () => {
                var y, b;
                return (b = (y = t.options).persister) == null ? void 0 : b.call(y, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            } : t.fetchFn = u
        }
    }
}

function qp(e, {
    pages: t,
    pageParams: n
}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}

function _T(e, {
    pages: t,
    pageParams: n
}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var ye, _n, zn, Ei, Ti, Bn, Pi, Ni, Dg, zT = (Dg = class {
        constructor(e = {}) {
            ee(this, ye);
            ee(this, _n);
            ee(this, zn);
            ee(this, Ei);
            ee(this, Ti);
            ee(this, Bn);
            ee(this, Pi);
            ee(this, Ni);
            K(this, ye, e.queryCache || new OT), K(this, _n, e.mutationCache || new FT), K(this, zn, e.defaultOptions || {}), K(this, Ei, new Map), K(this, Ti, new Map), K(this, Bn, 0)
        }
        mount() {
            wo(this, Bn)._++, N(this, Bn) === 1 && (K(this, Pi, Cx.subscribe(async e => {
                e && (await this.resumePausedMutations(), N(this, ye).onFocus())
            })), K(this, Ni, $a.subscribe(async e => {
                e && (await this.resumePausedMutations(), N(this, ye).onOnline())
            })))
        }
        unmount() {
            var e, t;
            wo(this, Bn)._--, N(this, Bn) === 0 && ((e = N(this, Pi)) == null || e.call(this), K(this, Pi, void 0), (t = N(this, Ni)) == null || t.call(this), K(this, Ni, void 0))
        }
        isFetching(e) {
            return N(this, ye).findAll({ ...e,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(e) {
            return N(this, _n).findAll({ ...e,
                status: "pending"
            }).length
        }
        getQueryData(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = N(this, ye).get(t.queryHash)) == null ? void 0 : n.state.data
        }
        ensureQueryData(e) {
            const t = this.defaultQueryOptions(e),
                n = N(this, ye).build(this, t),
                r = n.state.data;
            return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(Ic(t.staleTime, n)) && this.prefetchQuery(t), Promise.resolve(r))
        }
        getQueriesData(e) {
            return N(this, ye).findAll(e).map(({
                queryKey: t,
                state: n
            }) => {
                const r = n.data;
                return [t, r]
            })
        }
        setQueryData(e, t, n) {
            const r = this.defaultQueryOptions({
                    queryKey: e
                }),
                i = N(this, ye).get(r.queryHash),
                s = i == null ? void 0 : i.state.data,
                o = vT(t, s);
            if (o !== void 0) return N(this, ye).build(this, r).setData(o, { ...n,
                manual: !0
            })
        }
        setQueriesData(e, t, n) {
            return Ue.batch(() => N(this, ye).findAll(e).map(({
                queryKey: r
            }) => [r, this.setQueryData(r, t, n)]))
        }
        getQueryState(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = N(this, ye).get(t.queryHash)) == null ? void 0 : n.state
        }
        removeQueries(e) {
            const t = N(this, ye);
            Ue.batch(() => {
                t.findAll(e).forEach(n => {
                    t.remove(n)
                })
            })
        }
        resetQueries(e, t) {
            const n = N(this, ye);
            return Ue.batch(() => (n.findAll(e).forEach(r => {
                r.reset()
            }), this.refetchQueries({
                type: "active",
                ...e
            }, t)))
        }
        cancelQueries(e, t = {}) {
            const n = {
                    revert: !0,
                    ...t
                },
                r = Ue.batch(() => N(this, ye).findAll(e).map(i => i.cancel(n)));
            return Promise.all(r).then(At).catch(At)
        }
        invalidateQueries(e, t = {}) {
            return Ue.batch(() => (N(this, ye).findAll(e).forEach(n => {
                n.invalidate()
            }), (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({ ...e,
                type: (e == null ? void 0 : e.refetchType) ? ? (e == null ? void 0 : e.type) ? ? "active"
            }, t)))
        }
        refetchQueries(e, t = {}) {
            const n = { ...t,
                    cancelRefetch: t.cancelRefetch ? ? !0
                },
                r = Ue.batch(() => N(this, ye).findAll(e).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
                    let s = i.fetch(void 0, n);
                    return n.throwOnError || (s = s.catch(At)), i.state.fetchStatus === "paused" ? Promise.resolve() : s
                }));
            return Promise.all(r).then(At)
        }
        fetchQuery(e) {
            const t = this.defaultQueryOptions(e);
            t.retry === void 0 && (t.retry = !1);
            const n = N(this, ye).build(this, t);
            return n.isStaleByTime(Ic(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
        }
        prefetchQuery(e) {
            return this.fetchQuery(e).then(At).catch(At)
        }
        fetchInfiniteQuery(e) {
            return e.behavior = Xp(e.pages), this.fetchQuery(e)
        }
        prefetchInfiniteQuery(e) {
            return this.fetchInfiniteQuery(e).then(At).catch(At)
        }
        ensureInfiniteQueryData(e) {
            return e.behavior = Xp(e.pages), this.ensureQueryData(e)
        }
        resumePausedMutations() {
            return $a.isOnline() ? N(this, _n).resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return N(this, ye)
        }
        getMutationCache() {
            return N(this, _n)
        }
        getDefaultOptions() {
            return N(this, zn)
        }
        setDefaultOptions(e) {
            K(this, zn, e)
        }
        setQueryDefaults(e, t) {
            N(this, Ei).set(Ys(e), {
                queryKey: e,
                defaultOptions: t
            })
        }
        getQueryDefaults(e) {
            const t = [...N(this, Ei).values()],
                n = {};
            return t.forEach(r => {
                Xs(e, r.queryKey) && Object.assign(n, r.defaultOptions)
            }), n
        }
        setMutationDefaults(e, t) {
            N(this, Ti).set(Ys(e), {
                mutationKey: e,
                defaultOptions: t
            })
        }
        getMutationDefaults(e) {
            const t = [...N(this, Ti).values()],
                n = {};
            return t.forEach(r => {
                Xs(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
            }), n
        }
        defaultQueryOptions(e) {
            if (e._defaulted) return e;
            const t = { ...N(this, zn).queries,
                ...this.getQueryDefaults(e.queryKey),
                ...e,
                _defaulted: !0
            };
            return t.queryHash || (t.queryHash = Tf(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === Pf && (t.enabled = !1), t
        }
        defaultMutationOptions(e) {
            return e != null && e._defaulted ? e : { ...N(this, zn).mutations,
                ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
                ...e,
                _defaulted: !0
            }
        }
        clear() {
            N(this, ye).clear(), N(this, _n).clear()
        }
    }, ye = new WeakMap, _n = new WeakMap, zn = new WeakMap, Ei = new WeakMap, Ti = new WeakMap, Bn = new WeakMap, Pi = new WeakMap, Ni = new WeakMap, Dg),
    BT = x.createContext(void 0),
    $T = ({
        client: e,
        children: t
    }) => (x.useEffect(() => (e.mount(), () => {
        e.unmount()
    }), [e]), f.jsx(BT.Provider, {
        value: e,
        children: t
    }));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ua() {
    return Ua = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Ua.apply(this, arguments)
}
var Wn;
(function(e) {
    e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE"
})(Wn || (Wn = {}));
const Zp = "popstate";

function UT(e) {
    e === void 0 && (e = {});

    function t(r, i) {
        let {
            pathname: s,
            search: o,
            hash: a
        } = r.location;
        return Fc("", {
            pathname: s,
            search: o,
            hash: a
        }, i.state && i.state.usr || null, i.state && i.state.key || "default")
    }

    function n(r, i) {
        return typeof i == "string" ? i : jx(i)
    }
    return HT(t, n, null, e)
}

function tt(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function Nx(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}

function WT() {
    return Math.random().toString(36).substr(2, 8)
}

function Jp(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}

function Fc(e, t, n, r) {
    return n === void 0 && (n = null), Ua({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? kl(t) : t, {
        state: n,
        key: t && t.key || r || WT()
    })
}

function jx(e) {
    let {
        pathname: t = "/",
        search: n = "",
        hash: r = ""
    } = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r), t
}

function kl(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r), e = e.substr(0, r)), e && (t.pathname = e)
    }
    return t
}

function HT(e, t, n, r) {
    r === void 0 && (r = {});
    let {
        window: i = document.defaultView,
        v5Compat: s = !1
    } = r, o = i.history, a = Wn.Pop, l = null, u = c();
    u == null && (u = 0, o.replaceState(Ua({}, o.state, {
        idx: u
    }), ""));

    function c() {
        return (o.state || {
            idx: null
        }).idx
    }

    function d() {
        a = Wn.Pop;
        let b = c(),
            m = b == null ? null : b - u;
        u = b, l && l({
            action: a,
            location: y.location,
            delta: m
        })
    }

    function h(b, m) {
        a = Wn.Push;
        let g = Fc(y.location, b, m);
        u = c() + 1;
        let v = Jp(g, u),
            S = y.createHref(g);
        try {
            o.pushState(v, "", S)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError") throw C;
            i.location.assign(S)
        }
        s && l && l({
            action: a,
            location: y.location,
            delta: 1
        })
    }

    function p(b, m) {
        a = Wn.Replace;
        let g = Fc(y.location, b, m);
        u = c();
        let v = Jp(g, u),
            S = y.createHref(g);
        o.replaceState(v, "", S), s && l && l({
            action: a,
            location: y.location,
            delta: 0
        })
    }

    function w(b) {
        let m = i.location.origin !== "null" ? i.location.origin : i.location.href,
            g = typeof b == "string" ? b : jx(b);
        return g = g.replace(/ $/, "%20"), tt(m, "No window.location.(origin|href) available to create URL for href: " + g), new URL(g, m)
    }
    let y = {
        get action() {
            return a
        },
        get location() {
            return e(i, o)
        },
        listen(b) {
            if (l) throw new Error("A history only accepts one active listener");
            return i.addEventListener(Zp, d), l = b, () => {
                i.removeEventListener(Zp, d), l = null
            }
        },
        createHref(b) {
            return t(i, b)
        },
        createURL: w,
        encodeLocation(b) {
            let m = w(b);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: h,
        replace: p,
        go(b) {
            return o.go(b)
        }
    };
    return y
}
var em;
(function(e) {
    e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error"
})(em || (em = {}));

function KT(e, t, n) {
    return n === void 0 && (n = "/"), GT(e, t, n, !1)
}

function GT(e, t, n, r) {
    let i = typeof t == "string" ? kl(t) : t,
        s = Mx(i.pathname || "/", n);
    if (s == null) return null;
    let o = Rx(e);
    QT(o);
    let a = null;
    for (let l = 0; a == null && l < o.length; ++l) {
        let u = sP(s);
        a = rP(o[l], u, r)
    }
    return a
}

function Rx(e, t, n, r) {
    t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
    let i = (s, o, a) => {
        let l = {
            relativePath: a === void 0 ? s.path || "" : a,
            caseSensitive: s.caseSensitive === !0,
            childrenIndex: o,
            route: s
        };
        l.relativePath.startsWith("/") && (tt(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."), l.relativePath = l.relativePath.slice(r.length));
        let u = xi([r, l.relativePath]),
            c = n.concat(l);
        s.children && s.children.length > 0 && (tt(s.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')), Rx(s.children, t, c, u)), !(s.path == null && !s.index) && t.push({
            path: u,
            score: tP(u, s.index),
            routesMeta: c
        })
    };
    return e.forEach((s, o) => {
        var a;
        if (s.path === "" || !((a = s.path) != null && a.includes("?"))) i(s, o);
        else
            for (let l of Ax(s.path)) i(s, o, l)
    }), t
}

function Ax(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...r] = t, i = n.endsWith("?"), s = n.replace(/\?$/, "");
    if (r.length === 0) return i ? [s, ""] : [s];
    let o = Ax(r.join("/")),
        a = [];
    return a.push(...o.map(l => l === "" ? s : [s, l].join("/"))), i && a.push(...o), a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}

function QT(e) {
    e.sort((t, n) => t.score !== n.score ? n.score - t.score : nP(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const YT = /^:[\w-]+$/,
    XT = 3,
    qT = 2,
    ZT = 1,
    JT = 10,
    eP = -2,
    tm = e => e === "*";

function tP(e, t) {
    let n = e.split("/"),
        r = n.length;
    return n.some(tm) && (r += eP), t && (r += qT), n.filter(i => !tm(i)).reduce((i, s) => i + (YT.test(s) ? XT : s === "" ? ZT : JT), r)
}

function nP(e, t) {
    return e.length === t.length && e.slice(0, -1).every((r, i) => r === t[i]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function rP(e, t, n) {
    let {
        routesMeta: r
    } = e, i = {}, s = "/", o = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a],
            u = a === r.length - 1,
            c = s === "/" ? t : t.slice(s.length) || "/",
            d = nm({
                path: l.relativePath,
                caseSensitive: l.caseSensitive,
                end: u
            }, c),
            h = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = nm({
                path: l.relativePath,
                caseSensitive: l.caseSensitive,
                end: !1
            }, c)), !d) return null;
        Object.assign(i, d.params), o.push({
            params: i,
            pathname: xi([s, d.pathname]),
            pathnameBase: oP(xi([s, d.pathnameBase])),
            route: h
        }), d.pathnameBase !== "/" && (s = xi([s, d.pathnameBase]))
    }
    return o
}

function nm(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let [n, r] = iP(e.path, e.caseSensitive, e.end), i = t.match(n);
    if (!i) return null;
    let s = i[0],
        o = s.replace(/(.)\/+$/, "$1"),
        a = i.slice(1);
    return {
        params: r.reduce((u, c, d) => {
            let {
                paramName: h,
                isOptional: p
            } = c;
            if (h === "*") {
                let y = a[d] || "";
                o = s.slice(0, s.length - y.length).replace(/(.)\/+$/, "$1")
            }
            const w = a[d];
            return p && !w ? u[h] = void 0 : u[h] = (w || "").replace(/%2F/g, "/"), u
        }, {}),
        pathname: s,
        pathnameBase: o,
        pattern: e
    }
}

function iP(e, t, n) {
    t === void 0 && (t = !1), n === void 0 && (n = !0), Nx(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = [],
        i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, a, l) => (r.push({
            paramName: a,
            isOptional: l != null
        }), l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }), i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), r]
}

function sP(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Nx(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")), e
    }
}

function Mx(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
        r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const xi = e => e.join("/").replace(/\/\/+/g, "/"),
    oP = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");

function aP(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const Dx = ["post", "put", "patch", "delete"];
new Set(Dx);
const lP = ["get", ...Dx];
new Set(lP);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Wa() {
    return Wa = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Wa.apply(this, arguments)
}
const uP = x.createContext(null),
    cP = x.createContext(null),
    Lx = x.createContext(null),
    El = x.createContext(null),
    Tl = x.createContext({
        outlet: null,
        matches: [],
        isDataRoute: !1
    }),
    Ox = x.createContext(null);

function Nf() {
    return x.useContext(El) != null
}

function Ix() {
    return Nf() || tt(!1), x.useContext(El).location
}

function dP(e, t) {
    return fP(e, t)
}

function fP(e, t, n, r) {
    Nf() || tt(!1);
    let {
        navigator: i
    } = x.useContext(Lx), {
        matches: s
    } = x.useContext(Tl), o = s[s.length - 1], a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = Ix(),
        c;
    if (t) {
        var d;
        let b = typeof t == "string" ? kl(t) : t;
        l === "/" || (d = b.pathname) != null && d.startsWith(l) || tt(!1), c = b
    } else c = u;
    let h = c.pathname || "/",
        p = h;
    if (l !== "/") {
        let b = l.replace(/^\//, "").split("/");
        p = "/" + h.replace(/^\//, "").split("/").slice(b.length).join("/")
    }
    let w = KT(e, {
            pathname: p
        }),
        y = yP(w && w.map(b => Object.assign({}, b, {
            params: Object.assign({}, a, b.params),
            pathname: xi([l, i.encodeLocation ? i.encodeLocation(b.pathname).pathname : b.pathname]),
            pathnameBase: b.pathnameBase === "/" ? l : xi([l, i.encodeLocation ? i.encodeLocation(b.pathnameBase).pathname : b.pathnameBase])
        })), s, n, r);
    return t && y ? x.createElement(El.Provider, {
        value: {
            location: Wa({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: Wn.Pop
        }
    }, y) : y
}

function hP() {
    let e = bP(),
        t = aP(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e),
        n = e instanceof Error ? e.stack : null,
        i = {
            padding: "0.5rem",
            backgroundColor: "rgba(200,200,200, 0.5)"
        };
    return x.createElement(x.Fragment, null, x.createElement("h2", null, "Unexpected Application Error!"), x.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? x.createElement("pre", {
        style: i
    }, n) : null, null)
}
const pP = x.createElement(hP, null);
class mP extends x.Component {
    constructor(t) {
        super(t), this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? x.createElement(Tl.Provider, {
            value: this.props.routeContext
        }, x.createElement(Ox.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}

function gP(e) {
    let {
        routeContext: t,
        match: n,
        children: r
    } = e, i = x.useContext(uP);
    return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id), x.createElement(Tl.Provider, {
        value: t
    }, r)
}

function yP(e, t, n, r) {
    var i;
    if (t === void 0 && (t = []), n === void 0 && (n = null), r === void 0 && (r = null), e == null) {
        var s;
        if (!n) return null;
        if (n.errors) e = n.matches;
        else if ((s = r) != null && s.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
        else return null
    }
    let o = e,
        a = (i = n) == null ? void 0 : i.errors;
    if (a != null) {
        let c = o.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || tt(!1), o = o.slice(0, Math.min(o.length, c + 1))
    }
    let l = !1,
        u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < o.length; c++) {
            let d = o[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c), d.route.id) {
                let {
                    loaderData: h,
                    errors: p
                } = n, w = d.route.loader && h[d.route.id] === void 0 && (!p || p[d.route.id] === void 0);
                if (d.route.lazy || w) {
                    l = !0, u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight((c, d, h) => {
        let p, w = !1,
            y = null,
            b = null;
        n && (p = a && d.route.id ? a[d.route.id] : void 0, y = d.route.errorElement || pP, l && (u < 0 && h === 0 ? (w = !0, b = null) : u === h && (w = !0, b = d.route.hydrateFallbackElement || null)));
        let m = t.concat(o.slice(0, h + 1)),
            g = () => {
                let v;
                return p ? v = y : w ? v = b : d.route.Component ? v = x.createElement(d.route.Component, null) : d.route.element ? v = d.route.element : v = c, x.createElement(gP, {
                    match: d,
                    routeContext: {
                        outlet: c,
                        matches: m,
                        isDataRoute: n != null
                    },
                    children: v
                })
            };
        return n && (d.route.ErrorBoundary || d.route.errorElement || h === 0) ? x.createElement(mP, {
            location: n.location,
            revalidation: n.revalidation,
            component: y,
            error: p,
            children: g(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : g()
    }, null)
}
var _c = function(e) {
    return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e
}(_c || {});

function vP(e) {
    let t = x.useContext(cP);
    return t || tt(!1), t
}

function xP(e) {
    let t = x.useContext(Tl);
    return t || tt(!1), t
}

function wP(e) {
    let t = xP(),
        n = t.matches[t.matches.length - 1];
    return n.route.id || tt(!1), n.route.id
}

function bP() {
    var e;
    let t = x.useContext(Ox),
        n = vP(_c.UseRouteError),
        r = wP(_c.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}

function SP(e, t) {
    e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath
}

function zc(e) {
    tt(!1)
}

function CP(e) {
    let {
        basename: t = "/",
        children: n = null,
        location: r,
        navigationType: i = Wn.Pop,
        navigator: s,
        static: o = !1,
        future: a
    } = e;
    Nf() && tt(!1);
    let l = t.replace(/^\/*/, "/"),
        u = x.useMemo(() => ({
            basename: l,
            navigator: s,
            static: o,
            future: Wa({
                v7_relativeSplatPath: !1
            }, a)
        }), [l, a, s, o]);
    typeof r == "string" && (r = kl(r));
    let {
        pathname: c = "/",
        search: d = "",
        hash: h = "",
        state: p = null,
        key: w = "default"
    } = r, y = x.useMemo(() => {
        let b = Mx(c, l);
        return b == null ? null : {
            location: {
                pathname: b,
                search: d,
                hash: h,
                state: p,
                key: w
            },
            navigationType: i
        }
    }, [l, c, d, h, p, w, i]);
    return y == null ? null : x.createElement(Lx.Provider, {
        value: u
    }, x.createElement(El.Provider, {
        children: n,
        value: y
    }))
}

function kP(e) {
    let {
        children: t,
        location: n
    } = e;
    return dP(Bc(t), n)
}
new Promise(() => {});

function Bc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return x.Children.forEach(e, (r, i) => {
        if (!x.isValidElement(r)) return;
        let s = [...t, i];
        if (r.type === x.Fragment) {
            n.push.apply(n, Bc(r.props.children, s));
            return
        }
        r.type !== zc && tt(!1), !r.props.index || !r.props.children || tt(!1);
        let o = {
            id: r.props.id || s.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (o.children = Bc(r.props.children, s)), n.push(o)
    }), n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const EP = "6";
try {
    window.__reactRouterVersion = EP
} catch {}
const TP = "startTransition",
    rm = Hg[TP];

function PP(e) {
    let {
        basename: t,
        children: n,
        future: r,
        window: i
    } = e, s = x.useRef();
    s.current == null && (s.current = UT({
        window: i,
        v5Compat: !0
    }));
    let o = s.current,
        [a, l] = x.useState({
            action: o.action,
            location: o.location
        }),
        {
            v7_startTransition: u
        } = r || {},
        c = x.useCallback(d => {
            u && rm ? rm(() => l(d)) : l(d)
        }, [l, u]);
    return x.useLayoutEffect(() => o.listen(c), [o, c]), x.useEffect(() => SP(r), [r]), x.createElement(CP, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: r
    })
}
var im;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState"
})(im || (im = {}));
var sm;
(function(e) {
    e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration"
})(sm || (sm = {}));
const jf = x.createContext({});

function Rf(e) {
    const t = x.useRef(null);
    return t.current === null && (t.current = e()), t.current
}
const Vx = typeof window < "u",
    Fx = Vx ? x.useLayoutEffect : x.useEffect,
    Pl = x.createContext(null);

function Af(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}

function Mf(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const nn = (e, t, n) => n > t ? t : n < e ? e : n;
let Nl = () => {},
    Fi = () => {};
const wn = {},
    _x = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);

function zx(e) {
    return typeof e == "object" && e !== null
}
const Bx = e => /^0[^.\s]+$/u.test(e);

function Df(e) {
    let t;
    return () => (t === void 0 && (t = e()), t)
}
const wt = e => e,
    NP = (e, t) => n => t(e(n)),
    ho = (...e) => e.reduce(NP),
    qs = (e, t, n) => {
        const r = t - e;
        return r === 0 ? 1 : (n - e) / r
    };
class Lf {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Af(this.subscriptions, t), () => Mf(this.subscriptions, t)
    }
    notify(t, n, r) {
        const i = this.subscriptions.length;
        if (i)
            if (i === 1) this.subscriptions[0](t, n, r);
            else
                for (let s = 0; s < i; s++) {
                    const o = this.subscriptions[s];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const Jt = e => e * 1e3,
    vt = e => e / 1e3;

function $x(e, t) {
    return t ? e * (1e3 / t) : 0
}
const Ux = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
    jP = 1e-7,
    RP = 12;

function AP(e, t, n, r, i) {
    let s, o, a = 0;
    do o = t + (n - t) / 2, s = Ux(o, r, i) - e, s > 0 ? n = o : t = o; while (Math.abs(s) > jP && ++a < RP);
    return o
}

function po(e, t, n, r) {
    if (e === t && n === r) return wt;
    const i = s => AP(s, 0, 1, e, n);
    return s => s === 0 || s === 1 ? s : Ux(i(s), t, r)
}
const Wx = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
    Hx = e => t => 1 - e(1 - t),
    Kx = po(.33, 1.53, .69, .99),
    Of = Hx(Kx),
    Gx = Wx(Of),
    Qx = e => (e *= 2) < 1 ? .5 * Of(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))),
    If = e => 1 - Math.sin(Math.acos(e)),
    Yx = Hx(If),
    Xx = Wx(If),
    MP = po(.42, 0, 1, 1),
    DP = po(0, 0, .58, 1),
    qx = po(.42, 0, .58, 1),
    LP = e => Array.isArray(e) && typeof e[0] != "number",
    Zx = e => Array.isArray(e) && typeof e[0] == "number",
    om = {
        linear: wt,
        easeIn: MP,
        easeInOut: qx,
        easeOut: DP,
        circIn: If,
        circInOut: Xx,
        circOut: Yx,
        backIn: Of,
        backInOut: Gx,
        backOut: Kx,
        anticipate: Qx
    },
    OP = e => typeof e == "string",
    am = e => {
        if (Zx(e)) {
            Fi(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
            const [t, n, r, i] = e;
            return po(t, n, r, i)
        } else if (OP(e)) return Fi(om[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), om[e];
        return e
    },
    Uo = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"],
    lm = {
        value: null,
        addProjectionMetrics: null
    };

function IP(e, t) {
    let n = new Set,
        r = new Set,
        i = !1,
        s = !1;
    const o = new WeakSet;
    let a = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        l = 0;

    function u(d) {
        o.has(d) && (c.schedule(d), e()), l++, d(a)
    }
    const c = {
        schedule: (d, h = !1, p = !1) => {
            const y = p && i ? n : r;
            return h && o.add(d), y.has(d) || y.add(d), d
        },
        cancel: d => {
            r.delete(d), o.delete(d)
        },
        process: d => {
            if (a = d, i) {
                s = !0;
                return
            }
            i = !0, [n, r] = [r, n], n.forEach(u), t && lm.value && lm.value.frameloop[t].push(l), l = 0, n.clear(), i = !1, s && (s = !1, c.process(d))
        }
    };
    return c
}
const VP = 40;

function Jx(e, t) {
    let n = !1,
        r = !0;
    const i = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        s = () => n = !0,
        o = Uo.reduce((v, S) => (v[S] = IP(s, t ? S : void 0), v), {}),
        {
            setup: a,
            read: l,
            resolveKeyframes: u,
            preUpdate: c,
            update: d,
            preRender: h,
            render: p,
            postRender: w
        } = o,
        y = () => {
            const v = wn.useManualTiming ? i.timestamp : performance.now();
            n = !1, wn.useManualTiming || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(v - i.timestamp, VP), 1)), i.timestamp = v, i.isProcessing = !0, a.process(i), l.process(i), u.process(i), c.process(i), d.process(i), h.process(i), p.process(i), w.process(i), i.isProcessing = !1, n && t && (r = !1, e(y))
        },
        b = () => {
            n = !0, r = !0, i.isProcessing || e(y)
        };
    return {
        schedule: Uo.reduce((v, S) => {
            const C = o[S];
            return v[S] = (k, E = !1, T = !1) => (n || b(), C.schedule(k, E, T)), v
        }, {}),
        cancel: v => {
            for (let S = 0; S < Uo.length; S++) o[Uo[S]].cancel(v)
        },
        state: i,
        steps: o
    }
}
const {
    schedule: ue,
    cancel: or,
    state: Re,
    steps: yu
} = Jx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : wt, !0);
let la;

function FP() {
    la = void 0
}
const We = {
        now: () => (la === void 0 && We.set(Re.isProcessing || wn.useManualTiming ? Re.timestamp : performance.now()), la),
        set: e => {
            la = e, queueMicrotask(FP)
        }
    },
    e1 = e => t => typeof t == "string" && t.startsWith(e),
    t1 = e1("--"),
    _P = e1("var(--"),
    Vf = e => _P(e) ? zP.test(e.split("/*")[0].trim()) : !1,
    zP = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;

function um(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const Ki = {
        test: e => typeof e == "number",
        parse: parseFloat,
        transform: e => e
    },
    Zs = { ...Ki,
        transform: e => nn(0, 1, e)
    },
    Wo = { ...Ki,
        default: 1
    },
    Es = e => Math.round(e * 1e5) / 1e5,
    Ff = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function BP(e) {
    return e == null
}
const $P = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    _f = (e, t) => n => !!(typeof n == "string" && $P.test(n) && n.startsWith(e) || t && !BP(n) && Object.prototype.hasOwnProperty.call(n, t)),
    n1 = (e, t, n) => r => {
        if (typeof r != "string") return r;
        const [i, s, o, a] = r.match(Ff);
        return {
            [e]: parseFloat(i),
            [t]: parseFloat(s),
            [n]: parseFloat(o),
            alpha: a !== void 0 ? parseFloat(a) : 1
        }
    },
    UP = e => nn(0, 255, e),
    vu = { ...Ki,
        transform: e => Math.round(UP(e))
    },
    Sr = {
        test: _f("rgb", "red"),
        parse: n1("red", "green", "blue"),
        transform: ({
            red: e,
            green: t,
            blue: n,
            alpha: r = 1
        }) => "rgba(" + vu.transform(e) + ", " + vu.transform(t) + ", " + vu.transform(n) + ", " + Es(Zs.transform(r)) + ")"
    };

function WP(e) {
    let t = "",
        n = "",
        r = "",
        i = "";
    return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
const $c = {
        test: _f("#"),
        parse: WP,
        transform: Sr.transform
    },
    mo = e => ({
        test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
        parse: parseFloat,
        transform: t => `${t}${e}`
    }),
    Mn = mo("deg"),
    en = mo("%"),
    F = mo("px"),
    HP = mo("vh"),
    KP = mo("vw"),
    cm = { ...en,
        parse: e => en.parse(e) / 100,
        transform: e => en.transform(e * 100)
    },
    ai = {
        test: _f("hsl", "hue"),
        parse: n1("hue", "saturation", "lightness"),
        transform: ({
            hue: e,
            saturation: t,
            lightness: n,
            alpha: r = 1
        }) => "hsla(" + Math.round(e) + ", " + en.transform(Es(t)) + ", " + en.transform(Es(n)) + ", " + Es(Zs.transform(r)) + ")"
    },
    be = {
        test: e => Sr.test(e) || $c.test(e) || ai.test(e),
        parse: e => Sr.test(e) ? Sr.parse(e) : ai.test(e) ? ai.parse(e) : $c.parse(e),
        transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Sr.transform(e) : ai.transform(e),
        getAnimatableNone: e => {
            const t = be.parse(e);
            return t.alpha = 0, be.transform(t)
        }
    },
    GP = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function QP(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(Ff)) == null ? void 0 : t.length) || 0) + (((n = e.match(GP)) == null ? void 0 : n.length) || 0) > 0
}
const r1 = "number",
    i1 = "color",
    YP = "var",
    XP = "var(",
    dm = "${}",
    qP = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function Js(e) {
    const t = e.toString(),
        n = [],
        r = {
            color: [],
            number: [],
            var: []
        },
        i = [];
    let s = 0;
    const a = t.replace(qP, l => (be.test(l) ? (r.color.push(s), i.push(i1), n.push(be.parse(l))) : l.startsWith(XP) ? (r.var.push(s), i.push(YP), n.push(l)) : (r.number.push(s), i.push(r1), n.push(parseFloat(l))), ++s, dm)).split(dm);
    return {
        values: n,
        split: a,
        indexes: r,
        types: i
    }
}

function s1(e) {
    return Js(e).values
}

function o1(e) {
    const {
        split: t,
        types: n
    } = Js(e), r = t.length;
    return i => {
        let s = "";
        for (let o = 0; o < r; o++)
            if (s += t[o], i[o] !== void 0) {
                const a = n[o];
                a === r1 ? s += Es(i[o]) : a === i1 ? s += be.transform(i[o]) : s += i[o]
            }
        return s
    }
}
const ZP = e => typeof e == "number" ? 0 : be.test(e) ? be.getAnimatableNone(e) : e;

function JP(e) {
    const t = s1(e);
    return o1(e)(t.map(ZP))
}
const ar = {
    test: QP,
    parse: s1,
    createTransformer: o1,
    getAnimatableNone: JP
};

function xu(e, t, n) {
    return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}

function eN({
    hue: e,
    saturation: t,
    lightness: n,
    alpha: r
}) {
    e /= 360, t /= 100, n /= 100;
    let i = 0,
        s = 0,
        o = 0;
    if (!t) i = s = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t,
            l = 2 * n - a;
        i = xu(l, a, e + 1 / 3), s = xu(l, a, e), o = xu(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(s * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}

function Ha(e, t) {
    return n => n > 0 ? t : e
}
const pe = (e, t, n) => e + (t - e) * n,
    wu = (e, t, n) => {
        const r = e * e,
            i = n * (t * t - r) + r;
        return i < 0 ? 0 : Math.sqrt(i)
    },
    tN = [$c, Sr, ai],
    nN = e => tN.find(t => t.test(e));

function fm(e) {
    const t = nN(e);
    if (Nl(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !t) return !1;
    let n = t.parse(e);
    return t === ai && (n = eN(n)), n
}
const hm = (e, t) => {
        const n = fm(e),
            r = fm(t);
        if (!n || !r) return Ha(e, t);
        const i = { ...n
        };
        return s => (i.red = wu(n.red, r.red, s), i.green = wu(n.green, r.green, s), i.blue = wu(n.blue, r.blue, s), i.alpha = pe(n.alpha, r.alpha, s), Sr.transform(i))
    },
    Uc = new Set(["none", "hidden"]);

function rN(e, t) {
    return Uc.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}

function iN(e, t) {
    return n => pe(e, t, n)
}

function zf(e) {
    return typeof e == "number" ? iN : typeof e == "string" ? Vf(e) ? Ha : be.test(e) ? hm : aN : Array.isArray(e) ? a1 : typeof e == "object" ? be.test(e) ? hm : sN : Ha
}

function a1(e, t) {
    const n = [...e],
        r = n.length,
        i = e.map((s, o) => zf(s)(s, t[o]));
    return s => {
        for (let o = 0; o < r; o++) n[o] = i[o](s);
        return n
    }
}

function sN(e, t) {
    const n = { ...e,
            ...t
        },
        r = {};
    for (const i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = zf(e[i])(e[i], t[i]));
    return i => {
        for (const s in r) n[s] = r[s](i);
        return n
    }
}

function oN(e, t) {
    const n = [],
        r = {
            color: 0,
            var: 0,
            number: 0
        };
    for (let i = 0; i < t.values.length; i++) {
        const s = t.types[i],
            o = e.indexes[s][r[s]],
            a = e.values[o] ? ? 0;
        n[i] = a, r[s]++
    }
    return n
}
const aN = (e, t) => {
    const n = ar.createTransformer(t),
        r = Js(e),
        i = Js(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Uc.has(e) && !i.values.length || Uc.has(t) && !r.values.length ? rN(e, t) : ho(a1(oN(r, i), i.values), n) : (Nl(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Ha(e, t))
};

function l1(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? pe(e, t, n) : zf(e)(e, t)
}
const lN = e => {
        const t = ({
            timestamp: n
        }) => e(n);
        return {
            start: (n = !0) => ue.update(t, n),
            stop: () => or(t),
            now: () => Re.isProcessing ? Re.timestamp : We.now()
        }
    },
    u1 = (e, t, n = 10) => {
        let r = "";
        const i = Math.max(Math.round(t / n), 2);
        for (let s = 0; s < i; s++) r += Math.round(e(s / (i - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${r.substring(0,r.length-2)})`
    },
    Ka = 2e4;

function Bf(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Ka;) t += n, r = e.next(t);
    return t >= Ka ? 1 / 0 : t
}

function uN(e, t = 100, n) {
    const r = n({ ...e,
            keyframes: [0, t]
        }),
        i = Math.min(Bf(r), Ka);
    return {
        type: "keyframes",
        ease: s => r.next(i * s).value / t,
        duration: vt(i)
    }
}
const cN = 5;

function c1(e, t, n) {
    const r = Math.max(t - cN, 0);
    return $x(n - e(r), t - r)
}
const fe = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        velocity: 0,
        duration: 800,
        bounce: .3,
        visualDuration: .3,
        restSpeed: {
            granular: .01,
            default: 2
        },
        restDelta: {
            granular: .005,
            default: .5
        },
        minDuration: .01,
        maxDuration: 10,
        minDamping: .05,
        maxDamping: 1
    },
    bu = .001;

function dN({
    duration: e = fe.duration,
    bounce: t = fe.bounce,
    velocity: n = fe.velocity,
    mass: r = fe.mass
}) {
    let i, s;
    Nl(e <= Jt(fe.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let o = 1 - t;
    o = nn(fe.minDamping, fe.maxDamping, o), e = nn(fe.minDuration, fe.maxDuration, vt(e)), o < 1 ? (i = u => {
        const c = u * o,
            d = c * e,
            h = c - n,
            p = Wc(u, o),
            w = Math.exp(-d);
        return bu - h / p * w
    }, s = u => {
        const d = u * o * e,
            h = d * n + n,
            p = Math.pow(o, 2) * Math.pow(u, 2) * e,
            w = Math.exp(-d),
            y = Wc(Math.pow(u, 2), o);
        return (-i(u) + bu > 0 ? -1 : 1) * ((h - p) * w) / y
    }) : (i = u => {
        const c = Math.exp(-u * e),
            d = (u - n) * e + 1;
        return -bu + c * d
    }, s = u => {
        const c = Math.exp(-u * e),
            d = (n - u) * (e * e);
        return c * d
    });
    const a = 5 / e,
        l = hN(i, s, a);
    if (e = Jt(e), isNaN(l)) return {
        stiffness: fe.stiffness,
        damping: fe.damping,
        duration: e
    }; {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: o * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const fN = 12;

function hN(e, t, n) {
    let r = n;
    for (let i = 1; i < fN; i++) r = r - e(r) / t(r);
    return r
}

function Wc(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const pN = ["duration", "bounce"],
    mN = ["stiffness", "damping", "mass"];

function pm(e, t) {
    return t.some(n => e[n] !== void 0)
}

function gN(e) {
    let t = {
        velocity: fe.velocity,
        stiffness: fe.stiffness,
        damping: fe.damping,
        mass: fe.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!pm(e, mN) && pm(e, pN))
        if (e.visualDuration) {
            const n = e.visualDuration,
                r = 2 * Math.PI / (n * 1.2),
                i = r * r,
                s = 2 * nn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = { ...t,
                mass: fe.mass,
                stiffness: i,
                damping: s
            }
        } else {
            const n = dN(e);
            t = { ...t,
                ...n,
                mass: fe.mass
            }, t.isResolvedFromDuration = !0
        }
    return t
}

function Ga(e = fe.visualDuration, t = fe.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {
        restSpeed: r,
        restDelta: i
    } = n;
    const s = n.keyframes[0],
        o = n.keyframes[n.keyframes.length - 1],
        a = {
            done: !1,
            value: s
        },
        {
            stiffness: l,
            damping: u,
            mass: c,
            duration: d,
            velocity: h,
            isResolvedFromDuration: p
        } = gN({ ...n,
            velocity: -vt(n.velocity || 0)
        }),
        w = h || 0,
        y = u / (2 * Math.sqrt(l * c)),
        b = o - s,
        m = vt(Math.sqrt(l / c)),
        g = Math.abs(b) < 5;
    r || (r = g ? fe.restSpeed.granular : fe.restSpeed.default), i || (i = g ? fe.restDelta.granular : fe.restDelta.default);
    let v;
    if (y < 1) {
        const C = Wc(m, y);
        v = k => {
            const E = Math.exp(-y * m * k);
            return o - E * ((w + y * m * b) / C * Math.sin(C * k) + b * Math.cos(C * k))
        }
    } else if (y === 1) v = C => o - Math.exp(-m * C) * (b + (w + m * b) * C);
    else {
        const C = m * Math.sqrt(y * y - 1);
        v = k => {
            const E = Math.exp(-y * m * k),
                T = Math.min(C * k, 300);
            return o - E * ((w + y * m * b) * Math.sinh(T) + C * b * Math.cosh(T)) / C
        }
    }
    const S = {
        calculatedDuration: p && d || null,
        next: C => {
            const k = v(C);
            if (p) a.done = C >= d;
            else {
                let E = C === 0 ? w : 0;
                y < 1 && (E = C === 0 ? Jt(w) : c1(v, C, k));
                const T = Math.abs(E) <= r,
                    R = Math.abs(o - k) <= i;
                a.done = T && R
            }
            return a.value = a.done ? o : k, a
        },
        toString: () => {
            const C = Math.min(Bf(S), Ka),
                k = u1(E => S.next(C * E).value, C, 30);
            return C + "ms " + k
        },
        toTransition: () => {}
    };
    return S
}
Ga.applyToOptions = e => {
    const t = uN(e, 100, Ga);
    return e.ease = t.ease, e.duration = Jt(t.duration), e.type = "keyframes", e
};

function Hc({
    keyframes: e,
    velocity: t = 0,
    power: n = .8,
    timeConstant: r = 325,
    bounceDamping: i = 10,
    bounceStiffness: s = 500,
    modifyTarget: o,
    min: a,
    max: l,
    restDelta: u = .5,
    restSpeed: c
}) {
    const d = e[0],
        h = {
            done: !1,
            value: d
        },
        p = T => a !== void 0 && T < a || l !== void 0 && T > l,
        w = T => a === void 0 ? l : l === void 0 || Math.abs(a - T) < Math.abs(l - T) ? a : l;
    let y = n * t;
    const b = d + y,
        m = o === void 0 ? b : o(b);
    m !== b && (y = m - d);
    const g = T => -y * Math.exp(-T / r),
        v = T => m + g(T),
        S = T => {
            const R = g(T),
                A = v(T);
            h.done = Math.abs(R) <= u, h.value = h.done ? m : A
        };
    let C, k;
    const E = T => {
        p(h.value) && (C = T, k = Ga({
            keyframes: [h.value, w(h.value)],
            velocity: c1(v, T, h.value),
            damping: i,
            stiffness: s,
            restDelta: u,
            restSpeed: c
        }))
    };
    return E(0), {
        calculatedDuration: null,
        next: T => {
            let R = !1;
            return !k && C === void 0 && (R = !0, S(T), E(T)), C !== void 0 && T >= C ? k.next(T - C) : (!R && S(T), h)
        }
    }
}

function yN(e, t, n) {
    const r = [],
        i = n || wn.mix || l1,
        s = e.length - 1;
    for (let o = 0; o < s; o++) {
        let a = i(e[o], e[o + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[o] || wt : t;
            a = ho(l, a)
        }
        r.push(a)
    }
    return r
}

function vN(e, t, {
    clamp: n = !0,
    ease: r,
    mixer: i
} = {}) {
    const s = e.length;
    if (Fi(s === t.length, "Both input and output ranges must be the same length", "range-length"), s === 1) return () => t[0];
    if (s === 2 && t[0] === t[1]) return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[s - 1] && (e = [...e].reverse(), t = [...t].reverse());
    const a = yN(t, r, i),
        l = a.length,
        u = c => {
            if (o && c < e[0]) return t[0];
            let d = 0;
            if (l > 1)
                for (; d < e.length - 2 && !(c < e[d + 1]); d++);
            const h = qs(e[d], e[d + 1], c);
            return a[d](h)
        };
    return n ? c => u(nn(e[0], e[s - 1], c)) : u
}

function xN(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const i = qs(0, t, r);
        e.push(pe(n, 1, i))
    }
}

function wN(e) {
    const t = [0];
    return xN(t, e.length - 1), t
}

function bN(e, t) {
    return e.map(n => n * t)
}

function SN(e, t) {
    return e.map(() => t || qx).splice(0, e.length - 1)
}

function Ts({
    duration: e = 300,
    keyframes: t,
    times: n,
    ease: r = "easeInOut"
}) {
    const i = LP(r) ? r.map(am) : am(r),
        s = {
            done: !1,
            value: t[0]
        },
        o = bN(n && n.length === t.length ? n : wN(t), e),
        a = vN(o, t, {
            ease: Array.isArray(i) ? i : SN(t, i)
        });
    return {
        calculatedDuration: e,
        next: l => (s.value = a(l), s.done = l >= e, s)
    }
}
const CN = e => e !== null;

function $f(e, {
    repeat: t,
    repeatType: n = "loop"
}, r, i = 1) {
    const s = e.filter(CN),
        a = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return !a || r === void 0 ? s[a] : r
}
const kN = {
    decay: Hc,
    inertia: Hc,
    tween: Ts,
    keyframes: Ts,
    spring: Ga
};

function d1(e) {
    typeof e.type == "string" && (e.type = kN[e.type])
}
class Uf {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        })
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const EN = e => e / 100;
class Wf extends Uf {
    constructor(t) {
        super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
            var r, i;
            const {
                motionValue: n
            } = this.options;
            n && n.updatedAt !== We.now() && this.tick(We.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (i = (r = this.options).onStop) == null || i.call(r))
        }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {
            options: t
        } = this;
        d1(t);
        const {
            type: n = Ts,
            repeat: r = 0,
            repeatDelay: i = 0,
            repeatType: s,
            velocity: o = 0
        } = t;
        let {
            keyframes: a
        } = t;
        const l = n || Ts;
        l !== Ts && typeof a[0] != "number" && (this.mixKeyframes = ho(EN, l1(a[0], a[1])), a = [0, 100]);
        const u = l({ ...t,
            keyframes: a
        });
        s === "mirror" && (this.mirroredGenerator = l({ ...t,
            keyframes: [...a].reverse(),
            velocity: -o
        })), u.calculatedDuration === null && (u.calculatedDuration = Bf(u));
        const {
            calculatedDuration: c
        } = u;
        this.calculatedDuration = c, this.resolvedDuration = c + i, this.totalDuration = this.resolvedDuration * (r + 1) - i, this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n = !1) {
        const {
            generator: r,
            totalDuration: i,
            mixKeyframes: s,
            mirroredGenerator: o,
            resolvedDuration: a,
            calculatedDuration: l
        } = this;
        if (this.startTime === null) return r.next(0);
        const {
            delay: u = 0,
            keyframes: c,
            repeat: d,
            repeatType: h,
            repeatDelay: p,
            type: w,
            onUpdate: y,
            finalKeyframe: b
        } = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
        const m = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
            g = this.playbackSpeed >= 0 ? m < 0 : m > i;
        this.currentTime = Math.max(m, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
        let v = this.currentTime,
            S = r;
        if (d) {
            const T = Math.min(this.currentTime, i) / a;
            let R = Math.floor(T),
                A = T % 1;
            !A && T >= 1 && (A = 1), A === 1 && R--, R = Math.min(R, d + 1), !!(R % 2) && (h === "reverse" ? (A = 1 - A, p && (A -= p / a)) : h === "mirror" && (S = o)), v = nn(0, 1, A) * a
        }
        const C = g ? {
            done: !1,
            value: c[0]
        } : S.next(v);
        s && (C.value = s(C.value));
        let {
            done: k
        } = C;
        !g && l !== null && (k = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
        const E = this.holdTime === null && (this.state === "finished" || this.state === "running" && k);
        return E && w !== Hc && (C.value = $f(c, this.options, b, this.speed)), y && y(C.value), E && this.finish(), C
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return vt(this.calculatedDuration)
    }
    get iterationDuration() {
        const {
            delay: t = 0
        } = this.options || {};
        return this.duration + vt(t)
    }
    get time() {
        return vt(this.currentTime)
    }
    set time(t) {
        var n;
        t = Jt(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), (n = this.driver) == null || n.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        this.updateTime(We.now());
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t, n && (this.time = vt(this.currentTime))
    }
    play() {
        var i, s;
        if (this.isStopped) return;
        const {
            driver: t = lN,
            startTime: n
        } = this.options;
        this.driver || (this.driver = t(o => this.tick(o))), (s = (i = this.options).onPlay) == null || s.call(i);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ? ? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
    }
    pause() {
        this.state = "paused", this.updateTime(We.now()), this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(), this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0, this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this)
    }
}

function TN(e) {
    for (let t = 1; t < e.length; t++) e[t] ? ? (e[t] = e[t - 1])
}
const Cr = e => e * 180 / Math.PI,
    Kc = e => {
        const t = Cr(Math.atan2(e[1], e[0]));
        return Gc(t)
    },
    PN = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: Kc,
        rotateZ: Kc,
        skewX: e => Cr(Math.atan(e[1])),
        skewY: e => Cr(Math.atan(e[2])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
    },
    Gc = e => (e = e % 360, e < 0 && (e += 360), e),
    mm = Kc,
    gm = e => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
    ym = e => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
    NN = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: gm,
        scaleY: ym,
        scale: e => (gm(e) + ym(e)) / 2,
        rotateX: e => Gc(Cr(Math.atan2(e[6], e[5]))),
        rotateY: e => Gc(Cr(Math.atan2(-e[2], e[0]))),
        rotateZ: mm,
        rotate: mm,
        skewX: e => Cr(Math.atan(e[4])),
        skewY: e => Cr(Math.atan(e[1])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
    };

function Qc(e) {
    return e.includes("scale") ? 1 : 0
}

function Yc(e, t) {
    if (!e || e === "none") return Qc(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, i;
    if (n) r = NN, i = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = PN, i = a
    }
    if (!i) return Qc(t);
    const s = r[t],
        o = i[1].split(",").map(RN);
    return typeof s == "function" ? s(o) : o[s]
}
const jN = (e, t) => {
    const {
        transform: n = "none"
    } = getComputedStyle(e);
    return Yc(n, t)
};

function RN(e) {
    return parseFloat(e.trim())
}
const Gi = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    Qi = new Set(Gi),
    vm = e => e === Ki || e === F,
    AN = new Set(["x", "y", "z"]),
    MN = Gi.filter(e => !AN.has(e));

function DN(e) {
    const t = [];
    return MN.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0))
    }), t
}
const Hn = {
    width: ({
        x: e
    }, {
        paddingLeft: t = "0",
        paddingRight: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({
        y: e
    }, {
        paddingTop: t = "0",
        paddingBottom: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {
        top: t
    }) => parseFloat(t),
    left: (e, {
        left: t
    }) => parseFloat(t),
    bottom: ({
        y: e
    }, {
        top: t
    }) => parseFloat(t) + (e.max - e.min),
    right: ({
        x: e
    }, {
        left: t
    }) => parseFloat(t) + (e.max - e.min),
    x: (e, {
        transform: t
    }) => Yc(t, "x"),
    y: (e, {
        transform: t
    }) => Yc(t, "y")
};
Hn.translateX = Hn.x;
Hn.translateY = Hn.y;
const Mr = new Set;
let Xc = !1,
    qc = !1,
    Zc = !1;

function f1() {
    if (qc) {
        const e = Array.from(Mr).filter(r => r.needsMeasurement),
            t = new Set(e.map(r => r.element)),
            n = new Map;
        t.forEach(r => {
            const i = DN(r);
            i.length && (n.set(r, i), r.render())
        }), e.forEach(r => r.measureInitialState()), t.forEach(r => {
            r.render();
            const i = n.get(r);
            i && i.forEach(([s, o]) => {
                var a;
                (a = r.getValue(s)) == null || a.set(o)
            })
        }), e.forEach(r => r.measureEndState()), e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        })
    }
    qc = !1, Xc = !1, Mr.forEach(e => e.complete(Zc)), Mr.clear()
}

function h1() {
    Mr.forEach(e => {
        e.readKeyframes(), e.needsMeasurement && (qc = !0)
    })
}

function LN() {
    Zc = !0, h1(), f1(), Zc = !1
}
class Hf {
    constructor(t, n, r, i, s, o = !1) {
        this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = r, this.motionValue = i, this.element = s, this.isAsync = o
    }
    scheduleResolve() {
        this.state = "scheduled", this.isAsync ? (Mr.add(this), Xc || (Xc = !0, ue.read(h1), ue.resolveKeyframes(f1))) : (this.readKeyframes(), this.complete())
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: n,
            element: r,
            motionValue: i
        } = this;
        if (t[0] === null) {
            const s = i == null ? void 0 : i.get(),
                o = t[t.length - 1];
            if (s !== void 0) t[0] = s;
            else if (r && n) {
                const a = r.readValue(n, o);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = o), i && s === void 0 && i.set(t[0])
        }
        TN(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t = !1) {
        this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), Mr.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Mr.delete(this), this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const ON = e => e.startsWith("--");

function IN(e, t, n) {
    ON(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const VN = Df(() => window.ScrollTimeline !== void 0),
    FN = {};

function _N(e, t) {
    const n = Df(e);
    return () => FN[t] ? ? n()
}
const p1 = _N(() => {
        try {
            document.createElement("div").animate({
                opacity: 0
            }, {
                easing: "linear(0, 1)"
            })
        } catch {
            return !1
        }
        return !0
    }, "linearEasing"),
    fs = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
    xm = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: fs([0, .65, .55, 1]),
        circOut: fs([.55, 0, 1, .45]),
        backIn: fs([.31, .01, .66, -.59]),
        backOut: fs([.33, 1.53, .69, .99])
    };

function m1(e, t) {
    if (e) return typeof e == "function" ? p1() ? u1(e, t) : "ease-out" : Zx(e) ? fs(e) : Array.isArray(e) ? e.map(n => m1(n, t) || xm.easeOut) : xm[e]
}

function zN(e, t, n, {
    delay: r = 0,
    duration: i = 300,
    repeat: s = 0,
    repeatType: o = "loop",
    ease: a = "easeOut",
    times: l
} = {}, u = void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = m1(a, i);
    Array.isArray(d) && (c.easing = d);
    const h = {
        delay: r,
        duration: i,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: s + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    };
    return u && (h.pseudoElement = u), e.animate(c, h)
}

function g1(e) {
    return typeof e == "function" && "applyToOptions" in e
}

function BN({
    type: e,
    ...t
}) {
    return g1(e) && p1() ? e.applyToOptions(t) : (t.duration ? ? (t.duration = 300), t.ease ? ? (t.ease = "easeOut"), t)
}
class $N extends Uf {
    constructor(t) {
        if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t) return;
        const {
            element: n,
            name: r,
            keyframes: i,
            pseudoElement: s,
            allowFlatten: o = !1,
            finalKeyframe: a,
            onComplete: l
        } = t;
        this.isPseudoElement = !!s, this.allowFlatten = o, this.options = t, Fi(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = BN(t);
        this.animation = zN(n, r, i, u, s), u.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !s) {
                const c = $f(i, this.options, a, this.speed);
                this.updateMotionValue ? this.updateMotionValue(c) : IN(n, r, c), this.animation.cancel()
            }
            l == null || l(), this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const {
            state: t
        } = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var t, n;
        this.isPseudoElement || (n = (t = this.animation).commitStyles) == null || n.call(t)
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return vt(Number(t))
    }
    get iterationDuration() {
        const {
            delay: t = 0
        } = this.options || {};
        return this.duration + vt(t)
    }
    get time() {
        return vt(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = Jt(t)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ? ? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({
        timeline: t,
        observe: n
    }) {
        var r;
        return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({
            easing: "linear"
        })), this.animation.onfinish = null, t && VN() ? (this.animation.timeline = t, wt) : n(this)
    }
}
const y1 = {
    anticipate: Qx,
    backInOut: Gx,
    circInOut: Xx
};

function UN(e) {
    return e in y1
}

function WN(e) {
    typeof e.ease == "string" && UN(e.ease) && (e.ease = y1[e.ease])
}
const Su = 10;
class HN extends $N {
    constructor(t) {
        WN(t), d1(t), super(t), t.startTime !== void 0 && (this.startTime = t.startTime), this.options = t
    }
    updateMotionValue(t) {
        const {
            motionValue: n,
            onUpdate: r,
            onComplete: i,
            element: s,
            ...o
        } = this.options;
        if (!n) return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Wf({ ...o,
                autoplay: !1
            }),
            l = Math.max(Su, We.now() - this.startTime),
            u = nn(0, Su, l - Su);
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, a.sample(l).value, u), a.stop()
    }
}
const wm = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (ar.test(e) || e === "0") && !e.startsWith("url("));

function KN(e) {
    const t = e[0];
    if (e.length === 1) return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t) return !0
}

function GN(e, t, n, r) {
    const i = e[0];
    if (i === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    const s = e[e.length - 1],
        o = wm(i, t),
        a = wm(s, t);
    return Nl(o === a, `You are trying to animate ${t} from "${i}" to "${s}". "${o?s:i}" is not an animatable value.`, "value-not-animatable"), !o || !a ? !1 : KN(e) || (n === "spring" || g1(n)) && r
}

function Jc(e) {
    e.duration = 0, e.type = "keyframes"
}
const QN = new Set(["opacity", "clipPath", "filter", "transform"]),
    YN = Df(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function XN(e) {
    var c;
    const {
        motionValue: t,
        name: n,
        repeatDelay: r,
        repeatType: i,
        damping: s,
        type: o
    } = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current) instanceof HTMLElement)) return !1;
    const {
        onUpdate: l,
        transformTemplate: u
    } = t.owner.getProps();
    return YN() && n && QN.has(n) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && s !== 0 && o !== "inertia"
}
const qN = 40;
class ZN extends Uf {
    constructor({
        autoplay: t = !0,
        delay: n = 0,
        type: r = "keyframes",
        repeat: i = 0,
        repeatDelay: s = 0,
        repeatType: o = "loop",
        keyframes: a,
        name: l,
        motionValue: u,
        element: c,
        ...d
    }) {
        var w;
        super(), this.stop = () => {
            var y, b;
            this._animation && (this._animation.stop(), (y = this.stopTimeline) == null || y.call(this)), (b = this.keyframeResolver) == null || b.cancel()
        }, this.createdAt = We.now();
        const h = {
                autoplay: t,
                delay: n,
                type: r,
                repeat: i,
                repeatDelay: s,
                repeatType: o,
                name: l,
                motionValue: u,
                element: c,
                ...d
            },
            p = (c == null ? void 0 : c.KeyframeResolver) || Hf;
        this.keyframeResolver = new p(a, (y, b, m) => this.onKeyframesResolved(y, b, h, !m), l, u, c), (w = this.keyframeResolver) == null || w.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, i) {
        this.keyframeResolver = void 0;
        const {
            name: s,
            type: o,
            velocity: a,
            delay: l,
            isHandoff: u,
            onUpdate: c
        } = r;
        this.resolvedAt = We.now(), GN(t, s, o, a) || ((wn.instantAnimations || !l) && (c == null || c($f(t, r, n))), t[0] = t[t.length - 1], Jc(r), r.repeat = 0);
        const h = {
                startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > qN ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
                finalKeyframe: n,
                ...r,
                keyframes: t
            },
            p = !u && XN(h) ? new HN({ ...h,
                element: h.motionValue.owner.current
            }) : new Wf(h);
        p.finished.then(() => this.notifyFinished()).catch(wt), this.pendingTimeline && (this.stopTimeline = p.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = p
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then(() => {})
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(), LN()), this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel()
    }
}
const JN = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function ej(e) {
    const t = JN.exec(e);
    if (!t) return [, ];
    const [, n, r, i] = t;
    return [`--${n??r}`, i]
}
const tj = 4;

function v1(e, t, n = 1) {
    Fi(n <= tj, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r, i] = ej(e);
    if (!r) return;
    const s = window.getComputedStyle(t).getPropertyValue(r);
    if (s) {
        const o = s.trim();
        return _x(o) ? parseFloat(o) : o
    }
    return Vf(i) ? v1(i, t, n + 1) : i
}

function Kf(e, t) {
    return (e == null ? void 0 : e[t]) ? ? (e == null ? void 0 : e.default) ? ? e
}
const nj = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    rj = e => ({
        type: "spring",
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    ij = {
        type: "keyframes",
        duration: .8
    },
    sj = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    oj = (e, {
        keyframes: t
    }) => t.length > 2 ? ij : Qi.has(e) ? e.startsWith("scale") ? rj(t[1]) : nj : sj;

function aj({
    when: e,
    delay: t,
    delayChildren: n,
    staggerChildren: r,
    staggerDirection: i,
    repeat: s,
    repeatType: o,
    repeatDelay: a,
    from: l,
    elapsed: u,
    ...c
}) {
    return !!Object.keys(c).length
}
const lj = e => e !== null;

function uj(e, {
    repeat: t,
    repeatType: n = "loop"
}, r) {
    const i = e.filter(lj),
        s = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !s || r === void 0 ? i[s] : r
}

function x1(e, t, n, r = 0, i = 1) {
    const s = Array.from(e).sort((u, c) => u.sortNodePosition(c)).indexOf(t),
        o = e.size,
        a = (o - 1) * r;
    return typeof n == "function" ? n(s, o) : i === 1 ? s * r : a - s * r
}
const Gf = (e, t, n, r = {}, i, s) => o => {
        const a = Kf(r, e) || {},
            l = a.delay || r.delay || 0;
        let {
            elapsed: u = 0
        } = r;
        u = u - Jt(l);
        const c = {
            keyframes: Array.isArray(n) ? n : [null, n],
            ease: "easeOut",
            velocity: t.getVelocity(),
            ...a,
            delay: -u,
            onUpdate: h => {
                t.set(h), a.onUpdate && a.onUpdate(h)
            },
            onComplete: () => {
                o(), a.onComplete && a.onComplete()
            },
            name: e,
            motionValue: t,
            element: s ? void 0 : i
        };
        aj(a) || Object.assign(c, oj(e, c)), c.duration && (c.duration = Jt(c.duration)), c.repeatDelay && (c.repeatDelay = Jt(c.repeatDelay)), c.from !== void 0 && (c.keyframes[0] = c.from);
        let d = !1;
        if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (Jc(c), c.delay === 0 && (d = !0)), (wn.instantAnimations || wn.skipAnimations) && (d = !0, Jc(c), c.delay = 0), c.allowFlatten = !a.type && !a.ease, d && !s && t.get() !== void 0) {
            const h = uj(c.keyframes, a);
            if (h !== void 0) {
                ue.update(() => {
                    c.onUpdate(h), c.onComplete()
                });
                return
            }
        }
        return a.isSync ? new Wf(c) : new ZN(c)
    },
    w1 = new Set(["width", "height", "top", "left", "right", "bottom", ...Gi]),
    bm = 30,
    cj = e => !isNaN(parseFloat(e));
class dj {
    constructor(t, n = {}) {
        this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = r => {
            var s;
            const i = We.now();
            if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && ((s = this.events.change) == null || s.notify(this.current), this.dependents))
                for (const o of this.dependents) o.dirty()
        }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t, this.updatedAt = We.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = cj(this.current))
    }
    setPrevFrameValue(t = this.current) {
        this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new Lf);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(), ue.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const t in this.events) this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t, this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n = !0) {
        this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set), this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = We.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > bm) return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, bm);
        return $x(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(), new Promise(n => {
            this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function _i(e, t) {
    return new dj(e, t)
}

function Sm(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach((n, r) => {
        t[0][r] = n.get(), t[1][r] = n.getVelocity()
    }), t
}

function Qf(e, t, n, r) {
    if (typeof t == "function") {
        const [i, s] = Sm(r);
        t = t(n !== void 0 ? n : e.custom, i, s)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
        const [i, s] = Sm(r);
        t = t(n !== void 0 ? n : e.custom, i, s)
    }
    return t
}

function wi(e, t, n) {
    const r = e.getProps();
    return Qf(r, t, n !== void 0 ? n : r.custom, e)
}
const ed = e => Array.isArray(e);

function fj(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, _i(n))
}

function hj(e) {
    return ed(e) ? e[e.length - 1] || 0 : e
}

function pj(e, t) {
    const n = wi(e, t);
    let {
        transitionEnd: r = {},
        transition: i = {},
        ...s
    } = n || {};
    s = { ...s,
        ...r
    };
    for (const o in s) {
        const a = hj(s[o]);
        fj(e, o, a)
    }
}
const _e = e => !!(e && e.getVelocity);

function mj(e) {
    return !!(_e(e) && e.add)
}

function td(e, t) {
    const n = e.getValue("willChange");
    if (mj(n)) return n.add(t);
    if (!n && wn.WillChange) {
        const r = new wn.WillChange("auto");
        e.addValue("willChange", r), r.add(t)
    }
}

function Yf(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const gj = "framerAppearId",
    b1 = "data-" + Yf(gj);

function S1(e) {
    return e.props[b1]
}

function yj({
    protectedKeys: e,
    needsAnimating: t
}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1, r
}

function C1(e, t, {
    delay: n = 0,
    transitionOverride: r,
    type: i
} = {}) {
    let {
        transition: s = e.getDefaultTransition(),
        transitionEnd: o,
        ...a
    } = t;
    r && (s = r);
    const l = [],
        u = i && e.animationState && e.animationState.getState()[i];
    for (const c in a) {
        const d = e.getValue(c, e.latestValues[c] ? ? null),
            h = a[c];
        if (h === void 0 || u && yj(u, c)) continue;
        const p = {
                delay: n,
                ...Kf(s || {}, c)
            },
            w = d.get();
        if (w !== void 0 && !d.isAnimating && !Array.isArray(h) && h === w && !p.velocity) continue;
        let y = !1;
        if (window.MotionHandoffAnimation) {
            const m = S1(e);
            if (m) {
                const g = window.MotionHandoffAnimation(m, c, ue);
                g !== null && (p.startTime = g, y = !0)
            }
        }
        td(e, c), d.start(Gf(c, d, h, e.shouldReduceMotion && w1.has(c) ? {
            type: !1
        } : p, e, y));
        const b = d.animation;
        b && l.push(b)
    }
    return o && Promise.all(l).then(() => {
        ue.update(() => {
            o && pj(e, o)
        })
    }), l
}

function nd(e, t, n = {}) {
    var l;
    const r = wi(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {
        transition: i = e.getDefaultTransition() || {}
    } = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    const s = r ? () => Promise.all(C1(e, r, n)) : () => Promise.resolve(),
        o = e.variantChildren && e.variantChildren.size ? (u = 0) => {
            const {
                delayChildren: c = 0,
                staggerChildren: d,
                staggerDirection: h
            } = i;
            return vj(e, t, u, c, d, h, n)
        } : () => Promise.resolve(),
        {
            when: a
        } = i;
    if (a) {
        const [u, c] = a === "beforeChildren" ? [s, o] : [o, s];
        return u().then(() => c())
    } else return Promise.all([s(), o(n.delay)])
}

function vj(e, t, n = 0, r = 0, i = 0, s = 1, o) {
    const a = [];
    for (const l of e.variantChildren) l.notify("AnimationStart", t), a.push(nd(l, t, { ...o,
        delay: n + (typeof r == "function" ? 0 : r) + x1(e.variantChildren, l, r, i, s)
    }).then(() => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}

function xj(e, t, n = {}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const i = t.map(s => nd(e, s, n));
        r = Promise.all(i)
    } else if (typeof t == "string") r = nd(e, t, n);
    else {
        const i = typeof t == "function" ? wi(e, t, n.custom) : t;
        r = Promise.all(C1(e, i, n))
    }
    return r.then(() => {
        e.notify("AnimationComplete", t)
    })
}
const wj = {
        test: e => e === "auto",
        parse: e => e
    },
    k1 = e => t => t.test(e),
    E1 = [Ki, F, en, Mn, KP, HP, wj],
    Cm = e => E1.find(k1(e));

function bj(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Bx(e) : !0
}
const Sj = new Set(["brightness", "contrast", "saturate", "opacity"]);

function Cj(e) {
    const [t, n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    const [r] = n.match(Ff) || [];
    if (!r) return e;
    const i = n.replace(r, "");
    let s = Sj.has(t) ? 1 : 0;
    return r !== n && (s *= 100), t + "(" + s + i + ")"
}
const kj = /\b([a-z-]*)\(.*?\)/gu,
    rd = { ...ar,
        getAnimatableNone: e => {
            const t = e.match(kj);
            return t ? t.map(Cj).join(" ") : e
        }
    },
    km = { ...Ki,
        transform: Math.round
    },
    Ej = {
        rotate: Mn,
        rotateX: Mn,
        rotateY: Mn,
        rotateZ: Mn,
        scale: Wo,
        scaleX: Wo,
        scaleY: Wo,
        scaleZ: Wo,
        skew: Mn,
        skewX: Mn,
        skewY: Mn,
        distance: F,
        translateX: F,
        translateY: F,
        translateZ: F,
        x: F,
        y: F,
        z: F,
        perspective: F,
        transformPerspective: F,
        opacity: Zs,
        originX: cm,
        originY: cm,
        originZ: F
    },
    Xf = {
        borderWidth: F,
        borderTopWidth: F,
        borderRightWidth: F,
        borderBottomWidth: F,
        borderLeftWidth: F,
        borderRadius: F,
        radius: F,
        borderTopLeftRadius: F,
        borderTopRightRadius: F,
        borderBottomRightRadius: F,
        borderBottomLeftRadius: F,
        width: F,
        maxWidth: F,
        height: F,
        maxHeight: F,
        top: F,
        right: F,
        bottom: F,
        left: F,
        inset: F,
        insetBlock: F,
        insetBlockStart: F,
        insetBlockEnd: F,
        insetInline: F,
        insetInlineStart: F,
        insetInlineEnd: F,
        padding: F,
        paddingTop: F,
        paddingRight: F,
        paddingBottom: F,
        paddingLeft: F,
        paddingBlock: F,
        paddingBlockStart: F,
        paddingBlockEnd: F,
        paddingInline: F,
        paddingInlineStart: F,
        paddingInlineEnd: F,
        margin: F,
        marginTop: F,
        marginRight: F,
        marginBottom: F,
        marginLeft: F,
        marginBlock: F,
        marginBlockStart: F,
        marginBlockEnd: F,
        marginInline: F,
        marginInlineStart: F,
        marginInlineEnd: F,
        backgroundPositionX: F,
        backgroundPositionY: F,
        ...Ej,
        zIndex: km,
        fillOpacity: Zs,
        strokeOpacity: Zs,
        numOctaves: km
    },
    Tj = { ...Xf,
        color: be,
        backgroundColor: be,
        outlineColor: be,
        fill: be,
        stroke: be,
        borderColor: be,
        borderTopColor: be,
        borderRightColor: be,
        borderBottomColor: be,
        borderLeftColor: be,
        filter: rd,
        WebkitFilter: rd
    },
    T1 = e => Tj[e];

function P1(e, t) {
    let n = T1(e);
    return n !== rd && (n = ar), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const Pj = new Set(["auto", "none", "0"]);

function Nj(e, t, n) {
    let r = 0,
        i;
    for (; r < e.length && !i;) {
        const s = e[r];
        typeof s == "string" && !Pj.has(s) && Js(s).values.length && (i = e[r]), r++
    }
    if (i && n)
        for (const s of t) e[s] = P1(n, i)
}
class jj extends Hf {
    constructor(t, n, r, i, s) {
        super(t, n, r, i, s, !0)
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            element: n,
            name: r
        } = this;
        if (!n || !n.current) return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(), Vf(d))) {
                const h = v1(d, n.current);
                h !== void 0 && (t[c] = h), c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(), !w1.has(r) || t.length !== 2) return;
        const [i, s] = t, o = Cm(i), a = Cm(s), l = um(i), u = um(s);
        if (l !== u && Hn[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (o !== a)
            if (vm(o) && vm(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                } else Hn[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: n
        } = this, r = [];
        for (let i = 0; i < t.length; i++)(t[i] === null || bj(t[i])) && r.push(i);
        r.length && Nj(t, r, n)
    }
    measureInitialState() {
        const {
            element: t,
            unresolvedKeyframes: n,
            name: r
        } = this;
        if (!t || !t.current) return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Hn[r](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
        const i = n[n.length - 1];
        i !== void 0 && t.getValue(r, i).jump(i, !1)
    }
    measureEndState() {
        var a;
        const {
            element: t,
            name: n,
            unresolvedKeyframes: r
        } = this;
        if (!t || !t.current) return;
        const i = t.getValue(n);
        i && i.jump(this.measuredOrigin, !1);
        const s = r.length - 1,
            o = r[s];
        r[s] = Hn[n](t.measureViewportBox(), window.getComputedStyle(t.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach(([l, u]) => {
            t.getValue(l).set(u)
        }), this.resolveNoneKeyframes()
    }
}

function N1(e, t, n) {
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
        const i = document.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e)
}
const j1 = (e, t) => t && typeof e == "number" ? t.transform(e) : e;

function R1(e) {
    return zx(e) && "offsetHeight" in e
}
const {
    schedule: qf,
    cancel: f4
} = Jx(queueMicrotask, !1), jt = {
    x: !1,
    y: !1
};

function A1() {
    return jt.x || jt.y
}

function Rj(e) {
    return e === "x" || e === "y" ? jt[e] ? null : (jt[e] = !0, () => {
        jt[e] = !1
    }) : jt.x || jt.y ? null : (jt.x = jt.y = !0, () => {
        jt.x = jt.y = !1
    })
}

function M1(e, t) {
    const n = N1(e),
        r = new AbortController,
        i = {
            passive: !0,
            ...t,
            signal: r.signal
        };
    return [n, i, () => r.abort()]
}

function Em(e) {
    return !(e.pointerType === "touch" || A1())
}

function Aj(e, t, n = {}) {
    const [r, i, s] = M1(e, n), o = a => {
        if (!Em(a)) return;
        const {
            target: l
        } = a, u = t(l, a);
        if (typeof u != "function" || !l) return;
        const c = d => {
            Em(d) && (u(d), l.removeEventListener("pointerleave", c))
        };
        l.addEventListener("pointerleave", c, i)
    };
    return r.forEach(a => {
        a.addEventListener("pointerenter", o, i)
    }), s
}
const D1 = (e, t) => t ? e === t ? !0 : D1(e, t.parentElement) : !1,
    Zf = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1,
    Mj = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);

function L1(e) {
    return Mj.has(e.tagName) || e.isContentEditable === !0
}
const ua = new WeakSet;

function Tm(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}

function Cu(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t, {
        isPrimary: !0,
        bubbles: !0
    }))
}
const Dj = (e, t) => {
    const n = e.currentTarget;
    if (!n) return;
    const r = Tm(() => {
        if (ua.has(n)) return;
        Cu(n, "down");
        const i = Tm(() => {
                Cu(n, "up")
            }),
            s = () => Cu(n, "cancel");
        n.addEventListener("keyup", i, t), n.addEventListener("blur", s, t)
    });
    n.addEventListener("keydown", r, t), n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
};

function Pm(e) {
    return Zf(e) && !A1()
}

function Lj(e, t, n = {}) {
    const [r, i, s] = M1(e, n), o = a => {
        const l = a.currentTarget;
        if (!Pm(a)) return;
        ua.add(l);
        const u = t(l, a),
            c = (p, w) => {
                window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", h), ua.has(l) && ua.delete(l), Pm(p) && typeof u == "function" && u(p, {
                    success: w
                })
            },
            d = p => {
                c(p, l === window || l === document || n.useGlobalTarget || D1(l, p.target))
            },
            h = p => {
                c(p, !1)
            };
        window.addEventListener("pointerup", d, i), window.addEventListener("pointercancel", h, i)
    };
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, i), R1(a) && (a.addEventListener("focus", u => Dj(u, i)), !L1(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }), s
}

function O1(e) {
    return zx(e) && "ownerSVGElement" in e
}

function Oj(e) {
    return O1(e) && e.tagName === "svg"
}
const Ij = [...E1, be, ar],
    Vj = e => Ij.find(k1(e)),
    Nm = () => ({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    }),
    li = () => ({
        x: Nm(),
        y: Nm()
    }),
    jm = () => ({
        min: 0,
        max: 0
    }),
    Ce = () => ({
        x: jm(),
        y: jm()
    }),
    id = {
        current: null
    },
    I1 = {
        current: !1
    },
    Fj = typeof window < "u";

function _j() {
    if (I1.current = !0, !!Fj)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)"),
                t = () => id.current = e.matches;
            e.addEventListener("change", t), t()
        } else id.current = !1
}
const zj = new WeakMap;

function jl(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}

function eo(e) {
    return typeof e == "string" || Array.isArray(e)
}
const Jf = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    eh = ["initial", ...Jf];

function Rl(e) {
    return jl(e.animate) || eh.some(t => eo(e[t]))
}

function V1(e) {
    return !!(Rl(e) || e.variants)
}

function Bj(e, t, n) {
    for (const r in t) {
        const i = t[r],
            s = n[r];
        if (_e(i)) e.addValue(r, i);
        else if (_e(s)) e.addValue(r, _i(i, {
            owner: e
        }));
        else if (s !== i)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, _i(o !== void 0 ? o : i, {
                    owner: e
                }))
            }
    }
    for (const r in n) t[r] === void 0 && e.removeValue(r);
    return t
}
const Rm = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let Qa = {};

function F1(e) {
    Qa = e
}

function $j() {
    return Qa
}
class Uj {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({
        parent: t,
        props: n,
        presenceContext: r,
        reducedMotionConfig: i,
        blockInitialAnimation: s,
        visualState: o
    }, a = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = Hf, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const h = We.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h, ue.render(this.render, !1, !0))
        };
        const {
            latestValues: l,
            renderState: u
        } = o;
        this.latestValues = l, this.baseTarget = { ...l
        }, this.initialValues = n.initial ? { ...l
        } : {}, this.renderState = u, this.parent = t, this.props = n, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.options = a, this.blockInitialAnimation = !!s, this.isControllingVariants = Rl(n), this.isVariantNode = V1(n), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
        const {
            willChange: c,
            ...d
        } = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in d) {
            const p = d[h];
            l[h] !== void 0 && _e(p) && p.set(l[h])
        }
    }
    mount(t) {
        var n;
        this.current = t, zj.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((r, i) => this.bindToMotionValue(i, r)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (I1.current || _j(), this.shouldReduceMotion = id.current), (n = this.parent) == null || n.addChild(this), this.update(this.props, this.presenceContext)
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(), or(this.notifyUpdate), or(this.render), this.valueSubscriptions.forEach(n => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events) this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(), r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t), this.enteringChildren ? ? (this.enteringChildren = new Set), this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
        const r = Qi.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const i = n.on("change", o => {
            this.latestValues[t] = o, this.props.onUpdate && ue.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
        });
        let s;
        typeof window < "u" && window.MotionCheckAppearSync && (s = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
            i(), s && s(), n.owner && n.stop()
        })
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Qa) {
            const n = Qa[t];
            if (!n) continue;
            const {
                isEnabled: r,
                Feature: i
            } = n;
            if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)), this.features[t]) {
                const s = this.features[t];
                s.isMounted ? s.update() : (s.mount(), s.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ce()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
        for (let r = 0; r < Rm.length; r++) {
            const i = Rm[r];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
            const s = "on" + i,
                o = t[s];
            o && (this.propEventSubscriptions[i] = this.on(i, o))
        }
        this.prevMotionValues = Bj(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n) return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t]) return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = _i(n === null ? void 0 : n, {
            owner: this
        }), this.addValue(t, r)), r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ? ? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (_x(r) || Bx(r)) ? r = parseFloat(r) : !Vj(r) && ar.test(n) && (r = P1(t, n)), this.setBaseTarget(t, _e(r) ? r.get() : r)), _e(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var s;
        const {
            initial: n
        } = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const o = Qf(this.props, n, (s = this.presenceContext) == null ? void 0 : s.custom);
            o && (r = o[t])
        }
        if (n && r !== void 0) return r;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !_e(i) ? i : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new Lf), this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        qf.render(this.render)
    }
}
class dr {
    constructor(t) {
        this.isMounted = !1, this.node = t
    }
    update() {}
}
class _1 extends Uj {
    constructor() {
        super(...arguments), this.KeyframeResolver = jj
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {
        vars: n,
        style: r
    }) {
        delete n[t], delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: t
        } = this.props;
        _e(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }))
    }
}

function z1({
    top: e,
    left: t,
    right: n,
    bottom: r
}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}

function Wj({
    x: e,
    y: t
}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}

function Hj(e, t) {
    if (!t) return e;
    const n = t({
            x: e.left,
            y: e.top
        }),
        r = t({
            x: e.right,
            y: e.bottom
        });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}

function ku(e) {
    return e === void 0 || e === 1
}

function sd({
    scale: e,
    scaleX: t,
    scaleY: n
}) {
    return !ku(e) || !ku(t) || !ku(n)
}

function vr(e) {
    return sd(e) || B1(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}

function B1(e) {
    return Am(e.x) || Am(e.y)
}

function Am(e) {
    return e && e !== "0%"
}

function Ya(e, t, n) {
    const r = e - n,
        i = t * r;
    return n + i
}

function Mm(e, t, n, r, i) {
    return i !== void 0 && (e = Ya(e, i, r)), Ya(e, n, r) + t
}

function od(e, t = 0, n = 1, r, i) {
    e.min = Mm(e.min, t, n, r, i), e.max = Mm(e.max, t, n, r, i)
}

function $1(e, {
    x: t,
    y: n
}) {
    od(e.x, t.translate, t.scale, t.originPoint), od(e.y, n.translate, n.scale, n.originPoint)
}
const Dm = .999999999999,
    Lm = 1.0000000000001;

function Kj(e, t, n, r = !1) {
    const i = n.length;
    if (!i) return;
    t.x = t.y = 1;
    let s, o;
    for (let a = 0; a < i; a++) {
        s = n[a], o = s.projectionDelta;
        const {
            visualElement: l
        } = s.options;
        l && l.props.style && l.props.style.display === "contents" || (r && s.options.layoutScroll && s.scroll && s !== s.root && ci(e, {
            x: -s.scroll.offset.x,
            y: -s.scroll.offset.y
        }), o && (t.x *= o.x.scale, t.y *= o.y.scale, $1(e, o)), r && vr(s.latestValues) && ci(e, s.latestValues))
    }
    t.x < Lm && t.x > Dm && (t.x = 1), t.y < Lm && t.y > Dm && (t.y = 1)
}

function ui(e, t) {
    e.min = e.min + t, e.max = e.max + t
}

function Om(e, t, n, r, i = .5) {
    const s = pe(e.min, e.max, i);
    od(e, t, n, s, r)
}

function ci(e, t) {
    Om(e.x, t.x, t.scaleX, t.scale, t.originX), Om(e.y, t.y, t.scaleY, t.scale, t.originY)
}

function U1(e, t) {
    return z1(Hj(e.getBoundingClientRect(), t))
}

function Gj(e, t, n) {
    const r = U1(e, n),
        {
            scroll: i
        } = t;
    return i && (ui(r.x, i.offset.x), ui(r.y, i.offset.y)), r
}
const Qj = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    Yj = Gi.length;

function Xj(e, t, n) {
    let r = "",
        i = !0;
    for (let s = 0; s < Yj; s++) {
        const o = Gi[s],
            a = e[o];
        if (a === void 0) continue;
        let l = !0;
        if (typeof a == "number" ? l = a === (o.startsWith("scale") ? 1 : 0) : l = parseFloat(a) === 0, !l || n) {
            const u = j1(a, Xf[o]);
            if (!l) {
                i = !1;
                const c = Qj[o] || o;
                r += `${c}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r
}

function th(e, t, n) {
    const {
        style: r,
        vars: i,
        transformOrigin: s
    } = e;
    let o = !1,
        a = !1;
    for (const l in t) {
        const u = t[l];
        if (Qi.has(l)) {
            o = !0;
            continue
        } else if (t1(l)) {
            i[l] = u;
            continue
        } else {
            const c = j1(u, Xf[l]);
            l.startsWith("origin") ? (a = !0, s[l] = c) : r[l] = c
        }
    }
    if (t.transform || (o || n ? r.transform = Xj(t, e.transform, n) : r.transform && (r.transform = "none")), a) {
        const {
            originX: l = "50%",
            originY: u = "50%",
            originZ: c = 0
        } = s;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}

function W1(e, {
    style: t,
    vars: n
}, r, i) {
    const s = e.style;
    let o;
    for (o in t) s[o] = t[o];
    i == null || i.applyProjectionStyles(s, r);
    for (o in n) s.setProperty(o, n[o])
}

function Im(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const as = {
        correct: (e, t) => {
            if (!t.target) return e;
            if (typeof e == "string")
                if (F.test(e)) e = parseFloat(e);
                else return e;
            const n = Im(e, t.target.x),
                r = Im(e, t.target.y);
            return `${n}% ${r}%`
        }
    },
    qj = {
        correct: (e, {
            treeScale: t,
            projectionDelta: n
        }) => {
            const r = e,
                i = ar.parse(e);
            if (i.length > 5) return r;
            const s = ar.createTransformer(e),
                o = typeof i[0] != "number" ? 1 : 0,
                a = n.x.scale * t.x,
                l = n.y.scale * t.y;
            i[0 + o] /= a, i[1 + o] /= l;
            const u = pe(a, l, .5);
            return typeof i[2 + o] == "number" && (i[2 + o] /= u), typeof i[3 + o] == "number" && (i[3 + o] /= u), s(i)
        }
    },
    ad = {
        borderRadius: { ...as,
            applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
        },
        borderTopLeftRadius: as,
        borderTopRightRadius: as,
        borderBottomLeftRadius: as,
        borderBottomRightRadius: as,
        boxShadow: qj
    };

function H1(e, {
    layout: t,
    layoutId: n
}) {
    return Qi.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!ad[e] || e === "opacity")
}

function nh(e, t, n) {
    var o;
    const r = e.style,
        i = t == null ? void 0 : t.style,
        s = {};
    if (!r) return s;
    for (const a in r)(_e(r[a]) || i && _e(i[a]) || H1(a, e) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (s[a] = r[a]);
    return s
}

function Zj(e) {
    return window.getComputedStyle(e)
}
class Jj extends _1 {
    constructor() {
        super(...arguments), this.type = "html", this.renderInstance = W1
    }
    readValueFromInstance(t, n) {
        var r;
        if (Qi.has(n)) return (r = this.projection) != null && r.isProjecting ? Qc(n) : jN(t, n); {
            const i = Zj(t),
                s = (t1(n) ? i.getPropertyValue(n) : i[n]) || 0;
            return typeof s == "string" ? s.trim() : s
        }
    }
    measureInstanceViewportBox(t, {
        transformPagePoint: n
    }) {
        return U1(t, n)
    }
    build(t, n, r) {
        th(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return nh(t, n, r)
    }
}
const eR = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    tR = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function nR(e, t, n = 1, r = 0, i = !0) {
    e.pathLength = 1;
    const s = i ? eR : tR;
    e[s.offset] = F.transform(-r);
    const o = F.transform(t),
        a = F.transform(n);
    e[s.array] = `${o} ${a}`
}
const rR = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];

function K1(e, {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: i,
    pathSpacing: s = 1,
    pathOffset: o = 0,
    ...a
}, l, u, c) {
    if (th(e, a, u), l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style, e.style = {};
    const {
        attrs: d,
        style: h
    } = e;
    d.transform && (h.transform = d.transform, delete d.transform), (h.transform || d.transformOrigin) && (h.transformOrigin = d.transformOrigin ? ? "50% 50%", delete d.transformOrigin), h.transform && (h.transformBox = (c == null ? void 0 : c.transformBox) ? ? "fill-box", delete d.transformBox);
    for (const p of rR) d[p] !== void 0 && (h[p] = d[p], delete d[p]);
    t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && nR(d, i, s, o, !1)
}
const G1 = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
    Q1 = e => typeof e == "string" && e.toLowerCase() === "svg";

function iR(e, t, n, r) {
    W1(e, t, void 0, r);
    for (const i in t.attrs) e.setAttribute(G1.has(i) ? i : Yf(i), t.attrs[i])
}

function Y1(e, t, n) {
    const r = nh(e, t, n);
    for (const i in e)
        if (_e(e[i]) || _e(t[i])) {
            const s = Gi.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
            r[s] = e[i]
        }
    return r
}
class sR extends _1 {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Ce
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Qi.has(n)) {
            const r = T1(n);
            return r && r.default || 0
        }
        return n = G1.has(n) ? n : Yf(n), t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Y1(t, n, r)
    }
    build(t, n, r) {
        K1(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, i) {
        iR(t, n, r, i)
    }
    mount(t) {
        this.isSVGTag = Q1(t.tagName), super.mount(t)
    }
}
const oR = eh.length;

function X1(e) {
    if (!e) return;
    if (!e.isControllingVariants) {
        const n = e.parent ? X1(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial), n
    }
    const t = {};
    for (let n = 0; n < oR; n++) {
        const r = eh[n],
            i = e.props[r];
        (eo(i) || i === !1) && (t[r] = i)
    }
    return t
}

function q1(e, t) {
    if (!Array.isArray(t)) return !1;
    const n = t.length;
    if (n !== e.length) return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r]) return !1;
    return !0
}
const aR = [...Jf].reverse(),
    lR = Jf.length;

function uR(e) {
    return t => Promise.all(t.map(({
        animation: n,
        options: r
    }) => xj(e, n, r)))
}

function cR(e) {
    let t = uR(e),
        n = Vm(),
        r = !0;
    const i = l => (u, c) => {
        var h;
        const d = wi(e, c, l === "exit" ? (h = e.presenceContext) == null ? void 0 : h.custom : void 0);
        if (d) {
            const {
                transition: p,
                transitionEnd: w,
                ...y
            } = d;
            u = { ...u,
                ...y,
                ...w
            }
        }
        return u
    };

    function s(l) {
        t = l(e)
    }

    function o(l) {
        const {
            props: u
        } = e, c = X1(e.parent) || {}, d = [], h = new Set;
        let p = {},
            w = 1 / 0;
        for (let b = 0; b < lR; b++) {
            const m = aR[b],
                g = n[m],
                v = u[m] !== void 0 ? u[m] : c[m],
                S = eo(v),
                C = m === l ? g.isActive : null;
            C === !1 && (w = b);
            let k = v === c[m] && v !== u[m] && S;
            if (k && r && e.manuallyAnimateOnMount && (k = !1), g.protectedKeys = { ...p
                }, !g.isActive && C === null || !v && !g.prevProp || jl(v) || typeof v == "boolean") continue;
            const E = dR(g.prevProp, v);
            let T = E || m === l && g.isActive && !k && S || b > w && S,
                R = !1;
            const A = Array.isArray(v) ? v : [v];
            let B = A.reduce(i(m), {});
            C === !1 && (B = {});
            const {
                prevResolvedValues: V = {}
            } = g, Q = { ...V,
                ...B
            }, O = z => {
                T = !0, h.has(z) && (R = !0, h.delete(z)), g.needsAnimating[z] = !0;
                const P = e.getValue(z);
                P && (P.liveStyle = !1)
            };
            for (const z in Q) {
                const P = B[z],
                    j = V[z];
                if (p.hasOwnProperty(z)) continue;
                let I = !1;
                ed(P) && ed(j) ? I = !q1(P, j) : I = P !== j, I ? P != null ? O(z) : h.add(z) : P !== void 0 && h.has(z) ? O(z) : g.protectedKeys[z] = !0
            }
            g.prevProp = v, g.prevResolvedValues = B, g.isActive && (p = { ...p,
                ...B
            }), r && e.blockInitialAnimation && (T = !1);
            const Y = k && E;
            T && (!Y || R) && d.push(...A.map(z => {
                const P = {
                    type: m
                };
                if (typeof z == "string" && r && !Y && e.manuallyAnimateOnMount && e.parent) {
                    const {
                        parent: j
                    } = e, I = wi(j, z);
                    if (j.enteringChildren && I) {
                        const {
                            delayChildren: W
                        } = I.transition || {};
                        P.delay = x1(j.enteringChildren, e, W)
                    }
                }
                return {
                    animation: z,
                    options: P
                }
            }))
        }
        if (h.size) {
            const b = {};
            if (typeof u.initial != "boolean") {
                const m = wi(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
                m && m.transition && (b.transition = m.transition)
            }
            h.forEach(m => {
                const g = e.getBaseTarget(m),
                    v = e.getValue(m);
                v && (v.liveStyle = !0), b[m] = g ? ? null
            }), d.push({
                animation: b
            })
        }
        let y = !!d.length;
        return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (y = !1), r = !1, y ? t(d) : Promise.resolve()
    }

    function a(l, u) {
        var d;
        if (n[l].isActive === u) return Promise.resolve();
        (d = e.variantChildren) == null || d.forEach(h => {
            var p;
            return (p = h.animationState) == null ? void 0 : p.setActive(l, u)
        }), n[l].isActive = u;
        const c = o(l);
        for (const h in n) n[h].protectedKeys = {};
        return c
    }
    return {
        animateChanges: o,
        setActive: a,
        setAnimateFunction: s,
        getState: () => n,
        reset: () => {
            n = Vm()
        }
    }
}

function dR(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !q1(t, e) : !1
}

function mr(e = !1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}

function Vm() {
    return {
        animate: mr(!0),
        whileInView: mr(),
        whileHover: mr(),
        whileTap: mr(),
        whileDrag: mr(),
        whileFocus: mr(),
        exit: mr()
    }
}
const Z1 = 1e-4,
    fR = 1 - Z1,
    hR = 1 + Z1,
    J1 = .01,
    pR = 0 - J1,
    mR = 0 + J1;

function He(e) {
    return e.max - e.min
}

function gR(e, t, n) {
    return Math.abs(e - t) <= n
}

function Fm(e, t, n, r = .5) {
    e.origin = r, e.originPoint = pe(t.min, t.max, e.origin), e.scale = He(n) / He(t), e.translate = pe(n.min, n.max, e.origin) - e.originPoint, (e.scale >= fR && e.scale <= hR || isNaN(e.scale)) && (e.scale = 1), (e.translate >= pR && e.translate <= mR || isNaN(e.translate)) && (e.translate = 0)
}

function Ps(e, t, n, r) {
    Fm(e.x, t.x, n.x, r ? r.originX : void 0), Fm(e.y, t.y, n.y, r ? r.originY : void 0)
}

function _m(e, t, n) {
    e.min = n.min + t.min, e.max = e.min + He(t)
}

function yR(e, t, n) {
    _m(e.x, t.x, n.x), _m(e.y, t.y, n.y)
}

function zm(e, t, n) {
    e.min = t.min - n.min, e.max = e.min + He(t)
}

function Xa(e, t, n) {
    zm(e.x, t.x, n.x), zm(e.y, t.y, n.y)
}

function Bm(e, t, n, r, i) {
    return e -= t, e = Ya(e, 1 / n, r), i !== void 0 && (e = Ya(e, 1 / i, r)), e
}

function vR(e, t = 0, n = 1, r = .5, i, s = e, o = e) {
    if (en.test(t) && (t = parseFloat(t), t = pe(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
    let a = pe(s.min, s.max, r);
    e === s && (a -= t), e.min = Bm(e.min, t, n, a, i), e.max = Bm(e.max, t, n, a, i)
}

function $m(e, t, [n, r, i], s, o) {
    vR(e, t[n], t[r], t[i], t.scale, s, o)
}
const xR = ["x", "scaleX", "originX"],
    wR = ["y", "scaleY", "originY"];

function Um(e, t, n, r) {
    $m(e.x, t, xR, n ? n.x : void 0, r ? r.x : void 0), $m(e.y, t, wR, n ? n.y : void 0, r ? r.y : void 0)
}

function Wm(e, t) {
    e.min = t.min, e.max = t.max
}

function Nt(e, t) {
    Wm(e.x, t.x), Wm(e.y, t.y)
}

function Hm(e, t) {
    e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin
}

function Km(e) {
    return e.translate === 0 && e.scale === 1
}

function ew(e) {
    return Km(e.x) && Km(e.y)
}

function Gm(e, t) {
    return e.min === t.min && e.max === t.max
}

function bR(e, t) {
    return Gm(e.x, t.x) && Gm(e.y, t.y)
}

function Qm(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}

function tw(e, t) {
    return Qm(e.x, t.x) && Qm(e.y, t.y)
}

function Ym(e) {
    return He(e.x) / He(e.y)
}

function Xm(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}

function ht(e) {
    return [e("x"), e("y")]
}

function SR(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x,
        s = e.y.translate / t.y,
        o = (n == null ? void 0 : n.z) || 0;
    if ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1/t.x}, ${1/t.y}) `), n) {
        const {
            transformPerspective: u,
            rotate: c,
            rotateX: d,
            rotateY: h,
            skewX: p,
            skewY: w
        } = n;
        u && (r = `perspective(${u}px) ${r}`), c && (r += `rotate(${c}deg) `), d && (r += `rotateX(${d}deg) `), h && (r += `rotateY(${h}deg) `), p && (r += `skewX(${p}deg) `), w && (r += `skewY(${w}deg) `)
    }
    const a = e.x.scale * t.x,
        l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`), r || "none"
}
const nw = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
    CR = nw.length,
    qm = e => typeof e == "string" ? parseFloat(e) : e,
    Zm = e => typeof e == "number" || F.test(e);

function kR(e, t, n, r, i, s) {
    i ? (e.opacity = pe(0, n.opacity ? ? 1, ER(r)), e.opacityExit = pe(t.opacity ? ? 1, 0, TR(r))) : s && (e.opacity = pe(t.opacity ? ? 1, n.opacity ? ? 1, r));
    for (let o = 0; o < CR; o++) {
        const a = `border${nw[o]}Radius`;
        let l = Jm(t, a),
            u = Jm(n, a);
        if (l === void 0 && u === void 0) continue;
        l || (l = 0), u || (u = 0), l === 0 || u === 0 || Zm(l) === Zm(u) ? (e[a] = Math.max(pe(qm(l), qm(u), r), 0), (en.test(u) || en.test(l)) && (e[a] += "%")) : e[a] = u
    }(t.rotate || n.rotate) && (e.rotate = pe(t.rotate || 0, n.rotate || 0, r))
}

function Jm(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const ER = rw(0, .5, Yx),
    TR = rw(.5, .95, wt);

function rw(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(qs(e, t, r))
}

function PR(e, t) {
    const n = We.now(),
        r = ({
            timestamp: i
        }) => {
            const s = i - n;
            s >= t && (or(r), e(s - t))
        };
    return ue.setup(r, !0), () => or(r)
}

function to(e, t, n, r = {
    passive: !0
}) {
    return e.addEventListener(t, n, r), () => e.removeEventListener(t, n)
}

function ca(e) {
    return _e(e) ? e.get() : e
}

function NR(e, t, n) {
    const r = _e(e) ? e : _i(e);
    return r.start(Gf("", r, t, n)), r.animation
}
const jR = (e, t) => e.depth - t.depth;
class RR {
    constructor() {
        this.children = [], this.isDirty = !1
    }
    add(t) {
        Af(this.children, t), this.isDirty = !0
    }
    remove(t) {
        Mf(this.children, t), this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(jR), this.isDirty = !1, this.children.forEach(t)
    }
}
class AR {
    constructor() {
        this.members = []
    }
    add(t) {
        Af(this.members, t), t.scheduleRender()
    }
    remove(t) {
        if (Mf(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(i => t === i);
        if (n === 0) return !1;
        let r;
        for (let i = n; i >= 0; i--) {
            const s = this.members[i];
            if (s.isPresent !== !1) {
                r = s;
                break
            }
        }
        return r ? (this.promote(r), !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r, this.lead = t, t.show(), r)) {
            r.instance && r.scheduleRender(), t.scheduleRender(), t.resumeFrom = r, n && (t.resumeFrom.preserveOpacity = !0), r.snapshot && (t.snapshot = r.snapshot, t.snapshot.latestValues = r.animationValues || r.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
            const {
                crossfade: i
            } = t.options;
            i === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {
                options: n,
                resumingFrom: r
            } = t;
            n.onExitComplete && n.onExitComplete(), r && r.options.onExitComplete && r.options.onExitComplete()
        })
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        })
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
const da = {
        hasAnimatedSinceResize: !0,
        hasEverUpdated: !1
    },
    Eu = ["", "X", "Y", "Z"],
    MR = 1e3;
let DR = 0;

function Tu(e, t, n, r) {
    const {
        latestValues: i
    } = t;
    i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0))
}

function iw(e) {
    if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
    const {
        visualElement: t
    } = e.options;
    if (!t) return;
    const n = S1(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {
            layout: i,
            layoutId: s
        } = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", ue, !(i || s))
    }
    const {
        parent: r
    } = e;
    r && !r.hasCheckedOptimisedAppear && iw(r)
}

function sw({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: n,
    checkIsScrollRoot: r,
    resetTransform: i
}) {
    return class {
        constructor(o = {}, a = t == null ? void 0 : t()) {
            this.id = DR++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                x: 1,
                y: 1
            }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
            }, this.updateProjection = () => {
                this.projectionUpdateScheduled = !1, this.nodes.forEach(IR), this.nodes.forEach(zR), this.nodes.forEach(BR), this.nodes.forEach(VR)
            }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = o, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++) this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new RR)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new Lf), this.eventHandlers.get(o).add(a)
        }
        notifyListeners(o, ...a) {
            const l = this.eventHandlers.get(o);
            l && l.notify(...a)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o) {
            if (this.instance) return;
            this.isSVG = O1(o) && !Oj(o), this.instance = o;
            const {
                layoutId: a,
                layout: l,
                visualElement: u
            } = this.options;
            if (u && !u.current && u.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), e) {
                let c, d = 0;
                const h = () => this.root.updateBlockedByResize = !1;
                ue.read(() => {
                    d = window.innerWidth
                }), e(o, () => {
                    const p = window.innerWidth;
                    p !== d && (d = p, this.root.updateBlockedByResize = !0, c && c(), c = PR(h, 250), da.hasAnimatedSinceResize && (da.hasAnimatedSinceResize = !1, this.nodes.forEach(ng)))
                })
            }
            a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({
                delta: c,
                hasLayoutChanged: d,
                hasRelativeLayoutChanged: h,
                layout: p
            }) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0, this.relativeTarget = void 0;
                    return
                }
                const w = this.options.transition || u.getDefaultTransition() || KR,
                    {
                        onLayoutAnimationStart: y,
                        onLayoutAnimationComplete: b
                    } = u.getProps(),
                    m = !this.targetLayout || !tw(this.targetLayout, p),
                    g = !d && h;
                if (this.options.layoutRoot || this.resumeFrom || g || d && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                    const v = { ...Kf(w, "layout"),
                        onPlay: y,
                        onComplete: b
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (v.delay = 0, v.type = !1), this.startAnimation(v), this.setAnimationOrigin(c, g)
                } else d || ng(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = p
            })
        }
        unmount() {
            this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), or(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach($R), this.animationId++)
        }
        getTransformTemplate() {
            const {
                visualElement: o
            } = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o = !0) {
            if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && iw(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0, d.updateScroll("snapshot"), d.options.layoutRoot && d.willUpdate(!1)
            }
            const {
                layoutId: a,
                layout: l
            } = this.options;
            if (a === void 0 && !l) return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(eg);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(tg);
                return
            }
            this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(_R), this.nodes.forEach(LR), this.nodes.forEach(OR)) : this.nodes.forEach(tg), this.clearAllSnapshots();
            const a = We.now();
            Re.delta = nn(0, 1e3 / 60, a - Re.timestamp), Re.timestamp = a, Re.isProcessing = !0, yu.update.process(Re), yu.preRender.process(Re), yu.render.process(Re), Re.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0, qf.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(FR), this.sharedNodes.forEach(UR)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, ue.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            ue.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            })
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !He(this.snapshot.measuredBox.x) && !He(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = Ce(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
            const {
                visualElement: a
            } = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o = "measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1), a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: o,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!i) return;
            const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                a = this.projectionDelta && !ew(this.projectionDelta),
                l = this.getTransformTemplate(),
                u = l ? l(this.latestValues, "") : void 0,
                c = u !== this.prevTransformTemplateValue;
            o && this.instance && (a || vr(this.latestValues) || c) && (i(this.instance, u), this.shouldResetTransform = !1, this.scheduleRender())
        }
        measure(o = !0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return o && (l = this.removeTransform(l)), GR(l), {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {
                visualElement: o
            } = this.options;
            if (!o) return Ce();
            const a = o.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(QR))) {
                const {
                    scroll: c
                } = this.root;
                c && (ui(a.x, c.offset.x), ui(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(o) {
            var l;
            const a = Ce();
            if (Nt(a, o), (l = this.scroll) != null && l.wasRoot) return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u],
                    {
                        scroll: d,
                        options: h
                    } = c;
                c !== this.root && d && h.layoutScroll && (d.wasRoot && Nt(a, o), ui(a.x, d.offset.x), ui(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(o, a = !1) {
            const l = Ce();
            Nt(l, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                !a && c.options.layoutScroll && c.scroll && c !== c.root && ci(l, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }), vr(c.latestValues) && ci(l, c.latestValues)
            }
            return vr(this.latestValues) && ci(l, this.latestValues), l
        }
        removeTransform(o) {
            const a = Ce();
            Nt(a, o);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !vr(u.latestValues)) continue;
                sd(u.latestValues) && u.updateSnapshot();
                const c = Ce(),
                    d = u.measurePageBox();
                Nt(c, d), Um(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c)
            }
            return vr(this.latestValues) && Um(a, this.latestValues), a
        }
        setTargetDelta(o) {
            this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = { ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Re.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o = !1) {
            var p;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (p = this.parent) != null && p.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
            const {
                layout: c,
                layoutId: d
            } = this.options;
            if (!this.layout || !(c || d)) return;
            this.resolvedRelativeTargetAt = Re.timestamp;
            const h = this.getClosestProjectingParent();
            h && this.linkedParentVersion !== h.layoutVersion && !h.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (h && h.layout ? this.createRelativeTarget(h, this.layout.layoutBox, h.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ce(), this.targetWithTransforms = Ce()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), yR(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Nt(this.target, this.layout.layoutBox), $1(this.target, this.targetDelta)) : Nt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, h && !!h.resumingFrom == !!this.resumingFrom && !h.options.layoutScroll && h.target && this.animationProgress !== 1 ? this.createRelativeTarget(h, this.target, h.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || sd(this.parent.latestValues) || B1(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(o, a, l) {
            this.relativeParent = o, this.linkedParentVersion = o.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ce(), this.relativeTargetOrigin = Ce(), Xa(this.relativeTargetOrigin, a, l), Nt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var w;
            const o = this.getLead(),
                a = !!this.resumingFrom || this !== o;
            let l = !0;
            if ((this.isProjectionDirty || (w = this.parent) != null && w.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === Re.timestamp && (l = !1), l) return;
            const {
                layout: u,
                layoutId: c
            } = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(u || c)) return;
            Nt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x,
                h = this.treeScale.y;
            Kj(this.layoutCorrected, this.treeScale, this.path, a), o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox, o.targetWithTransforms = Ce());
            const {
                target: p
            } = o;
            if (!p) {
                this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                return
            }!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Hm(this.prevProjectionDelta.x, this.projectionDelta.x), Hm(this.prevProjectionDelta.y, this.projectionDelta.y)), Ps(this.projectionDelta, this.layoutCorrected, p, this.latestValues), (this.treeScale.x !== d || this.treeScale.y !== h || !Xm(this.projectionDelta.x, this.prevProjectionDelta.x) || !Xm(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", p))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o = !0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(), o) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = li(), this.projectionDelta = li(), this.projectionDeltaWithTransform = li()
        }
        setAnimationOrigin(o, a = !1) {
            const l = this.snapshot,
                u = l ? l.latestValues : {},
                c = { ...this.latestValues
                },
                d = li();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
            const h = Ce(),
                p = l ? l.source : void 0,
                w = this.layout ? this.layout.source : void 0,
                y = p !== w,
                b = this.getStack(),
                m = !b || b.members.length <= 1,
                g = !!(y && !m && this.options.crossfade === !0 && !this.path.some(HR));
            this.animationProgress = 0;
            let v;
            this.mixTargetDelta = S => {
                const C = S / 1e3;
                rg(d.x, o.x, C), rg(d.y, o.y, C), this.setTargetDelta(d), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Xa(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox), WR(this.relativeTarget, this.relativeTargetOrigin, h, C), v && bR(this.relativeTarget, v) && (this.isProjectionDirty = !1), v || (v = Ce()), Nt(v, this.relativeTarget)), y && (this.animationValues = c, kR(c, u, this.latestValues, C, g, m)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = C
            }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            var a, l, u;
            this.notifyListeners("animationStart"), (a = this.currentAnimation) == null || a.stop(), (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(), this.pendingAnimation && (or(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ue.update(() => {
                da.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = _i(0)), this.currentAnimation = NR(this.motionValue, [0, 1e3], { ...o,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c), o.onUpdate && o.onUpdate(c)
                    },
                    onStop: () => {},
                    onComplete: () => {
                        o.onComplete && o.onComplete(), this.completeAnimation()
                    }
                }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
            })
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(MR), this.currentAnimation.stop()), this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {
                targetWithTransforms: a,
                target: l,
                layout: u,
                latestValues: c
            } = o;
            if (!(!a || !l || !u)) {
                if (this !== o && this.layout && u && ow(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || Ce();
                    const d = He(this.layout.layoutBox.x);
                    l.x.min = o.target.x.min, l.x.max = l.x.min + d;
                    const h = He(this.layout.layoutBox.y);
                    l.y.min = o.target.y.min, l.y.max = l.y.min + h
                }
                Nt(a, l), ci(a, c), Ps(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new AR), this.sharedNodes.get(o).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var a;
            const {
                layoutId: o
            } = this.options;
            return o ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {
                layoutId: o
            } = this.options;
            return o ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {
                layoutId: o
            } = this.options;
            if (o) return this.root.sharedNodes.get(o)
        }
        promote({
            needsReset: o,
            transition: a,
            preserveFollowOpacity: l
        } = {}) {
            const u = this.getStack();
            u && u.promote(this, l), o && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {
                visualElement: o
            } = this.options;
            if (!o) return;
            let a = !1;
            const {
                latestValues: l
            } = o;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a) return;
            const u = {};
            l.z && Tu("z", o, u, this.animationValues);
            for (let c = 0; c < Eu.length; c++) Tu(`rotate${Eu[c]}`, o, u, this.animationValues), Tu(`skew${Eu[c]}`, o, u, this.animationValues);
            o.render();
            for (const c in u) o.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]);
            o.scheduleRender()
        }
        applyProjectionStyles(o, a) {
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) {
                o.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1, o.visibility = "", o.opacity = "", o.pointerEvents = ca(a == null ? void 0 : a.pointerEvents) || "", o.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, o.pointerEvents = ca(a == null ? void 0 : a.pointerEvents) || ""), this.hasProjected && !vr(this.latestValues) && (o.transform = l ? l({}, "") : "none", this.hasProjected = !1);
                return
            }
            o.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = SR(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)), o.transform = d;
            const {
                x: h,
                y: p
            } = this.projectionDelta;
            o.transformOrigin = `${h.origin*100}% ${p.origin*100}% 0`, u.animationValues ? o.opacity = u === this ? c.opacity ? ? this.latestValues.opacity ? ? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : o.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const w in ad) {
                if (c[w] === void 0) continue;
                const {
                    correct: y,
                    applyTo: b,
                    isCSSVariable: m
                } = ad[w], g = d === "none" ? c[w] : y(c[w], u);
                if (b) {
                    const v = b.length;
                    for (let S = 0; S < v; S++) o[b[S]] = g
                } else m ? this.options.visualElement.renderState.vars[w] = g : o[w] = g
            }
            this.options.layoutId && (o.pointerEvents = u === this ? ca(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var a;
                return (a = o.currentAnimation) == null ? void 0 : a.stop()
            }), this.root.nodes.forEach(eg), this.root.sharedNodes.clear()
        }
    }
}

function LR(e) {
    e.updateLayout()
}

function OR(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {
            layoutBox: r,
            measuredBox: i
        } = e.layout, {
            animationType: s
        } = e.options, o = t.source !== e.layout.source;
        s === "size" ? ht(d => {
            const h = o ? t.measuredBox[d] : t.layoutBox[d],
                p = He(h);
            h.min = r[d].min, h.max = h.min + p
        }) : ow(s, t.layoutBox, r) && ht(d => {
            const h = o ? t.measuredBox[d] : t.layoutBox[d],
                p = He(r[d]);
            h.max = h.min + p, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[d].max = e.relativeTarget[d].min + p)
        });
        const a = li();
        Ps(a, r, t.layoutBox);
        const l = li();
        o ? Ps(l, e.applyTransform(i, !0), t.measuredBox) : Ps(l, r, t.layoutBox);
        const u = !ew(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {
                    snapshot: h,
                    layout: p
                } = d;
                if (h && p) {
                    const w = Ce();
                    Xa(w, t.layoutBox, h.layoutBox);
                    const y = Ce();
                    Xa(y, r, p.layoutBox), tw(w, y) || (c = !0), d.options.layoutRoot && (e.relativeTarget = y, e.relativeTargetOrigin = w, e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {
            onExitComplete: r
        } = e.options;
        r && r()
    }
    e.options.transition = void 0
}

function IR(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}

function VR(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}

function FR(e) {
    e.clearSnapshot()
}

function eg(e) {
    e.clearMeasurements()
}

function tg(e) {
    e.isLayoutDirty = !1
}

function _R(e) {
    const {
        visualElement: t
    } = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform()
}

function ng(e) {
    e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0
}

function zR(e) {
    e.resolveTargetDelta()
}

function BR(e) {
    e.calcProjection()
}

function $R(e) {
    e.resetSkewAndRotation()
}

function UR(e) {
    e.removeLeadSnapshot()
}

function rg(e, t, n) {
    e.translate = pe(t.translate, 0, n), e.scale = pe(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint
}

function ig(e, t, n, r) {
    e.min = pe(t.min, n.min, r), e.max = pe(t.max, n.max, r)
}

function WR(e, t, n, r) {
    ig(e.x, t.x, n.x, r), ig(e.y, t.y, n.y, r)
}

function HR(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const KR = {
        duration: .45,
        ease: [.4, 0, .1, 1]
    },
    sg = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e),
    og = sg("applewebkit/") && !sg("chrome/") ? Math.round : wt;

function ag(e) {
    e.min = og(e.min), e.max = og(e.max)
}

function GR(e) {
    ag(e.x), ag(e.y)
}

function ow(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !gR(Ym(t), Ym(n), .2)
}

function QR(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const YR = sw({
        attachResizeListener: (e, t) => to(e, "resize", t),
        measureScroll: () => ({
            x: document.documentElement.scrollLeft || document.body.scrollLeft,
            y: document.documentElement.scrollTop || document.body.scrollTop
        }),
        checkIsScrollRoot: () => !0
    }),
    Pu = {
        current: void 0
    },
    aw = sw({
        measureScroll: e => ({
            x: e.scrollLeft,
            y: e.scrollTop
        }),
        defaultParent: () => {
            if (!Pu.current) {
                const e = new YR({});
                e.mount(window), e.setOptions({
                    layoutScroll: !0
                }), Pu.current = e
            }
            return Pu.current
        },
        resetTransform: (e, t) => {
            e.style.transform = t !== void 0 ? t : "none"
        },
        checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
    }),
    rh = x.createContext({
        transformPagePoint: e => e,
        isStatic: !1,
        reducedMotion: "never"
    });

function lg(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t)
}

function XR(...e) {
    return t => {
        let n = !1;
        const r = e.map(i => {
            const s = lg(i, t);
            return !n && typeof s == "function" && (n = !0), s
        });
        if (n) return () => {
            for (let i = 0; i < r.length; i++) {
                const s = r[i];
                typeof s == "function" ? s() : lg(e[i], null)
            }
        }
    }
}

function qR(...e) {
    return x.useCallback(XR(...e), e)
}
class ZR extends x.Component {
    getSnapshotBeforeUpdate(t) {
        const n = this.props.childRef.current;
        if (n && t.isPresent && !this.props.isPresent) {
            const r = n.offsetParent,
                i = R1(r) && r.offsetWidth || 0,
                s = this.props.sizeRef.current;
            s.height = n.offsetHeight || 0, s.width = n.offsetWidth || 0, s.top = n.offsetTop, s.left = n.offsetLeft, s.right = i - s.width - s.left
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function JR({
    children: e,
    isPresent: t,
    anchorX: n,
    root: r
}) {
    var c;
    const i = x.useId(),
        s = x.useRef(null),
        o = x.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0
        }),
        {
            nonce: a
        } = x.useContext(rh),
        l = ((c = e.props) == null ? void 0 : c.ref) ? ? (e == null ? void 0 : e.ref),
        u = qR(s, l);
    return x.useInsertionEffect(() => {
        const {
            width: d,
            height: h,
            top: p,
            left: w,
            right: y
        } = o.current;
        if (t || !s.current || !d || !h) return;
        const b = n === "left" ? `left: ${w}` : `right: ${y}`;
        s.current.dataset.motionPopId = i;
        const m = document.createElement("style");
        a && (m.nonce = a);
        const g = r ? ? document.head;
        return g.appendChild(m), m.sheet && m.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${d}px !important;
            height: ${h}px !important;
            ${b}px !important;
            top: ${p}px !important;
          }
        `), () => {
            g.contains(m) && g.removeChild(m)
        }
    }, [t]), f.jsx(ZR, {
        isPresent: t,
        childRef: s,
        sizeRef: o,
        children: x.cloneElement(e, {
            ref: u
        })
    })
}
const eA = ({
    children: e,
    initial: t,
    isPresent: n,
    onExitComplete: r,
    custom: i,
    presenceAffectsLayout: s,
    mode: o,
    anchorX: a,
    root: l
}) => {
    const u = Rf(tA),
        c = x.useId();
    let d = !0,
        h = x.useMemo(() => (d = !1, {
            id: c,
            initial: t,
            isPresent: n,
            custom: i,
            onExitComplete: p => {
                u.set(p, !0);
                for (const w of u.values())
                    if (!w) return;
                r && r()
            },
            register: p => (u.set(p, !1), () => u.delete(p))
        }), [n, u, r]);
    return s && d && (h = { ...h
    }), x.useMemo(() => {
        u.forEach((p, w) => u.set(w, !1))
    }, [n]), x.useEffect(() => {
        !n && !u.size && r && r()
    }, [n]), o === "popLayout" && (e = f.jsx(JR, {
        isPresent: n,
        anchorX: a,
        root: l,
        children: e
    })), f.jsx(Pl.Provider, {
        value: h,
        children: e
    })
};

function tA() {
    return new Map
}

function lw(e = !0) {
    const t = x.useContext(Pl);
    if (t === null) return [!0, null];
    const {
        isPresent: n,
        onExitComplete: r,
        register: i
    } = t, s = x.useId();
    x.useEffect(() => {
        if (e) return i(s)
    }, [e]);
    const o = x.useCallback(() => e && r && r(s), [s, r, e]);
    return !n && r ? [!1, o] : [!0]
}
const Ho = e => e.key || "";

function ug(e) {
    const t = [];
    return x.Children.forEach(e, n => {
        x.isValidElement(n) && t.push(n)
    }), t
}
const Al = ({
        children: e,
        custom: t,
        initial: n = !0,
        onExitComplete: r,
        presenceAffectsLayout: i = !0,
        mode: s = "sync",
        propagate: o = !1,
        anchorX: a = "left",
        root: l
    }) => {
        const [u, c] = lw(o), d = x.useMemo(() => ug(e), [e]), h = o && !u ? [] : d.map(Ho), p = x.useRef(!0), w = x.useRef(d), y = Rf(() => new Map), b = x.useRef(new Set), [m, g] = x.useState(d), [v, S] = x.useState(d);
        Fx(() => {
            p.current = !1, w.current = d;
            for (let E = 0; E < v.length; E++) {
                const T = Ho(v[E]);
                h.includes(T) ? (y.delete(T), b.current.delete(T)) : y.get(T) !== !0 && y.set(T, !1)
            }
        }, [v, h.length, h.join("-")]);
        const C = [];
        if (d !== m) {
            let E = [...d];
            for (let T = 0; T < v.length; T++) {
                const R = v[T],
                    A = Ho(R);
                h.includes(A) || (E.splice(T, 0, R), C.push(R))
            }
            return s === "wait" && C.length && (E = C), S(ug(E)), g(d), null
        }
        const {
            forceRender: k
        } = x.useContext(jf);
        return f.jsx(f.Fragment, {
            children: v.map(E => {
                const T = Ho(E),
                    R = o && !u ? !1 : d === v || h.includes(T),
                    A = () => {
                        if (b.current.has(T)) return;
                        if (b.current.add(T), y.has(T)) y.set(T, !0);
                        else return;
                        let B = !0;
                        y.forEach(V => {
                            V || (B = !1)
                        }), B && (k == null || k(), S(w.current), o && (c == null || c()), r && r())
                    };
                return f.jsx(eA, {
                    isPresent: R,
                    initial: !p.current || n ? void 0 : !1,
                    custom: t,
                    presenceAffectsLayout: i,
                    mode: s,
                    root: l,
                    onExitComplete: R ? void 0 : A,
                    anchorX: a,
                    children: E
                }, T)
            })
        })
    },
    uw = x.createContext({
        strict: !1
    }),
    cg = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    };
let dg = !1;

function nA() {
    if (dg) return;
    const e = {};
    for (const t in cg) e[t] = {
        isEnabled: n => cg[t].some(r => !!n[r])
    };
    F1(e), dg = !0
}

function cw() {
    return nA(), $j()
}

function rA(e) {
    const t = cw();
    for (const n in e) t[n] = { ...t[n],
        ...e[n]
    };
    F1(t)
}
const iA = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

function qa(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || iA.has(e)
}
let dw = e => !qa(e);

function sA(e) {
    typeof e == "function" && (dw = t => t.startsWith("on") ? !qa(t) : e(t))
}
try {
    sA(require("@emotion/is-prop-valid").default)
} catch {}

function oA(e, t, n) {
    const r = {};
    for (const i in e) i === "values" && typeof e.values == "object" || (dw(i) || n === !0 && qa(i) || !t && !qa(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
    return r
}
const Ml = x.createContext({});

function aA(e, t) {
    if (Rl(e)) {
        const {
            initial: n,
            animate: r
        } = e;
        return {
            initial: n === !1 || eo(n) ? n : void 0,
            animate: eo(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}

function lA(e) {
    const {
        initial: t,
        animate: n
    } = aA(e, x.useContext(Ml));
    return x.useMemo(() => ({
        initial: t,
        animate: n
    }), [fg(t), fg(n)])
}

function fg(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const ih = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});

function fw(e, t, n) {
    for (const r in t) !_e(t[r]) && !H1(r, n) && (e[r] = t[r])
}

function uA({
    transformTemplate: e
}, t) {
    return x.useMemo(() => {
        const n = ih();
        return th(n, t, e), Object.assign({}, n.vars, n.style)
    }, [t])
}

function cA(e, t) {
    const n = e.style || {},
        r = {};
    return fw(r, n, e), Object.assign(r, uA(e, t)), r
}

function dA(e, t) {
    const n = {},
        r = cA(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag==="x"?"y":"x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n
}
const hw = () => ({ ...ih(),
    attrs: {}
});

function fA(e, t, n, r) {
    const i = x.useMemo(() => {
        const s = hw();
        return K1(s, t, Q1(r), e.transformTemplate, e.style), { ...s.attrs,
            style: { ...s.style
            }
        }
    }, [t]);
    if (e.style) {
        const s = {};
        fw(s, e.style, e), i.style = { ...s,
            ...i.style
        }
    }
    return i
}
const hA = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function sh(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(hA.indexOf(e) > -1 || /[A-Z]/u.test(e))
}

function pA(e, t, n, {
    latestValues: r
}, i, s = !1, o) {
    const l = (o ? ? sh(e) ? fA : dA)(t, r, i, e),
        u = oA(t, typeof e == "string", s),
        c = e !== x.Fragment ? { ...u,
            ...l,
            ref: n
        } : {},
        {
            children: d
        } = t,
        h = x.useMemo(() => _e(d) ? d.get() : d, [d]);
    return x.createElement(e, { ...c,
        children: h
    })
}

function mA({
    scrapeMotionValuesFromProps: e,
    createRenderState: t
}, n, r, i) {
    return {
        latestValues: gA(n, r, i, e),
        renderState: t()
    }
}

function gA(e, t, n, r) {
    const i = {},
        s = r(e, {});
    for (const h in s) i[h] = ca(s[h]);
    let {
        initial: o,
        animate: a
    } = e;
    const l = Rl(e),
        u = V1(e);
    t && u && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || o === !1;
    const d = c ? a : o;
    if (d && typeof d != "boolean" && !jl(d)) {
        const h = Array.isArray(d) ? d : [d];
        for (let p = 0; p < h.length; p++) {
            const w = Qf(e, h[p]);
            if (w) {
                const {
                    transitionEnd: y,
                    transition: b,
                    ...m
                } = w;
                for (const g in m) {
                    let v = m[g];
                    if (Array.isArray(v)) {
                        const S = c ? v.length - 1 : 0;
                        v = v[S]
                    }
                    v !== null && (i[g] = v)
                }
                for (const g in y) i[g] = y[g]
            }
        }
    }
    return i
}
const pw = e => (t, n) => {
        const r = x.useContext(Ml),
            i = x.useContext(Pl),
            s = () => mA(e, t, r, i);
        return n ? s() : Rf(s)
    },
    yA = pw({
        scrapeMotionValuesFromProps: nh,
        createRenderState: ih
    }),
    vA = pw({
        scrapeMotionValuesFromProps: Y1,
        createRenderState: hw
    }),
    xA = Symbol.for("motionComponentSymbol");

function wA(e, t, n) {
    const r = x.useRef(n);
    x.useInsertionEffect(() => {
        r.current = n
    });
    const i = x.useRef(null);
    return x.useCallback(s => {
        var a;
        s && ((a = e.onMount) == null || a.call(e, s)), t && (s ? t.mount(s) : t.unmount());
        const o = r.current;
        if (typeof o == "function")
            if (s) {
                const l = o(s);
                typeof l == "function" && (i.current = l)
            } else i.current ? (i.current(), i.current = null) : o(s);
        else o && (o.current = s)
    }, [t])
}
const mw = x.createContext({});

function hs(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}

function bA(e, t, n, r, i, s) {
    var b, m;
    const {
        visualElement: o
    } = x.useContext(Ml), a = x.useContext(uw), l = x.useContext(Pl), u = x.useContext(rh).reducedMotion, c = x.useRef(null);
    r = r || a.renderer, !c.current && r && (c.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: u,
        isSVG: s
    }));
    const d = c.current,
        h = x.useContext(mw);
    d && !d.projection && i && (d.type === "html" || d.type === "svg") && SA(c.current, n, i, h);
    const p = x.useRef(!1);
    x.useInsertionEffect(() => {
        d && p.current && d.update(n, l)
    });
    const w = n[b1],
        y = x.useRef(!!w && !((b = window.MotionHandoffIsComplete) != null && b.call(window, w)) && ((m = window.MotionHasOptimisedAnimation) == null ? void 0 : m.call(window, w)));
    return Fx(() => {
        d && (p.current = !0, window.MotionIsMounted = !0, d.updateFeatures(), d.scheduleRenderMicrotask(), y.current && d.animationState && d.animationState.animateChanges())
    }), x.useEffect(() => {
        d && (!y.current && d.animationState && d.animationState.animateChanges(), y.current && (queueMicrotask(() => {
            var g;
            (g = window.MotionHandoffMarkAsComplete) == null || g.call(window, w)
        }), y.current = !1), d.enteringChildren = void 0)
    }), d
}

function SA(e, t, n, r) {
    const {
        layoutId: i,
        layout: s,
        drag: o,
        dragConstraints: a,
        layoutScroll: l,
        layoutRoot: u,
        layoutCrossfade: c
    } = t;
    e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : gw(e.parent)), e.projection.setOptions({
        layoutId: i,
        layout: s,
        alwaysMeasureLayout: !!o || a && hs(a),
        visualElement: e,
        animationType: typeof s == "string" ? s : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}

function gw(e) {
    if (e) return e.options.allowProjection !== !1 ? e.projection : gw(e.parent)
}

function Nu(e, {
    forwardMotionProps: t = !1,
    type: n
} = {}, r, i) {
    r && rA(r);
    const s = n ? n === "svg" : sh(e),
        o = s ? vA : yA;

    function a(u, c) {
        let d;
        const h = { ...x.useContext(rh),
                ...u,
                layoutId: CA(u)
            },
            {
                isStatic: p
            } = h,
            w = lA(u),
            y = o(u, p);
        if (!p && Vx) {
            kA();
            const b = EA(h);
            d = b.MeasureLayout, w.visualElement = bA(e, y, h, i, b.ProjectionNode, s)
        }
        return f.jsxs(Ml.Provider, {
            value: w,
            children: [d && w.visualElement ? f.jsx(d, {
                visualElement: w.visualElement,
                ...h
            }) : null, pA(e, u, wA(y, w.visualElement, c), y, p, t, s)]
        })
    }
    a.displayName = `motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;
    const l = x.forwardRef(a);
    return l[xA] = e, l
}

function CA({
    layoutId: e
}) {
    const t = x.useContext(jf).id;
    return t && e !== void 0 ? t + "-" + e : e
}

function kA(e, t) {
    x.useContext(uw).strict
}

function EA(e) {
    const t = cw(),
        {
            drag: n,
            layout: r
        } = t;
    if (!n && !r) return {};
    const i = { ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? i.MeasureLayout : void 0,
        ProjectionNode: i.ProjectionNode
    }
}

function TA(e, t) {
    if (typeof Proxy > "u") return Nu;
    const n = new Map,
        r = (s, o) => Nu(s, o, e, t),
        i = (s, o) => r(s, o);
    return new Proxy(i, {
        get: (s, o) => o === "create" ? r : (n.has(o) || n.set(o, Nu(o, void 0, e, t)), n.get(o))
    })
}
const PA = (e, t) => t.isSVG ? ? sh(e) ? new sR(t) : new Jj(t, {
    allowProjection: e !== x.Fragment
});
class NA extends dr {
    constructor(t) {
        super(t), t.animationState || (t.animationState = cR(t))
    }
    updateAnimationControlsSubscription() {
        const {
            animate: t
        } = this.node.getProps();
        jl(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {
            animate: t
        } = this.node.getProps(), {
            animate: n
        } = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(), (t = this.unmountControls) == null || t.call(this)
    }
}
let jA = 0;
class RA extends dr {
    constructor() {
        super(...arguments), this.id = jA++
    }
    update() {
        if (!this.node.presenceContext) return;
        const {
            isPresent: t,
            onExitComplete: n
        } = this.node.presenceContext, {
            isPresent: r
        } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r) return;
        const i = this.node.animationState.setActive("exit", !t);
        n && !t && i.then(() => {
            n(this.id)
        })
    }
    mount() {
        const {
            register: t,
            onExitComplete: n
        } = this.node.presenceContext || {};
        n && n(this.id), t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const AA = {
    animation: {
        Feature: NA
    },
    exit: {
        Feature: RA
    }
};

function go(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const MA = e => t => Zf(t) && e(t, go(t));

function Ns(e, t, n, r) {
    return to(e, t, MA(n), r)
}
const yw = ({
        current: e
    }) => e ? e.ownerDocument.defaultView : null,
    hg = (e, t) => Math.abs(e - t);

function DA(e, t) {
    const n = hg(e.x, t.x),
        r = hg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const pg = new Set(["auto", "scroll"]);
class vw {
    constructor(t, n, {
        transformPagePoint: r,
        contextWindow: i = window,
        dragSnapToOrigin: s = !1,
        distanceThreshold: o = 3,
        element: a
    } = {}) {
        if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map, this.removeScrollListeners = null, this.onElementScroll = p => {
                this.handleScroll(p.target)
            }, this.onWindowScroll = () => {
                this.handleScroll(window)
            }, this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const p = Ru(this.lastMoveEventInfo, this.history),
                    w = this.startEvent !== null,
                    y = DA(p.offset, {
                        x: 0,
                        y: 0
                    }) >= this.distanceThreshold;
                if (!w && !y) return;
                const {
                    point: b
                } = p, {
                    timestamp: m
                } = Re;
                this.history.push({ ...b,
                    timestamp: m
                });
                const {
                    onStart: g,
                    onMove: v
                } = this.handlers;
                w || (g && g(this.lastMoveEvent, p), this.startEvent = this.lastMoveEvent), v && v(this.lastMoveEvent, p)
            }, this.handlePointerMove = (p, w) => {
                this.lastMoveEvent = p, this.lastMoveEventInfo = ju(w, this.transformPagePoint), ue.update(this.updatePoint, !0)
            }, this.handlePointerUp = (p, w) => {
                this.end();
                const {
                    onEnd: y,
                    onSessionEnd: b,
                    resumeAnimation: m
                } = this.handlers;
                if ((this.dragSnapToOrigin || !this.startEvent) && m && m(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const g = Ru(p.type === "pointercancel" ? this.lastMoveEventInfo : ju(w, this.transformPagePoint), this.history);
                this.startEvent && y && y(p, g), b && b(p, g)
            }, !Zf(t)) return;
        this.dragSnapToOrigin = s, this.handlers = n, this.transformPagePoint = r, this.distanceThreshold = o, this.contextWindow = i || window;
        const l = go(t),
            u = ju(l, this.transformPagePoint),
            {
                point: c
            } = u,
            {
                timestamp: d
            } = Re;
        this.history = [{ ...c,
            timestamp: d
        }];
        const {
            onSessionStart: h
        } = n;
        h && h(t, Ru(u, this.history)), this.removeListeners = ho(Ns(this.contextWindow, "pointermove", this.handlePointerMove), Ns(this.contextWindow, "pointerup", this.handlePointerUp), Ns(this.contextWindow, "pointercancel", this.handlePointerUp)), a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n;) {
            const r = getComputedStyle(n);
            (pg.has(r.overflowX) || pg.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }), n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }), window.addEventListener("scroll", this.onElementScroll, {
            capture: !0,
            passive: !0
        }), window.addEventListener("scroll", this.onWindowScroll, {
            passive: !0
        }), this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }), window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n) return;
        const r = t === window,
            i = r ? {
                x: window.scrollX,
                y: window.scrollY
            } : {
                x: t.scrollLeft,
                y: t.scrollTop
            },
            s = {
                x: i.x - n.x,
                y: i.y - n.y
            };
        s.x === 0 && s.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += s.x, this.lastMoveEventInfo.point.y += s.y) : this.history.length > 0 && (this.history[0].x -= s.x, this.history[0].y -= s.y), this.scrollPositions.set(t, i), ue.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), or(this.updatePoint)
    }
}

function ju(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}

function mg(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}

function Ru({
    point: e
}, t) {
    return {
        point: e,
        delta: mg(e, xw(t)),
        offset: mg(e, LA(t)),
        velocity: OA(t, .1)
    }
}

function LA(e) {
    return e[0]
}

function xw(e) {
    return e[e.length - 1]
}

function OA(e, t) {
    if (e.length < 2) return {
        x: 0,
        y: 0
    };
    let n = e.length - 1,
        r = null;
    const i = xw(e);
    for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > Jt(t)));) n--;
    if (!r) return {
        x: 0,
        y: 0
    };
    const s = vt(i.timestamp - r.timestamp);
    if (s === 0) return {
        x: 0,
        y: 0
    };
    const o = {
        x: (i.x - r.x) / s,
        y: (i.y - r.y) / s
    };
    return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o
}

function IA(e, {
    min: t,
    max: n
}, r) {
    return t !== void 0 && e < t ? e = r ? pe(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? pe(n, e, r.max) : Math.min(e, n)), e
}

function gg(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}

function VA(e, {
    top: t,
    left: n,
    bottom: r,
    right: i
}) {
    return {
        x: gg(e.x, n, i),
        y: gg(e.y, t, r)
    }
}

function yg(e, t) {
    let n = t.min - e.min,
        r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
        min: n,
        max: r
    }
}

function FA(e, t) {
    return {
        x: yg(e.x, t.x),
        y: yg(e.y, t.y)
    }
}

function _A(e, t) {
    let n = .5;
    const r = He(e),
        i = He(t);
    return i > r ? n = qs(t.min, t.max - r, e.min) : r > i && (n = qs(e.min, e.max - i, t.min)), nn(0, 1, n)
}

function zA(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n
}
const ld = .35;

function BA(e = ld) {
    return e === !1 ? e = 0 : e === !0 && (e = ld), {
        x: vg(e, "left", "right"),
        y: vg(e, "top", "bottom")
    }
}

function vg(e, t, n) {
    return {
        min: xg(e, t),
        max: xg(e, n)
    }
}

function xg(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const $A = new WeakMap;
class UA {
    constructor(t) {
        this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
            x: 0,
            y: 0
        }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Ce(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t
    }
    start(t, {
        snapToCursor: n = !1,
        distanceThreshold: r
    } = {}) {
        const {
            presenceContext: i
        } = this.visualElement;
        if (i && i.isPresent === !1) return;
        const s = d => {
                n ? (this.stopAnimation(), this.snapToCursor(go(d).point)) : this.pauseAnimation()
            },
            o = (d, h) => {
                this.stopAnimation();
                const {
                    drag: p,
                    dragPropagation: w,
                    onDragStart: y
                } = this.getProps();
                if (p && !w && (this.openDragLock && this.openDragLock(), this.openDragLock = Rj(p), !this.openDragLock)) return;
                this.latestPointerEvent = d, this.latestPanInfo = h, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), ht(m => {
                    let g = this.getAxisMotionValue(m).get() || 0;
                    if (en.test(g)) {
                        const {
                            projection: v
                        } = this.visualElement;
                        if (v && v.layout) {
                            const S = v.layout.layoutBox[m];
                            S && (g = He(S) * (parseFloat(g) / 100))
                        }
                    }
                    this.originPoint[m] = g
                }), y && ue.postRender(() => y(d, h)), td(this.visualElement, "transform");
                const {
                    animationState: b
                } = this.visualElement;
                b && b.setActive("whileDrag", !0)
            },
            a = (d, h) => {
                this.latestPointerEvent = d, this.latestPanInfo = h;
                const {
                    dragPropagation: p,
                    dragDirectionLock: w,
                    onDirectionLock: y,
                    onDrag: b
                } = this.getProps();
                if (!p && !this.openDragLock) return;
                const {
                    offset: m
                } = h;
                if (w && this.currentDirection === null) {
                    this.currentDirection = WA(m), this.currentDirection !== null && y && y(this.currentDirection);
                    return
                }
                this.updateAxis("x", h.point, m), this.updateAxis("y", h.point, m), this.visualElement.render(), b && b(d, h)
            },
            l = (d, h) => {
                this.latestPointerEvent = d, this.latestPanInfo = h, this.stop(d, h), this.latestPointerEvent = null, this.latestPanInfo = null
            },
            u = () => ht(d => {
                var h;
                return this.getAnimationState(d) === "paused" && ((h = this.getAxisMotionValue(d).animation) == null ? void 0 : h.play())
            }),
            {
                dragSnapToOrigin: c
            } = this.getProps();
        this.panSession = new vw(t, {
            onSessionStart: s,
            onStart: o,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        }, {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: yw(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent,
            i = n || this.latestPanInfo,
            s = this.isDragging;
        if (this.cancel(), !s || !i || !r) return;
        const {
            velocity: o
        } = i;
        this.startAnimation(o);
        const {
            onDragEnd: a
        } = this.getProps();
        a && ue.postRender(() => a(r, i))
    }
    cancel() {
        this.isDragging = !1;
        const {
            projection: t,
            animationState: n
        } = this.visualElement;
        t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
        const {
            dragPropagation: r
        } = this.getProps();
        !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1)
    }
    updateAxis(t, n, r) {
        const {
            drag: i
        } = this.getProps();
        if (!r || !Ko(t, i, this.currentDirection)) return;
        const s = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = IA(o, this.constraints[t], this.elastic[t])), s.set(o)
    }
    resolveConstraints() {
        var s;
        const {
            dragConstraints: t,
            dragElastic: n
        } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (s = this.visualElement.projection) == null ? void 0 : s.layout, i = this.constraints;
        t && hs(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = VA(r.layoutBox, t) : this.constraints = !1, this.elastic = BA(n), i !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && ht(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = zA(r.layoutBox[o], this.constraints[o]))
        })
    }
    resolveRefConstraints() {
        const {
            dragConstraints: t,
            onMeasureDragConstraints: n
        } = this.getProps();
        if (!t || !hs(t)) return !1;
        const r = t.current;
        Fi(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {
            projection: i
        } = this.visualElement;
        if (!i || !i.layout) return !1;
        const s = Gj(r, i.root, this.visualElement.getTransformPagePoint());
        let o = FA(i.layout.layoutBox, s);
        if (n) {
            const a = n(Wj(o));
            this.hasMutatedConstraints = !!a, a && (o = z1(a))
        }
        return o
    }
    startAnimation(t) {
        const {
            drag: n,
            dragMomentum: r,
            dragElastic: i,
            dragTransition: s,
            dragSnapToOrigin: o,
            onDragTransitionEnd: a
        } = this.getProps(), l = this.constraints || {}, u = ht(c => {
            if (!Ko(c, n, this.currentDirection)) return;
            let d = l && l[c] || {};
            o && (d = {
                min: 0,
                max: 0
            });
            const h = i ? 200 : 1e6,
                p = i ? 40 : 1e7,
                w = {
                    type: "inertia",
                    velocity: r ? t[c] : 0,
                    bounceStiffness: h,
                    bounceDamping: p,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...s,
                    ...d
                };
            return this.startAxisValueAnimation(c, w)
        });
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return td(this.visualElement, t), r.start(Gf(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        ht(t => this.getAxisMotionValue(t).stop())
    }
    pauseAnimation() {
        ht(t => {
            var n;
            return (n = this.getAxisMotionValue(t).animation) == null ? void 0 : n.pause()
        })
    }
    getAnimationState(t) {
        var n;
        return (n = this.getAxisMotionValue(t).animation) == null ? void 0 : n.state
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`,
            r = this.visualElement.getProps(),
            i = r[n];
        return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        ht(n => {
            const {
                drag: r
            } = this.getProps();
            if (!Ko(n, r, this.currentDirection)) return;
            const {
                projection: i
            } = this.visualElement, s = this.getAxisMotionValue(n);
            if (i && i.layout) {
                const {
                    min: o,
                    max: a
                } = i.layout.layoutBox[n], l = s.get() || 0;
                s.set(t[n] - pe(o, a, .5) + l)
            }
        })
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const {
            drag: t,
            dragConstraints: n
        } = this.getProps(), {
            projection: r
        } = this.visualElement;
        if (!hs(n) || !r || !this.constraints) return;
        this.stopAnimation();
        const i = {
            x: 0,
            y: 0
        };
        ht(o => {
            const a = this.getAxisMotionValue(o);
            if (a && this.constraints !== !1) {
                const l = a.get();
                i[o] = _A({
                    min: l,
                    max: l
                }, this.constraints[o])
            }
        });
        const {
            transformTemplate: s
        } = this.visualElement.getProps();
        this.visualElement.current.style.transform = s ? s({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.resolveConstraints(), ht(o => {
            if (!Ko(o, t, null)) return;
            const a = this.getAxisMotionValue(o),
                {
                    min: l,
                    max: u
                } = this.constraints[o];
            a.set(pe(l, u, i[o]))
        })
    }
    addListeners() {
        if (!this.visualElement.current) return;
        $A.set(this.visualElement, this);
        const t = this.visualElement.current,
            n = Ns(t, "pointerdown", l => {
                const {
                    drag: u,
                    dragListener: c = !0
                } = this.getProps();
                u && c && !L1(l.target) && this.start(l)
            }),
            r = () => {
                const {
                    dragConstraints: l
                } = this.getProps();
                hs(l) && l.current && (this.constraints = this.resolveRefConstraints())
            },
            {
                projection: i
            } = this.visualElement,
            s = i.addEventListener("measure", r);
        i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), ue.read(r);
        const o = to(window, "resize", () => this.scalePositionWithinConstraints()),
            a = i.addEventListener("didUpdate", ({
                delta: l,
                hasLayoutChanged: u
            }) => {
                this.isDragging && u && (ht(c => {
                    const d = this.getAxisMotionValue(c);
                    d && (this.originPoint[c] += l[c].translate, d.set(d.get() + l[c].translate))
                }), this.visualElement.render())
            });
        return () => {
            o(), n(), s(), a && a()
        }
    }
    getProps() {
        const t = this.visualElement.getProps(),
            {
                drag: n = !1,
                dragDirectionLock: r = !1,
                dragPropagation: i = !1,
                dragConstraints: s = !1,
                dragElastic: o = ld,
                dragMomentum: a = !0
            } = t;
        return { ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: i,
            dragConstraints: s,
            dragElastic: o,
            dragMomentum: a
        }
    }
}

function Ko(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}

function WA(e, t = 10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n
}
class HA extends dr {
    constructor(t) {
        super(t), this.removeGroupControls = wt, this.removeListeners = wt, this.controls = new UA(t)
    }
    mount() {
        const {
            dragControls: t
        } = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || wt
    }
    update() {
        const {
            dragControls: t
        } = this.node.getProps(), {
            dragControls: n
        } = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(), this.removeListeners()
    }
}
const wg = e => (t, n) => {
    e && ue.postRender(() => e(t, n))
};
class KA extends dr {
    constructor() {
        super(...arguments), this.removePointerDownListener = wt
    }
    onPointerDown(t) {
        this.session = new vw(t, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: yw(this.node)
        })
    }
    createPanHandlers() {
        const {
            onPanSessionStart: t,
            onPanStart: n,
            onPan: r,
            onPanEnd: i
        } = this.node.getProps();
        return {
            onSessionStart: wg(t),
            onStart: wg(n),
            onMove: r,
            onEnd: (s, o) => {
                delete this.session, i && ue.postRender(() => i(s, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Ns(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(), this.session && this.session.end()
    }
}
let Au = !1;
class GA extends x.Component {
    componentDidMount() {
        const {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r,
            layoutId: i
        } = this.props, {
            projection: s
        } = t;
        s && (n.group && n.group.add(s), r && r.register && i && r.register(s), Au && s.root.didUpdate(), s.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }), s.setOptions({ ...s.options,
            onExitComplete: () => this.safeToRemove()
        })), da.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {
            layoutDependency: n,
            visualElement: r,
            drag: i,
            isPresent: s
        } = this.props, {
            projection: o
        } = r;
        return o && (o.isPresent = s, Au = !0, i || t.layoutDependency !== n || n === void 0 || t.isPresent !== s ? o.willUpdate() : this.safeToRemove(), t.isPresent !== s && (s ? o.promote() : o.relegate() || ue.postRender(() => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }))), null
    }
    componentDidUpdate() {
        const {
            projection: t
        } = this.props.visualElement;
        t && (t.root.didUpdate(), qf.postRender(() => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }))
    }
    componentWillUnmount() {
        const {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r
        } = this.props, {
            projection: i
        } = t;
        Au = !0, i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), r && r.deregister && r.deregister(i))
    }
    safeToRemove() {
        const {
            safeToRemove: t
        } = this.props;
        t && t()
    }
    render() {
        return null
    }
}

function ww(e) {
    const [t, n] = lw(), r = x.useContext(jf);
    return f.jsx(GA, { ...e,
        layoutGroup: r,
        switchLayoutGroup: x.useContext(mw),
        isPresent: t,
        safeToRemove: n
    })
}
const QA = {
    pan: {
        Feature: KA
    },
    drag: {
        Feature: HA,
        ProjectionNode: aw,
        MeasureLayout: ww
    }
};

function bg(e, t, n) {
    const {
        props: r
    } = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const i = "onHover" + n,
        s = r[i];
    s && ue.postRender(() => s(t, go(t)))
}
class YA extends dr {
    mount() {
        const {
            current: t
        } = this.node;
        t && (this.unmount = Aj(t, (n, r) => (bg(this.node, r, "Start"), i => bg(this.node, i, "End"))))
    }
    unmount() {}
}
class XA extends dr {
    constructor() {
        super(...arguments), this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }!t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
    }
    mount() {
        this.unmount = ho(to(this.node.current, "focus", () => this.onFocus()), to(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}

function Sg(e, t, n) {
    const {
        props: r
    } = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const i = "onTap" + (n === "End" ? "" : n),
        s = r[i];
    s && ue.postRender(() => s(t, go(t)))
}
class qA extends dr {
    mount() {
        const {
            current: t
        } = this.node;
        t && (this.unmount = Lj(t, (n, r) => (Sg(this.node, r, "Start"), (i, {
            success: s
        }) => Sg(this.node, i, s ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const ud = new WeakMap,
    Mu = new WeakMap,
    ZA = e => {
        const t = ud.get(e.target);
        t && t(e)
    },
    JA = e => {
        e.forEach(ZA)
    };

function eM({
    root: e,
    ...t
}) {
    const n = e || document;
    Mu.has(n) || Mu.set(n, {});
    const r = Mu.get(n),
        i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(JA, {
        root: e,
        ...t
    })), r[i]
}

function tM(e, t, n) {
    const r = eM(t);
    return ud.set(e, n), r.observe(e), () => {
        ud.delete(e), r.unobserve(e)
    }
}
const nM = {
    some: 0,
    all: 1
};
class rM extends dr {
    constructor() {
        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {
            viewport: t = {}
        } = this.node.getProps(), {
            root: n,
            margin: r,
            amount: i = "some",
            once: s
        } = t, o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : nM[i]
        }, a = l => {
            const {
                isIntersecting: u
            } = l;
            if (this.isInView === u || (this.isInView = u, s && !u && this.hasEnteredView)) return;
            u && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {
                onViewportEnter: c,
                onViewportLeave: d
            } = this.node.getProps(), h = u ? c : d;
            h && h(l)
        };
        return tM(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u") return;
        const {
            props: t,
            prevProps: n
        } = this.node;
        ["amount", "margin", "root"].some(iM(t, n)) && this.startObserver()
    }
    unmount() {}
}

function iM({
    viewport: e = {}
}, {
    viewport: t = {}
} = {}) {
    return n => e[n] !== t[n]
}
const sM = {
        inView: {
            Feature: rM
        },
        tap: {
            Feature: qA
        },
        focus: {
            Feature: XA
        },
        hover: {
            Feature: YA
        }
    },
    oM = {
        layout: {
            ProjectionNode: aw,
            MeasureLayout: ww
        }
    },
    aM = { ...AA,
        ...sM,
        ...QA,
        ...oM
    },
    L = TA(aM, PA),
    lM = {
        some: 0,
        all: 1
    };

function uM(e, t, {
    root: n,
    margin: r,
    amount: i = "some"
} = {}) {
    const s = N1(e),
        o = new WeakMap,
        a = u => {
            u.forEach(c => {
                const d = o.get(c.target);
                if (c.isIntersecting !== !!d)
                    if (c.isIntersecting) {
                        const h = t(c.target, c);
                        typeof h == "function" ? o.set(c.target, h) : l.unobserve(c.target)
                    } else typeof d == "function" && (d(c), o.delete(c.target))
            })
        },
        l = new IntersectionObserver(a, {
            root: n,
            rootMargin: r,
            threshold: typeof i == "number" ? i : lM[i]
        });
    return s.forEach(u => l.observe(u)), () => l.disconnect()
}

function dt(e, {
    root: t,
    margin: n,
    amount: r,
    once: i = !1,
    initial: s = !1
} = {}) {
    const [o, a] = x.useState(s);
    return x.useEffect(() => {
        if (!e.current || i && o) return;
        const l = () => (a(!0), i ? void 0 : () => a(!1)),
            u = {
                root: t && t.current || void 0,
                margin: n,
                amount: r
            };
        return uM(e.current, l, u)
    }, [t, e, n, i, r]), o
}
const cM = Ev("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/90",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-foreground/20 bg-transparent hover:bg-foreground/5 hover:border-foreground/40",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-foreground/5 hover:text-foreground",
                link: "text-primary underline-offset-4 hover:underline",
                hero: "bg-primary text-primary-foreground font-medium px-8 py-6 text-base hover:shadow-[0_0_40px_-10px_hsla(210,100%,45%,0.5)] hover:scale-[1.02] active:scale-[0.98]",
                heroOutline: "border-2 border-foreground/30 bg-transparent text-foreground px-8 py-6 text-base hover:bg-foreground/5 hover:border-foreground/50",
                cta: "bg-primary text-primary-foreground font-medium px-10 py-7 text-lg hover:shadow-[0_0_40px_-10px_hsla(210,100%,45%,0.5)] hover:scale-[1.02] active:scale-[0.98]",
                subtle: "text-muted-foreground hover:text-foreground transition-colors"
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                xl: "h-14 rounded-md px-10 text-base",
                icon: "h-10 w-10"
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }),
    $t = x.forwardRef(({
        className: e,
        variant: t,
        size: n,
        asChild: r = !1,
        ...i
    }, s) => {
        const o = r ? uC : "button";
        return f.jsx(o, {
            className: rn(cM({
                variant: t,
                size: n,
                className: e
            })),
            ref: s,
            ...i
        })
    });
$t.displayName = "Button";
const Cg = [{
        label: "About",
        href: "#about"
    }, {
        label: "Work",
        href: "#work"
    }, {
        label: "Services",
        href: "#services"
    }, {
        label: "Contact",
        href: "#contact"
    }],
    dM = () => {
        const [e, t] = x.useState(!1), [n, r] = x.useState(!1);
        x.useEffect(() => {
            const s = () => {
                t(window.scrollY > 50)
            };
            return window.addEventListener("scroll", s), () => window.removeEventListener("scroll", s)
        }, []);
        const i = s => {
            r(!1);
            const o = document.querySelector(s);
            o == null || o.scrollIntoView({
                behavior: "smooth"
            })
        };
        return f.jsxs(f.Fragment, {
            children: [f.jsx(L.nav, {
                initial: {
                    y: -100
                },
                animate: {
                    y: 0
                },
                transition: {
                    duration: .6,
                    ease: "easeOut"
                },
                className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${e?"bg-background/80 backdrop-blur-lg border-b border-border":"bg-transparent"}`,
                children: f.jsx("div", {
                    className: "container-wide",
                    children: f.jsxs("div", {
                        className: "flex items-center justify-between h-20",
                        children: [f.jsx("a", {
                            href: "#",
                            className: "font-display text-2xl font-semibold tracking-tight",
                            children: "Nvogue"
                        }), f.jsxs("div", {
                            className: "hidden md:flex items-center gap-8",
                            children: [Cg.map(s => f.jsx("button", {
                                onClick: () => i(s.href),
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors duration-300",
                                children: s.label
                            }, s.label)), f.jsx($t, {
                                variant: "outline",
                                size: "sm",
                                onClick: () => i("#contact"),
                                children: "Start a Conversation"
                            })]
                        }), f.jsx("button", {
                            onClick: () => r(!n),
                            className: "md:hidden p-2 text-foreground",
                            children: n ? f.jsx(mf, {
                                size: 24
                            }) : f.jsx(f2, {
                                size: 24
                            })
                        })]
                    })
                })
            }), f.jsx(Al, {
                children: n && f.jsx(L.div, {
                    initial: {
                        opacity: 0,
                        y: -20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        y: -20
                    },
                    transition: {
                        duration: .3
                    },
                    className: "fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden",
                    children: f.jsxs("div", {
                        className: "flex flex-col gap-6",
                        children: [Cg.map((s, o) => f.jsx(L.button, {
                            initial: {
                                opacity: 0,
                                x: -20
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                delay: o * .1
                            },
                            onClick: () => i(s.href),
                            className: "heading-md text-foreground text-left",
                            children: s.label
                        }, s.label)), f.jsx(L.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            transition: {
                                delay: .4
                            },
                            children: f.jsx($t, {
                                variant: "hero",
                                className: "w-full mt-4",
                                onClick: () => i("#contact"),
                                children: "Start a Conversation"
                            })
                        })]
                    })
                })
            })]
        })
    },
    fM = ({
        letter: e,
        delay: t
    }) => {
        const [n, r] = x.useState(!1), [i, s] = x.useState(0), o = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", a = e === " " ? -1 : o.indexOf(e.toUpperCase());
        if (e === " ") return f.jsx("span", {
            className: "inline-block w-[0.4em]",
            children: " "
        });
        const l = 2,
            u = [];
        for (let h = 0; h < l; h++)
            for (let p = 0; p < o.length; p++) u.push(o[p]);
        for (let h = 0; h <= a; h++) u.push(o[h]);
        const c = 1.15,
            d = (u.length - 1) * c;
        return x.useEffect(() => {
            const h = setTimeout(() => {
                r(!0), s(d)
            }, t);
            return () => clearTimeout(h)
        }, [t, d]), f.jsx("span", {
            className: "inline-block overflow-hidden relative",
            style: {
                height: `${c}em`,
                lineHeight: `${c}em`
            },
            children: f.jsx(L.span, {
                className: "inline-flex flex-col",
                initial: {
                    y: 0
                },
                animate: {
                    y: n ? `-${d}em` : 0
                },
                transition: {
                    duration: 1.2,
                    ease: [.25, .1, .25, 1]
                },
                children: u.map((h, p) => {
                    const w = p === u.length - 1;
                    return f.jsx("span", {
                        className: `block text-center ${w?"text-primary":"text-foreground"}`,
                        style: {
                            height: `${c}em`,
                            lineHeight: `${c}em`
                        },
                        children: h
                    }, p)
                })
            })
        })
    },
    kg = ({
        word: e,
        baseDelay: t = 0,
        className: n
    }) => f.jsx("span", {
        className: n,
        children: e.split("").map((r, i) => f.jsx(fM, {
            letter: r,
            delay: t + i * 60
        }, i))
    }),
    hM = () => {
        const [e, t] = x.useState(!0), [n, r] = x.useState(!1);
        x.useEffect(() => {
            const o = setTimeout(() => t(!1), 3e3),
                a = setTimeout(() => r(!0), 3500);
            return () => {
                clearTimeout(o), clearTimeout(a)
            }
        }, []);
        const i = () => {
                var o;
                (o = document.getElementById("work")) == null || o.scrollIntoView({
                    behavior: "smooth"
                })
            },
            s = () => {
                var o;
                (o = document.getElementById("contact")) == null || o.scrollIntoView({
                    behavior: "smooth"
                })
            };
        return f.jsxs("section", {
            className: "relative min-h-screen flex items-center justify-center overflow-hidden",
            children: [f.jsxs(L.div, {
                className: "absolute inset-0 z-0",
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: n ? 1 : 0
                },
                transition: {
                    duration: .8
                },
                children: [f.jsx("video", {
                    autoPlay: !0,
                    loop: !0,
                    muted: !0,
                    playsInline: !0,
                    className: "w-full h-full object-cover opacity-70",
                    children: f.jsx("source", {
                        src: "/videos/hero-nature.mp4",
                        type: "video/mp4"
                    })
                }), f.jsx("div", {
                    className: "absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40"
                })]
            }), f.jsx(Al, {
                children: e && f.jsx(L.div, {
                    initial: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0,
                        scale: 1.05
                    },
                    transition: {
                        duration: .6,
                        ease: "easeOut"
                    },
                    className: "fixed inset-0 z-50 flex items-center justify-center bg-background",
                    children: f.jsxs("div", {
                        className: "text-center select-none",
                        children: [f.jsx("div", {
                            className: "text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-2",
                            children: f.jsx(kg, {
                                word: "NVOGUE",
                                baseDelay: 200
                            })
                        }), f.jsx("div", {
                            className: "text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none",
                            children: f.jsx(kg, {
                                word: "CREATORS",
                                baseDelay: 700
                            })
                        })]
                    })
                })
            }), f.jsx(L.div, {
                className: "container-wide relative z-10 pt-20",
                initial: {
                    opacity: 0,
                    y: 40
                },
                animate: {
                    opacity: n ? 1 : 0,
                    y: n ? 0 : 40
                },
                transition: {
                    duration: .8,
                    ease: "easeOut"
                },
                children: f.jsxs("div", {
                    className: "max-w-5xl",
                    children: [f.jsx(L.p, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: n ? 1 : 0,
                            y: n ? 0 : 20
                        },
                        transition: {
                            duration: .6,
                            delay: .1
                        },
                        className: "body-md text-muted-foreground mb-6",
                        children: "Creative agency for healthcare & complex categories"
                    }), f.jsxs(L.h1, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        animate: {
                            opacity: n ? 1 : 0,
                            y: n ? 0 : 30
                        },
                        transition: {
                            duration: .8,
                            delay: .2
                        },
                        className: "display-xl mb-8",
                        children: ["Complex Ideas.", " ", f.jsx("span", {
                            className: "text-gradient-accent",
                            children: "Clear Impact."
                        })]
                    }), f.jsx(L.p, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: n ? 1 : 0,
                            y: n ? 0 : 20
                        },
                        transition: {
                            duration: .6,
                            delay: .3
                        },
                        className: "body-lg text-muted-foreground max-w-2xl mb-12",
                        children: "We turn challenging subjects into stories people instantly grasp. Through insight-led creative and powerful visual metaphors."
                    }), f.jsxs(L.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: n ? 1 : 0,
                            y: n ? 0 : 20
                        },
                        transition: {
                            duration: .6,
                            delay: .4
                        },
                        className: "flex flex-wrap gap-4",
                        children: [f.jsxs($t, {
                            variant: "hero",
                            onClick: i,
                            children: ["View Our Work", f.jsx(Pv, {
                                className: "ml-2 h-5 w-5"
                            })]
                        }), f.jsx($t, {
                            variant: "heroOutline",
                            onClick: s,
                            children: "Start a Conversation"
                        })]
                    })]
                })
            }), f.jsx(L.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: n ? 1 : 0
                },
                transition: {
                    delay: .5
                },
                className: "absolute bottom-10 left-1/2 -translate-x-1/2",
                children: f.jsx(L.div, {
                    animate: {
                        y: [0, 10, 0]
                    },
                    transition: {
                        duration: 2,
                        repeat: 1 / 0
                    },
                    className: "w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2",
                    children: f.jsx(L.div, {
                        className: "w-1.5 h-1.5 bg-primary rounded-full"
                    })
                })
            })]
        })
    },
    Qr = ["SUN Pharma", "USV", "Glenmark", "Dr. Reddy's", "Alembic", "Alkem", "IPCA", "Medley", "Ajanta Pharma", "Abbott", "GSK", "INDOCO Remedies", "Mankind", "Cipla", "LUPIN", "EMCURE"],
    pM = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0,
                margin: "-50px"
            });
        return f.jsxs("section", {
            className: "py-20 bg-card border-y border-border overflow-hidden",
            children: [f.jsx("div", {
                className: "container-wide mb-12",
                children: f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6
                    },
                    className: "text-center",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-4 tracking-widest uppercase",
                        children: "Trusted By"
                    }), f.jsx("h3", {
                        className: "heading-lg text-foreground",
                        children: "Leading pharmaceutical brands choose Nvogue"
                    })]
                })
            }), f.jsx("div", {
                className: "relative",
                children: f.jsx("div", {
                    className: "flex animate-scroll",
                    children: [...Qr, ...Qr].map((n, r) => f.jsx(L.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: t ? {
                            opacity: 1
                        } : {},
                        transition: {
                            delay: r % Qr.length * .05
                        },
                        className: "flex-shrink-0 mx-8 md:mx-12",
                        children: f.jsx("div", {
                            className: "flex items-center justify-center h-20 px-8 bg-background/50 rounded-lg border border-border hover:border-primary/30 transition-colors",
                            children: f.jsx("span", {
                                className: "text-lg md:text-xl font-semibold text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap",
                                children: n
                            })
                        })
                    }, r))
                })
            }), f.jsx("div", {
                className: "relative mt-6",
                children: f.jsx("div", {
                    className: "flex animate-scroll-reverse",
                    children: [...Qr.slice().reverse(), ...Qr.slice().reverse()].map((n, r) => f.jsx(L.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: t ? {
                            opacity: 1
                        } : {},
                        transition: {
                            delay: r % Qr.length * .05
                        },
                        className: "flex-shrink-0 mx-8 md:mx-12",
                        children: f.jsx("div", {
                            className: "flex items-center justify-center h-20 px-8 bg-background/50 rounded-lg border border-border hover:border-primary/30 transition-colors",
                            children: f.jsx("span", {
                                className: "text-lg md:text-xl font-semibold text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap",
                                children: n
                            })
                        })
                    }, r))
                })
            })]
        })
    },
    mM = [{
        title: "We start with the problem,",
        highlight: "not the format.",
        description: "Every great solution begins with understanding. We dig deep before we design.",
        icon: Av,
        gradient: "from-primary via-accent to-primary"
    }, {
        title: "A good idea",
        highlight: "explains itself.",
        description: "If it needs a manual, it's not working. Clarity is the ultimate measure of success.",
        icon: ff,
        gradient: "from-accent via-primary to-accent"
    }, {
        title: "Metaphors work when",
        highlight: "data alone doesn't.",
        description: "Complex science becomes memorable through visual stories that connect and resonate.",
        icon: m2,
        gradient: "from-primary to-accent"
    }],
    gM = ({
        count: e = 20
    }) => f.jsx("div", {
        className: "absolute inset-0 overflow-hidden pointer-events-none",
        children: [...Array(e)].map((t, n) => f.jsx(L.div, {
            className: "absolute w-1 h-1 bg-primary/30 rounded-full",
            style: {
                left: `${Math.random()*100}%`,
                top: `${Math.random()*100}%`
            },
            animate: {
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [.3, .8, .3],
                scale: [1, 1.5, 1]
            },
            transition: {
                duration: 3 + Math.random() * 2,
                repeat: 1 / 0,
                delay: Math.random() * 2
            }
        }, n))
    }),
    yM = () => f.jsx("div", {
        className: "relative w-full h-full flex items-center justify-center",
        children: f.jsx("div", {
            className: "relative w-32 h-48",
            children: [...Array(8)].map((e, t) => f.jsx(L.div, {
                className: "absolute w-full",
                style: {
                    top: `${t*12.5}%`
                },
                children: f.jsxs(L.div, {
                    className: "flex justify-between items-center",
                    animate: {
                        rotateY: [0, 360]
                    },
                    transition: {
                        duration: 4,
                        repeat: 1 / 0,
                        delay: t * .2,
                        ease: "linear"
                    },
                    style: {
                        perspective: "100px"
                    },
                    children: [f.jsx(L.div, {
                        className: "w-4 h-4 rounded-full bg-primary",
                        animate: {
                            scale: [1, 1.2, 1]
                        },
                        transition: {
                            duration: 2,
                            repeat: 1 / 0,
                            delay: t * .1
                        }
                    }), f.jsx("div", {
                        className: "flex-1 h-0.5 bg-gradient-to-r from-primary via-accent to-primary mx-2"
                    }), f.jsx(L.div, {
                        className: "w-4 h-4 rounded-full bg-accent",
                        animate: {
                            scale: [1.2, 1, 1.2]
                        },
                        transition: {
                            duration: 2,
                            repeat: 1 / 0,
                            delay: t * .1
                        }
                    })]
                })
            }, t))
        })
    }),
    vM = () => {
        const e = [{
            x: 50,
            y: 20
        }, {
            x: 20,
            y: 40
        }, {
            x: 80,
            y: 40
        }, {
            x: 35,
            y: 60
        }, {
            x: 65,
            y: 60
        }, {
            x: 50,
            y: 80
        }];
        return f.jsx("div", {
            className: "relative w-full h-full",
            children: f.jsxs("svg", {
                className: "w-full h-full",
                viewBox: "0 0 100 100",
                children: [e.map((t, n) => e.slice(n + 1).map((r, i) => f.jsx(L.line, {
                    x1: t.x,
                    y1: t.y,
                    x2: r.x,
                    y2: r.y,
                    stroke: "currentColor",
                    strokeWidth: "0.5",
                    className: "text-primary/30",
                    initial: {
                        pathLength: 0
                    },
                    animate: {
                        pathLength: [0, 1, 0]
                    },
                    transition: {
                        duration: 3,
                        repeat: 1 / 0,
                        delay: (n + i) * .3
                    }
                }, `${n}-${i}`))), e.map((t, n) => f.jsx(L.circle, {
                    cx: t.x,
                    cy: t.y,
                    r: "4",
                    className: "fill-primary",
                    animate: {
                        scale: [1, 1.3, 1],
                        opacity: [.6, 1, .6]
                    },
                    transition: {
                        duration: 2,
                        repeat: 1 / 0,
                        delay: n * .2
                    }
                }, n))]
            })
        })
    },
    xM = () => {
        const e = [40, 65, 85, 55, 75, 90, 60];
        return f.jsxs("div", {
            className: "relative w-full h-full flex items-end justify-center gap-2 p-8",
            children: [e.map((t, n) => f.jsx(L.div, {
                className: "w-6 bg-gradient-to-t from-primary to-accent rounded-t",
                initial: {
                    height: 0
                },
                animate: {
                    height: `${t}%`
                },
                transition: {
                    duration: 1,
                    delay: n * .1,
                    repeat: 1 / 0,
                    repeatType: "reverse",
                    repeatDelay: 2
                }
            }, n)), f.jsx(L.div, {
                className: "absolute bottom-6 left-6 right-6 h-0.5 bg-foreground/20",
                initial: {
                    scaleX: 0
                },
                animate: {
                    scaleX: 1
                },
                transition: {
                    duration: .5
                }
            })]
        })
    },
    wM = [yM, vM, xM],
    bM = ({
        thought: e,
        index: t
    }) => {
        const n = x.useRef(null),
            r = dt(n, {
                once: !0,
                margin: "-100px"
            }),
            i = e.icon,
            s = wM[t];
        return f.jsx(L.div, {
            ref: n,
            initial: {
                opacity: 0,
                y: 60
            },
            animate: r ? {
                opacity: 1,
                y: 0
            } : {},
            transition: {
                duration: .8,
                delay: t * .1
            },
            className: "py-20 md:py-32 border-b border-border last:border-b-0",
            children: f.jsxs("div", {
                className: "grid md:grid-cols-2 gap-8 md:gap-16 items-center",
                children: [f.jsxs("div", {
                    className: `${t%2===1?"md:order-2":""}`,
                    children: [f.jsx(L.div, {
                        initial: {
                            scale: 0
                        },
                        animate: r ? {
                            scale: 1
                        } : {},
                        transition: {
                            duration: .5,
                            delay: .2
                        },
                        className: "inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-6",
                        children: f.jsx(i, {
                            className: "w-6 h-6 text-primary"
                        })
                    }), f.jsxs("h3", {
                        className: "display-md text-foreground mb-4",
                        children: [e.title, " ", f.jsx("span", {
                            className: "text-primary",
                            children: e.highlight
                        })]
                    }), f.jsx("p", {
                        className: "body-lg text-muted-foreground max-w-lg",
                        children: e.description
                    })]
                }), f.jsx("div", {
                    className: `${t%2===1?"md:order-1":""}`,
                    children: f.jsxs("div", {
                        className: "relative aspect-square bg-card rounded-2xl overflow-hidden border border-border",
                        children: [f.jsx(gM, {
                            count: 15
                        }), f.jsx(s, {})]
                    })
                })]
            })
        })
    },
    SM = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0
            });
        return f.jsx("section", {
            id: "about",
            className: "section-padding bg-background",
            children: f.jsxs("div", {
                className: "container-wide",
                children: [f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "mb-16",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-4 tracking-widest uppercase",
                        children: "How We Think"
                    }), f.jsx("h2", {
                        className: "display-lg max-w-3xl",
                        children: "Strategy before aesthetics. Insight before execution."
                    })]
                }), f.jsx("div", {
                    children: mM.map((n, r) => f.jsx(bM, {
                        thought: n,
                        index: r
                    }, r))
                })]
            })
        })
    },
    CM = [{
        icon: Av,
        title: "Insight-led Campaigns",
        description: "Strategic thinking that uncovers the real opportunity before the first pixel."
    }, {
        icon: a2,
        title: "Visual Storytelling",
        description: "Metaphors and visuals that make complex ideas instantly understandable."
    }, {
        icon: p2,
        title: "Healthcare & Pharma Communication",
        description: "Specialized expertise in clinical, regulatory, and patient-facing content."
    }, {
        icon: u2,
        title: "Brand & Product Narratives",
        description: "Building coherent stories that connect brand promise to customer reality."
    }, {
        icon: y2,
        title: "Patient & Doctor Engagement",
        description: "Creating materials that resonate with both sides of the healthcare conversation."
    }, {
        icon: l2,
        title: "Digital Marketing",
        description: "Strategic campaigns across Instagram, Facebook, WhatsApp & Email to reach your audience."
    }, {
        icon: d2,
        title: "Media Marketing",
        description: "Amplifying your brand presence through targeted media platforms and PR outreach."
    }],
    kM = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0,
                margin: "-50px"
            });
        return f.jsx("section", {
            id: "services",
            className: "section-padding bg-card",
            children: f.jsxs("div", {
                className: "container-wide",
                children: [f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "mb-20",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-4 tracking-widest uppercase",
                        children: "What We Do"
                    }), f.jsxs("h2", {
                        className: "display-lg max-w-2xl",
                        children: ["Focused expertise for ", f.jsx("span", {
                            className: "text-gradient-teal",
                            children: "complex categories"
                        })]
                    })]
                }), f.jsx("div", {
                    className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
                    children: CM.map((n, r) => {
                        const i = n.icon;
                        return f.jsxs(L.div, {
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            animate: t ? {
                                opacity: 1,
                                y: 0
                            } : {},
                            transition: {
                                duration: .6,
                                delay: r * .1
                            },
                            className: "group p-8 bg-background rounded-lg border border-border hover:border-primary/30 transition-all duration-500",
                            children: [f.jsx("div", {
                                className: "w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors",
                                children: f.jsx(i, {
                                    className: "w-6 h-6 text-primary"
                                })
                            }), f.jsx("h3", {
                                className: "heading-md text-foreground mb-3",
                                children: n.title
                            }), f.jsx("p", {
                                className: "body-md text-muted-foreground",
                                children: n.description
                            })]
                        }, n.title)
                    })
                })]
            })
        })
    },
    EM = "/assets/work-constipation-CmO63J0Z.jpg",
    TM = "/assets/work-mortality-0UKUuqJo.jpg",
    PM = "/assets/work-t2dm-Di-khM6X.png",
    NM = "/assets/work-minoxidil-kXnMktfH.png",
    jM = "/assets/work-jenga-CkYutxKL.png",
    RM = "/assets/work-diarrhoea-DE7DW9mO.png",
    AM = "/assets/work-rozavel-1-cv7T01n1.jpg",
    MM = "/assets/work-rozavel-2-CHn51WtW.jpg",
    DM = "/assets/work-gynec-1-tiQV8XXv.png",
    LM = "/assets/work-gynec-2-HOSflBIs.png",
    Eg = [{
        image: EM,
        title: "Constipation Awareness",
        insight: "Visual metaphor making an uncomfortable topic instantly relatable",
        category: "Healthcare"
    }, {
        image: TM,
        title: "23% Mortality Data",
        insight: "Transforming clinical statistics into impactful visual narratives",
        category: "Healthcare"
    }, {
        image: PM,
        title: "T2DM Life Expectancy",
        insight: "Sugar cubes as a metaphor for diabetes progression",
        category: "Healthcare"
    }, {
        image: jM,
        title: "Cardiometabolic Risk",
        insight: "Jenga blocks illustrating the precarious nature of comorbidities",
        category: "Healthcare"
    }, {
        image: NM,
        title: "Unicorn of Minoxidil",
        insight: "Differentiating a product in a crowded category through bold positioning",
        category: "Dermatology"
    }, {
        image: RM,
        title: "Bowel Disease Crossword",
        insight: "Making complex GI conditions memorable through wordplay",
        category: "Gastroenterology"
    }, {
        image: AM,
        title: "Lipid Control Campaign",
        insight: "Relatable persona conveying reassurance about cholesterol management",
        category: "Cardiology"
    }, {
        image: MM,
        title: "LDL Goals Visual",
        insight: "Creative metaphor showing the burden of unmet lipid targets",
        category: "Cardiology"
    }, {
        image: DM,
        title: "Motherhood Journey - Part 1",
        insight: "Emotional storytelling capturing the anticipation of pregnancy",
        category: "Gynecology"
    }, {
        image: LM,
        title: "Motherhood Journey - Part 2",
        insight: "The beautiful culmination of birth and new beginnings",
        category: "Gynecology"
    }],
    OM = ({
        project: e,
        onViewProject: t
    }) => {
        const [n, r] = x.useState(!1);
        return f.jsxs(L.div, {
            className: "group relative cursor-pointer flex-shrink-0 w-full",
            onMouseEnter: () => r(!0),
            onMouseLeave: () => r(!1),
            onClick: () => t(e),
            children: [f.jsxs("div", {
                className: "relative overflow-hidden rounded-lg bg-muted aspect-[4/5]",
                children: [f.jsx(L.img, {
                    src: e.image,
                    alt: e.title,
                    className: "w-full h-full object-cover",
                    animate: {
                        scale: n ? 1.05 : 1
                    },
                    transition: {
                        duration: .6
                    }
                }), f.jsxs(L.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: n ? 1 : 0
                    },
                    transition: {
                        duration: .3
                    },
                    className: "absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent flex flex-col justify-end p-6",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-2",
                        children: e.category
                    }), f.jsx("h3", {
                        className: "heading-md text-foreground mb-2",
                        children: e.title
                    }), f.jsx("p", {
                        className: "body-sm text-muted-foreground mb-4",
                        children: e.insight
                    }), f.jsxs("div", {
                        className: "flex items-center text-primary font-medium text-sm",
                        children: ["View Project ", f.jsx(Nv, {
                            className: "ml-2 w-4 h-4"
                        })]
                    })]
                })]
            }), f.jsxs("div", {
                className: "mt-4 md:hidden",
                children: [f.jsx("p", {
                    className: "body-sm text-primary",
                    children: e.category
                }), f.jsx("h3", {
                    className: "heading-md text-foreground",
                    children: e.title
                })]
            })]
        })
    },
    IM = ({
        project: e,
        onClose: t
    }) => e ? f.jsx(Al, {
        children: f.jsxs(L.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            className: "fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4",
            onClick: t,
            children: [f.jsx(L.button, {
                initial: {
                    opacity: 0,
                    scale: .8
                },
                animate: {
                    opacity: 1,
                    scale: 1
                },
                className: "absolute top-6 right-6 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors",
                onClick: t,
                children: f.jsx(mf, {
                    className: "w-6 h-6 text-foreground"
                })
            }), f.jsxs(L.div, {
                initial: {
                    opacity: 0,
                    scale: .9
                },
                animate: {
                    opacity: 1,
                    scale: 1
                },
                exit: {
                    opacity: 0,
                    scale: .9
                },
                transition: {
                    duration: .3
                },
                className: "max-w-5xl max-h-[90vh] overflow-auto",
                onClick: n => n.stopPropagation(),
                children: [f.jsx("img", {
                    src: e.image,
                    alt: e.title,
                    className: "w-full h-auto rounded-lg"
                }), f.jsxs("div", {
                    className: "mt-4 text-center",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-1",
                        children: e.category
                    }), f.jsx("h3", {
                        className: "heading-lg text-foreground mb-2",
                        children: e.title
                    }), f.jsx("p", {
                        className: "body-md text-muted-foreground",
                        children: e.insight
                    })]
                })]
            })]
        })
    }) : null,
    VM = () => {
        const [e, t] = x.useState(null), [n, r] = x.useState(0), i = 3, s = Math.ceil(Eg.length / i), o = () => {
            r(c => (c + 1) % s)
        }, a = () => {
            r(c => (c - 1 + s) % s)
        }, l = n * i, u = Eg.slice(l, l + i);
        return f.jsxs(f.Fragment, {
            children: [f.jsx("section", {
                id: "work",
                className: "section-padding bg-background",
                children: f.jsxs("div", {
                    className: "container-wide",
                    children: [f.jsxs("div", {
                        className: "flex flex-col md:flex-row md:items-end md:justify-between mb-12",
                        children: [f.jsxs("div", {
                            children: [f.jsx("p", {
                                className: "body-sm text-primary mb-4 tracking-widest uppercase",
                                children: "Selected Work"
                            }), f.jsxs("h2", {
                                className: "display-lg max-w-xl",
                                children: ["Ideas that make complexity ", f.jsx("span", {
                                    className: "text-gradient-accent",
                                    children: "impossible to ignore"
                                })]
                            })]
                        }), f.jsxs("a", {
                            href: "#contact",
                            className: "mt-6 md:mt-0 body-md text-muted-foreground hover:text-foreground transition-colors flex items-center group",
                            children: ["Start a project", f.jsx(Nv, {
                                className: "ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                            })]
                        })]
                    }), f.jsxs("div", {
                        className: "relative",
                        children: [f.jsx("button", {
                            onClick: a,
                            className: "absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-background/90 backdrop-blur border border-border hover:bg-muted transition-colors flex items-center justify-center shadow-lg",
                            "aria-label": "Previous projects",
                            children: f.jsx(jv, {
                                className: "w-6 h-6 text-foreground"
                            })
                        }), f.jsx("div", {
                            className: "overflow-hidden mx-6 md:mx-8",
                            children: f.jsx(Al, {
                                mode: "wait",
                                children: f.jsx(L.div, {
                                    initial: {
                                        opacity: 0,
                                        x: 100
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    exit: {
                                        opacity: 0,
                                        x: -100
                                    },
                                    transition: {
                                        duration: .4,
                                        ease: "easeInOut"
                                    },
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                                    children: u.map(c => f.jsx(OM, {
                                        project: c,
                                        onViewProject: t
                                    }, c.title))
                                }, n)
                            })
                        }), f.jsx("button", {
                            onClick: o,
                            className: "absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-background/90 backdrop-blur border border-border hover:bg-muted transition-colors flex items-center justify-center shadow-lg",
                            "aria-label": "Next projects",
                            children: f.jsx(Rv, {
                                className: "w-6 h-6 text-foreground"
                            })
                        })]
                    }), f.jsx("div", {
                        className: "flex justify-center gap-2 mt-8",
                        children: Array.from({
                            length: s
                        }).map((c, d) => f.jsx("button", {
                            onClick: () => r(d),
                            className: `w-2 h-2 rounded-full transition-all duration-300 ${d===n?"w-8 bg-primary":"bg-muted-foreground/30 hover:bg-muted-foreground/50"}`,
                            "aria-label": `Go to page ${d+1}`
                        }, d))
                    })]
                })
            }), e && f.jsx(IM, {
                project: e,
                onClose: () => t(null)
            })]
        })
    },
    Du = [{
        id: 1,
        title: "Cycle Meeting / Launch Videos",
        description: "Engaging presentations for cycle meetings and product launches",
        videoSrc: "/videos/cycle-meeting-launch.mp4"
    }],
    FM = ({
        video: e,
        index: t
    }) => {
        const n = x.useRef(null),
            r = x.useRef(null),
            i = dt(n, {
                once: !0,
                margin: "-50px"
            }),
            [s, o] = x.useState(!1),
            [a, l] = x.useState(!0),
            u = () => {
                r.current && (s ? r.current.pause() : r.current.play(), o(!s))
            },
            c = d => {
                d.stopPropagation(), r.current && (r.current.muted = !a, l(!a))
            };
        return f.jsx(L.div, {
            ref: n,
            initial: {
                opacity: 0,
                y: 50
            },
            animate: i ? {
                opacity: 1,
                y: 0
            } : {},
            transition: {
                duration: .8,
                delay: t * .15
            },
            className: "group relative",
            children: f.jsxs("div", {
                className: "relative overflow-hidden rounded-xl bg-card border border-border shadow-glow",
                children: [f.jsxs("div", {
                    className: "relative aspect-video bg-muted cursor-pointer",
                    onClick: u,
                    children: [f.jsx("video", {
                        ref: r,
                        src: e.videoSrc,
                        className: "absolute inset-0 w-full h-full object-cover",
                        loop: !0,
                        muted: a,
                        playsInline: !0
                    }), f.jsxs(L.div, {
                        className: "absolute inset-0 flex items-center justify-center bg-background/30",
                        initial: {
                            opacity: 1
                        },
                        animate: {
                            opacity: s ? 0 : 1
                        },
                        whileHover: {
                            opacity: 1
                        },
                        transition: {
                            duration: .3
                        },
                        children: [f.jsx(L.div, {
                            whileHover: {
                                scale: 1.1
                            },
                            whileTap: {
                                scale: .95
                            },
                            className: "w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-glow",
                            children: s ? f.jsx(cf, {
                                className: "w-8 h-8 text-primary-foreground"
                            }) : f.jsx(df, {
                                className: "w-8 h-8 text-primary-foreground ml-1"
                            })
                        }), !s && f.jsxs(f.Fragment, {
                            children: [f.jsx(L.div, {
                                className: "absolute w-24 h-24 rounded-full border-2 border-primary/50",
                                animate: {
                                    scale: [1, 1.3, 1],
                                    opacity: [.5, 0, .5]
                                },
                                transition: {
                                    duration: 2,
                                    repeat: 1 / 0
                                }
                            }), f.jsx(L.div, {
                                className: "absolute w-28 h-28 rounded-full border-2 border-primary/30",
                                animate: {
                                    scale: [1, 1.4, 1],
                                    opacity: [.3, 0, .3]
                                },
                                transition: {
                                    duration: 2,
                                    repeat: 1 / 0,
                                    delay: .5
                                }
                            })]
                        })]
                    }), s && f.jsx(L.button, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        onClick: c,
                        className: "absolute bottom-4 right-4 p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-colors",
                        children: a ? f.jsx(pf, {
                            className: "w-5 h-5 text-foreground"
                        }) : f.jsx(hf, {
                            className: "w-5 h-5 text-foreground"
                        })
                    })]
                }), f.jsxs("div", {
                    className: "p-6",
                    children: [f.jsx("h3", {
                        className: "heading-md text-foreground mb-2",
                        children: e.title
                    }), f.jsx("p", {
                        className: "body-sm text-muted-foreground",
                        children: e.description
                    })]
                })]
            })
        })
    },
    _M = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0
            });
        return f.jsx("section", {
            id: "video-work",
            className: "section-padding bg-card/50",
            children: f.jsxs("div", {
                className: "container-wide",
                children: [f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "text-center mb-16",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-4 tracking-widest uppercase",
                        children: "Video Work"
                    }), f.jsxs("h2", {
                        className: "display-lg max-w-3xl mx-auto",
                        children: ["Stories that ", f.jsx("span", {
                            className: "text-gradient-accent",
                            children: "move"
                        }), " people"]
                    }), f.jsx("p", {
                        className: "body-lg text-muted-foreground max-w-2xl mx-auto mt-6",
                        children: "From product launches to patient education, our video content creates lasting impact."
                    })]
                }), f.jsx("div", {
                    className: `grid gap-8 ${Du.length===1?"grid-cols-1 max-w-4xl mx-auto":Du.length===2?"md:grid-cols-2":"md:grid-cols-2 lg:grid-cols-3"}`,
                    children: Du.map((n, r) => f.jsx(FM, {
                        video: n,
                        index: r
                    }, n.id))
                })]
            })
        })
    },
    zM = [{
        id: 1,
        title: "Mobile Stand Innovation",
        description: "Interactive mobile stand that transforms product presentation",
        videoSrc: "/videos/gimmick-mobile-stand.mp4"
    }, {
        id: 2,
        title: "Product Launch Gimmicks",
        description: "Interactive gimmicks that make product launches unforgettable",
        videoSrc: "/videos/video-1.mp4"
    }, {
        id: 3,
        title: "Creative Product Showcase",
        description: "Innovative presentation solutions that captivate audiences",
        videoSrc: "/videos/video-2.mp4"
    }, {
        id: 4,
        title: "Doctor Engagement Series",
        description: "Educational content that captivates medical professionals",
        videoSrc: "/videos/video-3.mp4"
    }],
    BM = ({
        project: e,
        index: t
    }) => {
        const n = x.useRef(null),
            r = x.useRef(null),
            i = dt(n, {
                once: !0,
                margin: "-50px"
            }),
            [s, o] = x.useState(!1),
            [a, l] = x.useState(!0),
            u = () => {
                r.current && (s ? r.current.pause() : r.current.play(), o(!s))
            },
            c = h => {
                h.stopPropagation(), r.current && (r.current.muted = !a, l(!a))
            },
            d = h => {
                h.stopPropagation(), r.current && (r.current.requestFullscreen ? r.current.requestFullscreen() : r.current.webkitRequestFullscreen ? r.current.webkitRequestFullscreen() : r.current.msRequestFullscreen && r.current.msRequestFullscreen())
            };
        return f.jsx(L.div, {
            ref: n,
            initial: {
                opacity: 0,
                y: 60,
                rotateX: -10
            },
            animate: i ? {
                opacity: 1,
                y: 0,
                rotateX: 0
            } : {},
            transition: {
                duration: .8,
                delay: t * .15
            },
            className: "group",
            children: f.jsxs("div", {
                className: "relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg hover:shadow-glow transition-all duration-500",
                children: [f.jsxs("div", {
                    className: "relative aspect-[4/3] overflow-hidden cursor-pointer",
                    onClick: u,
                    children: [f.jsx("video", {
                        ref: r,
                        src: e.videoSrc,
                        className: "absolute inset-0 w-full h-full object-cover",
                        loop: !0,
                        muted: a,
                        playsInline: !0
                    }), f.jsx(L.div, {
                        className: "absolute inset-0 flex items-center justify-center bg-background/30",
                        initial: {
                            opacity: 1
                        },
                        animate: {
                            opacity: s ? 0 : 1
                        },
                        whileHover: {
                            opacity: 1
                        },
                        transition: {
                            duration: .3
                        },
                        children: f.jsxs(L.div, {
                            whileHover: {
                                scale: 1.15
                            },
                            whileTap: {
                                scale: .95
                            },
                            className: "relative",
                            children: [f.jsx("div", {
                                className: "w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-glow",
                                children: s ? f.jsx(cf, {
                                    className: "w-6 h-6 text-primary-foreground"
                                }) : f.jsx(df, {
                                    className: "w-6 h-6 text-primary-foreground ml-1"
                                })
                            }), !s && f.jsx(L.div, {
                                className: "absolute inset-0 rounded-full border-2 border-primary",
                                animate: {
                                    scale: [1, 1.5],
                                    opacity: [.8, 0]
                                },
                                transition: {
                                    duration: 1.5,
                                    repeat: 1 / 0
                                }
                            })]
                        })
                    }), f.jsx("div", {
                        className: "absolute top-4 left-4",
                        children: f.jsx(L.div, {
                            className: "px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full uppercase tracking-wider",
                            animate: {
                                scale: [1, 1.05, 1]
                            },
                            transition: {
                                duration: 2,
                                repeat: 1 / 0
                            },
                            children: "Gimmick"
                        })
                    }), s && f.jsx(L.button, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        onClick: c,
                        className: "absolute bottom-4 right-4 p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-colors",
                        children: a ? f.jsx(pf, {
                            className: "w-5 h-5 text-foreground"
                        }) : f.jsx(hf, {
                            className: "w-5 h-5 text-foreground"
                        })
                    })]
                }), f.jsx("div", {
                    className: "p-6 bg-gradient-to-b from-card to-muted/30",
                    children: f.jsxs("div", {
                        className: "flex items-start justify-between",
                        children: [f.jsxs("div", {
                            children: [f.jsx("h3", {
                                className: "heading-md text-foreground mb-2",
                                children: e.title
                            }), f.jsx("p", {
                                className: "body-sm text-muted-foreground",
                                children: e.description
                            })]
                        }), f.jsx(L.button, {
                            whileHover: {
                                scale: 1.1
                            },
                            whileTap: {
                                scale: .9
                            },
                            onClick: d,
                            className: "p-2 rounded-lg bg-muted hover:bg-primary/20 transition-colors",
                            title: "View fullscreen",
                            children: f.jsx(c2, {
                                className: "w-4 h-4 text-muted-foreground"
                            })
                        })]
                    })
                })]
            })
        })
    },
    $M = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0
            });
        return f.jsx("section", {
            id: "gimmick-print",
            className: "section-padding bg-muted/30",
            children: f.jsxs("div", {
                className: "container-wide",
                children: [f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "text-center mb-16",
                    children: [f.jsx(L.div, {
                        className: "inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full mb-6",
                        animate: {
                            scale: [1, 1.02, 1]
                        },
                        transition: {
                            duration: 3,
                            repeat: 1 / 0
                        },
                        children: f.jsx("span", {
                            className: "text-accent font-semibold uppercase tracking-wider text-sm",
                            children: "✨ Gimmick Print"
                        })
                    }), f.jsxs("h2", {
                        className: "display-lg max-w-4xl mx-auto",
                        children: ["Print that ", f.jsx("span", {
                            className: "text-gradient-accent",
                            children: "pops, folds & surprises"
                        })]
                    }), f.jsx("p", {
                        className: "body-lg text-muted-foreground max-w-2xl mx-auto mt-6",
                        children: "Interactive print innovations that turn static materials into memorable experiences. Paper engineering meets pharmaceutical storytelling."
                    })]
                }), f.jsx("div", {
                    className: "grid md:grid-cols-2 gap-8",
                    children: zM.map((n, r) => f.jsx(BM, {
                        project: n,
                        index: r
                    }, n.id))
                }), f.jsx(L.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: 1
                    },
                    className: "mt-16 flex justify-center",
                    children: f.jsx("div", {
                        className: "flex gap-2",
                        children: [...Array(5)].map((n, r) => f.jsx(L.div, {
                            className: "w-2 h-2 rounded-full bg-primary/50",
                            animate: {
                                scale: [1, 1.5, 1],
                                opacity: [.3, 1, .3]
                            },
                            transition: {
                                duration: 2,
                                repeat: 1 / 0,
                                delay: r * .2
                            }
                        }, r))
                    })
                })]
            })
        })
    },
    UM = () => {
        const e = ["💊", "🩺", "❤️", "🧬", "💉", "🏥", "🧪", "🩻"],
            [t, n] = x.useState([]),
            [r, i] = x.useState([]),
            [s, o] = x.useState(0),
            [a, l] = x.useState(!1),
            [u, c] = x.useState(!1),
            d = () => {
                const p = [...e, ...e].sort(() => Math.random() - .5).map((w, y) => ({
                    id: y,
                    symbol: w,
                    flipped: !1,
                    matched: !1
                }));
                n(p), i([]), o(0), l(!0), c(!1)
            },
            h = p => {
                if (r.length === 2 || t[p].flipped || t[p].matched) return;
                const w = [...t];
                if (w[p].flipped = !0, n(w), i([...r, p]), r.length === 1) {
                    o(s + 1);
                    const y = t[r[0]],
                        b = w[p];
                    y.symbol === b.symbol ? setTimeout(() => {
                        const m = [...w];
                        m[r[0]].matched = !0, m[p].matched = !0, n(m), i([]), m.every(g => g.matched) && c(!0)
                    }, 500) : setTimeout(() => {
                        const m = [...w];
                        m[r[0]].flipped = !1, m[p].flipped = !1, n(m), i([])
                    }, 1e3)
                }
            };
        return f.jsxs("div", {
            className: "bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6",
            children: [f.jsxs("div", {
                className: "flex items-center justify-between mb-4",
                children: [f.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [f.jsx(i2, {
                        className: "w-5 h-5 text-primary"
                    }), f.jsx("h3", {
                        className: "heading-sm text-foreground",
                        children: "Memory Match"
                    })]
                }), a && f.jsxs("span", {
                    className: "body-sm text-muted-foreground",
                    children: ["Moves: ", s]
                })]
            }), a ? u ? f.jsxs("div", {
                className: "text-center py-8",
                children: [f.jsx(Lv, {
                    className: "w-12 h-12 text-accent mx-auto mb-4"
                }), f.jsx("h4", {
                    className: "heading-sm text-foreground mb-2",
                    children: "Congratulations!"
                }), f.jsxs("p", {
                    className: "body-sm text-muted-foreground mb-4",
                    children: ["You won in ", s, " moves!"]
                }), f.jsxs($t, {
                    onClick: d,
                    variant: "outline",
                    size: "sm",
                    children: [f.jsx(Dv, {
                        className: "w-4 h-4 mr-2"
                    }), " Play Again"]
                })]
            }) : f.jsx("div", {
                className: "grid grid-cols-4 gap-2",
                children: t.map(p => f.jsx(L.div, {
                    onClick: () => h(p.id),
                    className: `aspect-square rounded-lg flex items-center justify-center text-2xl cursor-pointer transition-all duration-300 ${p.flipped||p.matched?"bg-primary/20 border-primary":"bg-muted/50 hover:bg-muted border-border"} border`,
                    whileHover: {
                        scale: 1.05
                    },
                    whileTap: {
                        scale: .95
                    },
                    children: p.flipped || p.matched ? p.symbol : "?"
                }, p.id))
            }) : f.jsxs("div", {
                className: "text-center py-8",
                children: [f.jsx("p", {
                    className: "body-sm text-muted-foreground mb-4",
                    children: "Match the healthcare symbols!"
                }), f.jsx($t, {
                    onClick: d,
                    variant: "default",
                    size: "sm",
                    children: "Start Game"
                })]
            })]
        })
    },
    WM = () => {
        const e = [{
                question: "What makes HCP engagement campaigns most effective?",
                options: ["Generic messaging", "Personalized content", "Mass emails", "Cold calls only"],
                correct: 1
            }, {
                question: "Which format drives highest recall in pharma marketing?",
                options: ["Text-only PDFs", "Interactive visual aids", "Long emails", "Fax documents"],
                correct: 1
            }, {
                question: "What's crucial for patient education materials?",
                options: ["Complex jargon", "Simple language & visuals", "Dense text blocks", "Technical terms only"],
                correct: 1
            }, {
                question: "Best channel for doctor engagement at conferences?",
                options: ["Print brochures only", "Interactive digital experiences", "Phone calls", "Text messages"],
                correct: 1
            }],
            [t, n] = x.useState(0),
            [r, i] = x.useState(0),
            [s, o] = x.useState(!1),
            [a, l] = x.useState(null),
            [u, c] = x.useState(!1),
            d = p => {
                a === null && (l(p), p === e[t].correct && i(r + 1), setTimeout(() => {
                    t < e.length - 1 ? (n(t + 1), l(null)) : o(!0)
                }, 1e3))
            },
            h = () => {
                n(0), i(0), o(!1), l(null), c(!0)
            };
        return f.jsxs("div", {
            className: "bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6",
            children: [f.jsxs("div", {
                className: "flex items-center gap-2 mb-4",
                children: [f.jsx(ff, {
                    className: "w-5 h-5 text-primary"
                }), f.jsx("h3", {
                    className: "heading-sm text-foreground",
                    children: "Health Quiz"
                })]
            }), u ? s ? f.jsxs("div", {
                className: "text-center py-4",
                children: [f.jsx(Lv, {
                    className: "w-12 h-12 text-accent mx-auto mb-4"
                }), f.jsx("h4", {
                    className: "heading-sm text-foreground mb-2",
                    children: "Quiz Complete!"
                }), f.jsxs("p", {
                    className: "body-lg text-primary font-bold mb-2",
                    children: [r, "/", e.length]
                }), f.jsx("p", {
                    className: "body-sm text-muted-foreground mb-4",
                    children: r === e.length ? "Perfect!" : r >= 2 ? "Great job!" : "Keep learning!"
                }), f.jsxs($t, {
                    onClick: h,
                    variant: "outline",
                    size: "sm",
                    children: [f.jsx(Dv, {
                        className: "w-4 h-4 mr-2"
                    }), " Try Again"]
                })]
            }) : f.jsxs("div", {
                children: [f.jsxs("div", {
                    className: "flex justify-between items-center mb-4",
                    children: [f.jsxs("span", {
                        className: "body-sm text-muted-foreground",
                        children: ["Question ", t + 1, "/", e.length]
                    }), f.jsxs("span", {
                        className: "body-sm text-primary",
                        children: ["Score: ", r]
                    })]
                }), f.jsx("p", {
                    className: "body-md text-foreground mb-4",
                    children: e[t].question
                }), f.jsx("div", {
                    className: "space-y-2",
                    children: e[t].options.map((p, w) => f.jsx(L.button, {
                        onClick: () => d(w),
                        className: `w-full p-3 rounded-lg text-left body-sm transition-all ${a===null?"bg-muted/50 hover:bg-muted border border-border hover:border-primary":a===w?w===e[t].correct?"bg-green-500/20 border border-green-500":"bg-red-500/20 border border-red-500":w===e[t].correct?"bg-green-500/20 border border-green-500":"bg-muted/50 border border-border"} text-foreground`,
                        whileHover: a === null ? {
                            scale: 1.02
                        } : {},
                        whileTap: a === null ? {
                            scale: .98
                        } : {},
                        children: p
                    }, w))
                })]
            }) : f.jsxs("div", {
                className: "text-center py-8",
                children: [f.jsx("p", {
                    className: "body-sm text-muted-foreground mb-4",
                    children: "Test your health knowledge!"
                }), f.jsx($t, {
                    onClick: h,
                    variant: "default",
                    size: "sm",
                    children: "Start Quiz"
                })]
            })]
        })
    },
    HM = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0,
                margin: "-100px"
            });
        return f.jsx("section", {
            className: "py-20 md:py-32 bg-background relative overflow-hidden",
            children: f.jsxs("div", {
                className: "container-wide",
                ref: e,
                children: [f.jsxs(L.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6
                    },
                    className: "text-center mb-12",
                    children: [f.jsxs("span", {
                        className: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent body-sm mb-6",
                        children: [f.jsx(ff, {
                            className: "w-4 h-4"
                        }), "Try It Yourself"]
                    }), f.jsxs("h2", {
                        className: "display-md md:display-lg text-foreground mb-4",
                        children: ["Interactive ", f.jsx("span", {
                            className: "text-gradient-accent",
                            children: "Demo Games"
                        })]
                    }), f.jsx("p", {
                        className: "body-lg text-muted-foreground max-w-2xl mx-auto",
                        children: "Experience our gamification expertise firsthand - play these mini-games right here!"
                    })]
                }), f.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto",
                    children: [f.jsx(L.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        animate: t ? {
                            opacity: 1,
                            y: 0
                        } : {},
                        transition: {
                            duration: .5,
                            delay: .1
                        },
                        children: f.jsx(UM, {})
                    }), f.jsx(L.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        animate: t ? {
                            opacity: 1,
                            y: 0
                        } : {},
                        transition: {
                            duration: .5,
                            delay: .2
                        },
                        children: f.jsx(WM, {})
                    })]
                })]
            })
        })
    },
    KM = [{
        id: 1,
        title: "Diwali Wishes",
        description: "Spreading light and joy through thoughtful greetings",
        type: "video",
        src: "/videos/greetings-diwali.mp4"
    }, {
        id: 2,
        title: "Christmas Celebration",
        description: "Warm holiday wishes spreading cheer and goodwill",
        type: "video",
        src: "/videos/greetings-christmas.mp4"
    }, {
        id: 4,
        title: "Janmashtami",
        description: "Celebrating the divine birth with creative storytelling",
        type: "image",
        src: "/images/greeting-janmashtami.png"
    }, {
        id: 5,
        title: "Raksha Bandhan",
        description: "Honoring the bond of protection and love",
        type: "image",
        src: "/images/greeting-raksha-1.png"
    }, {
        id: 6,
        title: "Raksha Bandhan",
        description: "Celebrating sibling bonds with heartfelt designs",
        type: "image",
        src: "/images/greeting-raksha-2.png"
    }],
    GM = ({
        item: e
    }) => {
        const t = x.useRef(null),
            [n, r] = x.useState(!1),
            [i, s] = x.useState(!0),
            o = () => {
                t.current && (n ? t.current.pause() : t.current.play(), r(!n))
            },
            a = l => {
                l.stopPropagation(), t.current && (t.current.muted = !i, s(!i))
            };
        return f.jsxs("div", {
            className: "relative aspect-[3/4] overflow-hidden cursor-pointer",
            onClick: o,
            children: [f.jsx("video", {
                ref: t,
                src: e.src,
                className: "absolute inset-0 w-full h-full object-cover",
                loop: !0,
                muted: i,
                playsInline: !0
            }), f.jsx(L.div, {
                className: "absolute inset-0 flex items-center justify-center bg-background/30",
                initial: {
                    opacity: 1
                },
                animate: {
                    opacity: n ? 0 : 1
                },
                whileHover: {
                    opacity: 1
                },
                transition: {
                    duration: .3
                },
                children: f.jsx(L.div, {
                    whileHover: {
                        scale: 1.15
                    },
                    whileTap: {
                        scale: .95
                    },
                    className: "relative",
                    children: f.jsx("div", {
                        className: "w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-glow",
                        children: n ? f.jsx(cf, {
                            className: "w-5 h-5 text-primary-foreground"
                        }) : f.jsx(df, {
                            className: "w-5 h-5 text-primary-foreground ml-1"
                        })
                    })
                })
            }), n && f.jsx(L.button, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                onClick: a,
                className: "absolute bottom-4 right-4 p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-colors",
                children: i ? f.jsx(pf, {
                    className: "w-4 h-4 text-foreground"
                }) : f.jsx(hf, {
                    className: "w-4 h-4 text-foreground"
                })
            })]
        })
    },
    QM = ({
        item: e
    }) => f.jsx("div", {
        className: "relative aspect-[3/4] overflow-hidden",
        children: f.jsx("img", {
            src: e.src,
            alt: e.title,
            className: "absolute inset-0 w-full h-full object-cover"
        })
    }),
    YM = ({
        item: e
    }) => f.jsx(L.div, {
        className: "flex-shrink-0 w-[280px] md:w-[320px] group",
        whileHover: {
            y: -8
        },
        transition: {
            duration: .3
        },
        children: f.jsxs("div", {
            className: "relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg hover:shadow-glow transition-all duration-500",
            children: [e.type === "video" ? f.jsx(GM, {
                item: e
            }) : f.jsx(QM, {
                item: e
            }), f.jsx("div", {
                className: "absolute top-4 left-4 z-10",
                children: f.jsx(L.div, {
                    className: "px-3 py-1 bg-gradient-to-r from-accent to-primary text-accent-foreground text-xs font-bold rounded-full uppercase tracking-wider",
                    children: e.type === "video" ? "🎬 Video" : "🎨 Design"
                })
            }), f.jsxs("div", {
                className: "p-5 bg-gradient-to-b from-card to-accent/10",
                children: [f.jsx("h3", {
                    className: "heading-sm text-foreground mb-1",
                    children: e.title
                }), f.jsx("p", {
                    className: "text-xs text-muted-foreground line-clamp-2",
                    children: e.description
                })]
            })]
        })
    }),
    XM = () => {
        const e = x.useRef(null),
            t = x.useRef(null),
            n = dt(e, {
                once: !0
            }),
            r = i => {
                t.current && t.current.scrollBy({
                    left: i === "left" ? -340 : 340,
                    behavior: "smooth"
                })
            };
        return f.jsxs("section", {
            id: "greetings",
            className: "section-padding bg-gradient-to-b from-background to-muted/20 overflow-hidden",
            children: [f.jsx("div", {
                className: "container-wide",
                children: f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: n ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "flex flex-col md:flex-row md:items-end md:justify-between mb-12",
                    children: [f.jsxs("div", {
                        children: [f.jsx(L.div, {
                            className: "inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full mb-4",
                            children: f.jsx("span", {
                                className: "text-accent font-semibold uppercase tracking-wider text-sm",
                                children: "🎊 Festival Greetings"
                            })
                        }), f.jsxs("h2", {
                            className: "display-lg max-w-xl",
                            children: ["Celebrations that ", f.jsx("span", {
                                className: "text-gradient-accent",
                                children: "connect hearts"
                            })]
                        })]
                    }), f.jsxs("div", {
                        className: "flex gap-3 mt-6 md:mt-0",
                        children: [f.jsx(L.button, {
                            whileHover: {
                                scale: 1.1
                            },
                            whileTap: {
                                scale: .95
                            },
                            onClick: () => r("left"),
                            className: "w-12 h-12 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center",
                            children: f.jsx(jv, {
                                className: "w-5 h-5"
                            })
                        }), f.jsx(L.button, {
                            whileHover: {
                                scale: 1.1
                            },
                            whileTap: {
                                scale: .95
                            },
                            onClick: () => r("right"),
                            className: "w-12 h-12 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center",
                            children: f.jsx(Rv, {
                                className: "w-5 h-5"
                            })
                        })]
                    })]
                })
            }), f.jsxs("div", {
                className: "relative",
                children: [f.jsx("div", {
                    className: "absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"
                }), f.jsx("div", {
                    className: "absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"
                }), f.jsx(L.div, {
                    ref: t,
                    className: "flex gap-6 overflow-x-auto scrollbar-hide px-8 md:px-16 pb-4",
                    initial: {
                        opacity: 0,
                        x: 50
                    },
                    animate: n ? {
                        opacity: 1,
                        x: 0
                    } : {},
                    transition: {
                        duration: .8,
                        delay: .2
                    },
                    style: {
                        scrollbarWidth: "none",
                        msOverflowStyle: "none"
                    },
                    children: KM.map(i => f.jsx(YM, {
                        item: i
                    }, i.id))
                })]
            }), f.jsx(L.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    delay: 1
                },
                className: "mt-12 flex justify-center gap-4",
                children: ["🪔", "🎆", "🎇", "✨", "🎉", "🎄"].map((i, s) => f.jsx(L.span, {
                    className: "text-2xl",
                    animate: {
                        y: [0, -10, 0],
                        rotate: [0, 10, -10, 0]
                    },
                    transition: {
                        duration: 2,
                        repeat: 1 / 0,
                        delay: s * .2
                    },
                    children: i
                }, s))
            })]
        })
    },
    qM = [{
        statement: "Strategy before design"
    }, {
        statement: "Insight before execution"
    }, {
        statement: "Clarity over noise"
    }, {
        statement: "Creativity with responsibility"
    }],
    ZM = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0,
                margin: "-100px"
            });
        return f.jsx("section", {
            className: "section-padding bg-card",
            children: f.jsxs("div", {
                className: "container-wide",
                children: [f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "text-center mb-20",
                    children: [f.jsx("p", {
                        className: "body-sm text-primary mb-4 tracking-widest uppercase",
                        children: "Why Nvogue"
                    }), f.jsx("h2", {
                        className: "display-lg max-w-3xl mx-auto",
                        children: "A thinking-led creative agency, not a decoration studio."
                    })]
                }), f.jsx("div", {
                    className: "grid md:grid-cols-2 gap-6 max-w-4xl mx-auto",
                    children: qM.map((n, r) => f.jsxs(L.div, {
                        initial: {
                            opacity: 0,
                            x: r % 2 === 0 ? -30 : 30
                        },
                        animate: t ? {
                            opacity: 1,
                            x: 0
                        } : {},
                        transition: {
                            duration: .6,
                            delay: r * .15
                        },
                        className: "relative p-8 border border-border rounded-lg bg-background/50",
                        children: [f.jsx("div", {
                            className: "absolute top-6 left-6 w-2 h-2 rounded-full bg-primary"
                        }), f.jsx("p", {
                            className: "heading-lg text-foreground pl-6",
                            children: n.statement
                        })]
                    }, n.statement))
                })]
            })
        })
    },
    ps = x.forwardRef(({
        className: e,
        type: t,
        ...n
    }, r) => f.jsx("input", {
        type: t,
        className: rn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
        ref: r,
        ...n
    }));
ps.displayName = "Input";
const bw = x.forwardRef(({
    className: e,
    ...t
}, n) => f.jsx("textarea", {
    className: rn("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", e),
    ref: n,
    ...t
}));
bw.displayName = "Textarea";
const JM = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0,
                margin: "-100px"
            }),
            {
                toast: n
            } = X0(),
            [r, i] = x.useState({
                name: "",
                email: "",
                phone: "",
                company: "",
                message: ""
            }),
            [s, o] = x.useState(!1),
            [a, l] = x.useState(!1),
            u = d => {
                i({ ...r,
                    [d.target.name]: d.target.value
                })
            },
            c = async d => {
                d.preventDefault(), o(!0), await new Promise(h => setTimeout(h, 1500)), o(!1), l(!0), n({
                    title: "Message Sent!",
                    description: "We'll get back to you within 24 hours."
                }), setTimeout(() => {
                    i({
                        name: "",
                        email: "",
                        phone: "",
                        company: "",
                        message: ""
                    }), l(!1)
                }, 3e3)
            };
        return f.jsxs("section", {
            id: "contact",
            className: "py-20 md:py-32 bg-gradient-dark relative overflow-hidden",
            children: [f.jsxs("div", {
                className: "absolute inset-0 opacity-5",
                children: [f.jsx("div", {
                    className: "absolute top-20 right-20 w-64 h-64 border border-primary rounded-full"
                }), f.jsx("div", {
                    className: "absolute bottom-20 left-20 w-48 h-48 border border-accent rounded-full"
                })]
            }), f.jsx("div", {
                className: "container-wide relative z-10",
                ref: e,
                children: f.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20",
                    children: [f.jsxs(L.div, {
                        initial: {
                            opacity: 0,
                            x: -30
                        },
                        animate: t ? {
                            opacity: 1,
                            x: 0
                        } : {},
                        transition: {
                            duration: .6
                        },
                        children: [f.jsxs("span", {
                            className: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary body-sm mb-6",
                            children: [f.jsx(jp, {
                                className: "w-4 h-4"
                            }), "Get In Touch"]
                        }), f.jsxs("h2", {
                            className: "display-md md:display-lg text-foreground mb-6",
                            children: ["Let's Create Something ", f.jsx("span", {
                                className: "text-gradient-accent",
                                children: "Extraordinary"
                            })]
                        }), f.jsx("p", {
                            className: "body-lg text-muted-foreground mb-8",
                            children: "Have a project in mind? We'd love to hear about it. Send us a message and we'll respond within 24 hours."
                        }), f.jsxs("div", {
                            className: "space-y-4",
                            children: [f.jsxs("div", {
                                className: "flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50",
                                children: [f.jsx("div", {
                                    className: "w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center",
                                    children: f.jsx(Ks, {
                                        className: "w-5 h-5 text-primary"
                                    })
                                }), f.jsxs("div", {
                                    children: [f.jsx("p", {
                                        className: "body-sm text-muted-foreground",
                                        children: "Call us at"
                                    }), f.jsx("a", {
                                        href: "tel:+919326490448",
                                        className: "body-md text-foreground hover:text-primary transition-colors",
                                        children: "+91 93264 90448"
                                    })]
                                })]
                            }), f.jsxs("div", {
                                className: "flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50",
                                children: [f.jsx("div", {
                                    className: "w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center",
                                    children: f.jsx(Va, {
                                        className: "w-5 h-5 text-accent"
                                    })
                                }), f.jsxs("div", {
                                    children: [f.jsx("p", {
                                        className: "body-sm text-muted-foreground",
                                        children: "Email us at"
                                    }), f.jsx("a", {
                                        href: "mailto:info@nvogue.in",
                                        className: "body-md text-foreground hover:text-accent transition-colors",
                                        children: "info@nvogue.in"
                                    })]
                                })]
                            })]
                        })]
                    }), f.jsx(L.div, {
                        initial: {
                            opacity: 0,
                            x: 30
                        },
                        animate: t ? {
                            opacity: 1,
                            x: 0
                        } : {},
                        transition: {
                            duration: .6,
                            delay: .2
                        },
                        children: f.jsx("div", {
                            className: "bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 md:p-8",
                            children: a ? f.jsxs(L.div, {
                                initial: {
                                    scale: .8,
                                    opacity: 0
                                },
                                animate: {
                                    scale: 1,
                                    opacity: 1
                                },
                                className: "text-center py-12",
                                children: [f.jsx("div", {
                                    className: "w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4",
                                    children: f.jsx(o2, {
                                        className: "w-8 h-8 text-green-500"
                                    })
                                }), f.jsx("h3", {
                                    className: "heading-md text-foreground mb-2",
                                    children: "Thank You!"
                                }), f.jsx("p", {
                                    className: "body-md text-muted-foreground",
                                    children: "Your message has been sent successfully. We'll be in touch soon!"
                                })]
                            }) : f.jsxs("form", {
                                onSubmit: c,
                                className: "space-y-5",
                                children: [f.jsxs("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-5",
                                    children: [f.jsxs("div", {
                                        className: "relative",
                                        children: [f.jsx(g2, {
                                            className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                                        }), f.jsx(ps, {
                                            name: "name",
                                            placeholder: "Your Name *",
                                            value: r.name,
                                            onChange: u,
                                            required: !0,
                                            className: "pl-10 bg-background/50 border-border focus:border-primary"
                                        })]
                                    }), f.jsxs("div", {
                                        className: "relative",
                                        children: [f.jsx(Va, {
                                            className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                                        }), f.jsx(ps, {
                                            name: "email",
                                            type: "email",
                                            placeholder: "Email Address *",
                                            value: r.email,
                                            onChange: u,
                                            required: !0,
                                            className: "pl-10 bg-background/50 border-border focus:border-primary"
                                        })]
                                    })]
                                }), f.jsxs("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-5",
                                    children: [f.jsxs("div", {
                                        className: "relative",
                                        children: [f.jsx(Ks, {
                                            className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                                        }), f.jsx(ps, {
                                            name: "phone",
                                            type: "tel",
                                            placeholder: "Phone Number",
                                            value: r.phone,
                                            onChange: u,
                                            className: "pl-10 bg-background/50 border-border focus:border-primary"
                                        })]
                                    }), f.jsxs("div", {
                                        className: "relative",
                                        children: [f.jsx(s2, {
                                            className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                                        }), f.jsx(ps, {
                                            name: "company",
                                            placeholder: "Company Name",
                                            value: r.company,
                                            onChange: u,
                                            className: "pl-10 bg-background/50 border-border focus:border-primary"
                                        })]
                                    })]
                                }), f.jsxs("div", {
                                    className: "relative",
                                    children: [f.jsx(jp, {
                                        className: "absolute left-3 top-3 w-4 h-4 text-muted-foreground"
                                    }), f.jsx(bw, {
                                        name: "message",
                                        placeholder: "Tell us about your project... *",
                                        value: r.message,
                                        onChange: u,
                                        required: !0,
                                        rows: 5,
                                        className: "pl-10 bg-background/50 border-border focus:border-primary resize-none"
                                    })]
                                }), f.jsx($t, {
                                    type: "submit",
                                    disabled: s,
                                    className: "w-full",
                                    size: "lg",
                                    children: s ? f.jsxs(f.Fragment, {
                                        children: [f.jsx("div", {
                                            className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"
                                        }), "Sending..."]
                                    }) : f.jsxs(f.Fragment, {
                                        children: [f.jsx(h2, {
                                            className: "w-4 h-4 mr-2"
                                        }), "Send Message"]
                                    })
                                }), f.jsx("p", {
                                    className: "body-sm text-muted-foreground text-center",
                                    children: "We respect your privacy. Your information is safe with us."
                                })]
                            })
                        })
                    })]
                })
            })]
        })
    },
    e4 = () => {
        const e = x.useRef(null),
            t = dt(e, {
                once: !0,
                margin: "-100px"
            });
        return f.jsxs("section", {
            id: "contact",
            className: "section-padding bg-background relative overflow-hidden",
            children: [f.jsx("div", {
                className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl"
            }), f.jsxs("div", {
                className: "container-wide relative z-10",
                children: [f.jsxs(L.div, {
                    ref: e,
                    initial: {
                        opacity: 0,
                        y: 50
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .8
                    },
                    className: "text-center max-w-4xl mx-auto mb-16",
                    children: [f.jsxs("h2", {
                        className: "display-xl mb-8",
                        children: ["Let's make your message", " ", f.jsx("span", {
                            className: "text-gradient-accent",
                            children: "impossible to miss."
                        })]
                    }), f.jsx("p", {
                        className: "body-lg text-muted-foreground mb-12 max-w-2xl mx-auto",
                        children: "Ready to turn complexity into clarity? We'd love to hear about your challenge."
                    }), f.jsx(L.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: t ? {
                            opacity: 1,
                            y: 0
                        } : {},
                        transition: {
                            duration: .6,
                            delay: .3
                        },
                        children: f.jsx($t, {
                            variant: "cta",
                            asChild: !0,
                            children: f.jsxs("a", {
                                href: "mailto:info@nvogue.in",
                                children: ["Contact Nvogue", f.jsx(Pv, {
                                    className: "ml-2 h-5 w-5"
                                })]
                            })
                        })
                    })]
                }), f.jsxs(L.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    animate: t ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: .6,
                        delay: .4
                    },
                    className: "grid md:grid-cols-3 gap-6 max-w-4xl mx-auto",
                    children: [f.jsxs("div", {
                        className: "p-6 bg-card rounded-xl border border-border text-center hover:border-primary/30 transition-colors",
                        children: [f.jsx("div", {
                            className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4",
                            children: f.jsx(Va, {
                                className: "w-5 h-5 text-primary"
                            })
                        }), f.jsx("h4", {
                            className: "heading-md text-foreground mb-2",
                            children: "Email"
                        }), f.jsx("a", {
                            href: "mailto:info@nvogue.in",
                            className: "body-sm text-muted-foreground hover:text-primary transition-colors",
                            children: "info@nvogue.in"
                        })]
                    }), f.jsxs("div", {
                        className: "p-6 bg-card rounded-xl border border-border text-center hover:border-primary/30 transition-colors",
                        children: [f.jsx("div", {
                            className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4",
                            children: f.jsx(Ks, {
                                className: "w-5 h-5 text-primary"
                            })
                        }), f.jsx("h4", {
                            className: "heading-md text-foreground mb-2",
                            children: "Phone"
                        }), f.jsxs("div", {
                            className: "space-y-1",
                            children: [f.jsx("a", {
                                href: "tel:+919326490448",
                                className: "body-sm text-muted-foreground hover:text-primary transition-colors block",
                                children: "+91 93264 90448"
                            }), f.jsx("a", {
                                href: "tel:+919819887876",
                                className: "body-sm text-muted-foreground hover:text-primary transition-colors block",
                                children: "+91 98198 87876"
                            })]
                        })]
                    }), f.jsxs("div", {
                        className: "p-6 bg-card rounded-xl border border-border text-center hover:border-primary/30 transition-colors",
                        children: [f.jsx("div", {
                            className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4",
                            children: f.jsx(Mv, {
                                className: "w-5 h-5 text-primary"
                            })
                        }), f.jsx("h4", {
                            className: "heading-md text-foreground mb-2",
                            children: "Address"
                        }), f.jsxs("p", {
                            className: "body-sm text-muted-foreground",
                            children: ["Kalpataru Avenue, 41", f.jsx("br", {}), "Kandivali East - 400101", f.jsx("br", {}), "Mumbai"]
                        })]
                    })]
                })]
            })]
        })
    },
    t4 = () => f.jsx("footer", {
        className: "bg-card border-t border-border",
        children: f.jsxs("div", {
            className: "container-wide py-16",
            children: [f.jsxs("div", {
                className: "grid md:grid-cols-4 gap-12 md:gap-8",
                children: [f.jsxs("div", {
                    className: "md:col-span-2",
                    children: [f.jsx("h3", {
                        className: "font-display text-2xl font-semibold mb-4",
                        children: "Nvogue"
                    }), f.jsx("p", {
                        className: "body-md text-muted-foreground max-w-md mb-6",
                        children: "A creative agency that simplifies complexity through ideas and visual storytelling. We specialize in healthcare, pharma, and complex categories."
                    }), f.jsxs("div", {
                        className: "flex items-start gap-3 text-muted-foreground mb-3",
                        children: [f.jsx(Mv, {
                            className: "w-5 h-5 text-primary mt-0.5 flex-shrink-0"
                        }), f.jsx("span", {
                            className: "body-sm",
                            children: "Kalpataru Avenue, 41, Kandivali East - 400101, Mumbai"
                        })]
                    })]
                }), f.jsxs("div", {
                    children: [f.jsx("h4", {
                        className: "body-sm text-foreground font-medium mb-4 uppercase tracking-widest",
                        children: "Contact Us"
                    }), f.jsxs("ul", {
                        className: "space-y-4",
                        children: [f.jsxs("li", {
                            className: "flex items-center gap-3",
                            children: [f.jsx(Va, {
                                className: "w-4 h-4 text-primary"
                            }), f.jsx("a", {
                                href: "mailto:info@nvogue.in",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "info@nvogue.in"
                            })]
                        }), f.jsxs("li", {
                            className: "flex items-center gap-3",
                            children: [f.jsx(Ks, {
                                className: "w-4 h-4 text-primary"
                            }), f.jsx("a", {
                                href: "tel:+919326490448",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "+91 93264 90448"
                            })]
                        }), f.jsxs("li", {
                            className: "flex items-center gap-3",
                            children: [f.jsx(Ks, {
                                className: "w-4 h-4 text-primary"
                            }), f.jsx("a", {
                                href: "tel:+919819887876",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "+91 98198 87876"
                            })]
                        })]
                    })]
                }), f.jsxs("div", {
                    children: [f.jsx("h4", {
                        className: "body-sm text-foreground font-medium mb-4 uppercase tracking-widest",
                        children: "Navigate"
                    }), f.jsxs("ul", {
                        className: "space-y-3",
                        children: [f.jsx("li", {
                            children: f.jsx("a", {
                                href: "#work",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "Work"
                            })
                        }), f.jsx("li", {
                            children: f.jsx("a", {
                                href: "#about",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "About"
                            })
                        }), f.jsx("li", {
                            children: f.jsx("a", {
                                href: "#services",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "Services"
                            })
                        }), f.jsx("li", {
                            children: f.jsx("a", {
                                href: "#contact",
                                className: "body-sm text-muted-foreground hover:text-foreground transition-colors",
                                children: "Contact"
                            })
                        })]
                    })]
                })]
            }), f.jsxs("div", {
                className: "border-t border-border mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4",
                children: [f.jsx("p", {
                    className: "body-sm text-muted-foreground",
                    children: "© 2026 Nvogue. All rights reserved."
                }), f.jsx("p", {
                    className: "body-sm text-muted-foreground",
                    children: "Building understanding through ideas."
                })]
            })]
        })
    }),
    n4 = () => f.jsxs("div", {
        className: "min-h-screen bg-background",
        children: [f.jsx(dM, {}), f.jsxs("main", {
            children: [f.jsx(hM, {}), f.jsx(pM, {}), f.jsx(SM, {}), f.jsx(kM, {}), f.jsx(VM, {}), f.jsx(_M, {}), f.jsx($M, {}), f.jsx(XM, {}), f.jsx(ZM, {}), f.jsx(JM, {}), f.jsx(e4, {}), f.jsx(HM, {})]
        }), f.jsx(t4, {})]
    }),
    r4 = () => {
        const e = Ix();
        return x.useEffect(() => {
            console.error("404 Error: User attempted to access non-existent route:", e.pathname)
        }, [e.pathname]), f.jsx("div", {
            className: "flex min-h-screen items-center justify-center bg-muted",
            children: f.jsxs("div", {
                className: "text-center",
                children: [f.jsx("h1", {
                    className: "mb-4 text-4xl font-bold",
                    children: "404"
                }), f.jsx("p", {
                    className: "mb-4 text-xl text-muted-foreground",
                    children: "Oops! Page not found"
                }), f.jsx("a", {
                    href: "/",
                    className: "text-primary underline hover:text-primary/90",
                    children: "Return to Home"
                })]
            })
        })
    },
    i4 = new zT,
    s4 = () => f.jsx($T, {
        client: i4,
        children: f.jsxs(gT, {
            children: [f.jsx(J2, {}), f.jsx(Ak, {}), f.jsx(PP, {
                children: f.jsxs(kP, {
                    children: [f.jsx(zc, {
                        path: "/",
                        element: f.jsx(n4, {})
                    }), f.jsx(zc, {
                        path: "*",
                        element: f.jsx(r4, {})
                    })]
                })
            })]
        })
    });
Y0(document.getElementById("root")).render(f.jsx(s4, {}));