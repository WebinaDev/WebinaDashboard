import { useMutation as e, useQuery as t, useQueryClient as n } from "@tanstack/react-query";
import * as r from "react";
import { createContext as i, createElement as a, forwardRef as o, useCallback as s, useContext as c, useEffect as l, useMemo as u, useRef as d, useState as f } from "react";
import { Link as p, Navigate as m, useLocation as h, useSearchParams as g } from "react-router-dom";
import { useTranslation as _ } from "react-i18next";
import { toast as v } from "sonner";
import "react-dom";
import { Fragment as y, jsx as b, jsxs as x } from "react/jsx-runtime";
import S from "i18next";
//#region \0rolldown/runtime.js
var C = Object.create, w = Object.defineProperty, T = Object.getOwnPropertyDescriptor, E = Object.getOwnPropertyNames, D = Object.getPrototypeOf, O = Object.prototype.hasOwnProperty, k = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), ee = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = E(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !O.call(e, s) && s !== n && w(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = T(t, s)) || r.enumerable
	});
	return e;
}, A = (e, t, n) => (n = e == null ? {} : C(D(e)), ee(t || !e || !e.__esModule ? w(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), j = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), M = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), te = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), N = (e) => {
	let t = te(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, P = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, F = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, ne = i({}), re = () => c(ne), I = o(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: o, iconNode: s, ...c }, l) => {
	let { size: u = 24, strokeWidth: d = 2, absoluteStrokeWidth: f = !1, color: p = "currentColor", className: m = "" } = re() ?? {}, h = r ?? f ? Number(n ?? d) * 24 / Number(t ?? u) : n ?? d;
	return a("svg", {
		ref: l,
		...P,
		width: t ?? u ?? P.width,
		height: t ?? u ?? P.height,
		stroke: e ?? p,
		strokeWidth: h,
		className: j("lucide", m, i),
		...!o && !F(c) && { "aria-hidden": "true" },
		...c
	}, [...s.map(([e, t]) => a(e, t)), ...Array.isArray(o) ? o : [o]]);
}), L = (e, t) => {
	let n = o(({ className: n, ...r }, i) => a(I, {
		ref: i,
		iconNode: t,
		className: j(`lucide-${M(N(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = N(e), n;
}, R = L("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), ie = L("message-circle", [["path", {
	d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
	key: "1sd12s"
}]]);
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function ae(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = ae(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function z() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ae(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/class-variance-authority/dist/index.mjs
var oe = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, se = z, ce = (e, t) => (n) => {
	if (t?.variants == null) return se(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = oe(t) || oe(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return se(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
};
//#endregion
//#region node_modules/@radix-ui/react-compose-refs/dist/index.mjs
function le(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function ue(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = le(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : le(e[t], null);
			}
		};
	};
}
function de(...e) {
	return r.useCallback(ue(...e), e);
}
//#endregion
//#region node_modules/@radix-ui/react-primitive/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function fe(e) {
	let t = /* @__PURE__ */ pe(e), n = r.forwardRef((e, n) => {
		let { children: i, ...a } = e, o = r.Children.toArray(i), s = o.find(he);
		if (s) {
			let e = s.props.children, i = o.map((t) => t === s ? r.Children.count(e) > 1 ? r.Children.only(null) : r.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ b(t, {
				...a,
				ref: n,
				children: r.isValidElement(e) ? r.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ b(t, {
			...a,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function pe(e) {
	let t = r.forwardRef((e, t) => {
		let { children: n, ...i } = e;
		if (r.isValidElement(n)) {
			let e = _e(n), a = ge(i, n.props);
			return n.type !== r.Fragment && (a.ref = t ? ue(t, e) : e), r.cloneElement(n, a);
		}
		return r.Children.count(n) > 1 ? r.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var me = Symbol("radix.slottable");
function he(e) {
	return r.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === me;
}
function ge(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function _e(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/@radix-ui/react-primitive/dist/index.mjs
var ve = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ fe(`Primitive.${t}`), i = r.forwardRef((e, r) => {
		let { asChild: i, ...a } = e, o = i ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b(o, {
			...a,
			ref: r
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {});
//#endregion
//#region node_modules/@radix-ui/react-context/dist/index.mjs
function ye(e, t = []) {
	let n = [];
	function i(t, i) {
		let a = r.createContext(i), o = n.length;
		n = [...n, i];
		let s = (t) => {
			let { scope: n, children: i, ...s } = t, c = n?.[e]?.[o] || a, l = r.useMemo(() => s, Object.values(s));
			return /* @__PURE__ */ b(c.Provider, {
				value: l,
				children: i
			});
		};
		s.displayName = t + "Provider";
		function c(n, s) {
			let c = s?.[e]?.[o] || a, l = r.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [s, c];
	}
	let a = () => {
		let t = n.map((e) => r.createContext(e));
		return function(n) {
			let i = n?.[e] || t;
			return r.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: i
			} }), [n, i]);
		};
	};
	return a.scopeName = e, [i, be(a, ...t)];
}
function be(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let i = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return r.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
typeof window < "u" && window.document && window.document.createElement;
function xe(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return function(r) {
		if (e?.(r), n === !1 || !r.defaultPrevented) return t?.(r);
	};
}
//#endregion
//#region node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var Se = globalThis?.document ? r.useLayoutEffect : () => {}, Ce = r.useInsertionEffect || Se;
function we({ prop: e, defaultProp: t, onChange: n = () => {}, caller: i }) {
	let [a, o, s] = Te({
		defaultProp: t,
		onChange: n
	}), c = e !== void 0, l = c ? e : a;
	{
		let t = r.useRef(e !== void 0);
		r.useEffect(() => {
			let e = t.current;
			e !== c && console.warn(`${i} is changing from ${e ? "controlled" : "uncontrolled"} to ${c ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), t.current = c;
		}, [c, i]);
	}
	return [l, r.useCallback((t) => {
		if (c) {
			let n = Ee(t) ? t(e) : t;
			n !== e && s.current?.(n);
		} else o(t);
	}, [
		c,
		e,
		o,
		s
	])];
}
function Te({ defaultProp: e, onChange: t }) {
	let [n, i] = r.useState(e), a = r.useRef(n), o = r.useRef(t);
	return Ce(() => {
		o.current = t;
	}, [t]), r.useEffect(() => {
		a.current !== n && (o.current?.(n), a.current = n);
	}, [n, a]), [
		n,
		i,
		o
	];
}
function Ee(e) {
	return typeof e == "function";
}
//#endregion
//#region node_modules/@radix-ui/react-presence/dist/index.mjs
function De(e, t) {
	return r.useReducer((e, n) => t[e][n] ?? e, e);
}
var Oe = (e) => {
	let { present: t, children: n } = e, i = ke(t), a = typeof n == "function" ? n({ present: i.isPresent }) : r.Children.only(n), o = de(i.ref, je(a));
	return typeof n == "function" || i.isPresent ? r.cloneElement(a, { ref: o }) : null;
};
Oe.displayName = "Presence";
function ke(e) {
	let [t, n] = r.useState(), i = r.useRef(null), a = r.useRef(e), o = r.useRef("none"), [s, c] = De(e ? "mounted" : "unmounted", {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	});
	return r.useEffect(() => {
		let e = Ae(i.current);
		o.current = s === "mounted" ? e : "none";
	}, [s]), Se(() => {
		let t = i.current, n = a.current;
		if (n !== e) {
			let r = o.current, i = Ae(t);
			e ? c("MOUNT") : i === "none" || t?.display === "none" ? c("UNMOUNT") : c(n && r !== i ? "ANIMATION_OUT" : "UNMOUNT"), a.current = e;
		}
	}, [e, c]), Se(() => {
		if (t) {
			let e, n = t.ownerDocument.defaultView ?? window, r = (r) => {
				let o = Ae(i.current).includes(CSS.escape(r.animationName));
				if (r.target === t && o && (c("ANIMATION_END"), !a.current)) {
					let r = t.style.animationFillMode;
					t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
						t.style.animationFillMode === "forwards" && (t.style.animationFillMode = r);
					});
				}
			}, s = (e) => {
				e.target === t && (o.current = Ae(i.current));
			};
			return t.addEventListener("animationstart", s), t.addEventListener("animationcancel", r), t.addEventListener("animationend", r), () => {
				n.clearTimeout(e), t.removeEventListener("animationstart", s), t.removeEventListener("animationcancel", r), t.removeEventListener("animationend", r);
			};
		} else c("ANIMATION_END");
	}, [t, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: r.useCallback((e) => {
			i.current = e ? getComputedStyle(e) : null, n(e);
		}, [])
	};
}
function Ae(e) {
	return e?.animationName || "none";
}
function je(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/@radix-ui/react-id/dist/index.mjs
var Me = r.useId || (() => void 0), Ne = 0;
function Pe(e) {
	let [t, n] = r.useState(Me());
	return Se(() => {
		e || n((e) => e ?? String(Ne++));
	}, [e]), e || (t ? `radix-${t}` : "");
}
//#endregion
//#region node_modules/@radix-ui/react-collapsible/dist/index.mjs
var Fe = "Collapsible", [Ie, Le] = ye(Fe), [Re, ze] = Ie(Fe), Be = r.forwardRef((e, t) => {
	let { __scopeCollapsible: n, open: i, defaultOpen: a, disabled: o, onOpenChange: s, ...c } = e, [l, u] = we({
		prop: i,
		defaultProp: a ?? !1,
		onChange: s,
		caller: Fe
	});
	return /* @__PURE__ */ b(Re, {
		scope: n,
		disabled: o,
		contentId: Pe(),
		open: l,
		onOpenToggle: r.useCallback(() => u((e) => !e), [u]),
		children: /* @__PURE__ */ b(ve.div, {
			"data-state": Ke(l),
			"data-disabled": o ? "" : void 0,
			...c,
			ref: t
		})
	});
});
Be.displayName = Fe;
var Ve = "CollapsibleTrigger", He = r.forwardRef((e, t) => {
	let { __scopeCollapsible: n, ...r } = e, i = ze(Ve, n);
	return /* @__PURE__ */ b(ve.button, {
		type: "button",
		"aria-controls": i.contentId,
		"aria-expanded": i.open || !1,
		"data-state": Ke(i.open),
		"data-disabled": i.disabled ? "" : void 0,
		disabled: i.disabled,
		...r,
		ref: t,
		onClick: xe(e.onClick, i.onOpenToggle)
	});
});
He.displayName = Ve;
var Ue = "CollapsibleContent", We = r.forwardRef((e, t) => {
	let { forceMount: n, ...r } = e, i = ze(Ue, e.__scopeCollapsible);
	return /* @__PURE__ */ b(Oe, {
		present: n || i.open,
		children: ({ present: e }) => /* @__PURE__ */ b(Ge, {
			...r,
			ref: t,
			present: e
		})
	});
});
We.displayName = Ue;
var Ge = r.forwardRef((e, t) => {
	let { __scopeCollapsible: n, present: i, children: a, ...o } = e, s = ze(Ue, n), [c, l] = r.useState(i), u = r.useRef(null), d = de(t, u), f = r.useRef(0), p = f.current, m = r.useRef(0), h = m.current, g = s.open || c, _ = r.useRef(g), v = r.useRef(void 0);
	return r.useEffect(() => {
		let e = requestAnimationFrame(() => _.current = !1);
		return () => cancelAnimationFrame(e);
	}, []), Se(() => {
		let e = u.current;
		if (e) {
			v.current = v.current || {
				transitionDuration: e.style.transitionDuration,
				animationName: e.style.animationName
			}, e.style.transitionDuration = "0s", e.style.animationName = "none";
			let t = e.getBoundingClientRect();
			f.current = t.height, m.current = t.width, _.current || (e.style.transitionDuration = v.current.transitionDuration, e.style.animationName = v.current.animationName), l(i);
		}
	}, [s.open, i]), /* @__PURE__ */ b(ve.div, {
		"data-state": Ke(s.open),
		"data-disabled": s.disabled ? "" : void 0,
		id: s.contentId,
		hidden: !g,
		...o,
		ref: d,
		style: {
			"--radix-collapsible-content-height": p ? `${p}px` : void 0,
			"--radix-collapsible-content-width": h ? `${h}px` : void 0,
			...e.style
		},
		children: g && a
	});
});
function Ke(e) {
	return e ? "open" : "closed";
}
var qe = Be;
//#endregion
//#region node_modules/radix-ui/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function Je(e) {
	let t = /* @__PURE__ */ Xe(e), n = r.forwardRef((e, n) => {
		let { children: i, ...a } = e, o = r.Children.toArray(i), s = o.find(Qe);
		if (s) {
			let e = s.props.children, i = o.map((t) => t === s ? r.Children.count(e) > 1 ? r.Children.only(null) : r.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ b(t, {
				...a,
				ref: n,
				children: r.isValidElement(e) ? r.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ b(t, {
			...a,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
var Ye = /* @__PURE__ */ Je("Slot");
/* @__NO_SIDE_EFFECTS__ */
function Xe(e) {
	let t = r.forwardRef((e, t) => {
		let { children: n, ...i } = e;
		if (r.isValidElement(n)) {
			let e = et(n), a = $e(i, n.props);
			return n.type !== r.Fragment && (a.ref = t ? ue(t, e) : e), r.cloneElement(n, a);
		}
		return r.Children.count(n) > 1 ? r.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var Ze = Symbol("radix.slottable");
function Qe(e) {
	return r.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Ze;
}
function $e(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function et(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
var tt = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, nt = (e, t) => ({
	classGroupId: e,
	validator: t
}), rt = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), it = "-", at = [], ot = "arbitrary..", st = (e) => {
	let t = ut(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return lt(e);
			let n = e.split(it);
			return ct(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? tt(i, t) : t : i || at;
			}
			return n[e] || at;
		}
	};
}, ct = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ct(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(it) : e.slice(t).join(it), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, lt = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ot + r : void 0;
})(), ut = (e) => {
	let { theme: t, classGroups: n } = e;
	return dt(n, t);
}, dt = (e, t) => {
	let n = rt();
	for (let r in e) {
		let i = e[r];
		ft(i, n, r, t);
	}
	return n;
}, ft = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		pt(i, t, n, r);
	}
}, pt = (e, t, n, r) => {
	if (typeof e == "string") {
		mt(e, t, n);
		return;
	}
	if (typeof e == "function") {
		ht(e, t, n, r);
		return;
	}
	gt(e, t, n, r);
}, mt = (e, t, n) => {
	let r = e === "" ? t : _t(t, e);
	r.classGroupId = n;
}, ht = (e, t, n, r) => {
	if (vt(e)) {
		ft(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(nt(n, e));
}, gt = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		ft(o, _t(t, a), n, r);
	}
}, _t = (e, t) => {
	let n = e, r = t.split(it), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = rt(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, vt = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, yt = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, bt = "!", xt = ":", St = [], Ct = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), wt = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === xt) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(bt) ? (c = s.slice(0, -1), l = !0) : s.startsWith(bt) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Ct(t, l, c, u);
	};
	if (t) {
		let e = t + xt, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Ct(St, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Tt = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, Et = (e) => ({
	cache: yt(e.cacheSize),
	parseClassName: wt(e),
	sortModifiers: Tt(e),
	...st(e)
}), Dt = /\s+/, Ot = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(Dt), c = "";
	for (let e = s.length - 1; e >= 0; --e) {
		let t = s[e], { isExternal: l, modifiers: u, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: p } = n(t);
		if (l) {
			c = t + (c.length > 0 ? " " + c : c);
			continue;
		}
		let m = !!p, h = r(m ? f.substring(0, p) : f);
		if (!h) {
			if (!m) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			if (h = r(f), !h) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			m = !1;
		}
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + bt : g, v = _ + h;
		if (o.indexOf(v) > -1) continue;
		o.push(v);
		let y = i(h, m);
		for (let e = 0; e < y.length; ++e) {
			let t = y[e];
			o.push(_ + t);
		}
		c = t + (c.length > 0 ? " " + c : c);
	}
	return c;
}, kt = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = At(n)) && (i && (i += " "), i += r);
	return i;
}, At = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = At(e[r])) && (n && (n += " "), n += t);
	return n;
}, jt = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Et(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Ot(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(kt(...e));
}, Mt = [], B = (e) => {
	let t = (t) => t[e] || Mt;
	return t.isThemeGetter = !0, t;
}, Nt = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Pt = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ft = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, It = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Lt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Rt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, zt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Bt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Vt = (e) => Ft.test(e), V = (e) => !!e && !Number.isNaN(Number(e)), Ht = (e) => !!e && Number.isInteger(Number(e)), Ut = (e) => e.endsWith("%") && V(e.slice(0, -1)), Wt = (e) => It.test(e), Gt = () => !0, Kt = (e) => Lt.test(e) && !Rt.test(e), qt = () => !1, Jt = (e) => zt.test(e), Yt = (e) => Bt.test(e), Xt = (e) => !H(e) && !U(e), Zt = (e) => pn(e, _n, qt), H = (e) => Nt.test(e), Qt = (e) => pn(e, vn, Kt), $t = (e) => pn(e, yn, V), en = (e) => pn(e, xn, Gt), tn = (e) => pn(e, bn, qt), nn = (e) => pn(e, hn, qt), rn = (e) => pn(e, gn, Yt), an = (e) => pn(e, Sn, Jt), U = (e) => Pt.test(e), on = (e) => mn(e, vn), sn = (e) => mn(e, bn), cn = (e) => mn(e, hn), ln = (e) => mn(e, _n), un = (e) => mn(e, gn), dn = (e) => mn(e, Sn, !0), fn = (e) => mn(e, xn, !0), pn = (e, t, n) => {
	let r = Nt.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, mn = (e, t, n = !1) => {
	let r = Pt.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, hn = (e) => e === "position" || e === "percentage", gn = (e) => e === "image" || e === "url", _n = (e) => e === "length" || e === "size" || e === "bg-size", vn = (e) => e === "length", yn = (e) => e === "number", bn = (e) => e === "family-name", xn = (e) => e === "number" || e === "weight", Sn = (e) => e === "shadow", Cn = /* @__PURE__ */ jt(() => {
	let e = B("color"), t = B("font"), n = B("text"), r = B("font-weight"), i = B("tracking"), a = B("leading"), o = B("breakpoint"), s = B("container"), c = B("spacing"), l = B("radius"), u = B("shadow"), d = B("inset-shadow"), f = B("text-shadow"), p = B("drop-shadow"), m = B("blur"), h = B("perspective"), g = B("aspect"), _ = B("ease"), v = B("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		U,
		H
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		U,
		H,
		c
	], T = () => [
		Vt,
		"full",
		"auto",
		...w()
	], E = () => [
		Ht,
		"none",
		"subgrid",
		U,
		H
	], D = () => [
		"auto",
		{ span: [
			"full",
			Ht,
			U,
			H
		] },
		Ht,
		U,
		H
	], O = () => [
		Ht,
		"auto",
		U,
		H
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		U,
		H
	], ee = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], A = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], j = () => ["auto", ...w()], M = () => [
		Vt,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		Vt,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		Vt,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		e,
		U,
		H
	], F = () => [
		...b(),
		cn,
		nn,
		{ position: [U, H] }
	], ne = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], re = () => [
		"auto",
		"cover",
		"contain",
		ln,
		Zt,
		{ size: [U, H] }
	], I = () => [
		Ut,
		on,
		Qt
	], L = () => [
		"",
		"none",
		"full",
		l,
		U,
		H
	], R = () => [
		"",
		V,
		on,
		Qt
	], ie = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ae = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], z = () => [
		V,
		Ut,
		cn,
		nn
	], oe = () => [
		"",
		"none",
		m,
		U,
		H
	], se = () => [
		"none",
		V,
		U,
		H
	], ce = () => [
		"none",
		V,
		U,
		H
	], le = () => [
		V,
		U,
		H
	], ue = () => [
		Vt,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Wt],
			breakpoint: [Wt],
			color: [Gt],
			container: [Wt],
			"drop-shadow": [Wt],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Xt],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Wt],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Wt],
			shadow: [Wt],
			spacing: ["px", V],
			text: [Wt],
			"text-shadow": [Wt],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Vt,
				H,
				U,
				g
			] }],
			container: ["container"],
			columns: [{ columns: [
				V,
				H,
				U,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Ht,
				"auto",
				U,
				H
			] }],
			basis: [{ basis: [
				Vt,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				V,
				Vt,
				"auto",
				"initial",
				"none",
				H
			] }],
			grow: [{ grow: [
				"",
				V,
				U,
				H
			] }],
			shrink: [{ shrink: [
				"",
				V,
				U,
				H
			] }],
			order: [{ order: [
				Ht,
				"first",
				"last",
				"none",
				U,
				H
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...ee(), "normal"] }],
			"justify-items": [{ "justify-items": [...A(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...A()] }],
			"align-content": [{ content: ["normal", ...ee()] }],
			"align-items": [{ items: [...A(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...A(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ee() }],
			"place-items": [{ "place-items": [...A(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...A()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: j() }],
			mx: [{ mx: j() }],
			my: [{ my: j() }],
			ms: [{ ms: j() }],
			me: [{ me: j() }],
			mbs: [{ mbs: j() }],
			mbe: [{ mbe: j() }],
			mt: [{ mt: j() }],
			mr: [{ mr: j() }],
			mb: [{ mb: j() }],
			ml: [{ ml: j() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: M() }],
			"inline-size": [{ inline: ["auto", ...te()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...te()] }],
			"max-inline-size": [{ "max-inline": ["none", ...te()] }],
			"block-size": [{ block: ["auto", ...N()] }],
			"min-block-size": [{ "min-block": ["auto", ...N()] }],
			"max-block-size": [{ "max-block": ["none", ...N()] }],
			w: [{ w: [
				s,
				"screen",
				...M()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...M()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...M()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...M()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...M()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...M()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				on,
				Qt
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				fn,
				en
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Ut,
				H
			] }],
			"font-family": [{ font: [
				sn,
				tn,
				t
			] }],
			"font-features": [{ "font-features": [H] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				U,
				H
			] }],
			"line-clamp": [{ "line-clamp": [
				V,
				"none",
				U,
				$t
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				U,
				H
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				U,
				H
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: P() }],
			"text-color": [{ text: P() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ie(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				V,
				"from-font",
				"auto",
				U,
				Qt
			] }],
			"text-decoration-color": [{ decoration: P() }],
			"underline-offset": [{ "underline-offset": [
				V,
				"auto",
				U,
				H
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				U,
				H
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				U,
				H
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: F() }],
			"bg-repeat": [{ bg: ne() }],
			"bg-size": [{ bg: re() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Ht,
						U,
						H
					],
					radial: [
						"",
						U,
						H
					],
					conic: [
						Ht,
						U,
						H
					]
				},
				un,
				rn
			] }],
			"bg-color": [{ bg: P() }],
			"gradient-from-pos": [{ from: I() }],
			"gradient-via-pos": [{ via: I() }],
			"gradient-to-pos": [{ to: I() }],
			"gradient-from": [{ from: P() }],
			"gradient-via": [{ via: P() }],
			"gradient-to": [{ to: P() }],
			rounded: [{ rounded: L() }],
			"rounded-s": [{ "rounded-s": L() }],
			"rounded-e": [{ "rounded-e": L() }],
			"rounded-t": [{ "rounded-t": L() }],
			"rounded-r": [{ "rounded-r": L() }],
			"rounded-b": [{ "rounded-b": L() }],
			"rounded-l": [{ "rounded-l": L() }],
			"rounded-ss": [{ "rounded-ss": L() }],
			"rounded-se": [{ "rounded-se": L() }],
			"rounded-ee": [{ "rounded-ee": L() }],
			"rounded-es": [{ "rounded-es": L() }],
			"rounded-tl": [{ "rounded-tl": L() }],
			"rounded-tr": [{ "rounded-tr": L() }],
			"rounded-br": [{ "rounded-br": L() }],
			"rounded-bl": [{ "rounded-bl": L() }],
			"border-w": [{ border: R() }],
			"border-w-x": [{ "border-x": R() }],
			"border-w-y": [{ "border-y": R() }],
			"border-w-s": [{ "border-s": R() }],
			"border-w-e": [{ "border-e": R() }],
			"border-w-bs": [{ "border-bs": R() }],
			"border-w-be": [{ "border-be": R() }],
			"border-w-t": [{ "border-t": R() }],
			"border-w-r": [{ "border-r": R() }],
			"border-w-b": [{ "border-b": R() }],
			"border-w-l": [{ "border-l": R() }],
			"divide-x": [{ "divide-x": R() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": R() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ie(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ie(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: P() }],
			"border-color-x": [{ "border-x": P() }],
			"border-color-y": [{ "border-y": P() }],
			"border-color-s": [{ "border-s": P() }],
			"border-color-e": [{ "border-e": P() }],
			"border-color-bs": [{ "border-bs": P() }],
			"border-color-be": [{ "border-be": P() }],
			"border-color-t": [{ "border-t": P() }],
			"border-color-r": [{ "border-r": P() }],
			"border-color-b": [{ "border-b": P() }],
			"border-color-l": [{ "border-l": P() }],
			"divide-color": [{ divide: P() }],
			"outline-style": [{ outline: [
				...ie(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				V,
				U,
				H
			] }],
			"outline-w": [{ outline: [
				"",
				V,
				on,
				Qt
			] }],
			"outline-color": [{ outline: P() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				dn,
				an
			] }],
			"shadow-color": [{ shadow: P() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				dn,
				an
			] }],
			"inset-shadow-color": [{ "inset-shadow": P() }],
			"ring-w": [{ ring: R() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: P() }],
			"ring-offset-w": [{ "ring-offset": [V, Qt] }],
			"ring-offset-color": [{ "ring-offset": P() }],
			"inset-ring-w": [{ "inset-ring": R() }],
			"inset-ring-color": [{ "inset-ring": P() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				dn,
				an
			] }],
			"text-shadow-color": [{ "text-shadow": P() }],
			opacity: [{ opacity: [
				V,
				U,
				H
			] }],
			"mix-blend": [{ "mix-blend": [
				...ae(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ae() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [V] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": z() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": z() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": P() }],
			"mask-image-t-from-pos": [{ "mask-t-from": z() }],
			"mask-image-t-to-pos": [{ "mask-t-to": z() }],
			"mask-image-t-from-color": [{ "mask-t-from": P() }],
			"mask-image-t-to-color": [{ "mask-t-to": P() }],
			"mask-image-r-from-pos": [{ "mask-r-from": z() }],
			"mask-image-r-to-pos": [{ "mask-r-to": z() }],
			"mask-image-r-from-color": [{ "mask-r-from": P() }],
			"mask-image-r-to-color": [{ "mask-r-to": P() }],
			"mask-image-b-from-pos": [{ "mask-b-from": z() }],
			"mask-image-b-to-pos": [{ "mask-b-to": z() }],
			"mask-image-b-from-color": [{ "mask-b-from": P() }],
			"mask-image-b-to-color": [{ "mask-b-to": P() }],
			"mask-image-l-from-pos": [{ "mask-l-from": z() }],
			"mask-image-l-to-pos": [{ "mask-l-to": z() }],
			"mask-image-l-from-color": [{ "mask-l-from": P() }],
			"mask-image-l-to-color": [{ "mask-l-to": P() }],
			"mask-image-x-from-pos": [{ "mask-x-from": z() }],
			"mask-image-x-to-pos": [{ "mask-x-to": z() }],
			"mask-image-x-from-color": [{ "mask-x-from": P() }],
			"mask-image-x-to-color": [{ "mask-x-to": P() }],
			"mask-image-y-from-pos": [{ "mask-y-from": z() }],
			"mask-image-y-to-pos": [{ "mask-y-to": z() }],
			"mask-image-y-from-color": [{ "mask-y-from": P() }],
			"mask-image-y-to-color": [{ "mask-y-to": P() }],
			"mask-image-radial": [{ "mask-radial": [U, H] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": z() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": z() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": P() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [V] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": z() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": z() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": P() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: F() }],
			"mask-repeat": [{ mask: ne() }],
			"mask-size": [{ mask: re() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				U,
				H
			] }],
			filter: [{ filter: [
				"",
				"none",
				U,
				H
			] }],
			blur: [{ blur: oe() }],
			brightness: [{ brightness: [
				V,
				U,
				H
			] }],
			contrast: [{ contrast: [
				V,
				U,
				H
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				dn,
				an
			] }],
			"drop-shadow-color": [{ "drop-shadow": P() }],
			grayscale: [{ grayscale: [
				"",
				V,
				U,
				H
			] }],
			"hue-rotate": [{ "hue-rotate": [
				V,
				U,
				H
			] }],
			invert: [{ invert: [
				"",
				V,
				U,
				H
			] }],
			saturate: [{ saturate: [
				V,
				U,
				H
			] }],
			sepia: [{ sepia: [
				"",
				V,
				U,
				H
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				U,
				H
			] }],
			"backdrop-blur": [{ "backdrop-blur": oe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				V,
				U,
				H
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				V,
				U,
				H
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				V,
				U,
				H
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				V,
				U,
				H
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				V,
				U,
				H
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				V,
				U,
				H
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				V,
				U,
				H
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				V,
				U,
				H
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				U,
				H
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				V,
				"initial",
				U,
				H
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				U,
				H
			] }],
			delay: [{ delay: [
				V,
				U,
				H
			] }],
			animate: [{ animate: [
				"none",
				v,
				U,
				H
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				U,
				H
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: se() }],
			"rotate-x": [{ "rotate-x": se() }],
			"rotate-y": [{ "rotate-y": se() }],
			"rotate-z": [{ "rotate-z": se() }],
			scale: [{ scale: ce() }],
			"scale-x": [{ "scale-x": ce() }],
			"scale-y": [{ "scale-y": ce() }],
			"scale-z": [{ "scale-z": ce() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: le() }],
			"skew-x": [{ "skew-x": le() }],
			"skew-y": [{ "skew-y": le() }],
			transform: [{ transform: [
				U,
				H,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ue() }],
			"translate-x": [{ "translate-x": ue() }],
			"translate-y": [{ "translate-y": ue() }],
			"translate-z": [{ "translate-z": ue() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: P() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: P() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				U,
				H
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				U,
				H
			] }],
			fill: [{ fill: ["none", ...P()] }],
			"stroke-w": [{ stroke: [
				V,
				on,
				Qt,
				$t
			] }],
			stroke: [{ stroke: ["none", ...P()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/lib/utils.ts
function wn(...e) {
	return Cn(z(e));
}
//#endregion
//#region src/components/ui/button.tsx
var Tn = ce("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
			destructive: "bg-destructive text-white hover:bg-destructive/90 hover:text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
			outline: "border border-primary/30 bg-background text-foreground shadow-xs hover:bg-primary hover:text-primary-foreground dark:border-primary/40 dark:bg-input/30 dark:hover:bg-primary dark:hover:text-primary-foreground",
			secondary: "bg-primary/10 text-primary hover:bg-primary/15",
			ghost: "hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/15",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2 has-[>svg]:px-3",
			xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
			lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
			icon: "size-9",
			"icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-8",
			"icon-lg": "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function W({ className: e, variant: t = "default", size: n = "default", asChild: r = !1, ...i }) {
	return /* @__PURE__ */ b(r ? Ye : "button", {
		"data-slot": "button",
		"data-variant": t,
		"data-size": n,
		className: wn(Tn({
			variant: t,
			size: n,
			className: e
		})),
		...i
	});
}
//#endregion
//#region ../Modules/basalam-module/client/components/BasalamNav.tsx
var En = [
	{
		to: "/settings/shop/basalam",
		end: !0,
		key: "basalam.nav.connection"
	},
	{
		to: "/settings/shop/basalam/booth",
		key: "basalam.nav.booth"
	},
	{
		to: "/settings/shop/basalam/products",
		key: "basalam.nav.products"
	},
	{
		to: "/orders?marketplace=basalam",
		key: "basalam.nav.orders",
		externalPath: !0
	},
	{
		to: "/settings/shop/basalam/categories",
		key: "basalam.nav.categories"
	},
	{
		to: "/settings/shop/basalam/settings",
		key: "basalam.nav.settings"
	},
	{
		to: "/settings/shop/basalam/finance",
		key: "basalam.nav.finance"
	},
	{
		to: "/settings/shop/basalam/info",
		key: "basalam.nav.info"
	},
	{
		to: "/settings/shop/basalam/help",
		key: "basalam.nav.help"
	},
	{
		to: "/settings/shop/basalam/onboarding",
		key: "basalam.nav.onboarding"
	},
	{
		to: "/settings/shop/basalam/logs",
		key: "basalam.nav.logs"
	}
];
function Dn() {
	let { t: e } = _(), t = h(), n = t.pathname.replace(/\/$/, "") || "/";
	return /* @__PURE__ */ b("nav", {
		className: "mb-4 flex flex-wrap gap-2",
		"aria-label": e("basalam.title"),
		children: En.map((r) => {
			let i = r.end ? n === "/settings/shop/basalam" : r.to.startsWith("/orders") ? n.startsWith("/orders") && t.search.includes("marketplace=basalam") : n === r.to || n.startsWith(r.to + "/");
			return /* @__PURE__ */ b(W, {
				asChild: !0,
				size: "sm",
				variant: i ? "default" : "outline",
				className: wn(i && "pointer-events-none"),
				children: /* @__PURE__ */ b(p, {
					to: r.to,
					children: e(r.key)
				})
			}, r.to);
		})
	});
}
//#endregion
//#region src/components/PageShell.tsx
function On({ title: e, description: t, eyebrow: n, children: r }) {
	return /* @__PURE__ */ x("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ x("header", {
			className: "min-w-0 space-y-1.5",
			children: [
				n ? /* @__PURE__ */ b("p", {
					className: "text-muted-foreground text-xs font-medium tracking-wide uppercase",
					children: n
				}) : null,
				/* @__PURE__ */ b("h1", {
					className: "text-xl font-semibold tracking-tight sm:text-2xl",
					children: e
				}),
				t ? /* @__PURE__ */ b("p", {
					className: "text-muted-foreground max-w-2xl text-sm leading-relaxed",
					children: t
				}) : null
			]
		}), r]
	});
}
//#endregion
//#region src/components/ui/card.tsx
var kn = {
	default: "",
	stat: "wd-card-stat",
	hero: "wd-card-hero",
	glass: "wd-card-glass"
};
function G({ className: e, variant: t = "default", ...n }) {
	return /* @__PURE__ */ b("div", {
		"data-slot": "card",
		"data-variant": t,
		className: wn("flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm", kn[t], e),
		...n
	});
}
function K({ className: e, ...t }) {
	return /* @__PURE__ */ b("div", {
		"data-slot": "card-header",
		className: wn("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 text-start has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", e),
		...t
	});
}
function q({ className: e, ...t }) {
	return /* @__PURE__ */ b("div", {
		"data-slot": "card-title",
		className: wn("leading-none font-semibold", e),
		...t
	});
}
function An({ className: e, ...t }) {
	return /* @__PURE__ */ b("div", {
		"data-slot": "card-description",
		className: wn("text-sm text-muted-foreground", e),
		...t
	});
}
function J({ className: e, ...t }) {
	return /* @__PURE__ */ b("div", {
		"data-slot": "card-content",
		className: wn("px-6 text-start", e),
		...t
	});
}
//#endregion
//#region src/components/ui/collapsible.tsx
function jn({ ...e }) {
	return /* @__PURE__ */ b(qe, {
		"data-slot": "collapsible",
		...e
	});
}
function Mn({ ...e }) {
	return /* @__PURE__ */ b(He, {
		"data-slot": "collapsible-trigger",
		...e
	});
}
function Nn({ className: e, ...t }) {
	return /* @__PURE__ */ b(We, {
		"data-slot": "collapsible-content",
		className: wn("overflow-hidden text-start", e),
		...t
	});
}
//#endregion
//#region src/components/ui/input.tsx
function Y({ className: e, type: t, ...n }) {
	return /* @__PURE__ */ b("input", {
		type: t,
		"data-slot": "input",
		className: wn("h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base text-start shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40", e),
		...n
	});
}
//#endregion
//#region src/components/ui/textarea.tsx
function Pn({ className: e, ...t }) {
	return /* @__PURE__ */ b("textarea", {
		"data-slot": "textarea",
		className: wn("flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base text-start shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40", e),
		...t
	});
}
//#endregion
//#region src/lib/marketplace-api.ts
function Fn(e) {
	return `marketplace.installStep.${e}`;
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/typeof.js
function In(e) {
	"@babel/helpers - typeof";
	return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, In(e);
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/toPrimitive.js
function Ln(e, t) {
	if (In(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (In(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/toPropertyKey.js
function Rn(e) {
	var t = Ln(e, "string");
	return In(t) == "symbol" ? t : t + "";
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/defineProperty.js
function zn(e, t, n) {
	return (t = Rn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
//#endregion
//#region src/lib/apiError.ts
var X = class extends Error {
	constructor(e, t) {
		super(e), zn(this, "code", void 0), zn(this, "status", void 0), this.name = "ApiError", this.code = t.code, this.status = t.status;
	}
}, Bn = {
	invalid: "errors.api.invalid",
	ai_disabled: "aiContent.errDisabled",
	ai_entity_off: "aiContent.errEntityOff",
	ai_no_key: "aiContent.errNoKey",
	ai_job_failed: "aiContent.generateFailed",
	ai_job: "aiContent.errJobNotFound",
	forbidden: "errors.api.forbidden",
	not_found: "errors.api.notFound",
	invalid_role: "errors.api.invalidRole",
	forbidden_role: "errors.api.forbiddenRole",
	invalid_nonce: "errors.api.invalidNonce",
	timeout: "errors.api.timeout",
	request_timeout: "errors.api.requestTimeout",
	gateway_timeout: "errors.api.gatewayTimeout",
	server_unavailable: "errors.api.serverUnavailable",
	ajax_unhandled: "errors.api.invalidResponse",
	empty_response: "errors.api.invalidResponse",
	empty_reply: "errors.api.emptyReply",
	transport: "errors.api.transport",
	network_offline: "errors.api.networkOffline",
	site_updating: "errors.api.siteUpdating",
	rest_cdn_blocked: "errors.api.restCdnBlocked",
	crm_unreachable: "errors.api.crmUnreachable",
	campaigns_disabled: "bots.campaigns.disabled",
	no_file: "bots.errors.noFile",
	read_fail: "bots.errors.readFail",
	invalid_name: "bots.errors.invalidName",
	media_plan: "bots.broadcast.mediaPlanHint",
	install_failed: "marketplace.installFailedGeneric",
	install_timeout: "marketplace.installTimedOutGeneric",
	install_worker_failed: "marketplace.installWorkerStuck",
	install_job_start_failed: "marketplace.installJobStartFailed",
	build_dev_only: "buildPipeline.devOnly"
};
function Vn(e) {
	let t = e.toLowerCase();
	return t.includes("curl error 28") || t.includes("timed out") || t.includes("did not respond in time") || t.includes("زمان") && t.includes("پاسخ");
}
function Hn(e) {
	let t = e.toLowerCase();
	return t.includes("curl error 52") || t.includes("empty reply") || t.includes("closed the connection without a response") || t.includes("پاسخ") && t.includes("خالی");
}
function Un(e, t) {
	return t.stuckWorker ? e("marketplace.installWorkerStuck") : t.step && t.code === "install_timeout" ? e("marketplace.installTimedOut", { step: e(Fn(t.step), { defaultValue: t.step }) }) : e("marketplace.installTimedOutGeneric");
}
function Wn(e, t) {
	let n = t;
	if (n?.code === "install_timeout" || n?.step && n?.message?.includes("timed out")) return Un(e, n);
	if (t instanceof X && t.code) {
		let n = Bn[t.code];
		if (n === "marketplace.installFailedGeneric") {
			let n = t.message?.trim();
			return n ? e("marketplace.installFailed", { message: n }) : e("marketplace.installFailedGeneric");
		}
		if (n) return e(n);
	}
	if (t && typeof t == "object" && "code" in t) {
		let n = Bn[String(t.code)];
		if (n) return e(n);
	}
	if (t instanceof Error && t.message) {
		let n = t.message.trim();
		return Vn(n) ? e("errors.api.requestTimeout") : Hn(n) ? e("errors.api.emptyReply") : /^(invalid|forbidden|not found)$/i.test(n) ? e("errors.api.generic") : n && !/^(ok|error|internal server error|bad gateway|service unavailable)$/i.test(n) ? n : e("errors.api.unknown");
	}
	return e("errors.api.generic");
}
function Z(e, t) {
	v.error(Wn(e, t));
}
//#endregion
//#region src/lib/queryClient.ts
var Gn = null;
function Kn() {
	return Gn;
}
//#endregion
//#region src/lib/authLost.ts
var qn = ["auth", "session"], Jn = new Set([
	"rest_cookie_invalid_nonce",
	"rest_not_logged_in",
	"invalid_nonce",
	"ajax_referer_failed",
	"-1"
]);
function Yn(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	if (t.status === 401) return !0;
	let n = typeof t.code == "string" ? t.code : "";
	if (Jn.has(n)) return !0;
	let r = typeof t.message == "string" ? t.message.toLowerCase() : "";
	return !!(r.includes("cookie nonce is invalid") || r.includes("rest_cookie_invalid_nonce") || t.status === 403 && (n === "-1" || r === "-1" || r.includes("are you sure you want to do this")));
}
function Xn(e) {
	let t = e ?? Kn();
	t && t.setQueryData(qn, { logged_in: !1 });
}
var Zn = new Set([
	"rest_cookie_invalid_nonce",
	"invalid_nonce",
	"ajax_referer_failed",
	"-1"
]);
function Qn(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	if (t.status === 401) return !1;
	let n = typeof t.code == "string" ? t.code : "";
	if (Zn.has(n)) return !0;
	let r = typeof t.message == "string" ? t.message.toLowerCase() : "";
	return r.includes("cookie nonce is invalid") || r.includes("rest_cookie_invalid_nonce") || r === "invalid nonce";
}
function $n(e) {
	Qn(e) || Yn(e) && Xn();
}
//#endregion
//#region src/lib/safeUrl.ts
function er(e) {
	try {
		let t = new URL(e, window.location.origin);
		if (t.protocol !== "https:" && t.protocol !== "http:") return !1;
		let n = t.hostname.toLowerCase(), r = (window.webinoDashboard?.allowedRemoteHosts ?? []).map((e) => e.toLowerCase());
		return window.location.hostname.toLowerCase() === n ? !0 : t.protocol === "http:" ? n === "localhost" || n === "127.0.0.1" || n.endsWith(".local") || n.endsWith(".test") : r.includes(n);
	} catch {
		return !1;
	}
}
//#endregion
//#region src/lib/api.ts
function tr() {
	return window.webinoDashboard;
}
var nr = 3e4;
function rr(e) {
	try {
		return new URL(e, window.location.origin).origin === window.location.origin;
	} catch {
		return !1;
	}
}
function ir(e) {
	let t = tr();
	if (!e.startsWith("http")) return t.restUrl + e.replace(/^\//, "");
	if (rr(e) || er(e)) return e;
	throw new X("Request blocked: URL not allowed", {
		code: "forbidden_url",
		status: 0
	});
}
function ar(e, t) {
	let n = new AbortController(), r = window.setTimeout(() => n.abort(), t), i = e.signal;
	return i && (i.aborted ? n.abort(i.reason) : i.addEventListener("abort", () => n.abort(i.reason), { once: !0 })), {
		signal: n.signal,
		clear: () => window.clearTimeout(r)
	};
}
function or(e) {
	let t = e.replace(/^\//, "").split("?")[0];
	return t === "bootstrap" ? "webino_dashboard_bootstrap" : t === "auth/session" ? "webino_dashboard_auth_session" : t === "dashboard/overview" ? "webino_dashboard_overview" : t === "dashboard/sms-panel" ? "webino_dashboard_sms_panel" : t === "license/remote-check" ? "webino_dashboard_license_remote_check" : t === "license/diagnostics" ? "webino_dashboard_license_diagnostics" : t === "license/remote-activate" ? "webino_dashboard_license_remote_activate" : t === "digikala/keys/generate" ? "webino_dashboard_digikala_keys_generate" : t === "digikala/keys" ? "webino_dashboard_digikala_keys" : t === "digikala/token/issue" ? "webino_dashboard_digikala_token_issue" : t === "digikala/auth/status" ? "webino_dashboard_digikala_auth_status" : t === "digikala/settings" ? "webino_dashboard_digikala_settings" : t === "digikala/products/mapped" ? "webino_dashboard_digikala_products_mapped" : t === "digikala/webhook/subscribe" ? "webino_dashboard_digikala_webhook_subscribe" : /^digikala\/products\/\d+\/map$/.test(t) ? "webino_dashboard_digikala_product_map" : /^digikala\/products\/\d+\/sync$/.test(t) ? "webino_dashboard_digikala_product_sync" : /^digikala\/products\/\d+\/maps$/.test(t) ? "webino_dashboard_digikala_product_maps" : /^digikala\/orders\/\d+\/cancel$/.test(t) ? "webino_dashboard_digikala_order_cancel" : /^digikala\/orders\/\d+\/sbs-status$/.test(t) ? "webino_dashboard_digikala_order_sbs" : t === "basalam/oauth/start" ? "webino_dashboard_basalam_oauth_start" : t === "basalam/oauth/complete" ? "webino_dashboard_basalam_oauth_complete" : t === "shop/products/lookup" || t.startsWith("shop/products") || t.startsWith("shop/reports") || t.startsWith("shop/product-categories") || t === "comments" || t.startsWith("comments/") ? "webino_dashboard_shop_rest" : (t.startsWith("bots/bale/") || t.startsWith("bots/telegram/") || t.startsWith("bots/parity/")) && !/^bots\/(bale|telegram)\/(webhook|health)(\/|$)/.test(t) ? "webino_dashboard_bots_rest" : /^(payments|torobpay|snapppay|digipay|zarinpal|bale-pay|wallet|c2c)(\/|$)/.test(t) ? "webino_dashboard_payments_rest" : t.startsWith("analytics/") && t !== "analytics/hit" ? "webino_dashboard_analytics_rest" : null;
}
function sr(e, t) {
	let n = e.toLowerCase();
	return n.includes("briefly unavailable for scheduled maintenance") || n.includes("site is undergoing maintenance") || n.includes("در حال به‌روزرسانی") || n.includes("maintenance") ? {
		message: "Site is updating",
		code: "site_updating"
	} : e.includes("Upstream Error") || t === 502 || t === 520 || t === 521 || t === 522 ? {
		message: "REST blocked by CDN/WAF — whitelist /wp-json/ or use admin-ajax",
		code: "rest_cdn_blocked"
	} : e.trim().startsWith("<") || e.includes("<!DOCTYPE") || e.includes("<html") ? {
		message: `Invalid JSON response (HTML, HTTP ${t || 0})`,
		code: "invalid_json"
	} : {
		message: "Invalid JSON response",
		code: "invalid_json"
	};
}
function cr(e, t) {
	let n = e.toLowerCase();
	return t === 504 || t === 524 || n.includes("gateway timeout") || n.includes("gateway time-out") || n.includes("timed out") || n.includes("timeout") ? {
		message: `Gateway timeout (HTTP ${t || 0})`,
		code: "gateway_timeout"
	} : t === 502 || t === 503 || t === 520 || t === 521 || t === 522 ? {
		message: `Server temporarily unavailable (HTTP ${t})`,
		code: "server_unavailable"
	} : e.includes("Upstream Error") || e.includes("Forbidden") || t === 403 ? {
		message: "admin-ajax blocked by CDN/WAF (Upstream Forbidden) — whitelist admin-ajax.php or retry",
		code: "rest_cdn_blocked"
	} : e.trim().startsWith("<") || e.includes("<!DOCTYPE") || e.includes("<html") ? {
		message: `Invalid AJAX response (HTML, HTTP ${t || 0})`,
		code: "invalid_json"
	} : {
		message: `Invalid AJAX response (HTTP ${t || 0})`,
		code: "invalid_json"
	};
}
async function lr(e, t, n = {}) {
	let r = or(e), i = tr();
	if (!r || !i.ajaxUrl) throw new X("AJAX fallback unavailable", {
		code: "no_ajax_fallback",
		status: 0
	});
	let a = new URLSearchParams();
	a.set("action", r), i.nonce && a.set("nonce", i.nonce);
	let o = e.replace(/^\//, "").split("?")[0], s = e.includes("?") ? e.slice(e.indexOf("?") + 1) : "";
	a.set("rest_path", o);
	let c = (n.method || "GET").toUpperCase();
	if (a.set("rest_method", c), s && a.set("rest_query", s), c !== "GET" && c !== "HEAD" && n.body != null) {
		let e = typeof n.body == "string" ? n.body : "";
		e && a.set("payload", e);
	}
	let { signal: l, clear: u } = ar({}, t);
	try {
		let e = await fetch(i.ajaxUrl, {
			method: "POST",
			credentials: "same-origin",
			headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
			body: a,
			signal: l
		}), t = await e.text(), n;
		try {
			n = JSON.parse(t);
		} catch {
			let n = cr(t, e.status);
			throw new X(n.message, {
				code: n.code,
				status: e.status
			});
		}
		if (!n.success) {
			let t = new X(typeof n.data?.message == "string" && n.data.message || n.message || "Request failed", {
				code: typeof n.data?.code == "string" && n.data.code || "ajax_fallback_failed",
				status: e.status
			});
			throw $n(t), t;
		}
		return n.data;
	} catch (e) {
		throw e instanceof X ? ($n(e), e) : e instanceof DOMException && e.name === "AbortError" ? new X("Request timed out", {
			code: "request_timeout",
			status: 0
		}) : e instanceof TypeError ? new X("Network unavailable", {
			code: "network_offline",
			status: 0
		}) : e;
	} finally {
		u();
	}
}
var ur = null;
function dr(e) {
	let t = tr();
	t && typeof e == "string" && e.length > 0 && (t.nonce = e);
}
function fr() {
	if (ur) return ur;
	let e = tr();
	if (!e?.ajaxUrl) return Promise.resolve(!1);
	let t = new URLSearchParams();
	return t.set("action", "webino_dashboard_auth_session"), ur = fetch(e.ajaxUrl, {
		method: "POST",
		credentials: "same-origin",
		headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
		body: t
	}).then((e) => e.json()).then((e) => {
		let t = !!(e?.success && e.data?.logged_in);
		return t && dr(e.data?.nonce), t && typeof e.data?.nonce == "string" && e.data.nonce.length > 0;
	}).catch(() => !1).finally(() => {
		window.setTimeout(() => {
			ur = null;
		}, 0);
	}), ur;
}
async function Q(e, t = {}, n = nr) {
	try {
		return await pr(e, t, n);
	} catch (r) {
		if (!Qn(r)) throw r;
		if (!await fr()) throw Xn(), r;
		let i = { ...t.headers };
		for (let e of Object.keys(i)) e.toLowerCase() === "x-wp-nonce" && delete i[e];
		return pr(e, {
			...t,
			headers: i
		}, n);
	}
}
async function pr(e, t = {}, n = nr) {
	if (or(e) && tr().ajaxUrl) return lr(e, n, t);
	let r = ir(e), i = tr(), a = { ...t.headers }, o = Object.keys(a).some((e) => e.toLowerCase() === "x-wp-nonce");
	i.nonce && !o && (a["X-WP-Nonce"] = i.nonce), !Object.keys(a).some((e) => e.toLowerCase() === "content-type") && typeof t.body == "string" && t.body.length > 0 && (a["Content-Type"] = "application/json");
	let { signal: s, clear: c } = ar(t, n);
	try {
		let e = await fetch(r, {
			...t,
			credentials: "same-origin",
			headers: a,
			signal: s
		}), n = await e.text(), i;
		try {
			i = JSON.parse(n);
		} catch {
			let t = sr(n, e.status);
			throw new X(t.message, {
				code: t.code,
				status: e.status
			});
		}
		if (!e.ok) {
			let t = i, n = new X(typeof t.message == "string" ? t.message : typeof t.error == "string" ? t.error : t.code || e.statusText, {
				code: t.code,
				status: e.status
			});
			throw $n(n), n;
		}
		return i;
	} catch (e) {
		throw e instanceof X ? ($n(e), e) : e instanceof DOMException && e.name === "AbortError" ? new X("Request timed out", {
			code: "request_timeout",
			status: 0
		}) : e instanceof TypeError ? new X("Network unavailable", {
			code: "network_offline",
			status: 0
		}) : e;
	} finally {
		c();
	}
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamHomePage.tsx
function mr() {
	let { t: r } = _(), i = n(), [a, o] = g(), [s, c] = f("90"), [u, d] = f(!1), [m, h] = f(""), [y, S] = f(""), [C, w] = f(""), [T, E] = f(""), D = t({
		queryKey: ["basalam", "status"],
		queryFn: () => Q("basalam/status"),
		refetchInterval: 15e3
	}), O = t({
		queryKey: ["basalam", "vendor"],
		queryFn: () => Q("basalam/vendor"),
		enabled: !!D.data?.connected
	});
	l(() => {
		let e = a.get("oauth");
		if (e === "error") {
			let e = a.get("reason");
			v.error(r(e === "vendor" ? "basalam.oauthVendorError" : "basalam.oauthError"));
			let t = new URLSearchParams(a);
			t.delete("oauth"), t.delete("reason"), o(t, { replace: !0 });
			return;
		}
		if (e === "connected" || e === "success") {
			i.invalidateQueries({ queryKey: ["basalam"] });
			let e = new URLSearchParams(a);
			e.delete("oauth"), o(e, { replace: !0 });
		}
	}, [
		a,
		i,
		o,
		r
	]), l(() => {
		let e = a.get("access_token"), t = a.get("oauth");
		if (!e || t !== "handoff" && !a.get("webino_sig")) return;
		let n = !1;
		return (async () => {
			try {
				if (await Q("basalam/oauth/complete", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ callback_url: window.location.href })
				}), n) return;
				v.success(r("basalam.oauthConnected")), await i.invalidateQueries({ queryKey: ["basalam"] });
				let e = a.get("return_url"), t = [
					"access_token",
					"refresh_token",
					"expires_in",
					"vendor_id",
					"is_vendor",
					"webino_sig",
					"webino_ts",
					"webino_hk",
					"oauth",
					"return_url",
					"page",
					"reason"
				];
				if (e) try {
					let t = new URL(e, window.location.origin);
					if (t.origin === window.location.origin) {
						window.location.replace(t.toString());
						return;
					}
				} catch {}
				let s = new URLSearchParams(a);
				for (let e of t) s.delete(e);
				o(s, { replace: !0 });
			} catch (e) {
				n || Z(r, e);
			}
		})(), () => {
			n = !0;
		};
	}, []);
	let k = e({
		mutationFn: () => {
			let e = `${window.location.origin}${window.location.pathname}`;
			return Q("basalam/oauth/start", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ return_url: e })
			});
		},
		onSuccess: (e) => {
			if (e.url) {
				window.location.href = e.url;
				return;
			}
			v.error(r("basalam.oauthMissingUrl"));
		},
		onError: (e) => Z(r, e)
	}), ee = e({
		mutationFn: (e) => Q("basalam/oauth/complete", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ callback_url: e })
		}),
		onSuccess: async () => {
			v.success(r("basalam.oauthConnected")), h(""), await i.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	}), A = e({
		mutationFn: () => Q("basalam/oauth/manual", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				access_token: y.trim(),
				refresh_token: C.trim(),
				vendor_id: T.trim() || void 0
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.oauthConnected")), S(""), w(""), E(""), await i.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	}), j = e({
		mutationFn: () => Q("basalam/oauth/disconnect", { method: "POST" }),
		onSuccess: async () => {
			v.success(r("basalam.disconnected")), await i.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	}), M = e({
		mutationFn: () => Q("basalam/webhook/setup", { method: "POST" }),
		onSuccess: async () => {
			v.success(r("basalam.webhookConfigured")), await i.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	}), te = e({
		mutationFn: () => Q("basalam/sync/orders/pull", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ days: Number(s) || 90 })
		}),
		onSuccess: async () => {
			v.success(r("basalam.ordersPullQueued", { days: s })), await i.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	}), N = e({
		mutationFn: () => Q("basalam/sync/products/sync-now", { method: "POST" }),
		onSuccess: () => v.success(r("basalam.productsSyncQueued")),
		onError: (e) => Z(r, e)
	}), P = D.data, F = !!P?.connected, ne = O.data?.vendor?.title || (P?.vendor_title ? String(P.vendor_title) : "") || (P?.vendor_id ? r("basalam.boothNamed", { id: String(P.vendor_id) }) : "");
	return /* @__PURE__ */ x(On, {
		title: r("basalam.title"),
		description: r("basalam.subtitle"),
		children: [/* @__PURE__ */ b(Dn, {}), /* @__PURE__ */ x("div", {
			className: "grid max-w-3xl gap-4",
			children: [
				/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.connection") }) }), /* @__PURE__ */ x(J, {
					className: "space-y-4",
					children: [/* @__PURE__ */ x("p", {
						className: "text-sm",
						children: [F ? /* @__PURE__ */ b("span", {
							className: "text-emerald-700 dark:text-emerald-400",
							children: r("basalam.connected")
						}) : /* @__PURE__ */ b("span", { children: r("basalam.notConnected") }), F && ne ? /* @__PURE__ */ x("span", {
							className: "text-muted-foreground",
							children: [" — ", ne]
						}) : null]
					}), /* @__PURE__ */ b("div", {
						className: "flex flex-wrap gap-2",
						children: F ? /* @__PURE__ */ b(W, {
							variant: "outline",
							onClick: () => j.mutate(),
							disabled: j.isPending,
							children: r("basalam.disconnect")
						}) : /* @__PURE__ */ b(W, {
							onClick: () => k.mutate(),
							disabled: k.isPending,
							children: r("basalam.connectOAuth")
						})
					})]
				})] }),
				F ? /* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.operations") }) }), /* @__PURE__ */ x(J, {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ x("div", {
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ b("label", {
								htmlFor: "basalam-pull-days",
								className: "text-muted-foreground text-xs font-medium",
								children: r("basalam.pullOrdersDays")
							}), /* @__PURE__ */ x("select", {
								id: "basalam-pull-days",
								className: "border-input bg-background h-9 min-w-[9rem] rounded-md border px-3 text-sm",
								value: s,
								onChange: (e) => c(e.target.value),
								children: [
									/* @__PURE__ */ b("option", {
										value: "7",
										children: r("basalam.pullDays.7")
									}),
									/* @__PURE__ */ b("option", {
										value: "30",
										children: r("basalam.pullDays.30")
									}),
									/* @__PURE__ */ b("option", {
										value: "90",
										children: r("basalam.pullDays.90")
									}),
									/* @__PURE__ */ b("option", {
										value: "180",
										children: r("basalam.pullDays.180")
									}),
									/* @__PURE__ */ b("option", {
										value: "365",
										children: r("basalam.pullDays.365")
									})
								]
							})]
						}),
						/* @__PURE__ */ b(W, {
							onClick: () => te.mutate(),
							disabled: te.isPending,
							children: r("basalam.pullOrders")
						}),
						/* @__PURE__ */ b(W, {
							variant: "secondary",
							onClick: () => N.mutate(),
							disabled: N.isPending,
							children: r("basalam.syncProductsNow")
						}),
						/* @__PURE__ */ b(W, {
							variant: "secondary",
							onClick: () => M.mutate(),
							disabled: M.isPending,
							children: r("basalam.setupWebhook")
						}),
						/* @__PURE__ */ b(W, {
							asChild: !0,
							variant: "outline",
							children: /* @__PURE__ */ b(p, {
								to: "/settings/shop/basalam/products",
								children: r("basalam.nav.products")
							})
						}),
						/* @__PURE__ */ b(W, {
							asChild: !0,
							variant: "outline",
							children: /* @__PURE__ */ b(p, {
								to: "/settings/shop/pricing/marketplaces",
								children: r("basalam.openPricing")
							})
						}),
						/* @__PURE__ */ b(W, {
							asChild: !0,
							variant: "outline",
							children: /* @__PURE__ */ b(p, {
								to: "/settings/shop/basalam/settings",
								children: r("basalam.nav.settings")
							})
						})
					]
				})] }) : null,
				/* @__PURE__ */ b(jn, {
					open: u,
					onOpenChange: d,
					children: /* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
						className: "pb-3",
						children: /* @__PURE__ */ b(Mn, {
							asChild: !0,
							children: /* @__PURE__ */ x("button", {
								type: "button",
								className: "flex w-full items-center justify-between text-start",
								children: [/* @__PURE__ */ b(q, {
									className: "text-base",
									children: r("basalam.advanced")
								}), /* @__PURE__ */ b(R, { className: `size-4 transition-transform ${u ? "rotate-180" : ""}` })]
							})
						})
					}), /* @__PURE__ */ b(Nn, { children: /* @__PURE__ */ x(J, {
						className: "space-y-5 border-t pt-4",
						children: [
							/* @__PURE__ */ x("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ b("p", {
										className: "text-sm font-medium",
										children: r("basalam.oauthPasteTitle")
									}),
									/* @__PURE__ */ b(Pn, {
										value: m,
										onChange: (e) => h(e.target.value),
										placeholder: r("basalam.oauthPastePlaceholder"),
										rows: 2
									}),
									/* @__PURE__ */ b(W, {
										size: "sm",
										variant: "secondary",
										disabled: ee.isPending || !m.trim(),
										onClick: () => ee.mutate(m.trim()),
										children: r("basalam.oauthPasteSave")
									})
								]
							}),
							/* @__PURE__ */ x("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ b("p", {
										className: "text-sm font-medium",
										children: r("basalam.manualTokenTitle")
									}),
									/* @__PURE__ */ b(Y, {
										value: y,
										onChange: (e) => S(e.target.value),
										placeholder: r("basalam.fieldAccess")
									}),
									/* @__PURE__ */ b(Y, {
										value: C,
										onChange: (e) => w(e.target.value),
										placeholder: r("basalam.fieldRefresh")
									}),
									/* @__PURE__ */ b(Y, {
										value: T,
										onChange: (e) => E(e.target.value),
										placeholder: r("basalam.fieldVendorOptional")
									}),
									/* @__PURE__ */ b(W, {
										size: "sm",
										variant: "secondary",
										disabled: A.isPending || !y.trim(),
										onClick: () => A.mutate(),
										children: r("basalam.manualTokenSave")
									})
								]
							}),
							P?.webhook_url ? /* @__PURE__ */ x("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ b("p", {
										className: "text-sm font-medium",
										children: r("basalam.webhook")
									}),
									/* @__PURE__ */ b("code", {
										className: "bg-muted block overflow-x-auto rounded-md p-2 text-xs",
										children: P.webhook_url
									}),
									/* @__PURE__ */ b("p", {
										className: "text-muted-foreground text-xs",
										children: P.webhook_id ? r("basalam.webhookConfigured") : r("basalam.webhookPending")
									})
								]
							}) : null
						]
					}) })] })
				})
			]
		})]
	});
}
//#endregion
//#region node_modules/dayjs/dayjs.min.js
var hr = /* @__PURE__ */ k(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs = r();
	})(e, (function() {
		var e = 1e3, t = 6e4, n = 36e5, r = "millisecond", i = "second", a = "minute", o = "hour", s = "day", c = "week", l = "month", u = "quarter", d = "year", f = "date", p = "Invalid Date", m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, h = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, g = {
			name: "en",
			weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
			months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
			ordinal: function(e) {
				var t = [
					"th",
					"st",
					"nd",
					"rd"
				], n = e % 100;
				return "[" + e + (t[(n - 20) % 10] || t[n] || t[0]) + "]";
			}
		}, _ = function(e, t, n) {
			var r = String(e);
			return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
		}, v = {
			s: _,
			z: function(e) {
				var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
				return (t <= 0 ? "+" : "-") + _(r, 2, "0") + ":" + _(i, 2, "0");
			},
			m: function e(t, n) {
				if (t.date() < n.date()) return -e(n, t);
				var r = 12 * (n.year() - t.year()) + (n.month() - t.month()), i = t.clone().add(r, l), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), l);
				return +(-(r + (n - i) / (a ? i - o : o - i)) || 0);
			},
			a: function(e) {
				return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
			},
			p: function(e) {
				return {
					M: l,
					y: d,
					w: c,
					d: s,
					D: f,
					h: o,
					m: a,
					s: i,
					ms: r,
					Q: u
				}[e] || String(e || "").toLowerCase().replace(/s$/, "");
			},
			u: function(e) {
				return e === void 0;
			}
		}, y = "en", b = {};
		b[y] = g;
		var x = "$isDayjsObject", S = function(e) {
			return e instanceof E || !(!e || !e[x]);
		}, C = function e(t, n, r) {
			var i;
			if (!t) return y;
			if (typeof t == "string") {
				var a = t.toLowerCase();
				b[a] && (i = a), n && (b[a] = n, i = a);
				var o = t.split("-");
				if (!i && o.length > 1) return e(o[0]);
			} else {
				var s = t.name;
				b[s] = t, i = s;
			}
			return !r && i && (y = i), i || !r && y;
		}, w = function(e, t) {
			if (S(e)) return e.clone();
			var n = typeof t == "object" ? t : {};
			return n.date = e, n.args = arguments, new E(n);
		}, T = v;
		T.l = C, T.i = S, T.w = function(e, t) {
			return w(e, {
				locale: t.$L,
				utc: t.$u,
				x: t.$x,
				$offset: t.$offset
			});
		};
		var E = function() {
			function g(e) {
				this.$L = C(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[x] = !0;
			}
			var _ = g.prototype;
			return _.parse = function(e) {
				this.$d = function(e) {
					var t = e.date, n = e.utc;
					if (t === null) return /* @__PURE__ */ new Date(NaN);
					if (T.u(t)) return /* @__PURE__ */ new Date();
					if (t instanceof Date) return new Date(t);
					if (typeof t == "string" && !/Z$/i.test(t)) {
						var r = t.match(m);
						if (r) {
							var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
						}
					}
					return new Date(t);
				}(e), this.init();
			}, _.init = function() {
				var e = this.$d;
				this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
			}, _.$utils = function() {
				return T;
			}, _.isValid = function() {
				return this.$d.toString() !== p;
			}, _.isSame = function(e, t) {
				var n = w(e);
				return this.startOf(t) <= n && n <= this.endOf(t);
			}, _.isAfter = function(e, t) {
				return w(e) < this.startOf(t);
			}, _.isBefore = function(e, t) {
				return this.endOf(t) < w(e);
			}, _.$g = function(e, t, n) {
				return T.u(e) ? this[t] : this.set(n, e);
			}, _.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, _.valueOf = function() {
				return this.$d.getTime();
			}, _.startOf = function(e, t) {
				var n = this, r = !!T.u(t) || t, u = T.p(e), p = function(e, t) {
					var i = T.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
					return r ? i : i.endOf(s);
				}, m = function(e, t) {
					return T.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
						0,
						0,
						0,
						0
					] : [
						23,
						59,
						59,
						999
					]).slice(t)), n);
				}, h = this.$W, g = this.$M, _ = this.$D, v = "set" + (this.$u ? "UTC" : "");
				switch (u) {
					case d: return r ? p(1, 0) : p(31, 11);
					case l: return r ? p(1, g) : p(0, g + 1);
					case c:
						var y = this.$locale().weekStart || 0, b = (h < y ? h + 7 : h) - y;
						return p(r ? _ - b : _ + (6 - b), g);
					case s:
					case f: return m(v + "Hours", 0);
					case o: return m(v + "Minutes", 1);
					case a: return m(v + "Seconds", 2);
					case i: return m(v + "Milliseconds", 3);
					default: return this.clone();
				}
			}, _.endOf = function(e) {
				return this.startOf(e, !1);
			}, _.$set = function(e, t) {
				var n, c = T.p(e), u = "set" + (this.$u ? "UTC" : ""), p = (n = {}, n[s] = u + "Date", n[f] = u + "Date", n[l] = u + "Month", n[d] = u + "FullYear", n[o] = u + "Hours", n[a] = u + "Minutes", n[i] = u + "Seconds", n[r] = u + "Milliseconds", n)[c], m = c === s ? this.$D + (t - this.$W) : t;
				if (c === l || c === d) {
					var h = this.clone().set(f, 1);
					h.$d[p](m), h.init(), this.$d = h.set(f, Math.min(this.$D, h.daysInMonth())).$d;
				} else p && this.$d[p](m);
				return this.init(), this;
			}, _.set = function(e, t) {
				return this.clone().$set(e, t);
			}, _.get = function(e) {
				return this[T.p(e)]();
			}, _.add = function(r, u) {
				var f, p = this;
				r = Number(r);
				var m = T.p(u), h = function(e) {
					var t = w(p);
					return T.w(t.date(t.date() + Math.round(e * r)), p);
				};
				if (m === l) return this.set(l, this.$M + r);
				if (m === d) return this.set(d, this.$y + r);
				if (m === s) return h(1);
				if (m === c) return h(7);
				var g = (f = {}, f[a] = t, f[o] = n, f[i] = e, f)[m] || 1, _ = this.$d.getTime() + r * g;
				return T.w(_, this);
			}, _.subtract = function(e, t) {
				return this.add(-1 * e, t);
			}, _.format = function(e) {
				var t = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || p;
				var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = T.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
					return e && (e[n] || e(t, r)) || i[n].slice(0, a);
				}, f = function(e) {
					return T.s(a % 12 || 12, e, "0");
				}, m = u || function(e, t, n) {
					var r = e < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(h, (function(e, r) {
					return r || function(e) {
						switch (e) {
							case "YY": return String(t.$y).slice(-2);
							case "YYYY": return T.s(t.$y, 4, "0");
							case "M": return s + 1;
							case "MM": return T.s(s + 1, 2, "0");
							case "MMM": return d(n.monthsShort, s, l, 3);
							case "MMMM": return d(l, s);
							case "D": return t.$D;
							case "DD": return T.s(t.$D, 2, "0");
							case "d": return String(t.$W);
							case "dd": return d(n.weekdaysMin, t.$W, c, 2);
							case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
							case "dddd": return c[t.$W];
							case "H": return String(a);
							case "HH": return T.s(a, 2, "0");
							case "h": return f(1);
							case "hh": return f(2);
							case "a": return m(a, o, !0);
							case "A": return m(a, o, !1);
							case "m": return String(o);
							case "mm": return T.s(o, 2, "0");
							case "s": return String(t.$s);
							case "ss": return T.s(t.$s, 2, "0");
							case "SSS": return T.s(t.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(e) || i.replace(":", "");
				}));
			}, _.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, _.diff = function(r, f, p) {
				var m, h = this, g = T.p(f), _ = w(r), v = (_.utcOffset() - this.utcOffset()) * t, y = this - _, b = function() {
					return T.m(h, _);
				};
				switch (g) {
					case d:
						m = b() / 12;
						break;
					case l:
						m = b();
						break;
					case u:
						m = b() / 3;
						break;
					case c:
						m = (y - v) / 6048e5;
						break;
					case s:
						m = (y - v) / 864e5;
						break;
					case o:
						m = y / n;
						break;
					case a:
						m = y / t;
						break;
					case i:
						m = y / e;
						break;
					default: m = y;
				}
				return p ? m : T.a(m);
			}, _.daysInMonth = function() {
				return this.endOf(l).$D;
			}, _.$locale = function() {
				return b[this.$L];
			}, _.locale = function(e, t) {
				if (!e) return this.$L;
				var n = this.clone(), r = C(e, t, !0);
				return r && (n.$L = r), n;
			}, _.clone = function() {
				return T.w(this.$d, this);
			}, _.toDate = function() {
				return new Date(this.valueOf());
			}, _.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, _.toISOString = function() {
				return this.$d.toISOString();
			}, _.toString = function() {
				return this.$d.toUTCString();
			}, g;
		}(), D = E.prototype;
		return w.prototype = D, [
			["$ms", r],
			["$s", i],
			["$m", a],
			["$H", o],
			["$W", s],
			["$M", l],
			["$y", d],
			["$D", f]
		].forEach((function(e) {
			D[e[1]] = function(t) {
				return this.$g(t, e[0], e[1]);
			};
		})), w.extend = function(e, t) {
			return e.$i || (e(t, E, w), e.$i = !0), w;
		}, w.locale = C, w.isDayjs = S, w.unix = function(e) {
			return w(1e3 * e);
		}, w.en = b[y], w.Ls = b, w.p = {}, w;
	}));
})), gr = /* @__PURE__ */ k(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r(hr()) : typeof define == "function" && define.amd ? define(["dayjs"], r) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs_locale_fa = r(n.dayjs);
	})(e, (function(e) {
		function t(e) {
			return e && typeof e == "object" && "default" in e ? e : { default: e };
		}
		var n = t(e), r = {
			name: "fa",
			weekdays: "یک‌شنبه_دوشنبه_سه‌شنبه_چهارشنبه_پنج‌شنبه_جمعه_شنبه".split("_"),
			weekdaysShort: "یک‌شنبه_دوشنبه_سه‌شنبه_چهارشنبه_پنج‌شنبه_جمعه_شنبه".split("_"),
			weekdaysMin: "ی_د_س_چ_پ_ج_ش".split("_"),
			weekStart: 6,
			months: "ژانویه_فوریه_مارس_آوریل_مه_ژوئن_ژوئیه_اوت_سپتامبر_اکتبر_نوامبر_دسامبر".split("_"),
			monthsShort: "ژانویه_فوریه_مارس_آوریل_مه_ژوئن_ژوئیه_اوت_سپتامبر_اکتبر_نوامبر_دسامبر".split("_"),
			ordinal: function(e) {
				return e;
			},
			formats: {
				LT: "HH:mm",
				LTS: "HH:mm:ss",
				L: "DD/MM/YYYY",
				LL: "D MMMM YYYY",
				LLL: "D MMMM YYYY HH:mm",
				LLLL: "dddd, D MMMM YYYY HH:mm"
			},
			relativeTime: {
				future: "در %s",
				past: "%s پیش",
				s: "چند ثانیه",
				m: "یک دقیقه",
				mm: "%d دقیقه",
				h: "یک ساعت",
				hh: "%d ساعت",
				d: "یک روز",
				dd: "%d روز",
				M: "یک ماه",
				MM: "%d ماه",
				y: "یک سال",
				yy: "%d سال"
			}
		};
		return n.default.locale(r, null, !0), r;
	}));
})), _r = /* @__PURE__ */ k(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs_plugin_relativeTime = r();
	})(e, (function() {
		return function(e, t, n) {
			e = e || {};
			var r = t.prototype, i = {
				future: "in %s",
				past: "%s ago",
				s: "a few seconds",
				m: "a minute",
				mm: "%d minutes",
				h: "an hour",
				hh: "%d hours",
				d: "a day",
				dd: "%d days",
				M: "a month",
				MM: "%d months",
				y: "a year",
				yy: "%d years"
			};
			function a(e, t, n, i) {
				return r.fromToBase(e, t, n, i);
			}
			n.en.relativeTime = i, r.fromToBase = function(t, r, a, o, s) {
				for (var c, l, u, d = a.$locale().relativeTime || i, f = e.thresholds || [
					{
						l: "s",
						r: 44,
						d: "second"
					},
					{
						l: "m",
						r: 89
					},
					{
						l: "mm",
						r: 44,
						d: "minute"
					},
					{
						l: "h",
						r: 89
					},
					{
						l: "hh",
						r: 21,
						d: "hour"
					},
					{
						l: "d",
						r: 35
					},
					{
						l: "dd",
						r: 25,
						d: "day"
					},
					{
						l: "M",
						r: 45
					},
					{
						l: "MM",
						r: 10,
						d: "month"
					},
					{
						l: "y",
						r: 17
					},
					{
						l: "yy",
						d: "year"
					}
				], p = f.length, m = 0; m < p; m += 1) {
					var h = f[m];
					h.d && (c = o ? n(t).diff(a, h.d, !0) : a.diff(t, h.d, !0));
					var g = (e.rounding || Math.round)(Math.abs(c));
					if (u = c > 0, g <= h.r || !h.r) {
						g <= 1 && m > 0 && (h = f[m - 1]);
						var _ = d[h.l];
						s && (g = s("" + g)), l = typeof _ == "string" ? _.replace("%d", g) : _(g, r, h.l, u);
						break;
					}
				}
				if (r) return l;
				var v = u ? d.future : d.past;
				return typeof v == "function" ? v(l) : v.replace("%s", l);
			}, r.to = function(e, t) {
				return a(e, t, this, !0);
			}, r.from = function(e, t) {
				return a(e, t, this);
			};
			var o = function(e) {
				return e.$u ? n.utc() : n();
			};
			r.toNow = function(e) {
				return this.to(o(this), e);
			}, r.fromNow = function(e) {
				return this.from(o(this), e);
			};
		};
	}));
})), vr = /* @__PURE__ */ A(hr(), 1), yr = /* @__PURE__ */ A(_r(), 1), br = /* @__PURE__ */ A(gr(), 1);
function xr(e, t, n) {
	let r = $((e + $(t - 8, 6) + 100100) * 1461, 4) + $(153 * wr(t + 9, 12) + 2, 5) + n - 34840408;
	return r = r - $($(e + 100100 + $(t - 8, 6), 100) * 3, 4) + 752, r;
}
var Sr = [
	-61,
	9,
	38,
	199,
	426,
	686,
	756,
	818,
	1111,
	1181,
	1210,
	1635,
	2060,
	2097,
	2192,
	2262,
	2324,
	2394,
	2456,
	3178
], Cr = Math.floor;
function wr(e, t) {
	return e - ~~(e / t) * t;
}
function $(e, t) {
	return ~~(e / t);
}
function Tr(e, t) {
	let n = Sr.length, r = e + 621, i = -14, a = Sr[0], o, s, c, l;
	if (e < a || e >= Sr[n - 1]) throw Error(`Invalid Jalaali year ${e}`);
	for (let t = 1; t < n && (o = Sr[t], s = o - a, !(e < o)); t += 1) i = i + $(s, 33) * 8 + $(wr(s, 33), 4), a = o;
	l = e - a, i = i + $(l, 33) * 8 + $(wr(l, 33) + 3, 4), wr(s, 33) === 4 && s - l === 4 && (i += 1);
	let u = $(r, 4) - $(($(r, 100) + 1) * 3, 4) - 150, d = 20 + i - u;
	return t ? {
		gy: r,
		march: d
	} : (s - l < 6 && (l = l - s + $(s + 4, 33) * 33), c = wr(wr(l + 1, 33) - 1, 4), c === -1 && (c = 4), {
		leap: c,
		gy: r,
		march: d
	});
}
function Er(e, t, n) {
	let r = Tr(e, !0);
	return xr(r.gy, 3, r.march) + (t - 1) * 31 - $(t, 7) * (t - 7) + n - 1;
}
function Dr(e) {
	let t = 4 * e + 139361631;
	t = t + $($(4 * e + 183187720, 146097) * 3, 4) * 4 - 3908;
	let n = $(wr(t, 1461), 4) * 5 + 308, r = $(wr(n, 153), 5) + 1, i = wr($(n, 153), 12) + 1;
	return [
		$(t, 1461) - 100100 + $(8 - i, 6),
		i,
		r
	];
}
function Or(e, t, n) {
	return Dr(Er(e, t, n));
}
function kr(e, t, n) {
	let r = {
		year: e,
		month: t,
		day: n
	}, i = [
		0,
		31,
		59,
		90,
		120,
		151,
		181,
		212,
		243,
		273,
		304,
		334
	], a;
	e <= 1600 ? (e -= 621, r.year = 0) : (e -= 1600, r.year = 979);
	let o = e > 2 ? e + 1 : e;
	return a = Cr((o + 3) / 4) + 365 * e - Cr((o + 99) / 100) - 80 + i[t - 1] + Cr((o + 399) / 400) + n, r.year += 33 * Cr(a / 12053), a %= 12053, r.year += 4 * Cr(a / 1461), a %= 1461, a > 365 && (r.year += Cr((a - 1) / 365), a = (a - 1) % 365), r.month = a < 186 ? 1 + Cr(a / 31) : 7 + Cr((a - 186) / 30), r.day = 1 + (a < 186 ? a % 31 : (a - 186) % 30), [
		r.year,
		r.month,
		r.day
	];
}
var Ar = {
	J: (e, t, n) => kr(e, t, n),
	G: (e, t, n) => Or(e, t, n)
}, jr = /^(\d{4})[-/]?(\d{1,2})[-/]?(\d{0,2})(.*)$/, Mr = /\[.*?\]|jY{2,4}|jM{1,4}|jD{1,2}|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, Nr = "date", Pr = "day", Fr = "month", Ir = "year", Lr = "week", Rr = "YYYY-MM-DDTHH:mm:ssZ", zr = { jmonths: "فروردین_اردیبهشت_خرداد_تیر_مرداد_شهریور_مهر_آبان_آذر_دی_بهمن_اسفند".split("_") }, Br = (e, t, n) => {
	let r = t.prototype, i = r.$utils(), a = (e) => e.$C === "jalali", o = i.prettyUnit || i.p, s = i.isUndefined || i.u, c = i.padStart || i.s, l = i.monthDiff || i.m, u = i.absFloor || i.a, d = (e) => function(...t) {
		let n = e.bind(this)(...t);
		return n.$C = this.$C, n.isJalali() && n.InitJalali(), n;
	};
	r.startOf = d(r.startOf), r.endOf = d(r.endOf), r.add = d(r.add), r.subtract = d(r.subtract), r.set = d(r.set);
	let f = r.parse, p = r.init, m = r.startOf, h = r.$set, g = r.add, _ = r.format, v = r.diff, y = r.year, b = r.month, x = r.date, S = r.daysInMonth, C = r.toArray;
	n.$C = "gregory", n.$fdow = 6, n.calendar = function(e) {
		return n.$C = e, n;
	}, r.calendar = function(e) {
		let t = this.clone();
		return t.$C = e, t.isJalali() && t.InitJalali(), t;
	}, r.isJalali = function() {
		return a(this);
	}, n.en.jmonths = "Farvardin_Ordibehesht_Khordaad_Tir_Mordaad_Shahrivar_Mehr_Aabaan_Aazar_Dey_Bahman_Esfand".split("_"), n.locale("fa", {
		...br.default,
		...zr
	}, !0);
	let w = function(e, t) {
		return n(e, {
			locale: t.$L,
			utc: t.$u,
			calendar: t.$C
		});
	};
	r.init = function(e = {}) {
		p.bind(this)(e), this.isJalali() && this.InitJalali();
	}, r.parse = function(e) {
		if (this.$C = e.calendar || this.$C || n.$C, e.jalali && typeof e.date == "string" && /.*[^Z]$/i.test(e.date)) {
			let t = e.date.match(jr);
			if (t) {
				let [n, r, i] = Ar.G(Number.parseInt(t[1], 10), Number.parseInt(t[2], 10), Number.parseInt(t[3] || 1, 10));
				e.date = `${n}-${r}-${i}${t[4] || ""}`;
			}
		}
		return f.bind(this)(e);
	}, r.InitJalali = function() {
		let [e, t, n] = Ar.J(this.$y, this.$M + 1, this.$D);
		this.$jy = e, this.$jM = t - 1, this.$jD = n;
	}, r.startOf = function(e, t) {
		if (!a(this)) return m.bind(this)(e, t);
		let r = s(t) ? !0 : t, i = o(e), c = (e, t, n = this.$jy) => {
			let [i, a, o] = Ar.G(n, t + 1, e), s = w(new Date(i, a - 1, o), this);
			return (r ? s : s.endOf(Pr)).$set("hour", 1);
		}, l = (this.$W + (7 - n.$fdow)) % 7;
		switch (i) {
			case Ir: return r ? c(1, 0) : c(0, 0, this.$jy + 1);
			case Fr: return r ? c(1, this.$jM) : c(0, (this.$jM + 1) % 12, this.$jy + Math.floor((this.$jM + 1) / 12));
			case Lr: return c(r ? this.$jD - l : this.$jD + (6 - l), this.$jM);
			default: return m.bind(this)(e, t);
		}
	}, r.$set = function(e, t) {
		if (!a(this)) return h.bind(this)(e, t);
		let n = o(e), r = (e, t, n = this.$jy) => {
			let [r, i, a] = Ar.G(n, t + 1, e);
			return this.$d.setFullYear(r), this.$d.setMonth(i - 1), this.$d.setDate(a), this;
		};
		switch (n) {
			case Nr:
			case Pr:
				r(t, this.$jM);
				break;
			case Fr:
				r(this.$jD, t);
				break;
			case Ir:
				r(this.$jD, this.$jM, t);
				break;
			default: return h.bind(this)(e, t);
		}
		return this.init(), this;
	}, r.add = function(e, t) {
		if (!a(this)) return g.bind(this)(e, t);
		e = Number(e);
		let n = t && (t.length === 1 || t === "ms") ? t : o(t), r = (t, n) => {
			let r = this.set(Nr, 1).set(t, n + e);
			return r.set(Nr, Math.min(this.$jD, r.daysInMonth()));
		};
		if (["M", Fr].includes(n)) {
			let t = this.$jM + e, n = t < 0 ? -Math.ceil(-t / 12) : Math.floor(t / 12), r = this.$jD, i = this.set(Pr, 1).add(n, Ir).set(Fr, t - n * 12);
			return i.set(Pr, Math.min(i.daysInMonth(), r));
		}
		if (["y", Ir].includes(n)) return r(Ir, this.$jy);
		if (["d", Pr].includes(n)) {
			let t = new Date(this.$d);
			return t.setDate(t.getDate() + e), w(t, this);
		}
		if (["w", Lr].includes(n)) {
			let t = new Date(this.$d);
			return t.setDate(t.getDate() + e * 7), w(t, this);
		}
		return g.bind(this)(e, t);
	}, r.format = function(e, t) {
		if (!a(this)) return _.bind(this)(e, t);
		let n = e || Rr, { jmonths: r } = t || this.$locale();
		return n.replace(Mr, (e) => {
			if (e.includes("[")) return e.replace(/\[|\]/g, "");
			switch (e) {
				case "YY": return String(this.$jy).slice(-2);
				case "YYYY": return String(this.$jy);
				case "M": return String(this.$jM + 1);
				case "MM": return c(this.$jM + 1, 2, "0");
				case "MMM": return r[this.$jM].slice(0, 3);
				case "MMMM": return r[this.$jM];
				case "D": return String(this.$jD);
				case "DD": return c(this.$jD, 2, "0");
				default: return _.bind(this)(e, t);
			}
		});
	}, r.diff = function(e, t, r) {
		if (!a(this)) return v.bind(this)(e, t, r);
		let i = o(t), s = n(e), c = l(this, s);
		switch (i) {
			case Ir:
				c /= 12;
				break;
			case Fr: break;
			default: return v.bind(this)(e, t, r);
		}
		return r ? c : u(c);
	}, r.$g = function(e, t, n) {
		return s(e) ? this[t] : this.set(n, e);
	}, r.year = function(e) {
		return a(this) ? this.$g(e, "$jy", Ir) : y.bind(this)(e);
	}, r.month = function(e) {
		return a(this) ? this.$g(e, "$jM", Fr) : b.bind(this)(e);
	}, r.date = function(e) {
		return a(this) ? this.$g(e, "$jD", Pr) : x.bind(this)(e);
	}, r.daysInMonth = function() {
		return a(this) ? this.endOf(Fr).$jD : S.bind(this)();
	}, C && (r.toArray = function() {
		return a(this) ? [
			this.$jy,
			this.$jM,
			this.$jD,
			this.$H,
			this.$m,
			this.$s,
			this.$ms
		] : C.bind(this)();
	}), r.clone = function() {
		return w(this.toDate(), this);
	};
};
function Vr(e) {
	return e.toLowerCase().startsWith("fa");
}
function Hr(e) {
	return e.replace(/\d/g, (e) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(e, 10)] ?? e);
}
vr.default.extend(Br), vr.default.extend(yr.default);
function Ur(e) {
	if (e == null || e === "") return !0;
	if (typeof e == "number") return !Number.isFinite(e) || e <= 0;
	if (typeof e == "string") {
		let t = e.trim();
		if (!t || t === "0" || t === "null" || t === "undefined") return !0;
		if (/^\d+$/.test(t)) return Number(t) <= 0;
	}
	return !1;
}
function Wr(...e) {
	for (let t of e) if (!Ur(t)) {
		if (typeof t == "number") return t;
		if (typeof t == "string") {
			let e = t.trim();
			return /^\d+$/.test(e) ? Number(e) : e;
		}
	}
}
function Gr(e) {
	if (typeof e == "number") return vr.default.unix(e);
	let t = String(e).trim();
	return /^\d+$/.test(t) ? vr.default.unix(Number(t)) : (0, vr.default)(t);
}
function Kr(e, t, n = "—") {
	if (Ur(e)) return n;
	let r = Gr(e);
	if (!r.isValid()) return n;
	if (Vr(t)) {
		let e = S.t("date.timeSeparator");
		return Hr(r.calendar("jalali").locale("fa").format(`D MMMM YYYY${e}HH:mm`));
	}
	return r.locale("en").format("YYYY-MM-DD HH:mm");
}
//#endregion
//#region ../Modules/basalam-module/client/lib/basalamJobs.ts
function qr(e) {
	return Wr(e.failed_at, e.completed_at, e.started_at, e.created_at, e.updated_at);
}
function Jr(e, t) {
	if (!e || e === "null" || e === "undefined") return "—";
	let n = String(e).trim();
	if (!n) return "—";
	if (n === "cancelled" || n === "user_cancelled") return t("basalam.jobError.cancelled");
	if (n.startsWith("{") || n.startsWith("[")) try {
		let e = JSON.parse(n);
		if (e && typeof e == "object" && !Array.isArray(e)) {
			let t = Object.values(e).map((e) => typeof e == "string" ? e : e == null ? "" : String(e)).filter(Boolean);
			if (t.length) return t[t.length - 1];
		}
		if (Array.isArray(e) && e.length) {
			let t = e[e.length - 1];
			return typeof t == "string" ? t : String(t);
		}
	} catch {}
	return n;
}
var Yr = {
	sync_basalam_create_all_products: "basalam.job.createAllProducts",
	sync_basalam_update_all_products: "basalam.job.updateAllProducts",
	sync_basalam_bulk_update_products: "basalam.job.bulkUpdateProducts",
	sync_basalam_create_single_product: "basalam.job.createProduct",
	sync_basalam_update_single_product: "basalam.job.updateProduct",
	sync_basalam_auto_connect_products: "basalam.job.autoConnect",
	sync_basalam_fetch_orders: "basalam.job.fetchOrders",
	sync_basalam_quick_update: "basalam.job.quickUpdate",
	webino_basalam_discount_tasks: "basalam.job.discounts"
}, Xr = {
	pending: "basalam.jobStatus.pending",
	processing: "basalam.jobStatus.processing",
	completed: "basalam.jobStatus.completed",
	failed: "basalam.jobStatus.failed",
	success: "basalam.jobStatus.completed"
};
function Zr(e) {
	return String(e.job_type || e.type || "");
}
function Qr(e, t) {
	if (!e) return "—";
	let n = Yr[e];
	return n ? t(n) : t(`basalam.job.${e}`, { defaultValue: e.replace(/^sync_basalam_/, "").replace(/_/g, " ") });
}
function $r(e, t) {
	if (!e) return "—";
	let n = Xr[e];
	return n ? t(n) : t(`basalam.jobStatus.${e}`, { defaultValue: e });
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamProductsPage.tsx
function ei() {
	let { t: r, i18n: i } = _(), a = n(), [o, s] = f("all"), [c, l] = f({}), u = t({
		queryKey: [
			"basalam",
			"products",
			o
		],
		queryFn: () => Q(`basalam/products?filter=${o}&per_page=50`),
		refetchInterval: 15e3
	}), d = t({
		queryKey: ["basalam", "jobs"],
		queryFn: () => Q("basalam/jobs"),
		refetchInterval: 5e3
	}), p = e({
		mutationFn: (e) => Q(e, { method: "POST" }),
		onSuccess: async (e, t) => {
			if (t.includes("jobs/cancel")) v.success(r("basalam.jobsCancelled"));
			else if (t.includes("create-all")) {
				let t = Number(e?.creatable_count ?? 0);
				t <= 0 ? v.message(r("basalam.createAllNoneEligible")) : v.success(r("basalam.createAllQueued", { count: t }));
			} else v.success(r("basalam.jobQueued"));
			await a.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	}), m = e({
		mutationFn: (e) => Q(e.path, {
			method: "POST",
			body: JSON.stringify(e.payload)
		}),
		onSuccess: async () => {
			v.success(r("basalam.jobQueued")), await a.invalidateQueries({ queryKey: ["basalam"] });
		},
		onError: (e) => Z(r, e)
	});
	return /* @__PURE__ */ x(On, {
		title: r("basalam.productsTitle"),
		description: r("basalam.productsSubtitle"),
		children: [
			/* @__PURE__ */ b(Dn, {}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.productActions") }) }), /* @__PURE__ */ x(J, {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ b(W, {
							onClick: () => p.mutate("basalam/sync/products/create-all"),
							children: r("basalam.createAll")
						}),
						/* @__PURE__ */ b(W, {
							variant: "secondary",
							onClick: () => p.mutate("basalam/sync/products/update-all"),
							children: r("basalam.updateAll")
						}),
						/* @__PURE__ */ b(W, {
							variant: "secondary",
							onClick: () => Q("basalam/sync/products/update-all", {
								method: "POST",
								body: JSON.stringify({ mode: "quick" })
							}).then(async () => {
								v.success(r("basalam.jobQueued")), await a.invalidateQueries({ queryKey: ["basalam", "jobs"] });
							}).catch((e) => Z(r, e)),
							children: r("basalam.quickUpdate")
						}),
						/* @__PURE__ */ b(W, {
							variant: "outline",
							onClick: () => p.mutate("basalam/sync/products/connect-all"),
							children: r("basalam.autoConnect")
						}),
						/* @__PURE__ */ b(W, {
							variant: "destructive",
							onClick: () => {
								window.confirm(r("basalam.cancelJobsConfirm")) && p.mutate("basalam/jobs/cancel");
							},
							children: r("basalam.cancelJobs")
						})
					]
				})]
			}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.productList") }) }), /* @__PURE__ */ x(J, {
					className: "space-y-3",
					children: [/* @__PURE__ */ x("div", {
						className: "flex flex-wrap gap-2",
						children: [[
							"all",
							"connected",
							"unconnected"
						].map((e) => /* @__PURE__ */ b(W, {
							size: "sm",
							variant: o === e ? "default" : "outline",
							onClick: () => s(e),
							children: r(`basalam.filter.${e}`)
						}, e)), /* @__PURE__ */ x("span", {
							className: "text-muted-foreground self-center text-xs",
							children: [
								r("basalam.total"),
								": ",
								u.data?.total ?? 0
							]
						})]
					}), /* @__PURE__ */ b("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ x("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", {
								className: "border-b text-start",
								children: [
									/* @__PURE__ */ b("th", {
										className: "py-2 pe-2",
										children: "ID"
									}),
									/* @__PURE__ */ b("th", {
										className: "py-2 pe-2",
										children: r("basalam.col.name")
									}),
									/* @__PURE__ */ b("th", {
										className: "py-2 pe-2",
										children: r("basalam.col.basalamId")
									}),
									/* @__PURE__ */ b("th", {
										className: "py-2 pe-2",
										children: r("basalam.col.status")
									}),
									/* @__PURE__ */ b("th", {
										className: "py-2",
										children: r("basalam.col.actions")
									})
								]
							}) }), /* @__PURE__ */ b("tbody", { children: (u.data?.products ?? []).map((e) => /* @__PURE__ */ x("tr", {
								className: "border-b",
								children: [
									/* @__PURE__ */ b("td", {
										className: "py-2 pe-2",
										children: e.id
									}),
									/* @__PURE__ */ b("td", {
										className: "py-2 pe-2",
										children: e.name
									}),
									/* @__PURE__ */ b("td", {
										className: "py-2 pe-2",
										children: (e.basalam_product_ids && e.basalam_product_ids.length > 1 ? e.basalam_product_ids.join(", ") : null) ?? e.basalam_product_id ?? "—"
									}),
									/* @__PURE__ */ b("td", {
										className: "py-2 pe-2",
										children: e.connected ? r("basalam.connected") : r("basalam.notConnected")
									}),
									/* @__PURE__ */ x("td", {
										className: "flex flex-wrap gap-1 py-2",
										children: [e.connected ? /* @__PURE__ */ b(W, {
											size: "sm",
											variant: "secondary",
											onClick: () => m.mutate({
												path: "basalam/sync/products/update",
												payload: { product_id: e.id }
											}),
											children: r("basalam.updateOne")
										}) : /* @__PURE__ */ b(W, {
											size: "sm",
											onClick: () => m.mutate({
												path: "basalam/sync/products/create",
												payload: { product_id: e.id }
											}),
											children: r("basalam.createOne")
										}), e.connected ? /* @__PURE__ */ x(y, { children: [
											/* @__PURE__ */ b(W, {
												size: "sm",
												variant: "outline",
												onClick: () => m.mutate({
													path: "basalam/sync/products/disconnect",
													payload: { product_id: e.id }
												}),
												children: r("basalam.disconnect")
											}),
											/* @__PURE__ */ b(W, {
												size: "sm",
												variant: "outline",
												onClick: () => m.mutate({
													path: "basalam/sync/products/archive",
													payload: { product_id: e.id }
												}),
												children: r("basalam.archiveOne")
											}),
											/* @__PURE__ */ b(W, {
												size: "sm",
												variant: "outline",
												onClick: () => m.mutate({
													path: "basalam/sync/products/restore",
													payload: { product_id: e.id }
												}),
												children: r("basalam.restoreOne")
											})
										] }) : /* @__PURE__ */ x("div", {
											className: "flex flex-wrap gap-1",
											children: [/* @__PURE__ */ b(Y, {
												className: "h-8 max-w-[8rem]",
												placeholder: "Basalam ID",
												value: c[e.id] ?? "",
												onChange: (t) => l((n) => ({
													...n,
													[e.id]: t.target.value
												}))
											}), /* @__PURE__ */ b(W, {
												size: "sm",
												variant: "outline",
												disabled: !c[e.id],
												onClick: () => m.mutate({
													path: "basalam/sync/products/connect",
													payload: {
														product_id: e.id,
														basalam_product_id: Number(c[e.id]) || 0
													}
												}),
												children: r("basalam.connectOne")
											})]
										})]
									})
								]
							}, e.id)) })]
						})
					})]
				})]
			}),
			/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.recentJobs") }) }), /* @__PURE__ */ b(J, { children: /* @__PURE__ */ b("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ x("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", {
						className: "border-b text-start",
						children: [
							/* @__PURE__ */ b("th", {
								className: "py-2 pe-2",
								children: "ID"
							}),
							/* @__PURE__ */ b("th", {
								className: "py-2 pe-2",
								children: r("basalam.col.type")
							}),
							/* @__PURE__ */ b("th", {
								className: "py-2 pe-2",
								children: r("basalam.col.status")
							}),
							/* @__PURE__ */ b("th", {
								className: "py-2 pe-2",
								children: r("basalam.col.time")
							}),
							/* @__PURE__ */ b("th", {
								className: "py-2",
								children: r("basalam.col.error")
							})
						]
					}) }), /* @__PURE__ */ b("tbody", { children: (d.data?.jobs ?? []).slice(0, 30).map((e) => /* @__PURE__ */ x("tr", {
						className: "border-b align-top",
						children: [
							/* @__PURE__ */ b("td", {
								className: "py-2 pe-2",
								children: e.id
							}),
							/* @__PURE__ */ b("td", {
								className: "py-2 pe-2",
								children: Qr(Zr(e), r)
							}),
							/* @__PURE__ */ b("td", {
								className: "py-2 pe-2",
								children: $r(e.status, r)
							}),
							/* @__PURE__ */ b("td", {
								className: "text-muted-foreground py-2 pe-2 text-xs",
								children: Kr(qr(e), i.language)
							}),
							/* @__PURE__ */ b("td", {
								className: "text-muted-foreground max-w-md break-all py-2 text-xs",
								children: Jr(e.error_message, r)
							})
						]
					}, String(e.id))) })]
				})
			}) })] })
		]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamOrdersPage.tsx
function ti() {
	return /* @__PURE__ */ b(m, {
		to: "/orders?marketplace=basalam",
		replace: !0
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamCategoriesPage.tsx
function ni(e) {
	return String(e.title ?? e.name ?? e.id);
}
function ri(e) {
	if (!e) return [];
	if (Array.isArray(e)) return e;
	if (typeof e == "object") {
		let t = e;
		if (Array.isArray(t.data)) return t.data;
		if (Array.isArray(t.categories)) return t.categories;
		if (Array.isArray(t.children)) return t.children;
	}
	return [];
}
function ii(e) {
	return e ? Array.isArray(e.children) && e.children.length ? e.children : Array.isArray(e.category) && e.category.length ? e.category : [] : [];
}
function ai() {
	let { t: r } = _(), i = n(), [a, o] = f(""), [s, c] = f(""), [l, d] = f(""), [p, m] = f(""), [h, g] = f(""), [y, S] = f(""), C = t({
		queryKey: ["basalam", "mappings"],
		queryFn: () => Q("basalam/categories/mappings")
	}), w = t({
		queryKey: ["basalam", "option-maps"],
		queryFn: () => Q("basalam/categories/option-maps")
	}), T = t({
		queryKey: ["product-categories", "basalam-map"],
		queryFn: () => Q("shop/product-categories?sort=name_asc&per_page=200")
	}), E = t({
		queryKey: ["basalam", "categories-tree"],
		queryFn: () => Q("basalam/categories")
	}), D = u(() => ri(E.data?.categories), [E.data]), O = D, k = O.find((e) => String(e.id) === s), ee = ii(k), A = ee.find((e) => String(e.id) === l), j = ii(A), M = (T.data?.items ?? []).find((e) => String(e.id) === a), te = [
		k,
		A,
		j.find((e) => String(e.id) === p)
	].filter(Boolean).map((e) => ni(e)).join(" / "), N = e({
		mutationFn: () => Q("basalam/categories/mappings", {
			method: "POST",
			body: JSON.stringify({
				woo_category_id: Number(a) || 0,
				woo_category_name: M?.name || "",
				basalam_category_level1: Number(s) || null,
				basalam_category_level2: Number(l) || null,
				basalam_category_level3: Number(p) || null,
				basalam_category_name: te
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.mappingSaved")), await i.invalidateQueries({ queryKey: ["basalam", "mappings"] });
		},
		onError: (e) => Z(r, e)
	}), P = e({
		mutationFn: (e) => Q("basalam/categories/mappings/delete", {
			method: "POST",
			body: JSON.stringify({ id: e })
		}),
		onSuccess: async () => {
			v.success(r("basalam.mappingDeleted")), await i.invalidateQueries({ queryKey: ["basalam", "mappings"] });
		},
		onError: (e) => Z(r, e)
	}), F = e({
		mutationFn: () => Q("basalam/categories/detect", {
			method: "POST",
			body: JSON.stringify({ title: M?.name || "" })
		}),
		onSuccess: (e) => {
			v.success(r("basalam.detectOk"));
			let t = e.prediction;
			if (t && (t.level1 && c(String(t.level1)), t.level2 && d(String(t.level2)), (t.level3 || t.category_id) && m(String(t.level3 || t.category_id)), !t.level1 && t.category_id)) for (let e of D) {
				for (let n of ii(e)) {
					for (let r of ii(n)) if (r.id === t.category_id) {
						c(String(e.id)), d(String(n.id)), m(String(r.id));
						return;
					}
					if (n.id === t.category_id) {
						c(String(e.id)), d(String(n.id)), m("");
						return;
					}
				}
				e.id === t.category_id && (c(String(e.id)), d(""), m(""));
			}
		},
		onError: (e) => Z(r, e)
	}), ne = e({
		mutationFn: () => Q("basalam/categories/option-maps", {
			method: "POST",
			body: JSON.stringify({
				woo_attr_name: h,
				basalam_attr_name: y
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.optionMapSaved")), g(""), S(""), await i.invalidateQueries({ queryKey: ["basalam", "option-maps"] });
		},
		onError: (e) => Z(r, e)
	});
	return /* @__PURE__ */ x(On, {
		title: r("basalam.categoriesTitle"),
		description: r("basalam.categoriesSubtitle"),
		children: [
			/* @__PURE__ */ b(Dn, {}),
			/* @__PURE__ */ x(G, {
				className: "mb-4 max-w-3xl",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.addMapping") }) }), /* @__PURE__ */ x(J, {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ x("label", {
							className: "space-y-1 text-sm md:col-span-2",
							children: [/* @__PURE__ */ b("span", { children: r("basalam.wooCategory") }), /* @__PURE__ */ x("select", {
								className: "border-input bg-background h-9 w-full rounded-md border px-3 text-sm",
								value: a,
								onChange: (e) => o(e.target.value),
								children: [/* @__PURE__ */ b("option", {
									value: "",
									children: r("basalam.selectWooCategory")
								}), (T.data?.items ?? []).map((e) => /* @__PURE__ */ b("option", {
									value: String(e.id),
									children: e.name
								}, e.id))]
							})]
						}),
						/* @__PURE__ */ x("label", {
							className: "space-y-1 text-sm",
							children: [/* @__PURE__ */ b("span", { children: r("basalam.bslLevel1") }), /* @__PURE__ */ x("select", {
								className: "border-input bg-background h-9 w-full rounded-md border px-3 text-sm",
								value: s,
								onChange: (e) => {
									c(e.target.value), d(""), m("");
								},
								children: [/* @__PURE__ */ b("option", {
									value: "",
									children: r("basalam.selectCategory")
								}), O.map((e) => /* @__PURE__ */ b("option", {
									value: String(e.id),
									children: ni(e)
								}, e.id))]
							})]
						}),
						/* @__PURE__ */ x("label", {
							className: "space-y-1 text-sm",
							children: [/* @__PURE__ */ b("span", { children: r("basalam.bslLevel2") }), /* @__PURE__ */ x("select", {
								className: "border-input bg-background h-9 w-full rounded-md border px-3 text-sm",
								value: l,
								disabled: !s,
								onChange: (e) => {
									d(e.target.value), m("");
								},
								children: [/* @__PURE__ */ b("option", {
									value: "",
									children: r("basalam.selectCategory")
								}), ee.map((e) => /* @__PURE__ */ b("option", {
									value: String(e.id),
									children: ni(e)
								}, e.id))]
							})]
						}),
						/* @__PURE__ */ x("label", {
							className: "space-y-1 text-sm md:col-span-2",
							children: [/* @__PURE__ */ b("span", { children: r("basalam.bslLevel3") }), /* @__PURE__ */ x("select", {
								className: "border-input bg-background h-9 w-full rounded-md border px-3 text-sm",
								value: p,
								disabled: !l,
								onChange: (e) => m(e.target.value),
								children: [/* @__PURE__ */ b("option", {
									value: "",
									children: r("basalam.selectCategory")
								}), j.map((e) => /* @__PURE__ */ b("option", {
									value: String(e.id),
									children: ni(e)
								}, e.id))]
							})]
						}),
						/* @__PURE__ */ x("div", {
							className: "flex flex-wrap gap-2 md:col-span-2",
							children: [/* @__PURE__ */ b(W, {
								onClick: () => N.mutate(),
								disabled: N.isPending || !a || !s,
								children: r("basalam.saveMapping")
							}), /* @__PURE__ */ b(W, {
								variant: "secondary",
								onClick: () => F.mutate(),
								disabled: F.isPending || !a,
								children: r("basalam.autoSuggest")
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ x(G, {
				className: "mb-4 max-w-3xl",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.mappings") }) }), /* @__PURE__ */ x(J, {
					className: "space-y-2",
					children: [(C.data?.mappings ?? []).map((e) => /* @__PURE__ */ x("div", {
						className: "flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm",
						children: [/* @__PURE__ */ x("span", { children: [
							String(e.woo_category_name || e.woo_category_id),
							" →",
							" ",
							String(e.basalam_category_name || "—")
						] }), /* @__PURE__ */ b(W, {
							size: "sm",
							variant: "destructive",
							onClick: () => P.mutate(Number(e.id)),
							children: r("basalam.delete")
						})]
					}, String(e.id))), C.data?.mappings?.length ? null : /* @__PURE__ */ b("p", {
						className: "text-muted-foreground text-sm",
						children: r("common.empty")
					})]
				})]
			}),
			/* @__PURE__ */ x(G, {
				className: "max-w-3xl",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.optionMaps") }) }), /* @__PURE__ */ x(J, {
					className: "grid gap-3 md:grid-cols-3",
					children: [
						/* @__PURE__ */ b(Y, {
							value: h,
							onChange: (e) => g(e.target.value),
							placeholder: r("basalam.wooAttrName")
						}),
						/* @__PURE__ */ b(Y, {
							value: y,
							onChange: (e) => S(e.target.value),
							placeholder: r("basalam.basalamAttrName")
						}),
						/* @__PURE__ */ b(W, {
							onClick: () => ne.mutate(),
							disabled: ne.isPending || !h || !y,
							children: r("basalam.saveOptionMap")
						}),
						/* @__PURE__ */ b("div", {
							className: "md:col-span-3 space-y-1 text-sm",
							children: (w.data?.maps ?? []).map((e, t) => /* @__PURE__ */ x("div", {
								className: "text-muted-foreground",
								children: [
									String(e.woo_name ?? e.woo_attr ?? ""),
									" → ",
									String(e.webino_basalam_name ?? e.basalam_attr ?? "")
								]
							}, t))
						})
					]
				})]
			})
		]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamSyncSettingsPage.tsx
function oi() {
	let { t: r } = _(), i = n(), [a, o] = f({}), [c, u] = f(!1), p = d(!1), m = t({
		queryKey: ["basalam", "settings"],
		queryFn: () => Q("basalam/settings")
	}), h = t({
		queryKey: ["basalam", "commission"],
		queryFn: () => Q("basalam/commission")
	});
	l(() => {
		m.data?.settings && !p.current && o(m.data.settings);
	}, [m.data]);
	let g = e({
		mutationFn: (e) => Q("basalam/settings", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(e)
		}),
		onSuccess: async () => {
			p.current = !1, v.success(r("basalam.settingsSaved")), await i.invalidateQueries({ queryKey: ["basalam", "settings"] }), await i.invalidateQueries({ queryKey: ["basalam", "commission"] });
		},
		onError: (e) => Z(r, e)
	}), y = s(async (e) => {
		try {
			await Q("basalam/settings", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(e)
			}), p.current = !1, await i.invalidateQueries({ queryKey: ["basalam", "settings"] });
		} catch (e) {
			Z(r, e);
		}
	}, [i, r]), S = e({
		mutationFn: async () => Q("basalam/commission", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				action: "seed",
				enable_commission: !0
			})
		}),
		onSuccess: async (e) => {
			v.success(r("basalam.commission.seedOk", {
				matched: e.matched ?? e.row_count ?? 0,
				unmatched: e.unmatched ?? 0
			})), p.current = !1, await i.invalidateQueries({ queryKey: ["basalam"] }), o((e) => ({
				...e,
				price_change_value: "commission"
			}));
		},
		onError: (e) => Z(r, e)
	}), C = e({
		mutationFn: () => Q("basalam/sync/products/update-all", { method: "POST" }),
		onSuccess: () => v.success(r("basalam.commission.applyQueued")),
		onError: (e) => Z(r, e)
	}), w = e({
		mutationFn: async () => {
			let e = (await Q("shop/products?per_page=20&status=publish")).items ?? [], t = 0, n = 0, r = 0, i = 0;
			for (let a of e) {
				let e = Number(a.weight);
				Number.isFinite(e) && e > 0 && (t += e, n += 1), typeof a.stock_quantity == "number" && a.stock_quantity >= 0 && (r += a.stock_quantity, i += 1);
			}
			let s = { ...a };
			return n > 0 && (!s.default_weight || Number(s.default_weight) === 0) && (s.default_weight = Math.round(t / n)), n > 0 && (!s.default_package_weight || Number(s.default_package_weight) === 0) && (s.default_package_weight = Math.max(50, Math.round(t / n / 10))), i > 0 && (!s.default_stock_quantity || Number(s.default_stock_quantity) === 0) && (s.default_stock_quantity = Math.max(1, Math.round(r / i))), (!s.default_preparation || Number(s.default_preparation) === 0) && (s.default_preparation = 3), p.current = !0, o(s), s;
		},
		onSuccess: () => v.success(r("basalam.defaultsFilled")),
		onError: (e) => Z(r, e)
	}), T = a, E = (e, t) => {
		p.current = !0, o((n) => ({
			...n,
			[e]: t
		}));
	}, D = (e) => e === !0 || e === "yes" || e === 1 || e === "1" || e === "true" || e === "all", O = String(T.price_change_value ?? "") === "commission", k = !O && T.price_change_value !== void 0 && T.price_change_value !== null && T.price_change_value !== "" && T.price_change_value !== "0" && T.price_change_value !== 0 ? String(T.price_change_value) : "", ee = (e) => {
		let t = new Set([
			"add_attr_to_desc_product",
			"add_short_desc_to_desc_product",
			"add_full_desc_to_desc_product",
			"cap_preparation_to_category_max"
		]), n;
		n = t.has(e) ? D(T[e]) ? "no" : "yes" : e === "round_price" ? T[e] && T[e] !== "none" ? "none" : "up" : e === "all_products_wholesale" ? T[e] && T[e] !== "none" ? "none" : "all" : !D(T[e]), p.current = !0, o((t) => ({
			...t,
			[e]: n
		})), y({ [e]: n });
	}, A = (e, t) => {
		p.current = !0, o((n) => ({
			...n,
			[e]: t
		})), y({ [e]: t });
	}, j = (e) => e === "round_price" || e === "all_products_wholesale" ? !!(T[e] && T[e] !== "none") : (e === "add_full_desc_to_desc_product" || e === "chat_notify_admins") && (T[e] === void 0 || T[e] === null || T[e] === "") || D(T[e]), M = h.data, te = M?.imported_at ? new Date(M.imported_at).toLocaleString() : r("basalam.commission.neverImported"), N = [
		{
			key: "sync_status_product",
			label: r("basalam.syncProducts")
		},
		{
			key: "sync_status_order",
			label: r("basalam.syncOrders")
		},
		{
			key: "auto_confirm_order",
			label: r("basalam.autoConfirm")
		},
		{
			key: "round_price",
			label: r("basalam.roundPrice")
		},
		{
			key: "add_full_desc_to_desc_product",
			label: r("basalam.addFullDesc")
		},
		{
			key: "add_attr_to_desc_product",
			label: r("basalam.addAttrToDesc")
		},
		{
			key: "add_short_desc_to_desc_product",
			label: r("basalam.addShortDesc")
		},
		{
			key: "all_products_wholesale",
			label: r("basalam.allWholesale")
		},
		{
			key: "cap_preparation_to_category_max",
			label: r("basalam.capPrep")
		},
		{
			key: "chat_notify_admins",
			label: r("basalam.chatNotify")
		}
	], P = [
		"sync_product_field_name",
		"sync_product_field_photos",
		"sync_product_field_price",
		"sync_product_field_stock",
		"sync_product_field_weight",
		"sync_product_field_description",
		"sync_product_field_attr",
		"sync_product_field_video",
		"sync_product_field_variant_price",
		"sync_product_field_variant_stock"
	], F = (e) => r(`basalam.syncField.${e.replace("sync_product_field_", "")}`, { defaultValue: e.replace("sync_product_field_", "") });
	return /* @__PURE__ */ x(On, {
		title: r("basalam.settingsTitle"),
		description: r("basalam.settingsSubtitle"),
		children: [
			/* @__PURE__ */ b(Dn, {}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.commission.title") }) }), /* @__PURE__ */ x(J, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ b("p", {
							className: "text-muted-foreground text-sm",
							children: r("basalam.commission.hint")
						}),
						/* @__PURE__ */ b("p", {
							className: "text-sm",
							children: r("basalam.commission.status", {
								count: M?.row_count ?? 0,
								unmatched: M?.unmatched ?? 0,
								at: te
							})
						}),
						/* @__PURE__ */ x("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ b(W, {
									variant: O ? "default" : "outline",
									onClick: () => {
										let e = O ? "0" : "commission";
										E("price_change_value", e), y({ price_change_value: e });
									},
									children: r("basalam.commission.enable")
								}),
								/* @__PURE__ */ b(W, {
									variant: "secondary",
									disabled: S.isPending,
									onClick: () => S.mutate(),
									children: r("basalam.commission.seedTariff")
								}),
								/* @__PURE__ */ b(W, {
									variant: "outline",
									disabled: C.isPending || !(M?.row_count || O || k),
									onClick: () => C.mutate(),
									children: r("basalam.commission.applyUpdate")
								}),
								/* @__PURE__ */ b(W, {
									onClick: () => g.mutate(a),
									disabled: g.isPending,
									children: r("basalam.saveSettings")
								})
							]
						}),
						/* @__PURE__ */ x("label", {
							className: "block max-w-md space-y-1 text-sm",
							children: [
								/* @__PURE__ */ b("span", { children: r("basalam.commission.manualPercent") }),
								/* @__PURE__ */ b(Y, {
									type: "number",
									min: -35,
									max: 35,
									step: .5,
									value: k,
									placeholder: "0",
									onChange: (e) => {
										let t = e.target.value.trim();
										E("price_change_value", t === "" ? "0" : t);
									},
									onBlur: () => {
										if (O) return;
										let e = Number(T.price_change_value), t = String(Number.isFinite(e) ? Math.max(-35, Math.min(35, e)) : 0);
										E("price_change_value", t), y({ price_change_value: t });
									}
								}),
								/* @__PURE__ */ b("span", {
									className: "text-muted-foreground text-xs",
									children: r("basalam.commission.manualPercentHint")
								})
							]
						}),
						/* @__PURE__ */ x("label", {
							className: "block max-w-md space-y-1 text-sm",
							children: [/* @__PURE__ */ b("span", { children: r("basalam.field.productPriceField") }), /* @__PURE__ */ b(Y, {
								value: String(T.product_price_field ?? "original_price"),
								onChange: (e) => E("product_price_field", e.target.value),
								placeholder: "original_price | sale_price | sale_strikethrough_price"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.syncToggles") }) }), /* @__PURE__ */ x(J, {
					className: "space-y-3",
					children: [/* @__PURE__ */ b("div", {
						className: "flex flex-wrap gap-2",
						children: N.map((e) => /* @__PURE__ */ b(W, {
							variant: j(e.key) ? "default" : "outline",
							onClick: () => ee(e.key),
							children: e.label
						}, e.key))
					}), /* @__PURE__ */ b(W, {
						onClick: () => g.mutate(a),
						disabled: g.isPending,
						children: r("basalam.saveSettings")
					})]
				})]
			}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.selectiveSync") }) }), /* @__PURE__ */ x(J, {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ b(W, {
							variant: T.sync_product_fields === "all" ? "default" : "outline",
							onClick: () => A("sync_product_fields", "all"),
							children: r("basalam.syncAllFields")
						}),
						/* @__PURE__ */ b(W, {
							variant: T.sync_product_fields === "custom" ? "default" : "outline",
							onClick: () => A("sync_product_fields", "custom"),
							children: r("basalam.syncCustomFields")
						}),
						T.sync_product_fields === "custom" ? P.map((e) => /* @__PURE__ */ b(W, {
							size: "sm",
							variant: T[e] ? "default" : "outline",
							onClick: () => A(e, !T[e]),
							children: F(e)
						}, e)) : null
					]
				})]
			}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: r("basalam.defaultProductValues") }) }), /* @__PURE__ */ x(J, {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ b("p", {
							className: "text-muted-foreground text-xs md:col-span-2",
							children: r("basalam.packagingWeightHint")
						}),
						[
							["default_weight", "basalam.field.defaultWeight"],
							["default_package_weight", "basalam.field.defaultPackageWeight"],
							["default_preparation", "basalam.field.defaultPreparation"],
							["default_stock_quantity", "basalam.field.defaultStock"],
							["discount_duration", "basalam.field.discountDays"],
							["discount_reduction_percent", "basalam.field.discountPercent"],
							["safe_stock", "basalam.field.safeStock"],
							["product_prefix_title", "basalam.field.productPrefix"],
							["product_suffix_title", "basalam.field.productSuffix"]
						].map(([e, t]) => /* @__PURE__ */ x("label", {
							className: "space-y-1 text-sm",
							children: [/* @__PURE__ */ b("span", { children: r(t) }), /* @__PURE__ */ b(Y, {
								value: String(T[e] ?? ""),
								onChange: (t) => E(e, e.includes("title") || e.includes("prefix") || e.includes("suffix") ? t.target.value : Number(t.target.value) || t.target.value)
							})]
						}, e)),
						/* @__PURE__ */ x("div", {
							className: "flex flex-wrap gap-2 md:col-span-2",
							children: [/* @__PURE__ */ b(W, {
								variant: "secondary",
								onClick: () => w.mutate(),
								disabled: w.isPending,
								children: r("basalam.fillFromCatalog")
							}), /* @__PURE__ */ b(W, {
								onClick: () => g.mutate(a),
								disabled: g.isPending,
								children: r("basalam.saveSettings")
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ b(jn, {
				open: c,
				onOpenChange: u,
				children: /* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
					className: "pb-3",
					children: /* @__PURE__ */ b(Mn, {
						asChild: !0,
						children: /* @__PURE__ */ x("button", {
							type: "button",
							className: "flex w-full items-center justify-between text-start",
							children: [/* @__PURE__ */ b(q, {
								className: "text-base",
								children: r("basalam.advanced")
							}), /* @__PURE__ */ b(R, { className: `size-4 transition-transform ${c ? "rotate-180" : ""}` })]
						})
					})
				}), /* @__PURE__ */ b(Nn, { children: /* @__PURE__ */ x(J, {
					className: "grid gap-3 border-t pt-4 md:grid-cols-2",
					children: [
						/* @__PURE__ */ b(W, {
							variant: T.developer_mode ? "default" : "outline",
							onClick: () => E("developer_mode", !T.developer_mode),
							children: r("basalam.developerMode")
						}),
						/* @__PURE__ */ b(W, {
							variant: T.tasks_per_minute_auto ? "default" : "outline",
							onClick: () => E("tasks_per_minute_auto", !T.tasks_per_minute_auto),
							children: r("basalam.tasksAuto")
						}),
						[
							["tasks_per_minute", "basalam.field.tasksPerMinute"],
							["video_meta_key", "basalam.field.videoMeta"],
							["video_source", "basalam.field.videoSource"],
							["video_inherit_mode", "basalam.field.videoInherit"],
							["order_statues_type", "basalam.field.orderStatusMode"],
							["order_shipping_method", "basalam.field.shippingMethod"],
							["variable_product_stock_source", "basalam.field.variableStockSource"],
							["customer_prefix_name", "basalam.field.customerPrefix"],
							["customer_suffix_name", "basalam.field.customerSuffix"]
						].map(([e, t]) => /* @__PURE__ */ x("label", {
							className: "space-y-1 text-sm",
							children: [/* @__PURE__ */ b("span", { children: r(t) }), /* @__PURE__ */ b(Y, {
								value: String(T[e] ?? ""),
								onChange: (t) => E(e, t.target.value)
							})]
						}, e)),
						/* @__PURE__ */ b("div", {
							className: "md:col-span-2",
							children: /* @__PURE__ */ b(W, {
								onClick: () => g.mutate(a),
								disabled: g.isPending,
								children: r("basalam.saveSettings")
							})
						})
					]
				}) })] })
			})
		]
	});
}
//#endregion
//#region src/lib/formatNumber.ts
function si(e, t) {
	let n = Number.isFinite(e) ? e : 0, r = Vr(t) ? "fa-IR" : "en-US", i = new Intl.NumberFormat(r, { maximumFractionDigits: 2 }).format(n);
	return Vr(t) ? Hr(i) : i;
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamFinancePage.tsx
function ci(e) {
	return typeof e != "number" || !Number.isFinite(e) ? null : Math.trunc(e / 10);
}
function li(e, t, n = "—") {
	let r = ci(e);
	return r === null ? n : si(r, t);
}
function ui(e) {
	return typeof e.status_label == "string" && e.status_label ? e.status_label : typeof e.status?.description == "string" && e.status.description ? e.status.description : "—";
}
function di({ envelope: e, emptyLabel: t, locale: n }) {
	let { t: r } = _();
	if (!e) return /* @__PURE__ */ b("p", {
		className: "text-muted-foreground text-sm",
		children: r("basalam.financeLoading")
	});
	if (!e.success) return /* @__PURE__ */ b("p", {
		className: "text-destructive text-sm",
		children: e.message || r("basalam.financeError")
	});
	let i = Array.isArray(e.data?.data) ? e.data.data : [], a = typeof e.data?.total == "number" ? e.data.total : i.length;
	return i.length === 0 || a === 0 ? /* @__PURE__ */ b("p", {
		className: "text-muted-foreground text-sm",
		children: t
	}) : /* @__PURE__ */ b("ul", {
		className: "space-y-3",
		children: i.map((e, t) => {
			let i = e.id ?? t;
			return /* @__PURE__ */ x("li", {
				className: "bg-muted/40 rounded-lg border p-3 text-sm",
				children: [
					/* @__PURE__ */ x("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ x("span", {
							className: "font-medium",
							children: ["#", e.id ?? "—"]
						}), /* @__PURE__ */ x("span", {
							className: "font-semibold",
							children: [
								li(e.amount, n),
								" ",
								r("basalam.toman")
							]
						})]
					}),
					/* @__PURE__ */ x("div", {
						className: "text-muted-foreground mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs",
						children: [
							/* @__PURE__ */ b("span", { children: ui(e) }),
							e.method?.description ? /* @__PURE__ */ b("span", { children: e.method.description }) : null,
							/* @__PURE__ */ x("span", { children: [
								r("basalam.settlementCreated"),
								": ",
								Kr(e.created_at, n)
							] }),
							e.payable_at ? /* @__PURE__ */ x("span", { children: [
								r("basalam.settlementPayable"),
								": ",
								Kr(e.payable_at, n)
							] }) : null
						]
					}),
					e.status_description ? /* @__PURE__ */ b("p", {
						className: "text-muted-foreground mt-2 text-xs leading-relaxed",
						children: e.status_description
					}) : null
				]
			}, String(i));
		})
	});
}
function fi() {
	let { t: r, i18n: i } = _(), a = i.language, o = n(), [s, c] = f(""), [l, u] = f("1"), [d, p] = f(""), m = t({
		queryKey: ["basalam", "finance"],
		queryFn: () => Q("basalam/finance/balance")
	}), h = t({
		queryKey: [
			"basalam",
			"finance",
			"banks"
		],
		queryFn: () => Q("basalam/finance/banks")
	}), g = e({
		mutationFn: () => Q("basalam/finance/settlement", {
			method: "POST",
			body: JSON.stringify({
				amount: Number(s) || 0,
				method: Number(l) || 1,
				bank_account_id: d ? Number(d) : void 0
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.settlementCreatedOk")), c(""), await o.invalidateQueries({ queryKey: ["basalam", "finance"] });
		},
		onError: (e) => Z(r, e)
	}), y = m.data?.balance, S = y?.success && y.data && typeof y.data == "object" ? y.data : void 0, C = typeof S?.future_balance == "number" && S.future_balance !== 0, w = Array.isArray(h.data?.banks?.data) || Array.isArray(h.data?.banks?.data) ? h.data.banks.data : [];
	return /* @__PURE__ */ x(On, {
		title: r("basalam.financeTitle"),
		description: r("basalam.financeSubtitle"),
		children: [
			/* @__PURE__ */ b(Dn, {}),
			m.isLoading ? /* @__PURE__ */ b("p", {
				className: "text-muted-foreground text-sm",
				children: r("basalam.financeLoading")
			}) : null,
			m.isError ? /* @__PURE__ */ b("p", {
				className: "text-destructive text-sm",
				children: r("basalam.financeError")
			}) : null,
			/* @__PURE__ */ x("div", {
				className: "mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, {
						className: "pb-2",
						children: [/* @__PURE__ */ b(q, {
							className: "text-base",
							children: r("basalam.boothBalance")
						}), /* @__PURE__ */ b(An, { children: S?.calculated_at ? r("basalam.balanceAsOf", { time: Kr(S.calculated_at, a) }) : r("basalam.balance") })]
					}), /* @__PURE__ */ b(J, { children: y && !y.success ? /* @__PURE__ */ b("p", {
						className: "text-destructive text-sm",
						children: y.message || r("basalam.financeError")
					}) : /* @__PURE__ */ x("p", {
						className: "text-2xl font-semibold tracking-tight",
						children: [
							li(S?.balance, a),
							" ",
							/* @__PURE__ */ b("span", {
								className: "text-muted-foreground text-sm font-normal",
								children: r("basalam.toman")
							})
						]
					}) })] }),
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
						className: "pb-2",
						children: /* @__PURE__ */ b(q, {
							className: "text-base",
							children: r("basalam.settledBankYtd")
						})
					}), /* @__PURE__ */ b(J, { children: /* @__PURE__ */ x("p", {
						className: "text-2xl font-semibold tracking-tight",
						children: [
							li(S?.settled?.cash, a),
							" ",
							/* @__PURE__ */ b("span", {
								className: "text-muted-foreground text-sm font-normal",
								children: r("basalam.toman")
							})
						]
					}) })] }),
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
						className: "pb-2",
						children: /* @__PURE__ */ b(q, {
							className: "text-base",
							children: r("basalam.settledWalletYtd")
						})
					}), /* @__PURE__ */ b(J, { children: /* @__PURE__ */ x("p", {
						className: "text-2xl font-semibold tracking-tight",
						children: [
							li(S?.settled?.credit, a),
							" ",
							/* @__PURE__ */ b("span", {
								className: "text-muted-foreground text-sm font-normal",
								children: r("basalam.toman")
							})
						]
					}) })] }),
					C ? /* @__PURE__ */ x(G, {
						className: "sm:col-span-2 lg:col-span-3",
						children: [/* @__PURE__ */ b(K, {
							className: "pb-2",
							children: /* @__PURE__ */ b(q, {
								className: "text-base",
								children: r("basalam.futureBalance")
							})
						}), /* @__PURE__ */ b(J, { children: /* @__PURE__ */ x("p", {
							className: "text-xl font-semibold tracking-tight",
							children: [
								li(S?.future_balance, a),
								" ",
								/* @__PURE__ */ b("span", {
									className: "text-muted-foreground text-sm font-normal",
									children: r("basalam.toman")
								})
							]
						}) })]
					}) : null
				]
			}),
			/* @__PURE__ */ x(G, {
				className: "mb-4",
				children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.createSettlement") }), /* @__PURE__ */ b(An, { children: r("basalam.createSettlementHint") })] }), /* @__PURE__ */ x(J, {
					className: "grid gap-3 md:grid-cols-4",
					children: [
						/* @__PURE__ */ b(Y, {
							type: "number",
							placeholder: r("basalam.settlementAmount"),
							value: s,
							onChange: (e) => c(e.target.value)
						}),
						/* @__PURE__ */ x("select", {
							className: "border-input bg-background h-9 rounded-md border px-3 text-sm",
							value: l,
							onChange: (e) => u(e.target.value),
							children: [/* @__PURE__ */ b("option", {
								value: "1",
								children: r("basalam.settleMethod.bank")
							}), /* @__PURE__ */ b("option", {
								value: "2",
								children: r("basalam.settleMethod.wallet")
							})]
						}),
						/* @__PURE__ */ x("select", {
							className: "border-input bg-background h-9 rounded-md border px-3 text-sm",
							value: d,
							onChange: (e) => p(e.target.value),
							children: [/* @__PURE__ */ b("option", {
								value: "",
								children: r("basalam.selectBank")
							}), w.map((e) => /* @__PURE__ */ b("option", {
								value: String(e.id ?? ""),
								children: e.card_number || e.sheba || r("basalam.bankAccount")
							}, String(e.id)))]
						}),
						/* @__PURE__ */ b(W, {
							onClick: () => g.mutate(),
							disabled: g.isPending || !s,
							children: r("basalam.submitSettlement")
						})
					]
				})]
			}),
			/* @__PURE__ */ x("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.activeSettlements") }), /* @__PURE__ */ b(An, { children: r("basalam.activeSettlementsHint") })] }), /* @__PURE__ */ b(J, { children: /* @__PURE__ */ b(di, {
					envelope: m.data?.settlements,
					emptyLabel: r("basalam.noActiveSettlements"),
					locale: a
				}) })] }), /* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.settlementHistory") }), /* @__PURE__ */ b(An, { children: r("basalam.settlementHistoryHint") })] }), /* @__PURE__ */ b(J, { children: /* @__PURE__ */ b(di, {
					envelope: m.data?.history,
					emptyLabel: r("basalam.noSettlementHistory"),
					locale: a
				}) })] })]
			})
		]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamLogsPage.tsx
function pi() {
	let { t: e, i18n: n } = _(), r = t({
		queryKey: [
			"basalam",
			"jobs",
			"all"
		],
		queryFn: () => Q("basalam/jobs"),
		refetchInterval: 8e3
	}).data?.jobs ?? [], i = r.filter((e) => e.status === "pending" || e.status === "processing").length, a = r.filter((e) => e.status === "failed").length, o = r.filter((e) => e.status === "completed" || e.status === "success").length;
	return /* @__PURE__ */ x(On, {
		title: e("basalam.logsTitle"),
		description: e("basalam.logsSubtitle"),
		children: [
			/* @__PURE__ */ b(Dn, {}),
			/* @__PURE__ */ x("div", {
				className: "mb-4 grid max-w-3xl gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
						className: "pb-2",
						children: /* @__PURE__ */ b(q, {
							className: "text-base",
							children: e("basalam.syncStatus.pending")
						})
					}), /* @__PURE__ */ b(J, {
						className: "text-2xl font-semibold",
						children: i
					})] }),
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
						className: "pb-2",
						children: /* @__PURE__ */ b(q, {
							className: "text-base",
							children: e("basalam.syncStatus.done")
						})
					}), /* @__PURE__ */ b(J, {
						className: "text-2xl font-semibold",
						children: o
					})] }),
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
						className: "pb-2",
						children: /* @__PURE__ */ b(q, {
							className: "text-base",
							children: e("basalam.syncStatus.failed")
						})
					}), /* @__PURE__ */ b(J, {
						className: "text-2xl font-semibold",
						children: a
					})] })
				]
			}),
			/* @__PURE__ */ x(G, {
				className: "max-w-4xl",
				children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: e("basalam.recentJobs") }) }), /* @__PURE__ */ x(J, {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ x("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", {
							className: "border-b text-start",
							children: [
								/* @__PURE__ */ b("th", {
									className: "py-2 pe-2",
									children: "ID"
								}),
								/* @__PURE__ */ b("th", {
									className: "py-2 pe-2",
									children: e("basalam.col.type")
								}),
								/* @__PURE__ */ b("th", {
									className: "py-2 pe-2",
									children: e("basalam.col.status")
								}),
								/* @__PURE__ */ b("th", {
									className: "py-2 pe-2",
									children: e("basalam.col.time")
								}),
								/* @__PURE__ */ b("th", {
									className: "py-2",
									children: e("basalam.col.error")
								})
							]
						}) }), /* @__PURE__ */ b("tbody", { children: r.map((t) => /* @__PURE__ */ x("tr", {
							className: "border-b align-top",
							children: [
								/* @__PURE__ */ b("td", {
									className: "py-2 pe-2",
									children: t.id
								}),
								/* @__PURE__ */ b("td", {
									className: "py-2 pe-2",
									children: Qr(Zr(t), e)
								}),
								/* @__PURE__ */ b("td", {
									className: "py-2 pe-2",
									children: $r(t.status, e)
								}),
								/* @__PURE__ */ b("td", {
									className: "text-muted-foreground py-2 pe-2 text-xs",
									children: Kr(qr(t), n.language)
								}),
								/* @__PURE__ */ b("td", {
									className: "text-muted-foreground max-w-md break-all py-2 text-xs",
									children: Jr(t.error_message, e)
								})
							]
						}, String(t.id))) })]
					}), r.length ? null : /* @__PURE__ */ b("p", {
						className: "text-muted-foreground mt-3 text-sm",
						children: e("common.empty")
					})]
				})]
			})
		]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/components/basalamChatBus.ts
var mi = "webino:basalam-chat-open";
function hi() {
	window.dispatchEvent(new CustomEvent(mi));
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamBoothPage.tsx
function gi(e) {
	if (Array.isArray(e)) return e;
	if (e && typeof e == "object") {
		let t = e.data;
		if (Array.isArray(t)) return t;
	}
	return [];
}
function _i(e) {
	return String(e.title ?? e.name ?? e.label ?? e.id ?? "—");
}
function vi() {
	let { t: r } = _(), i = n(), [a, o] = f(""), [s, c] = f(""), [d, p] = f(""), [m, h] = f(""), [g, y] = f("10"), [S, C] = f(!1), [w, T] = f(!0), E = t({
		queryKey: ["basalam", "status"],
		queryFn: () => Q("basalam/status")
	}), D = t({
		queryKey: ["basalam", "vendor"],
		queryFn: () => Q("basalam/vendor")
	}), O = t({
		queryKey: ["basalam", "shipping"],
		queryFn: () => Q("basalam/shipping")
	}), k = t({
		queryKey: ["basalam", "webhooks"],
		queryFn: () => Q("basalam/webhooks")
	}), ee = t({
		queryKey: ["basalam", "discounts"],
		queryFn: () => Q("basalam/discounts")
	}), A = t({
		queryKey: [
			"basalam",
			"products",
			"connected-lite"
		],
		queryFn: () => Q("basalam/products?filter=connected&per_page=100")
	}), j = t({
		queryKey: ["basalam", "settings"],
		queryFn: () => Q("basalam/settings")
	});
	l(() => {
		let e = D.data?.vendor;
		e && (o(String(e.title ?? "")), c(String(e.summary ?? "")));
	}, [D.data]), l(() => {
		let e = j.data?.settings;
		e && (typeof e.chat_notify_admins == "boolean" ? T(e.chat_notify_admins) : (e.chat_notify_admins === 0 || e.chat_notify_admins === "0" || e.chat_notify_admins === "no") && T(!1));
	}, [j.data]);
	let M = e({
		mutationFn: () => Q("basalam/vendor", {
			method: "POST",
			body: JSON.stringify({
				title: a,
				summary: s
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.boothSaved")), await i.invalidateQueries({ queryKey: ["basalam", "vendor"] });
		},
		onError: (e) => Z(r, e)
	}), te = e({
		mutationFn: () => Q("basalam/shipping", {
			method: "POST",
			body: JSON.stringify({ title: d.trim() })
		}),
		onSuccess: async () => {
			v.success(r("basalam.shippingSaved")), p(""), await i.invalidateQueries({ queryKey: ["basalam", "shipping"] });
		},
		onError: (e) => Z(r, e)
	}), N = e({
		mutationFn: (e) => Q("basalam/shipping", {
			method: "POST",
			body: JSON.stringify({
				action: "delete_profile",
				profile_id: e
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.shippingProfileDeleted")), await i.invalidateQueries({ queryKey: ["basalam", "shipping"] });
		},
		onError: (e) => Z(r, e)
	}), P = e({
		mutationFn: () => Q("basalam/webhook/setup", { method: "POST" }),
		onSuccess: async () => {
			v.success(r("basalam.ordersAutoOk")), await i.invalidateQueries({ queryKey: ["basalam", "webhooks"] });
		},
		onError: (e) => Z(r, e)
	}), F = e({
		mutationFn: () => Q("basalam/webhooks/rotate", { method: "POST" }),
		onSuccess: async () => {
			v.success(r("basalam.ordersAutoReset")), await i.invalidateQueries({ queryKey: ["basalam", "webhooks"] });
		},
		onError: (e) => Z(r, e)
	}), ne = e({
		mutationFn: () => Q("basalam/discounts", {
			method: "POST",
			body: JSON.stringify({
				product_id: Number(m) || 0,
				discount: Number(g) || 0
			})
		}),
		onSuccess: async () => {
			v.success(r("basalam.discountCreated")), h(""), await i.invalidateQueries({ queryKey: ["basalam", "discounts"] });
		},
		onError: (e) => Z(r, e)
	}), re = e({
		mutationFn: (e) => Q("basalam/settings", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ chat_notify_admins: e })
		}),
		onSuccess: async (e, t) => {
			T(t), v.success(r("basalam.settingsSaved")), await i.invalidateQueries({ queryKey: ["basalam", "settings"] });
		},
		onError: (e) => Z(r, e)
	}), I = !!E.data?.connected, L = D.data?.vendor?.title || a || r("basalam.boothUntitled"), ie = D.data?.vendor?.id || E.data?.vendor_id, ae = (Array.isArray(k.data?.webhooks) ? k.data.webhooks : []).length > 0 || !!k.data?.webhook_url, z = u(() => gi(O.data?.profiles ?? O.data?.shipping), [O.data]), oe = u(() => gi(O.data?.carriers), [O.data]), se = u(() => gi(O.data?.vendor_carriers), [O.data]), ce = u(() => gi(ee.data?.discounts), [ee.data]), le = (A.data?.products ?? []).filter((e) => e.basalam_product_id);
	return /* @__PURE__ */ x(On, {
		title: r("basalam.boothTitle"),
		description: r("basalam.boothSubtitle"),
		children: [
			/* @__PURE__ */ b(Dn, {}),
			/* @__PURE__ */ b(G, {
				className: "mb-4 max-w-4xl overflow-hidden border-border/70 bg-gradient-to-l from-muted/40 to-background",
				children: /* @__PURE__ */ x(J, {
					className: "flex flex-wrap items-start justify-between gap-4 py-5",
					children: [/* @__PURE__ */ x("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ b("p", {
								className: "text-muted-foreground text-xs font-medium tracking-wide",
								children: r("basalam.boothIdentity")
							}),
							/* @__PURE__ */ b("h2", {
								className: "text-xl font-semibold tracking-tight",
								children: L || "—"
							}),
							/* @__PURE__ */ x("p", {
								className: "text-sm",
								children: [I ? /* @__PURE__ */ b("span", {
									className: "text-emerald-700 dark:text-emerald-400",
									children: r("basalam.connected")
								}) : /* @__PURE__ */ b("span", { children: r("basalam.notConnected") }), ie ? /* @__PURE__ */ x("span", {
									className: "text-muted-foreground",
									children: [" · ", r("basalam.boothIdLabel", { id: String(ie) })]
								}) : null]
							})
						]
					}), /* @__PURE__ */ x("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ b(W, {
							variant: "secondary",
							onClick: () => hi(),
							disabled: !I,
							children: r("basalam.chatWithBuyer")
						}), /* @__PURE__ */ b(W, {
							variant: w ? "default" : "outline",
							onClick: () => re.mutate(!w),
							disabled: re.isPending || !I,
							children: r("basalam.chatNotify")
						})]
					})]
				})
			}),
			/* @__PURE__ */ x("div", {
				className: "grid max-w-4xl gap-4 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.boothProfile") }), /* @__PURE__ */ b(An, { children: r("basalam.boothProfileHint") })] }), /* @__PURE__ */ x(J, {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ x("label", {
								className: "space-y-1 text-sm",
								children: [/* @__PURE__ */ b("span", { children: r("basalam.boothTitleField") }), /* @__PURE__ */ b(Y, {
									value: a,
									onChange: (e) => o(e.target.value)
								})]
							}),
							/* @__PURE__ */ x("label", {
								className: "space-y-1 text-sm",
								children: [/* @__PURE__ */ b("span", { children: r("basalam.boothSummaryField") }), /* @__PURE__ */ b(Pn, {
									value: s,
									onChange: (e) => c(e.target.value),
									rows: 4
								})]
							}),
							/* @__PURE__ */ b(W, {
								onClick: () => M.mutate(),
								disabled: M.isPending || !I,
								children: r("basalam.saveBooth")
							})
						]
					})] }),
					/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.ordersAutoTitle") }), /* @__PURE__ */ b(An, { children: r(ae ? "basalam.ordersAutoOn" : "basalam.ordersAutoOff") })] }), /* @__PURE__ */ b(J, {
						className: "flex flex-wrap gap-2",
						children: /* @__PURE__ */ b(W, {
							onClick: () => P.mutate(),
							disabled: P.isPending || !I,
							children: r(ae ? "basalam.ordersAutoResetBtn" : "basalam.ordersAutoEnable")
						})
					})] }),
					/* @__PURE__ */ x(G, {
						className: "lg:col-span-2",
						children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.shippingTitle") }), /* @__PURE__ */ b(An, { children: r("basalam.shippingHint") })] }), /* @__PURE__ */ x(J, {
							className: "grid gap-6 md:grid-cols-2",
							children: [/* @__PURE__ */ x("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ b("p", {
										className: "text-sm font-medium",
										children: r("basalam.shippingProfiles")
									}),
									/* @__PURE__ */ x("div", {
										className: "flex flex-wrap gap-2",
										children: [/* @__PURE__ */ b(Y, {
											className: "min-w-[12rem] flex-1",
											value: d,
											onChange: (e) => p(e.target.value),
											placeholder: r("basalam.shippingProfileTitle")
										}), /* @__PURE__ */ b(W, {
											onClick: () => te.mutate(),
											disabled: te.isPending || !d.trim() || !I,
											children: r("basalam.createShippingProfile")
										})]
									}),
									/* @__PURE__ */ x("ul", {
										className: "space-y-2 text-sm",
										children: [z.map((e) => /* @__PURE__ */ x("li", {
											className: "flex items-center justify-between gap-2 border-b py-2",
											children: [/* @__PURE__ */ b("span", { children: _i(e) }), /* @__PURE__ */ b(W, {
												size: "sm",
												variant: "destructive",
												onClick: () => N.mutate(Number(e.id)),
												disabled: N.isPending,
												children: r("basalam.delete")
											})]
										}, String(e.id))), z.length ? null : /* @__PURE__ */ b("li", {
											className: "text-muted-foreground text-sm",
											children: r("basalam.noShippingProfiles")
										})]
									})
								]
							}), /* @__PURE__ */ b("div", {
								className: "space-y-4",
								children: /* @__PURE__ */ x("div", { children: [/* @__PURE__ */ b("p", {
									className: "mb-2 text-sm font-medium",
									children: r("basalam.shippingCarriers")
								}), /* @__PURE__ */ x("ul", {
									className: "text-muted-foreground space-y-1 text-sm",
									children: [(se.length ? se : oe).slice(0, 12).map((e, t) => /* @__PURE__ */ b("li", { children: _i(e) }, String(e.id ?? t))), !se.length && !oe.length ? /* @__PURE__ */ b("li", { children: r("basalam.noCarriers") }) : null]
								})] })
							})]
						})]
					}),
					/* @__PURE__ */ x(G, {
						className: "lg:col-span-2",
						children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: r("basalam.discountsTitle") }), /* @__PURE__ */ b(An, { children: r("basalam.discountsHint") })] }), /* @__PURE__ */ x(J, {
							className: "grid gap-4 md:grid-cols-[1fr_8rem_auto]",
							children: [
								/* @__PURE__ */ x("select", {
									className: "border-input bg-background h-9 w-full rounded-md border px-3 text-sm",
									value: m,
									onChange: (e) => h(e.target.value),
									children: [/* @__PURE__ */ b("option", {
										value: "",
										children: r("basalam.selectProduct")
									}), le.map((e) => /* @__PURE__ */ b("option", {
										value: String(e.basalam_product_id),
										children: e.name || `#${e.id}`
									}, e.id))]
								}),
								/* @__PURE__ */ b(Y, {
									type: "number",
									min: 1,
									max: 99,
									value: g,
									onChange: (e) => y(e.target.value),
									placeholder: r("basalam.discountPercent")
								}),
								/* @__PURE__ */ b(W, {
									onClick: () => ne.mutate(),
									disabled: ne.isPending || !m || !I,
									children: r("basalam.createDiscount")
								}),
								ce.length ? /* @__PURE__ */ b("ul", {
									className: "text-muted-foreground space-y-1 text-sm md:col-span-3",
									children: ce.slice(0, 8).map((e, t) => /* @__PURE__ */ x("li", { children: [String(e.title ?? e.product_id ?? e.id ?? "—"), e.discount == null ? "" : ` — ${String(e.discount)}%`] }, String(e.id ?? t)))
								}) : null
							]
						})]
					}),
					/* @__PURE__ */ b(jn, {
						open: S,
						onOpenChange: C,
						className: "lg:col-span-2",
						children: /* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, {
							className: "pb-3",
							children: /* @__PURE__ */ b(Mn, {
								asChild: !0,
								children: /* @__PURE__ */ x("button", {
									type: "button",
									className: "flex w-full items-center justify-between text-start",
									children: [/* @__PURE__ */ b(q, {
										className: "text-base",
										children: r("basalam.advanced")
									}), /* @__PURE__ */ b(R, { className: `size-4 transition-transform ${S ? "rotate-180" : ""}` })]
								})
							})
						}), /* @__PURE__ */ b(Nn, { children: /* @__PURE__ */ x(J, {
							className: "space-y-3 border-t pt-4",
							children: [k.data?.webhook_url ? /* @__PURE__ */ b("code", {
								className: "bg-muted block overflow-x-auto rounded-md p-2 text-xs",
								children: k.data.webhook_url
							}) : null, /* @__PURE__ */ b(W, {
								size: "sm",
								variant: "secondary",
								onClick: () => F.mutate(),
								disabled: F.isPending || !I,
								children: r("basalam.rotateWebhook")
							})]
						}) })] })
					})
				]
			})
		]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/basalamFaq.ts
var yi = [
	{
		question: "افزونه ووکامرس باسلام چیست؟",
		answer: "افزونه ووکامرس باسلام یک پل ارتباطی میان سایت شما و غرفه باسلامتان است که به شما امکان می‌دهد محصولات فروشگاه ووکامرس خود را به صورت خودکار در باسلام مدیریت کنید. با استفاده از این افزونه، تمام تغییرات محصولات شما (قیمت، موجودی، تصاویر و...) به صورت خودکار در باسلام نیز اعمال می‌شود.",
		category: "عمومی"
	},
	{
		question: "چه امکاناتی در افزونه وجود دارد؟",
		answer: "افزونه باسلام امکانات متنوعی را ارائه می‌دهد از جمله: اضافه کردن محصولات ووکامرس به غرفه باسلام، همگام‌سازی خودکار بین دو سایت، مدیریت سفارش‌های باسلام داخل پنل ووکامرس.",
		category: "عمومی"
	},
	{
		question: "چگونه با پشتیبانی فنی ارتباط برقرار کنم؟",
		answer: "شما می‌توانید از طریق [گروه پشتیبانی تلگرام](https://webina.dev) با تیم توسعه پلاگین در ارتباط باشید. تیم پشتیبانی در ساعات کاری آماده پاسخگویی به سؤالات شما است.",
		category: "عمومی"
	},
	{
		question: "آیا افزونه نیاز به بروزرسانی دارد؟",
		answer: "بله، افزونه به صورت مداوم در حال بهبود است و توصیه می‌شود همیشه از آخرین نسخه استفاده کنید. بروزرسانی‌ها شامل بهبود عملکرد، رفع باگ‌ها و افزودن امکانات جدید است.",
		category: "عمومی"
	},
	{
		question: "چگونه افزونه را نصب و راه‌اندازی کنم؟",
		answer: "بعد از نصب پلاگین و فعال کردن پلاگین وارد تب باسلام بشید و روی دریافت دسترسی کلیک کنید به همین سادگی!",
		category: "تنظیمات"
	},
	{
		question: "تنظیمات پیش فرض چیه و چجوری باید تغییر بدیم؟",
		answer: "اگر محصول وزن و... نداشته باشد مقدارش از تنظیمات پیشفرض دریافت می‌شود تا توی باسلام ثبت شود. می‌توانید از منوی باسلام، تنظیمات بیشتر این تغییر را انجام دهید.",
		category: "تنظیمات"
	},
	{
		question: "حالت توسعه‌دهنده چیست و چه کاربردی دارد؟",
		answer: "این قابلیت برای بررسی اتصال به basalam.com است.",
		category: "تنظیمات"
	},
	{
		question: "افزونه باسلام را از کجا می‌توانم دانلود کنم؟",
		answer: "افزونه باسلام از سه مسیر قابل دریافت است: مخزن رسمی افزونه‌های وردپرس (نسخه پایه رایگان)، وب‌سایت wp.hamsalam.ir (نسخه پایه رایگان)، و فروشگاه راست‌چین (نسخه پرو).",
		category: "نصب و راه‌اندازی"
	},
	{
		question: "مراحل نصب افزونه چگونه است؟",
		answer: "مراحل نصب: دانلود فایل افزونه، ورود به پنل مدیریت وردپرس، رفتن به بخش افزونه‌ها → افزودن افزونه جدید، بارگذاری و نصب افزونه، و فعال‌سازی افزونه. این فرآیند حدود ۵ دقیقه زمان می‌برد.",
		category: "نصب و راه‌اندازی"
	},
	{
		question: "پیش‌نیازهای نصب افزونه چیست؟",
		answer: "پیش‌نیاز اصلی داشتن یک فروشگاه وردپرس با ووکامرس نصب‌شده است. دانش فنی مورد نیاز بسیار کم است و نیازی به دانش برنامه‌نویسی نیست.",
		category: "نصب و راه‌اندازی"
	},
	{
		question: "چگونه به باسلام متصل شوم؟",
		answer: "پس از فعال‌سازی افزونه، وارد تنظیمات باسلام شوید و روی دکمه «دریافت دسترسی از باسلام» کلیک کنید. اتصال API و تمام تنظیمات اولیه به‌طور خودکار انجام می‌شود و نیازی به وارد کردن دستی کلید API نیست.",
		category: "نصب و راه‌اندازی"
	},
	{
		question: "راه‌اندازی افزونه چقدر زمان می‌برد؟",
		answer: "فرآیند کامل نصب و راه‌اندازی تنها با یک کلیک تکمیل می‌شود و حدود ۵ دقیقه زمان می‌برد. دیگر نیازی به تنظیمات پیچیده نیست.",
		category: "نصب و راه‌اندازی"
	},
	{
		question: "همگام‌سازی خودکار چگونه کار می‌کند؟",
		answer: "با فعال کردن همگام‌سازی خودکار، هر تغییری که در محصولات ووکامرس ایجاد کنید به صورت خودکار در باسلام نیز اعمال می‌شود.",
		category: "همگام‌سازی"
	},
	{
		question: "چگونه همه محصولات را یکجا به باسلام ارسال کنم؟",
		answer: " روی دکمه اضافه کردن محصولات به باسلام کلیک کنید ، باقی فرایند به صورت اتوماتیک انجام میشود",
		category: "همگام‌سازی"
	},
	{
		question: "چرا بعضی محصولات همگام‌سازی نمی‌شوند؟",
		answer: "دلایل احتمالی: محصول قیمت یا موجودی ندارد، تصویر شاخص ندارد، در وضعیت پیش‌نویس است، مشکل در اتصال به API باسلام وجود دارد، یا شاید با این نام برای محصول محصول دیگری باشد در باسلام و دو محصول با نام تکراری به باسلام اضافه نمی‌شود.",
		category: "همگام‌سازی"
	},
	{
		question: "آیا می‌توانم همگام‌سازی را موقتاً غیرفعال کنم؟",
		answer: "بله، می‌توانید از طریق دکمه وضعیت همگام‌سازی در داشبورد افزونه، همگام‌سازی خودکار را غیرفعال کنید و هر زمان که خواستید مجدداً آن را فعال کنید.",
		category: "همگام‌سازی"
	},
	{
		question: "چه اطلاعاتی از محصول در باسلام قرار میگیرند؟",
		answer: "اطلاعات همگام‌سازی شده شامل: نام محصول، قیمت، موجودی، تصاویر، توضیحات، دسته‌بندی، وزن و زمان اماده سازی محصول است.",
		category: "همگام‌سازی"
	},
	{
		question: "چه روش‌هایی برای همگام‌سازی محصولات وجود دارد؟",
		answer: "سه روش اصلی برای همگام‌سازی محصولات وجود دارد: همگام‌سازی تکی (انتخاب یک محصول و کلیک بر روی «اضافه کردن به باسلام»)، همگام‌سازی گروهی (انتخاب چند محصول با چک‌باکس و استفاده از منوی عملیات گروهی)، و همگام‌سازی همگانی (استفاده از گزینه «اضافه کردن همهproducts» که هر دقیقه یک محصول را به صورت خودکار اضافه می‌کند).",
		category: "همگام‌سازی"
	},
	{
		question: "همگام‌سازی دوطرفه موجودی چگونه کار می‌کند؟",
		answer: "همگام‌سازی دوطرفه موجودی به این صورت عمل می‌کند: خرید در ووکامرس باعث کاهش موجودی در باسلام می‌شود و خرید در باسلام باعث کاهش موجودی در ووکامرس می‌شود. این فرآیند به صورت خودکار و در زمان واقعی انجام می‌شود.",
		category: "همگام‌سازی"
	},
	{
		question: "چگونه محصولات را به باسلام اضافه کنم؟",
		answer: "سه روش وجود دارد: اضافه کردن محصول جدید به صورت تکی،گروهی و کلی، اتصال محصول از صفحه ویرایش محصول به محصولات موجود غرفه باسلام. اگر همگام‌سازی محصولات فعال باشد، با انتشار محصولات جدید آن محصول به باسلام هم اضافه می‌شود.",
		category: "محصولات"
	},
	{
		question: "چگونه قیمت و موجودی محصولات را به‌روز کنم؟",
		answer: "به‌روزرسانی به دو روش انجام می‌شود: خودکار با فعال بودن همگام‌سازی خودکار که بعد از هر سفارش جدید موجودی و... همگام‌سازی می‌شود، یا دستی به صورت تکی یا همگانی. به‌روزرسانی همگانی به دو صورت فوری و کامل انجام می‌شود که در حالت فوری فقط قیمت و موجودی آپدیت می‌شود.",
		category: "محصولات"
	},
	{
		question: "آیا میتوانم محصولات متغیر هم به باسلام اضافه و آن را مدیریت کنم؟",
		answer: "بله، افزونه از محصولات متغیر پشتیبانی می‌کند. ",
		category: "محصولات"
	},
	{
		question: "چگونه می‌توانم محصولات را از باسلام حذف کنم؟",
		answer: "برای حذف محصول از باسلام می‌توانید در صفحه ویرایش محصول، گزینه آرشیو محصول را انتخاب کنید تا در غرفه باسلامی تان نمایش داده نشود ، برای نمایش مجدد می‌توانید از گزینه بازگردانی محصول استفاده کنید.                    ",
		category: "محصولات"
	},
	{
		question: "چگونه سفارشات باسلام را در ووکامرس مشاهده کنم؟",
		answer: "در صورت فعال سازی گزینه همگام سازی سفارشات ، سفارشات باسلام به صورت خودکار در بخش سفارشات ووکامرس نمایش داده می‌شوند. شما می‌توانید با کلیک روی دکمه \"بررسی سفارشات باسلام\" در صفحه سفارشات، سفارشات جدید را همگام‌سازی کنید.",
		category: "سفارشات"
	},
	{
		question: "آیا سفارشات باسلام به صورت خودکار در ووکامرس ثبت می‌شوند؟",
		answer: "بله، با فعال‌سازی همگام سازی سفارشات باسلام، سفارشات جدید به صورت خودکار در ووکامرس ثبت می‌شوند. در غیر این صورت، می‌توانید به صورت دستی با استفاده از دکمه \"بررسی سفارشات باسلام\" این کار را انجام دهید.",
		category: "سفارشات"
	},
	{
		question: "چگونه وضعیت سفارش را در باسلام به‌روز کنم؟",
		answer: "در صورتی که وضعیت سفارشات ووکامرس ، باسلامی باشند ، از طریق باکس تنظیمات باسلام در صفحه سفارش با توجه به وضعیت سفارش آن را بروزرسانی کنید.",
		category: "سفارشات"
	},
	{
		question: "آیا می‌توانم سفارشات را به صورت دستی تأیید کنم؟",
		answer: "بله، در بخش سفارشات ووکامرس می‌توانید سفارشات باسلام را به صورت دستی تأیید کنید. این کار از طریق دکمه \"تأیید سفارش\" در صفحه سفارش انجام می‌شود.",
		category: "سفارشات"
	},
	{
		question: "محصولاتم به باسلام ارسال نمی‌شوند، چه کنم؟",
		answer: "علل احتمالی: گزینه اضافه کردن محصول به باسلام زده نشده، محصول فاقد تصویر است، محصول غیرفعال است، یا مشکل در اتصال API. راه‌حل: از گزینه «اضافه کردن محصولات» استفاده کنید، مطمئن شوید محصول دارای تصویر و فعال است، وضعیت اتصال افزونه را بررسی کنید.",
		category: "مشکلات رایج"
	},
	{
		question: "موجودی یا قیمت محصولات همگام نمی‌شود، دلیل چیست؟",
		answer: "علل احتمالی: خطای Timeout در سرور، گزینه همگام‌سازی محصولات غیرفعال است، مشکل در Webhook، یا مشکل در API باسلام. راه‌حل: صفحه لاگ‌ها را بررسی کنید، مطمئن شوید گزینه همگام‌سازی خودکار فعال است، افزونه را به آخرین نسخه بروزرسانی کنید.",
		category: "مشکلات رایج"
	},
	{
		question: "سفارشات باسلام در ووکامرس نمایش داده نمی‌شوند، چرا؟",
		answer: "علل احتمالی: تنظیمات Webhook درست نیست، گزینه همگام‌سازی سفارشات غیرفعال است، یا تأخیر در API باسلام. راه‌حل: تنظیمات سفارش در افزونه را بررسی کنید، مطمئن شوید گزینه همگام‌سازی سفارشات فعال باشد، لاگ‌ها را برای یافتن خطای احتمالی چک کنید.",
		category: "مشکلات رایج"
	},
	{
		question: "دسته‌بندی محصولات اشتباه تشخیص داده می‌شود،怎么办؟",
		answer: "API باسلام گاهی دسته‌بندی محصولات را به‌درستی تشخیص نمی‌دهد. راه‌حل: وارد بخش «دسته‌بندی‌ها» در افزونه شوید، دسته‌بندی‌های ووکامرس را به‌صورت دستی به دسته‌بندی‌های باسلام متصل کنید، سپس محصولات را مجدداً به باسلام ارسال کنید.",
		category: "مشکلات رایج"
	},
	{
		question: "خطای API یا Timeout دریافت می‌کنم، چرا؟",
		answer: "علل احتمالی: محدودیت سرور هاستینگ، ترافیک بالای API، یا تنظیمات نادرست سرور. راه‌حل: با پشتیبانی هاستینگ تماس بگیرید و محدودیت Timeout را افزایش دهید، در ساعات کم‌ترافیک امتحان کنید، به جای همگام‌سازی یکجای همه محصولات از روش تکی یا گروهی استفاده کنید.",
		category: "مشکلات رایج"
	},
	{
		question: "محصول در باسلام نمایش داده نمی‌شود، چه کاری باید انجام دهم؟",
		answer: "علل: فرآیند تأیید محصول توسط باسلام زمان‌بر است، یا محصول توسط باسلام رد شده. راه‌حل: صبر کنید تا فرآیند تأیید باسلام تکمیل شود (ممکن است چند ساعت طول بکشد)، لاگ‌ها را چک کنید تا ببینید آیا محصول رد شده یا خیر، در صورت رد شدن قوانین باسلام را بررسی کنید.",
		category: "مشکلات رایج"
	},
	{
		question: "تفاوت نسخه پایه و پرو چیست؟",
		answer: "نسخه پایه (رایگان) شامل همگام‌سازی خودکار محصولات، انتقال سفارشات، همگام‌سازی قیمت و موجودی است. نسخه پرو (پولی) تمام قابلیت‌های نسخه پایه را به علاوه ایجاد رایگان حساب فروشنده در باسلام و پشتیبانی پیشرفته‌تر را ارائه می‌دهد.",
		category: "محدودیت‌ها و نسخه‌ها"
	},
	{
		question: "محدودیت‌های فنی افزونه چیست؟",
		answer: "محدودیت‌ها شامل وابستگی به API باسلام، محدودیت سرور و هاستینگ، دسته‌بندی خودکار نامعتبر، تأخیر در همگام‌سازی، و محدودیت همگام‌سازی همگانی (هر دقیقه فقط یک محصول).",
		category: "محدودیت‌ها و نسخه‌ها"
	},
	{
		question: "آیا برای همه سایت‌ها قابل استفاده است؟",
		answer: "خیر، افزونه فقط برای فروشگاه‌های وردپرس با ووکامرس کار می‌کند. برای سایت‌های سفارشی یا پلتفرم‌های دیگر قابل استفاده نیست.",
		category: "محدودیت‌ها و نسخه‌ها"
	},
	{
		question: "محصولات باید چه شرایطی داشته باشند تا به باسلام ارسال شوند؟",
		answer: "محصولات باید حتماً فعال و دارای تصویر باشند تا قابل ارسال به باسلام باشند. محصولات غیرفعال یا بدون تصویر ارسال نخواهند شد.",
		category: "محدودیت‌ها و نسخه‌ها"
	},
	{
		question: "همگام‌سازی کاملاً لحظه‌ای است؟",
		answer: "خیر، همگام‌سازی کاملاً لحظه‌ای نیست و ممکن است کمی تأخیر داشته باشد. در مواقع ترافیک بالا، تأخیر بیشتر می‌شود و ممکن است چند دقیقه طول بکشد.",
		category: "محدودیت‌ها و نسخه‌ها"
	},
	{
		question: "اگر محصولات بسیار زیاد باشم چه مشکلی پیش می‌آید؟",
		answer: "هنگام استفاده از گزینه «اضافه کردن همه محصولات»، هر دقیقه فقط یک محصول اضافه می‌شود. برای فروشگاه‌های بسیار بزرگ، این فرآیند ممکن است زمان‌بر باشد و بهتر است از روش تکی یا گروهی استفاده کنید.",
		category: "محدودیت‌ها و نسخه‌ها"
	},
	{
		question: "چگونه با پشتیبانی ارتباط برقرار کنم؟",
		answer: "شما می‌توانید از طریق گروه تلگرام پشتیبانی (https://webina.dev) یا ایمیل info.hamsalam.ir@gmail.com با تیم پشتیبانی در ارتباط باشید.",
		category: "پشتیبانی"
	},
	{
		question: "چه اطلاعاتی را برای پشتیبانی باید آماده کنم؟",
		answer: "هنگام ارتباط با پشتیبانی موارد زیر را آماده داشته باشید: دسترسی به پیشخوان وردپرس (در صورت نیاز)، شماره تماس غرفه باسلام، دسترسی به کنترل پنل هاست (در موارد خاص)، تصویر از صفحه لاگ‌ها و خطاهای موجود، توضیح دقیق مشکل و مراحل انجام‌شده، نسخه وردپرس و ووکامرس و افزونه.",
		category: "پشتیبانی"
	},
	{
		question: "چه مشکلاتی توسط پشتیبانی قابل حل است؟",
		answer: "پشتیبانی همسلام می‌تواند در موارد زیر کمک کند: مشکلات اتصال و تنظیمات، مشکلات دسته‌بندی، مشکلات همگام‌سازی، مشکلات سفارشات، و راهنمایی و آموزش استفاده از افزونه.",
		category: "پشتیبانی"
	},
	{
		question: "آیا امکان سفارشی‌سازی افزونه وجود دارد؟",
		answer: "بله، برای سفارشی‌سازی با تیم پشتیبانی همسلام در تماس باشید.",
		category: "پشتیبانی"
	},
	{
		question: "از کجا می‌توانم راهنماهای کامل را پیدا کنم؟",
		answer: "راهنماهای کامل در وب‌سایت‌های رسمی موجود است: صفحه اصلی باسلام (https://webina.dev)، پایگاه دانش وردپرس باسلام (https://wp.hamsalam.ir/)، و راهنمای نصب و آموزش‌های مرحله به مرحله (https://wp.hamsalam.ir/help).",
		category: "پشتیبانی"
	},
	{
		question: "وضعیت‌های مختلف اتصال محصول به باسلام چه معنایی دارند؟",
		answer: "سه حالت اتصال داریم: همگام شده، در حال اجرای عملیات، همگام نشده. همگام نشده یعنی یا متصل نیست یا آخرین بروزرسانی موفق نبوده.",
		category: "محصولات"
	},
	{
		question: "چه نکاتی را قبل از افزودن یا بروزرسانی گروهی و همگانی در نظر بگیریم؟",
		answer: "برای اضافه کردن محصولات، فقط محصولات منتشر شده در ووکامرس اضافه می‌شود و باید محصول قیمت داشته باشد، عکس داشته باشد و عنوان داشته باشد. برای اپدیت هم می‌توانید از تنظیمات بیشتر، فیلدهای ارسالی هنگام اپدیت را مشخص کنید.",
		category: "عمومی"
	},
	{
		question: "جریان کلی همگام‌سازی از ووکامرس به باسلام چگونه است؟",
		answer: "جریان همگام‌سازی: ۱) فروشنده محصول را در ووکامرس ایجاد یا ویرایش می‌کند، ۲) افزونه تغییرات را شناسایی می‌کند، ۳) اطلاعات محصول به فرمت JSON از طریق API باسلام ارسال می‌شود، ۴) محصول در غرفه باسلام به‌روزرسانی می‌شود، ۵) وضعیت عملیات در لاگ‌های افزونه ثبت می‌شود.",
		category: "همگام‌سازی"
	},
	{
		question: "جریان همگام‌سازی از باسلام به ووکامرس چگونه کار می‌کند؟",
		answer: "جریان سفارشات: ۱) مشتری در باسلام سفارش ثبت می‌کند، ۲) از طریق Webhook اطلاعات سفارش به ووکامرس ارسال می‌شود، ۳) سفارش به‌صورت خودکار در پنل ووکامرس ثبت می‌شود، ۴) موجودی محصول در هر دو پلتفرم کاهش می‌یابد.",
		category: "سفارشات"
	}
];
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamHelpPage.tsx
function bi() {
	let { t: e } = _(), [t, n] = f(""), [r, i] = f(""), a = u(() => Array.from(new Set(yi.map((e) => e.category))), []), o = u(() => {
		let e = t.trim().toLowerCase();
		return yi.filter((t) => r && t.category !== r ? !1 : e ? t.question.toLowerCase().includes(e) || t.answer.toLowerCase().includes(e) : !0);
	}, [t, r]);
	return /* @__PURE__ */ x(On, {
		title: e("basalam.helpTitle"),
		description: e("basalam.helpSubtitle"),
		children: [/* @__PURE__ */ b(Dn, {}), /* @__PURE__ */ x("div", {
			className: "max-w-4xl space-y-3",
			children: [
				/* @__PURE__ */ b(Y, {
					value: t,
					onChange: (e) => n(e.target.value),
					placeholder: e("basalam.helpSearch"),
					"aria-label": e("basalam.helpSearch")
				}),
				/* @__PURE__ */ x("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ b(W, {
						size: "sm",
						variant: r === "" ? "default" : "outline",
						onClick: () => i(""),
						children: e("basalam.helpAll")
					}), a.map((e) => /* @__PURE__ */ b(W, {
						size: "sm",
						variant: r === e ? "default" : "outline",
						onClick: () => i(e),
						children: e
					}, e))]
				}),
				o.length === 0 ? /* @__PURE__ */ b(G, { children: /* @__PURE__ */ b(J, {
					className: "text-muted-foreground py-8 text-center text-sm",
					children: e("basalam.helpEmpty")
				}) }) : /* @__PURE__ */ b("div", {
					className: "space-y-2",
					children: o.map((e) => /* @__PURE__ */ x("details", {
						className: "bg-card rounded-lg border px-4 py-3",
						children: [
							/* @__PURE__ */ b("summary", {
								className: "cursor-pointer text-sm font-medium",
								children: e.question
							}),
							/* @__PURE__ */ b("p", {
								className: "text-muted-foreground mt-2 text-sm leading-relaxed whitespace-pre-line",
								children: e.answer
							}),
							/* @__PURE__ */ b("p", {
								className: "text-muted-foreground mt-2 text-xs",
								children: e.category
							})
						]
					}, e.question))
				}),
				/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ b(K, { children: /* @__PURE__ */ b(q, { children: e("basalam.helpSupportTitle") }) }), /* @__PURE__ */ x(J, {
					className: "space-y-2 text-sm",
					children: [/* @__PURE__ */ b("p", {
						className: "text-muted-foreground",
						children: e("basalam.helpSupportHint")
					}), /* @__PURE__ */ x("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ b(W, {
							asChild: !0,
							size: "sm",
							variant: "secondary",
							children: /* @__PURE__ */ b("a", {
								href: "https://webina.dev",
								target: "_blank",
								rel: "noreferrer",
								children: e("basalam.helpSupportLink")
							})
						}), /* @__PURE__ */ b(W, {
							asChild: !0,
							size: "sm",
							variant: "outline",
							children: /* @__PURE__ */ b("a", {
								href: "https://wp.hamsalam.ir/help",
								target: "_blank",
								rel: "noreferrer",
								children: e("basalam.helpVideos")
							})
						})]
					})]
				})] })
			]
		})]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamOnboardingPage.tsx
function xi() {
	let { t: e } = _(), [t, n] = f(1), r = [
		{
			title: e("basalam.onboardingStep1Title"),
			body: e("basalam.onboardingStep1Body"),
			to: "/settings/shop/basalam",
			cta: e("basalam.onboardingStep1Cta")
		},
		{
			title: e("basalam.onboardingStep2Title"),
			body: e("basalam.onboardingStep2Body"),
			to: "/settings/shop/basalam",
			cta: e("basalam.onboardingStep2Cta")
		},
		{
			title: e("basalam.onboardingStep3Title"),
			body: e("basalam.onboardingStep3Body"),
			to: "/settings/shop/basalam/products",
			cta: e("basalam.onboardingStep3Cta")
		}
	], i = r[t - 1];
	return /* @__PURE__ */ x(On, {
		title: e("basalam.onboardingTitle"),
		description: e("basalam.onboardingSubtitle"),
		children: [/* @__PURE__ */ b(Dn, {}), /* @__PURE__ */ x(G, {
			className: "max-w-3xl",
			children: [/* @__PURE__ */ x(K, { children: [
				/* @__PURE__ */ b("div", {
					className: "flex flex-wrap gap-2",
					children: r.map((e, r) => {
						let i = r + 1;
						return /* @__PURE__ */ x("button", {
							type: "button",
							onClick: () => n(i),
							className: wn("flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition-colors", i === t ? "bg-primary text-primary-foreground border-primary" : i < t ? "border-primary/40 text-primary" : "text-muted-foreground"),
							children: [/* @__PURE__ */ b("span", {
								className: "font-semibold",
								children: i
							}), /* @__PURE__ */ b("span", { children: e.title })]
						}, e.title);
					})
				}),
				/* @__PURE__ */ b(q, {
					className: "pt-2",
					children: i.title
				}),
				/* @__PURE__ */ b(An, { children: i.body })
			] }), /* @__PURE__ */ x(J, {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ b(W, {
						asChild: !0,
						children: /* @__PURE__ */ b(p, {
							to: i.to,
							children: i.cta
						})
					}),
					/* @__PURE__ */ b(W, {
						variant: "outline",
						disabled: t === 1,
						onClick: () => n((e) => Math.max(1, e - 1)),
						children: e("common.back")
					}),
					/* @__PURE__ */ b(W, {
						variant: "outline",
						disabled: t === r.length,
						onClick: () => n((e) => Math.min(r.length, e + 1)),
						children: e("common.next")
					})
				]
			})]
		})]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamInfoPage.tsx
function Si(e) {
	if (e == null) return "—";
	if (typeof e == "string" || typeof e == "number") return String(e);
	if (typeof e == "object") {
		let t = e.name ?? e.title;
		if (t != null) return String(t);
	}
	return "—";
}
function Ci() {
	let { t: n } = _(), r = t({
		queryKey: [
			"basalam",
			"vendor",
			"info"
		],
		queryFn: () => Q("basalam/vendor")
	}), i = t({
		queryKey: ["basalam", "status"],
		queryFn: () => Q("basalam/status")
	}), a = e({
		mutationFn: () => Q("basalam/oauth/disconnect", {
			method: "POST",
			body: JSON.stringify({})
		}),
		onSuccess: () => v.success(n("basalam.disconnected")),
		onError: (e) => Z(n, e)
	}), o = r.data?.vendor ?? null, s = !!i.data?.connected, c = [
		{
			label: n("basalam.infoBoothName"),
			value: Si(o?.title)
		},
		{
			label: n("basalam.infoBoothId"),
			value: Si(o?.id)
		},
		{
			label: n("basalam.infoOwner"),
			value: Si(o?.user)
		},
		{
			label: n("basalam.infoCity"),
			value: Si(o?.city)
		},
		{
			label: n("basalam.infoStatus"),
			value: Si(o?.status)
		},
		{
			label: n("basalam.infoProducts"),
			value: Si(o?.product_count)
		}
	];
	return /* @__PURE__ */ x(On, {
		title: n("basalam.infoTitle"),
		description: n("basalam.infoSubtitle"),
		children: [/* @__PURE__ */ b(Dn, {}), /* @__PURE__ */ x("div", {
			className: "max-w-4xl space-y-3",
			children: [/* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: n("basalam.infoBoothCard") }), /* @__PURE__ */ b(An, { children: n(s ? "basalam.connected" : "basalam.notConnected") })] }), /* @__PURE__ */ x(J, { children: [/* @__PURE__ */ b("dl", {
				className: "grid gap-3 sm:grid-cols-2",
				children: c.map((e) => /* @__PURE__ */ x("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ b("dt", {
						className: "text-muted-foreground text-xs",
						children: e.label
					}), /* @__PURE__ */ b("dd", {
						className: "text-sm font-medium break-words",
						children: e.value
					})]
				}, e.label))
			}), o?.summary ? /* @__PURE__ */ b("p", {
				className: "text-muted-foreground mt-4 text-sm leading-relaxed",
				children: o.summary
			}) : null] })] }), /* @__PURE__ */ x(G, {
				className: "border-destructive/40",
				children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: n("basalam.infoDangerTitle") }), /* @__PURE__ */ b(An, { children: n("basalam.infoDangerHint") })] }), /* @__PURE__ */ x(J, {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ b(W, {
						variant: "destructive",
						disabled: !s || a.isPending,
						onClick: () => {
							window.confirm(n("basalam.infoDangerConfirm")) && a.mutate();
						},
						children: n("basalam.infoDangerButton")
					}), /* @__PURE__ */ b(W, {
						asChild: !0,
						variant: "secondary",
						children: /* @__PURE__ */ b("a", {
							href: "https://webina.dev",
							target: "_blank",
							rel: "noreferrer",
							children: n("basalam.helpSupportLink")
						})
					})]
				})]
			})]
		})]
	});
}
//#endregion
//#region ../Modules/basalam-module/client/pages/basalam/BasalamTicketsPage.tsx
function wi() {
	let { t: e } = _();
	return /* @__PURE__ */ b(On, {
		title: e("basalam.ticketsTitle"),
		description: e("basalam.ticketsSubtitle"),
		children: /* @__PURE__ */ x(G, { children: [/* @__PURE__ */ x(K, { children: [/* @__PURE__ */ b(q, { children: e("basalam.ticketsDisabledTitle") }), /* @__PURE__ */ b(An, { children: e("basalam.ticketsDisabledHint") })] }), /* @__PURE__ */ x(J, {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ b(W, {
				asChild: !0,
				variant: "secondary",
				children: /* @__PURE__ */ b(p, {
					to: "/settings/shop/basalam",
					children: e("basalam.nav.home")
				})
			}), /* @__PURE__ */ b(W, {
				asChild: !0,
				variant: "outline",
				children: /* @__PURE__ */ b(p, {
					to: "/settings/shop/basalam/logs",
					children: e("basalam.nav.logs")
				})
			})]
		})] })
	});
}
//#endregion
//#region ../Modules/basalam-module/client/components/BasalamChatDock.tsx
var Ti = "basalam-chat-widget-script", Ei = "dalan-chat-button", Di = "dalan-chat-root", Oi = "basalam-chat-widget-style", ki = "basalam-chat-dock-suppress", Ai = 2e4;
function ji() {
	return window;
}
function Mi() {
	let e = ji();
	return e.mountChatWidget ?? e.ChatWidget?.mountChatWidget ?? null;
}
function Ni() {
	let e = ji();
	return e.unmountChatWidget ?? e.ChatWidget?.unmountChatWidget ?? null;
}
function Pi() {
	return document.getElementById(Di) !== null;
}
function Fi() {
	for (let e of Array.from(document.querySelectorAll(`#${Ei}, [id^="${Ei}"]`))) e.remove();
}
function Ii() {
	if (!document.getElementById(ki)) {
		let e = document.createElement("style");
		e.id = ki, e.textContent = `#${Ei}{display:none!important}`, document.head.appendChild(e);
	}
	Fi();
	let e = new MutationObserver(Fi);
	e.observe(document.body, {
		childList: !0,
		subtree: !0
	});
	let t = window.setInterval(Fi, 1e3);
	return () => {
		e.disconnect(), window.clearInterval(t);
	};
}
function Li(e) {
	if (!e || document.getElementById(Oi)) return;
	let t = document.createElement("link");
	t.id = Oi, t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
}
function Ri(e, t) {
	if (Mi()) return Promise.resolve();
	let n = new Promise((n) => {
		if (document.getElementById(Ti)) {
			n();
			return;
		}
		let r = document.createElement("script");
		r.id = Ti, r.src = e, r.async = !0, r.setAttribute("token", t), r.dataset.basalamDock = "1", r.addEventListener("load", () => n()), r.addEventListener("error", () => n()), document.body.appendChild(r);
	});
	return Promise.race([n, zi(5e3)]);
}
function zi(e) {
	return new Promise((t) => {
		if (Mi()) {
			t();
			return;
		}
		let n = window.setInterval(() => {
			Mi() && (window.clearInterval(n), window.clearTimeout(r), t());
		}, 100), r = window.setTimeout(() => {
			window.clearInterval(n), t();
		}, e);
	});
}
function Bi() {
	let { t: e } = _(), [n, r] = f(!1), [i, a] = f(!1), [o, c] = f(!1), u = d(!1);
	u.current = n;
	let p = t({
		queryKey: [
			"basalam",
			"chat",
			"dock"
		],
		queryFn: () => Q("basalam/chat/token"),
		staleTime: 300 * 1e3,
		retry: !1
	}), m = String(p.data?.token ?? ""), h = String(p.data?.script_url ?? ""), g = p.data?.style_url ? String(p.data.style_url) : void 0, v = !!(p.data?.enabled && m && h), y = s(() => {
		c(!1), a(!1);
		let e = Ni();
		typeof e == "function" ? e() : document.getElementById(Di)?.remove(), Fi(), r(!1);
	}, []), x = s(() => {
		c(!1), r(!0);
	}, []);
	l(() => {
		let e = () => r(!0);
		window.addEventListener(mi, e);
		let t = Ii();
		return () => {
			window.removeEventListener(mi, e), t();
		};
	}, []), l(() => {
		if (!n || !v) return;
		let e = !1, t = 0, i = 0, o = null;
		a(!0), Li(g), Q("basalam/chat/notify", {
			method: "POST",
			body: JSON.stringify({
				event: "widget_opened",
				route: location.pathname
			})
		}).catch(() => void 0);
		let s = () => {
			if (e) return !0;
			let n = Mi();
			return n ? (n({
				buttonBottom: "-9999px",
				buttonRight: "-9999px",
				buttonText: ""
			}), Fi(), window.clearInterval(t), window.clearTimeout(i), a(!1), !0) : !1;
		};
		return o = new MutationObserver(Fi), o.observe(document.body, { childList: !0 }), Ri(h, m).then(() => {
			e || s() || (t = window.setInterval(s, 150), i = window.setTimeout(() => {
				window.clearInterval(t), e || (a(!1), c(!0), r(!1));
			}, Ai));
		}), () => {
			e = !0, window.clearInterval(t), window.clearTimeout(i), o?.disconnect(), Fi();
			let n = Ni();
			typeof n == "function" && n(), document.getElementById(Di)?.remove();
		};
	}, [
		n,
		v,
		h,
		m,
		g
	]), l(() => {
		if (!n || !v) return;
		let e = Pi(), t = () => {
			if (u.current) {
				if (Pi()) {
					e = !0;
					return;
				}
				e && r(!1);
			}
		}, i = new MutationObserver(() => {
			Fi(), t();
		});
		i.observe(document.body, { childList: !0 });
		let a = window.setInterval(t, 400);
		return () => {
			i.disconnect(), window.clearInterval(a);
		};
	}, [n, v]);
	let S = d(null);
	if (l(() => {
		let e = S.current;
		if (!e) return;
		let t = (t, n) => (e.style.setProperty("bottom", t), e.style.setProperty("left", n), e.style.removeProperty("top"), e.style.removeProperty("right"), e.style.bottom !== "" && e.style.left !== "");
		t("max(1.25rem, env(safe-area-inset-bottom))", "max(1.25rem, env(safe-area-inset-left))") || t("1.25rem", "1.25rem") || t("20px", "20px");
	}), !v) return null;
	let C = i && !o;
	return /* @__PURE__ */ b("button", {
		ref: S,
		id: "webino-basalam-chat-launcher",
		type: "button",
		onClick: () => n ? y() : x(),
		title: e(n ? "basalam.chatDockClose" : "basalam.chatDockOpen"),
		"aria-label": e(n ? "basalam.chatDockClose" : "basalam.chatDockOpen"),
		"aria-expanded": n,
		"aria-busy": C,
		"data-open": n ? "1" : "0",
		style: {
			position: "fixed",
			zIndex: n ? 60 : 40
		},
		className: "grid size-14 place-items-center rounded-full bg-[#ff5c35] text-white shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 hover:bg-[#f04e29] active:scale-95 focus-visible:ring-2 focus-visible:ring-[#ff5c35] focus-visible:ring-offset-2 focus-visible:outline-none",
		children: n ? /* @__PURE__ */ b("span", { className: "block size-4 rotate-45 relative before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-white after:absolute after:top-0 after:left-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-white" }) : /* @__PURE__ */ b(ie, {
			className: "size-6",
			"aria-hidden": "true"
		})
	});
}
//#endregion
//#region ../Modules/basalam-module/client/module-entry.tsx
var Vi = {
	"settings/shop/basalam": mr,
	"settings/shop/basalam/products": ei,
	"settings/shop/basalam/orders": ti,
	"settings/shop/basalam/categories": ai,
	"settings/shop/basalam/settings": oi,
	"settings/shop/basalam/finance": fi,
	"settings/shop/basalam/booth": vi,
	"settings/shop/basalam/tickets": wi,
	"settings/shop/basalam/help": bi,
	"settings/shop/basalam/info": Ci,
	"settings/shop/basalam/onboarding": xi,
	"settings/shop/basalam/logs": pi,
	"settings/shop/basalam/payments": mr,
	"settings/shop/basalam/wallet": fi,
	"settings/shop/basalam/subscriptions": mr,
	"settings/shop/basalam/webhooks": vi,
	"settings/shop/basalam/operations": ei
}, Hi = { BasalamChatDock: Bi }, Ui = {
	routes: Vi,
	components: Hi
};
//#endregion
export { Hi as components, Ui as default, Vi as routes };
